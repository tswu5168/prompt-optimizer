<template>
  <button class="simon-fab" type="button" @click="open = true">
    <span class="simon-fab__fire" aria-hidden="true"></span>
    {{ t.fab }}
  </button>

  <div v-if="open" class="simon-overlay" :class="{ 'is-dark': dark }" @click.self="open = false">
    <div class="simon-dialog" role="dialog" aria-modal="true" :aria-label="t.title">
      <header class="simon-head">
        <div>
          <h2>{{ t.title }}</h2>
          <p>{{ t.subtitle }}</p>
        </div>
        <button class="simon-close" type="button" :aria-label="t.close" @click="open = false">×</button>
      </header>

      <nav class="simon-tabs" role="tablist">
        <button
          v-for="key in tabKeys"
          :key="key"
          type="button"
          role="tab"
          :aria-selected="tab === key"
          :class="{ active: tab === key }"
          @click="tab = key"
        >{{ t.tabs[key] }}</button>
      </nav>

      <!-- Prompt Roast -->
      <section v-if="tab === 'roast'" class="simon-body">
        <label class="simon-label" for="simon-roast-input">{{ t.roast.inputLabel }}</label>
        <textarea id="simon-roast-input" v-model="roastInput" rows="5" :placeholder="t.roast.placeholder" :maxlength="MAX_PROMPT_CHARS"></textarea>
        <div class="simon-row">
          <span class="simon-label">{{ t.roast.heat }}</span>
          <div class="simon-heat">
            <button
              v-for="h in heats"
              :key="h"
              type="button"
              :class="['heat-' + h, { active: heat === h }]"
              @click="heat = h"
            >{{ t.roast.heats[h] }}</button>
          </div>
          <button class="simon-primary" type="button" :disabled="loading" @click="runRoast">
            {{ result ? t.roast.retry : t.roast.submit }}
          </button>
        </div>
        <p class="simon-note">{{ t.roast.note }}</p>

        <p v-if="loading" class="simon-loading">{{ loadingLine }}</p>
        <p v-if="error" class="simon-error">{{ error }}</p>

        <div v-if="result && !loading" class="simon-result">
          <div class="simon-scores">
            <div class="score">
              <span>{{ t.roast.before }}</span>
              <strong :style="{ color: scoreColor(result.score) }">{{ shownBefore }}</strong>
            </div>
            <div class="arrow">→</div>
            <div class="score">
              <span>{{ t.roast.after }}</span>
              <strong :style="{ color: scoreColor(result.improvedScore) }">{{ shownAfter }}</strong>
            </div>
          </div>
          <p v-if="result.nickname || result.rank" class="simon-badge">
            <span v-if="result.nickname">{{ t.roast.nickname }}：{{ result.nickname }}</span>
            <span v-if="result.rank">{{ result.rank }}</span>
          </p>
          <blockquote class="simon-roast">{{ result.roast }}</blockquote>
          <div v-if="result.issues.length" class="simon-block">
            <h3>{{ t.roast.issues }}</h3>
            <ol><li v-for="(issue, i) in result.issues" :key="i">{{ issue }}</li></ol>
          </div>
          <div class="simon-block">
            <h3>{{ t.roast.improved }}</h3>
            <pre class="simon-pre">{{ result.improvedPrompt }}</pre>
          </div>
          <p v-if="result.comeback" class="simon-comeback">{{ t.roast.comeback }}：{{ result.comeback }}</p>
          <div class="simon-row">
            <button class="simon-secondary" type="button" @click="copy(result.improvedPrompt, 'roast')">
              {{ copied === 'roast' ? t.roast.copied : t.roast.copy }}
            </button>
            <button class="simon-primary" type="button" @click="downloadCard">{{ t.roast.card }}</button>
          </div>
        </div>
      </section>

      <!-- Taiwan wording check -->
      <section v-else-if="tab === 'taiwan'" class="simon-body">
        <p class="simon-note">{{ t.taiwan.intro }}</p>
        <textarea v-model="twInput" rows="6" :placeholder="t.taiwan.placeholder"></textarea>
        <div class="simon-row">
          <button class="simon-primary" type="button" :disabled="twLoading || !twInput.trim()" @click="runTaiwan">
            {{ twLoading ? t.taiwan.loading : t.taiwan.submit }}
          </button>
        </div>
        <div v-if="twResult" class="simon-result">
          <p class="simon-badge">
            <span>{{ twResult.changes ? format(t.taiwan.found, { n: twResult.changes }) : t.taiwan.none }}</span>
          </p>
          <h3>{{ t.taiwan.result }}</h3>
          <div class="simon-pre simon-diff">
            <template v-for="(part, i) in twResult.parts" :key="i">
              <mark
                v-if="part.changed"
                :class="{ ambiguous: part.ambiguous }"
                :title="part.removed ? part.removed + ' → ' + part.value : part.value"
              >{{ part.value }}</mark>
              <template v-else>{{ part.value }}</template>
            </template>
          </div>
          <p v-if="twResult.parts.some(p => p.ambiguous)" class="simon-note">{{ t.taiwan.hint }}</p>
          <div class="simon-row">
            <button class="simon-secondary" type="button" @click="copy(twResult.output, 'taiwan')">
              {{ copied === 'taiwan' ? t.taiwan.copied : t.taiwan.copy }}
            </button>
          </div>
        </div>
      </section>

      <!-- About -->
      <section v-else class="simon-body simon-about">
        <h3>{{ t.about.disclaimerTitle }}</h3>
        <p>{{ t.about.disclaimer }}</p>
        <h3>{{ t.about.privacyTitle }}</h3>
        <p>{{ t.about.privacy }}</p>
        <h3>{{ t.about.limitTitle }}</h3>
        <p>{{ t.about.limit }}</p>
        <h3>{{ t.about.sourceTitle }}</h3>
        <p>{{ t.about.source }}</p>
        <p class="simon-links">
          <a :href="SOURCE_URL" target="_blank" rel="noopener">{{ t.about.sourceLink }}</a>
          <a :href="UPSTREAM_URL" target="_blank" rel="noopener">{{ t.about.upstreamLink }}</a>
          <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener">AGPL-3.0</a>
        </p>
      </section>
    </div>
  </div>
  <canvas ref="cardCanvas" class="simon-hidden-canvas" aria-hidden="true"></canvas>

  <!-- Popup: every free model has been tried and none has quota -->
  <div v-if="noQuotaOpen" class="simon-overlay simon-overlay--top" :class="{ 'is-dark': dark }" @click.self="noQuotaOpen = false">
    <div class="simon-dialog simon-dialog--small" role="alertdialog" aria-modal="true" :aria-label="t.noQuota.title">
      <div class="simon-body">
        <h2 class="simon-quota-title">{{ t.noQuota.title }}</h2>
        <p class="simon-quota-body">{{ t.noQuota.body }}</p>
        <div class="simon-row">
          <button class="simon-primary" type="button" @click="noQuotaOpen = false">{{ t.noQuota.ok }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { i18n } from '@prompt-optimizer/ui'
import { SIMON_MESSAGES, SOURCE_URL, UPSTREAM_URL, toSimonLocale } from './messages'
import { MAX_PROMPT_CHARS, RoastError, roastPrompt, type Heat, type RoastResult } from './roast'
import { checkTaiwanWording, type TaiwanCheckResult } from './taiwan'
import { downloadCanvas, drawScoreCard } from './scoreCard'
import { NO_QUOTA_EVENT } from './quotaGuard'

type TabKey = 'roast' | 'taiwan' | 'about'
const tabKeys: TabKey[] = ['roast', 'taiwan', 'about']
const heats: Heat[] = ['gentle', 'normal', 'hell']

const locale = computed(() => toSimonLocale(String(i18n.global.locale.value || 'en-US')))
const t = computed(() => SIMON_MESSAGES[locale.value])

const open = ref(false)
const noQuotaOpen = ref(false)
function onNoQuota() {
  syncDark()
  noQuotaOpen.value = true
}
const tab = ref<TabKey>('roast')
const dark = ref(false)

// Roast
const roastInput = ref('')
const heat = ref<Heat>('hell')
const loading = ref(false)
const loadingIndex = ref(0)
const error = ref('')
const result = ref<RoastResult | null>(null)
const shownBefore = ref(0)
const shownAfter = ref(0)
const cardCanvas = ref<HTMLCanvasElement | null>(null)
let loadingTimer: ReturnType<typeof setInterval> | undefined

const loadingLine = computed(() => {
  const lines = t.value.roast.loading
  return lines[loadingIndex.value % lines.length]
})

function scoreColor(score: number): string {
  if (score >= 80) return '#1fa971'
  if (score >= 50) return '#e0a100'
  return '#e5484d'
}

function animateScores(r: RoastResult) {
  shownBefore.value = 0
  shownAfter.value = 0
  const start = performance.now()
  const duration = 1200
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - p, 3)
    shownBefore.value = Math.round(r.score * eased)
    shownAfter.value = Math.round(r.improvedScore * eased)
    if (p < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

async function runRoast() {
  error.value = ''
  if (!roastInput.value.trim()) {
    error.value = t.value.roast.empty
    return
  }
  loading.value = true
  loadingIndex.value = 0
  loadingTimer = setInterval(() => loadingIndex.value++, 1800)
  try {
    const r = await roastPrompt(roastInput.value, heat.value, locale.value)
    result.value = r
    animateScores(r)
  } catch (e) {
    const kind = e instanceof RoastError ? e.kind : 'failed'
    error.value = t.value.roast[kind]
  } finally {
    loading.value = false
    clearInterval(loadingTimer)
  }
}

function downloadCard() {
  if (!result.value || !cardCanvas.value) return
  drawScoreCard(cardCanvas.value, result.value, t.value, locale.value)
  downloadCanvas(cardCanvas.value, `prompt-power-${result.value.score}-to-${result.value.improvedScore}.png`)
}

// Taiwan wording
const twInput = ref('')
const twLoading = ref(false)
const twResult = ref<TaiwanCheckResult | null>(null)

async function runTaiwan() {
  twLoading.value = true
  try {
    twResult.value = await checkTaiwanWording(twInput.value)
  } finally {
    twLoading.value = false
  }
}

function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? ''))
}

// Shared
const copied = ref<'' | 'roast' | 'taiwan'>('')
async function copy(text: string, which: 'roast' | 'taiwan') {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = which
    setTimeout(() => (copied.value = ''), 1500)
  } catch {
    /* clipboard unavailable */
  }
}

function syncDark() {
  dark.value = document.documentElement.classList.contains('dark')
}
let observer: MutationObserver | undefined
function onKey(e: KeyboardEvent) {
  if (e.key !== 'Escape') return
  if (noQuotaOpen.value) noQuotaOpen.value = false
  else open.value = false
}
onMounted(() => {
  syncDark()
  observer = new MutationObserver(syncDark)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  window.addEventListener('keydown', onKey)
  window.addEventListener(NO_QUOTA_EVENT, onNoQuota)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('keydown', onKey)
  window.removeEventListener(NO_QUOTA_EVENT, onNoQuota)
  clearInterval(loadingTimer)
})
watch(open, (v) => {
  if (v) syncDark()
})
</script>

<style scoped>
.simon-fab {
  position: fixed;
  left: 20px;
  bottom: 20px;
  z-index: 2000;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: none;
  border-radius: 999px;
  background: linear-gradient(135deg, #ff5964, #ff8a3d);
  color: #fff;
  font-weight: 800;
  font-size: 15px;
  letter-spacing: 0.02em;
  box-shadow: 0 8px 24px rgba(255, 89, 100, 0.45);
  cursor: pointer;
  animation: simon-pulse 2.4s ease-in-out infinite;
}
.simon-fab:hover { transform: translateY(-2px); }
.simon-fab__fire {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #fff3b0;
  box-shadow: 0 0 10px 3px #ffd166;
}
@keyframes simon-pulse {
  0%, 100% { box-shadow: 0 8px 24px rgba(255, 89, 100, 0.45); }
  50% { box-shadow: 0 8px 34px rgba(255, 89, 100, 0.75); }
}
@media (prefers-reduced-motion: reduce) {
  .simon-fab { animation: none; }
}

.simon-overlay {
  --bg: #ffffff;
  --fg: #1d1b22;
  --muted: #6b6775;
  --line: #e7e3ee;
  --soft: #f6f3fa;
  --accent: #ff5964;
  position: fixed;
  inset: 0;
  z-index: 2100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background: rgba(15, 10, 25, 0.55);
}
.simon-overlay.is-dark {
  --bg: #1c1a22;
  --fg: #f1eef6;
  --muted: #a39fae;
  --line: #34303d;
  --soft: #26232d;
}
.simon-dialog {
  width: min(760px, 100%);
  max-height: 92vh;
  overflow: auto;
  background: var(--bg);
  color: var(--fg);
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
}
.simon-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px 24px 8px;
}
.simon-head h2 { margin: 0; font-size: 22px; font-weight: 900; }
.simon-head p { margin: 4px 0 0; color: var(--muted); font-size: 14px; }
.simon-close {
  border: none;
  background: transparent;
  color: var(--muted);
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
}
.simon-tabs {
  display: flex;
  gap: 4px;
  padding: 0 24px;
  border-bottom: 1px solid var(--line);
}
.simon-tabs button {
  border: none;
  background: transparent;
  color: var(--muted);
  padding: 10px 12px;
  font-size: 14px;
  font-weight: 700;
  border-bottom: 3px solid transparent;
  cursor: pointer;
}
.simon-tabs button.active { color: var(--fg); border-bottom-color: var(--accent); }
.simon-body { padding: 16px 24px 24px; }
.simon-label { font-weight: 700; font-size: 14px; }
textarea {
  width: 100%;
  box-sizing: border-box;
  margin: 8px 0;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--soft);
  color: var(--fg);
  font: inherit;
  font-size: 14px;
  resize: vertical;
}
.simon-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 8px 0; }
.simon-heat { display: inline-flex; border: 1px solid var(--line); border-radius: 999px; overflow: hidden; }
.simon-heat button {
  border: none;
  background: transparent;
  color: var(--fg);
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}
.simon-heat button.active.heat-gentle { background: #3ddc97; color: #0b2a1d; }
.simon-heat button.active.heat-normal { background: #ffc145; color: #3a2a00; }
.simon-heat button.active.heat-hell { background: #ff5964; color: #fff; }
.simon-primary, .simon-secondary {
  border-radius: 10px;
  padding: 9px 18px;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
}
.simon-primary { border: none; background: var(--accent); color: #fff; margin-left: auto; }
.simon-primary:disabled { opacity: 0.55; cursor: wait; }
.simon-secondary { border: 1px solid var(--line); background: var(--soft); color: var(--fg); }
.simon-note { color: var(--muted); font-size: 13px; margin: 4px 0; }
.simon-loading { font-weight: 700; color: var(--accent); }
.simon-error { color: var(--accent); font-weight: 700; }
.simon-result { margin-top: 16px; border-top: 1px dashed var(--line); padding-top: 16px; }
.simon-scores { display: flex; align-items: center; justify-content: center; gap: 28px; }
.simon-scores .score { display: flex; flex-direction: column; align-items: center; }
.simon-scores .score span { color: var(--muted); font-weight: 700; font-size: 13px; }
.simon-scores .score strong { font-size: 64px; font-weight: 900; line-height: 1.1; font-variant-numeric: tabular-nums; }
.simon-scores .arrow { font-size: 36px; font-weight: 900; color: var(--muted); }
.simon-badge { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 8px 0; }
.simon-badge span { background: var(--soft); border: 1px solid var(--line); border-radius: 999px; padding: 4px 12px; font-size: 13px; font-weight: 700; }
.simon-roast {
  margin: 12px 0;
  padding: 14px 16px;
  border-left: 5px solid var(--accent);
  background: var(--soft);
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.6;
}
.simon-block h3, .simon-result h3, .simon-about h3 { font-size: 15px; margin: 14px 0 6px; }
.simon-block ol { margin: 0; padding-left: 20px; }
.simon-pre {
  white-space: pre-wrap;
  word-break: break-word;
  background: var(--soft);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 12px;
  font-size: 13px;
  line-height: 1.6;
  max-height: 320px;
  overflow: auto;
  margin: 0;
  font-family: inherit;
}
.simon-comeback { color: #1fa971; font-weight: 700; }
.simon-diff mark { background: rgba(61, 220, 151, 0.3); color: inherit; border-radius: 3px; padding: 0 1px; }
.simon-diff mark.ambiguous { background: rgba(255, 193, 69, 0.45); }
.simon-about p { line-height: 1.7; font-size: 14px; margin: 0 0 6px; }
.simon-links { display: flex; gap: 16px; flex-wrap: wrap; }
.simon-links a { color: var(--accent); font-weight: 700; }
.simon-hidden-canvas { display: none; }
.simon-overlay--top { z-index: 2200; }
.simon-dialog--small { width: min(420px, 100%); }
.simon-quota-title { margin: 4px 0 8px; font-size: 20px; font-weight: 900; }
.simon-quota-body { margin: 0 0 8px; line-height: 1.7; font-size: 15px; }
@media (max-width: 600px) {
  /* Sit above the mobile bottom navigation bar. */
  .simon-fab { left: 12px; bottom: 76px; padding: 10px 16px; font-size: 14px; }
  .simon-scores .score strong { font-size: 48px; }
  .simon-primary { margin-left: 0; }
}
</style>
