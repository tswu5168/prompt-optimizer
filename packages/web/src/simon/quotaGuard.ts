/**
 * Watches every request to this site's AI proxy. When the proxy answers that no free model
 * has quota left (header "x-simon-no-quota: 1"), it raises the "simon:no-quota" event so the
 * page can show a popup. Works for the main optimizer and the Simon Lab alike.
 */
export const NO_QUOTA_EVENT = 'simon:no-quota'

export function installQuotaGuard(): void {
  if (typeof window === 'undefined' || (window as unknown as { __simonQuotaGuard?: boolean }).__simonQuotaGuard) return
  ;(window as unknown as { __simonQuotaGuard?: boolean }).__simonQuotaGuard = true
  const original = window.fetch.bind(window)
  window.fetch = async (...args: Parameters<typeof fetch>) => {
    const res = await original(...args)
    try {
      if (res.status === 429 && res.headers.get('x-simon-no-quota') === '1') {
        window.dispatchEvent(new CustomEvent(NO_QUOTA_EVENT))
      }
    } catch {
      /* never break the request */
    }
    return res
  }
}
