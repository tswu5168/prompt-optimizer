<template>
  <aside v-if="enabled && !collapsed" class="simon-ad-dock" :class="{ 'is-dark': dark }" aria-label="Advertisement">
    <span class="simon-ad-dock__label">{{ label }}</span>
    <ins
      ref="slot"
      class="adsbygoogle simon-ad-dock__slot"
      :data-ad-client="AD_CLIENT"
      :data-ad-slot="AD_SLOT"
      data-ad-format="horizontal"
      data-full-width-responsive="true"
    ></ins>
    <button v-if="canManagePrivacy" class="simon-ad-dock__privacy" type="button" @click="openPrivacy">{{ privacyLabel }}</button>
  </aside>
</template>

<script setup lang="ts">
/**
 * AdSense ad unit "提示詞最佳話-實驗室", docked under the workspace.
 * The workspace is shortened by the dock height, so the ad never covers page content.
 * Ads load only on simonsynapse.net hosts (never on localhost or preview builds).
 */
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { i18n } from '@prompt-optimizer/ui'
import { toSimonLocale } from './messages'

const AD_CLIENT = 'ca-pub-7384783799477371'
const AD_SLOT = '2853322524'
const SCRIPT_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`

type GoogleFc = { callbackQueue?: unknown[]; showRevocationMessage?: () => void }
type AdWindow = Window & { adsbygoogle?: unknown[]; googlefc?: GoogleFc }

const enabled = typeof window !== 'undefined' && /(^|\.)simonsynapse\.net$/.test(window.location.hostname)
const collapsed = ref(false)
const dark = ref(false)
const canManagePrivacy = ref(false)
const slot = ref<HTMLElement | null>(null)

const locale = computed(() => toSimonLocale(String(i18n.global.locale.value || 'en-US')))
const label = computed(() => ({ 'zh-TW': '廣告', 'en-US': 'Ad', 'ja-JP': '広告' })[locale.value])
const privacyLabel = computed(() => ({ 'zh-TW': '隱私權設定', 'en-US': 'Privacy settings', 'ja-JP': 'プライバシー設定' })[locale.value])

let observer: MutationObserver | undefined
let themeObserver: MutationObserver | undefined

function setReserved(on: boolean) {
  document.documentElement.classList.toggle('simon-has-ad', on)
}

function loadScript() {
  if (document.querySelector(`script[src^="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]`)) return
  const s = document.createElement('script')
  s.async = true
  s.src = SCRIPT_SRC
  s.crossOrigin = 'anonymous'
  document.head.appendChild(s)
}

function openPrivacy() {
  ;(window as AdWindow).googlefc?.showRevocationMessage?.()
}

onMounted(() => {
  if (!enabled) return
  const w = window as AdWindow
  setReserved(true)
  const syncDark = () => (dark.value = document.documentElement.classList.contains('dark'))
  syncDark()
  themeObserver = new MutationObserver(syncDark)
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

  // Consent message (Privacy & messaging in AdSense): show a "privacy settings" link once it is ready.
  w.googlefc = w.googlefc || {}
  w.googlefc.callbackQueue = w.googlefc.callbackQueue || []
  w.googlefc.callbackQueue.push({ CONSENT_API_READY: () => (canManagePrivacy.value = true) })

  loadScript()
  try {
    ;(w.adsbygoogle = w.adsbygoogle || []).push({})
  } catch {
    /* ad blocked */
  }
  // No ad to show: give the space back to the workspace.
  if (slot.value) {
    observer = new MutationObserver(() => {
      if (slot.value?.getAttribute('data-ad-status') === 'unfilled') {
        collapsed.value = true
        setReserved(false)
      }
    })
    observer.observe(slot.value, { attributes: true, attributeFilter: ['data-ad-status'] })
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  themeObserver?.disconnect()
  setReserved(false)
})
</script>

<style>
/* Shorten the fixed full-screen workspace so the dock sits under it instead of on top of it. */
html.simon-has-ad { --simon-ad-h: 100px; }
html.simon-has-ad .compact-viewport-frame {
  height: calc(100dvh - var(--simon-ad-h)) !important;
  max-height: calc(100dvh - var(--simon-ad-h)) !important;
}
html.simon-has-ad .simon-fab { bottom: calc(var(--simon-ad-h) + 12px) !important; }
@media (max-width: 600px) {
  html.simon-has-ad { --simon-ad-h: 64px; }
  html.simon-has-ad .simon-fab { bottom: calc(var(--simon-ad-h) + 76px) !important; }
}
</style>

<style scoped>
.simon-ad-dock {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: var(--simon-ad-h, 100px);
  z-index: 1500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 4px 8px;
  box-sizing: border-box;
  background: #e9eeeb;
  border-top: 1px solid #7d8b84;
  overflow: hidden;
}
.simon-ad-dock.is-dark { background: #1c1f24; border-top-color: #3a414b; }
.simon-ad-dock__label {
  position: absolute;
  left: 8px;
  top: 4px;
  font-size: 13px;
  color: #4a5568;
}
.simon-ad-dock__slot {
  display: block;
  width: min(970px, 100%);
  height: calc(var(--simon-ad-h, 100px) - 10px);
}
.simon-ad-dock__privacy {
  position: absolute;
  right: 8px;
  top: 4px;
  border: none;
  background: transparent;
  font-size: 13px;
  color: #4a5568;
  text-decoration: underline;
  cursor: pointer;
}
</style>
