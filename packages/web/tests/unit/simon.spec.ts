import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { normalizeRoast, RoastError } from '../../src/simon/roast'
import { checkTaiwanWording } from '../../src/simon/taiwan'
import { SIMON_MESSAGES } from '../../src/simon/messages'
import { handleChat, handleModels, modelOrder, resetModelState } from '../../../../functions-lib/prompt-proxy.js'

describe('Simon roast', () => {
  it('clamps scores and keeps the improved score above the original', () => {
    const r = normalizeRoast({ score: 130, improved_score: 20, roast: 'x', improved_prompt: 'y', issues: ['a', 2, ''] })
    expect(r.score).toBe(100)
    expect(r.improvedScore).toBe(100)
    expect(r.issues).toEqual(['a'])
    const low = normalizeRoast({ score: 30, improved_score: 10, roast: 'x', improved_prompt: 'y' })
    expect(low.improvedScore).toBe(40)
  })

  it('rejects answers without a roast or an improved prompt', () => {
    expect(() => normalizeRoast({ score: 10, roast: '' })).toThrow(RoastError)
  })
})

describe('Taiwan wording check', () => {
  it('converts Simplified characters and mainland terms', async () => {
    const r = await checkTaiwanWording('请优化这个软件的用户界面，默认上传视频。')
    expect(r.output).toBe('請最佳化這個軟體的使用者介面，預設上傳影片。')
    expect(r.simplifiedConverted).toBe(true)
    expect(r.changes).toBeGreaterThan(0)
  })

  it('keeps 台 and leaves Taiwan text alone', async () => {
    const r = await checkTaiwanWording('台灣的儀表板很好用。')
    expect(r.output).toBe('台灣的儀表板很好用。')
    expect(r.changes).toBe(0)
  })
})

describe('Simon messages', () => {
  it('has the same keys in every language', () => {
    const keys = (o: object, p = ''): string[] =>
      Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v, p + k + '.') : [p + k]))
    const base = keys(SIMON_MESSAGES['zh-TW']).sort()
    expect(keys(SIMON_MESSAGES['en-US']).sort()).toEqual(base)
    expect(keys(SIMON_MESSAGES['ja-JP']).sort()).toEqual(base)
  })
})

describe('OpenRouter proxy (Pages Function)', () => {
  const env = { OPENROUTER_API_KEY: 'sk-test', FREE_MODELS: 'a/b:free,paid/model,c/d:free' }
  const ctx = (body: unknown, origin: string | undefined = 'https://prompt.simonsynapse.net', ip = '1.2.3.4') => ({
    env,
    request: new Request('https://prompt.simonsynapse.net/api/prompt-ai/v1/chat/completions', {
      method: 'POST',
      headers: { ...(origin ? { origin } : {}), 'content-type': 'application/json', 'cf-connecting-ip': ip },
      body: JSON.stringify(body),
    }),
  })
  const msg = { messages: [{ role: 'user', content: 'hi' }] }
  // Fake OpenRouter: /models lists one extra discovered free model, chat answers per `answer(model)`.
  const fakeOpenRouter = (answer: (model: string) => number, calls: any[] = []) =>
    (async (url: string, init?: RequestInit) => {
      if (String(url).endsWith('/models')) {
        return new Response(JSON.stringify({ data: [
          { id: 'e/f:free', context_length: 32000 },
          { id: 'tiny/x:free', context_length: 2000 },
          { id: 'paid/y', context_length: 99999 },
        ] }))
      }
      const body = JSON.parse(String(init?.body))
      calls.push({ headers: init?.headers as Record<string, string>, body })
      const status = answer(body.model)
      return status === 200
        ? new Response('{"choices":[]}', { headers: { 'content-type': 'application/json' } })
        : new Response('{"error":{}}', { status })
    }) as typeof fetch

  let realFetch: typeof fetch
  beforeEach(() => { resetModelState(); realFetch = globalThis.fetch })
  afterEach(() => { globalThis.fetch = realFetch })

  it('rotates over configured plus discovered free models, free router last', async () => {
    globalThis.fetch = fakeOpenRouter(() => 200)
    const first = await modelOrder(env)
    const second = await modelOrder(env)
    expect(first).toEqual(['a/b:free', 'c/d:free', 'e/f:free', 'openrouter/free'])
    expect(second[0]).toBe('c/d:free')
    expect(first.some((m: string) => m.startsWith('paid') || m.startsWith('tiny'))).toBe(false)
  })

  it('keeps trying until a free model answers, with the key added server-side', async () => {
    const calls: any[] = []
    globalThis.fetch = fakeOpenRouter((m) => (m === 'e/f:free' ? 200 : 429), calls)
    const res = await handleChat(ctx({ model: 'openai/gpt-5', ...msg, max_tokens: 999999 }))
    expect(res.status).toBe(200)
    expect(res.headers.get('x-simon-model')).toBe('e/f:free')
    expect(calls.map((c) => c.body.model)).toEqual(['a/b:free', 'c/d:free', 'e/f:free'])
    for (const c of calls) {
      expect(c.body.max_tokens).toBe(4096)
      expect(c.headers.Authorization).toBe('Bearer sk-test')
    }
  })

  it('skips models that ran out of quota on the next request', async () => {
    const calls: any[] = []
    globalThis.fetch = fakeOpenRouter((m) => (m === 'a/b:free' ? 429 : 200), calls)
    await handleChat(ctx(msg, undefined, '2.2.2.2'))
    calls.length = 0
    await handleChat(ctx(msg, undefined, '2.2.2.3'))
    expect(calls.map((c) => c.body.model)).not.toContain('a/b:free')
  })

  it('answers 429 with the no-quota header when every free model is out of quota', async () => {
    const calls: any[] = []
    globalThis.fetch = fakeOpenRouter(() => 429, calls)
    const res = await handleChat(ctx(msg, undefined, '3.3.3.3'))
    expect(res.status).toBe(429)
    expect(res.headers.get('x-simon-no-quota')).toBe('1')
    expect(calls.map((c) => c.body.model)).toEqual(['a/b:free', 'c/d:free', 'e/f:free', 'openrouter/free'])
  })

  it('rejects other origins and empty messages', async () => {
    expect((await handleChat(ctx(msg, 'https://evil.example'))).status).toBe(403)
    expect((await handleChat(ctx({ messages: [] }, undefined, '5.6.7.8'))).status).toBe(400)
  })

  it('rate limits one person per minute', async () => {
    globalThis.fetch = fakeOpenRouter(() => 200)
    const statuses: number[] = []
    for (let i = 0; i < 12; i++) statuses.push((await handleChat(ctx(msg, undefined, '9.9.9.9'))).status)
    expect(statuses.slice(0, 10).every((s) => s === 200)).toBe(true)
    expect(statuses[11]).toBe(429)
  })

  it('lists one public model', async () => {
    const res = handleModels({ env, request: new Request('https://prompt.simonsynapse.net/api/prompt-ai/v1/models') })
    expect((await res.json()).data[0].id).toBe('simon-free')
  })
})

describe('No-quota popup trigger', () => {
  it('raises the event only for the proxy no-quota answer', async () => {
    const { installQuotaGuard, NO_QUOTA_EVENT } = await import('../../src/simon/quotaGuard')
    let fired = 0
    window.addEventListener(NO_QUOTA_EVENT, () => fired++)
    const responses = [
      new Response('{}', { status: 429, headers: { 'x-simon-no-quota': '1' } }),
      new Response('{}', { status: 429 }),
      new Response('{}', { status: 200 }),
    ]
    window.fetch = (async () => responses.shift()!) as typeof fetch
    installQuotaGuard()
    await window.fetch('/api/prompt-ai/v1/chat/completions')
    await window.fetch('/api/prompt-ai/v1/chat/completions')
    await window.fetch('/x')
    expect(fired).toBe(1)
  })
})
