import { describe, expect, it } from 'vitest'
import { normalizeRoast, RoastError } from '../../src/simon/roast'
import { checkTaiwanWording } from '../../src/simon/taiwan'
import { SIMON_MESSAGES } from '../../src/simon/messages'
import { handleChat, handleModels, modelOrder } from '../../../../functions-lib/prompt-proxy.js'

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
  const ctx = (body: unknown, origin = 'https://prompt.simonsynapse.net', ip = '1.2.3.4') => ({
    env,
    request: new Request('https://prompt.simonsynapse.net/api/prompt-ai/v1/chat/completions', {
      method: 'POST',
      headers: { origin, 'content-type': 'application/json', 'cf-connecting-ip': ip },
      body: JSON.stringify(body),
    }),
  })

  it('only rotates through free models, with the free router last', () => {
    const order = modelOrder(env)
    expect(order).toHaveLength(3)
    expect(order.every((m: string) => m.endsWith(':free') || m === 'openrouter/free')).toBe(true)
    expect(order[2]).toBe('openrouter/free')
  })

  it('forces a free model, caps tokens, adds the key server-side and falls back on failure', async () => {
    const calls: any[] = []
    const realFetch = globalThis.fetch
    globalThis.fetch = (async (_url: string, init: RequestInit) => {
      calls.push({ headers: init.headers as Record<string, string>, body: JSON.parse(String(init.body)) })
      if (calls.length === 1) return new Response('busy', { status: 503 })
      return new Response('{"choices":[]}', { headers: { 'content-type': 'application/json' } })
    }) as typeof fetch
    try {
      const res = await handleChat(ctx({ model: 'openai/gpt-5', messages: [{ role: 'user', content: 'hi' }], max_tokens: 999999 }))
      expect(res.status).toBe(200)
      expect(calls).toHaveLength(2)
      expect(calls[0].body.model).not.toBe(calls[1].body.model)
      for (const c of calls) {
        expect(c.body.model === 'openrouter/free' || c.body.model.endsWith(':free')).toBe(true)
        expect(c.body.max_tokens).toBe(4096)
        expect(c.headers.Authorization).toBe('Bearer sk-test')
      }
    } finally {
      globalThis.fetch = realFetch
    }
  })

  it('rejects other origins and empty messages', async () => {
    expect((await handleChat(ctx({ messages: [{ role: 'user', content: 'x' }] }, 'https://evil.example'))).status).toBe(403)
    expect((await handleChat(ctx({ messages: [] }, undefined, '5.6.7.8'))).status).toBe(400)
  })

  it('rate limits one person per minute', async () => {
    const realFetch = globalThis.fetch
    globalThis.fetch = (async () => new Response('{}')) as typeof fetch
    try {
      const statuses: number[] = []
      for (let i = 0; i < 12; i++) statuses.push((await handleChat(ctx({ messages: [{ role: 'user', content: 'x' }] }, undefined, '9.9.9.9'))).status)
      expect(statuses.slice(0, 10).every((s) => s === 200)).toBe(true)
      expect(statuses[11]).toBe(429)
    } finally {
      globalThis.fetch = realFetch
    }
  })

  it('lists one public model', async () => {
    const res = handleModels({ env, request: new Request('https://prompt.simonsynapse.net/api/prompt-ai/v1/models') })
    expect((await res.json()).data[0].id).toBe('simon-free')
  })
})
