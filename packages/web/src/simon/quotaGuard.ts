/**
 * Watches requests to this site's AI proxy (/api/prompt-ai/). When the proxy answers that no free
 * model has quota left (429 + header "x-simon-no-quota: 1"), it raises the "simon:no-quota" event
 * so the page can show a popup. Works for the main optimizer and the Simon Lab alike.
 * Other requests pass straight through untouched.
 */
export const NO_QUOTA_EVENT = 'simon:no-quota'

const PROXY_PATH = '/api/prompt-ai/'
const INSTALLED = Symbol.for('simon.quotaGuard')

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === 'string') return input
  if (input instanceof URL) return input.href
  return input.url
}

export function installQuotaGuard(): void {
  if (typeof window === 'undefined') return
  const host = window as Window & { [INSTALLED]?: true }
  if (host[INSTALLED]) return
  host[INSTALLED] = true

  const original = window.fetch.bind(window)
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const res = await original(input, init)
    if (res.status === 429 && requestUrl(input).includes(PROXY_PATH) && res.headers.get('x-simon-no-quota') === '1') {
      window.dispatchEvent(new CustomEvent(NO_QUOTA_EVENT))
    }
    return res
  }
}
