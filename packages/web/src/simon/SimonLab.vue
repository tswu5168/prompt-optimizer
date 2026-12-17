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
  if (score >= 80) return '#1f6b52'
  if (score >= 50) return '#8a5a00'
  return '#b42318'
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
/* 賽腦爺 red-pen grading: ink text on paper, verdicts in the teacher's serif and correction red. */
.simon-fab {
  position: fixed;
  left: 20px;
  bottom: 20px;
  z-index: 2000;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 10px 18px 12px;
  border: 1px solid #17212b;
  border-radius: 10px;
  background: #17212b;
  color: #ffffff;
  font-family: var(--ui-font-serif, serif);
  font-weight: 900;
  font-size: 17px;
  letter-spacing: 0.08em;
  line-height: 1.2;
  box-shadow: 0 6px 18px rgba(23, 33, 43, 0.28);
  cursor: pointer;
}
.simon-fab:hover { background: #24313f; }
/* The red-pen stroke under the label is the whole ornament. */
.simon-fab__fire {
  order: 2;
  display: block;
  width: 100%;
  height: 4px;
  border-radius: 4px;
  background: #e0483d;
  transform: rotate(-1.5deg);
}

.simon-overlay {
  --bg: #ffffff;
  --fg: #17212b;
  --muted: #364152;
  --line: #7d8b84;
  --soft: #f2f5f3;
  --red: #b42318;
  --green: #1f6b52;
  position: fixed;
  inset: 0;
  z-index: 2100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(8px, 2vw, 24px);
  background: rgba(23, 33, 43, 0.5);
}
.simon-overlay.is-dark {
  --bg: #1c1f24;
  --fg: #f1f3f5;
  --muted: #c5ccd6;
  --line: #3a414b;
  --soft: #262a31;
  --red: #f0776d;
  --green: #5fc39b;
}
.simon-dialog {
  width: min(820px, 100%);
  max-height: min(92dvh, 100%);
  overflow: auto;
  background: var(--bg);
  color: var(--fg);
  border-radius: 12px;
  border: 1px solid var(--line);
  box-shadow: 0 24px 60px rgba(23, 33, 43, 0.3);
  font-size: clamp(15px, 0.9rem + 0.2vw, 17px);
  line-height: 1.75;
  letter-spacing: 0.02em;
}
.simon-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  padding: clamp(16px, 2.5vw, 28px) clamp(16px, 3vw, 32px) 8px;
}
.simon-head h2 {
  margin: 0;
  font-family: var(--ui-font-serif, serif);
  font-size: clamp(22px, 1.2rem + 0.8vw, 28px);
  font-weight: 900;
  letter-spacing: 0.06em;
  line-height: 1.3;
}
.simon-head p { margin: 4px 0 0; color: var(--muted); }
.simon-close {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--bg);
  color: var(--fg);
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
}
.simon-tabs {
  display: flex;
  gap: 4px;
  padding: 0 clamp(16px, 3vw, 32px);
  border-bottom: 1px solid var(--line);
  overflow-x: auto;
}
.simon-tabs button {
  flex-shrink: 0;
  border: none;
  background: transparent;
  color: var(--muted);
  padding: 12px 14px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.04em;
  border-bottom: 3px solid transparent;
  cursor: pointer;
}
.simon-tabs button.active { color: var(--fg); border-bottom-color: var(--red); }
.simon-body { padding: clamp(16px, 2.5vw, 24px) clamp(16px, 3vw, 32px) clamp(20px, 3vw, 32px); }
.simon-label { font-weight: 700; font-size: 16px; }
textarea {
  width: 100%;
  box-sizing: border-box;
  margin: 8px 0;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--bg);
  color: var(--fg);
  font: inherit;
  line-height: 1.75;
  resize: vertical;
}
textarea:focus-visible { outline: 2px solid var(--green); outline-offset: 1px; }
.simon-row { display: flex; flex-wrap: wrap; gap: 10px 12px; align-items: center; margin: 10px 0; }
.simon-heat { display: inline-flex; border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }
.simon-heat button {
  border: none;
  background: var(--bg);
  color: var(--fg);
  padding: 8px 16px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}
.simon-heat button + button { border-left: 1px solid var(--line); }
.simon-heat button.active.heat-gentle { background: var(--green); color: #fff; }
.simon-heat button.active.heat-normal { background: #8a5a00; color: #fff; }
.simon-heat button.active.heat-hell { background: var(--red); color: #fff; }
.simon-primary, .simon-secondary {
  min-height: 44px;
  border-radius: 8px;
  padding: 10px 20px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
}
.simon-primary { border: 1px solid var(--red); background: var(--red); color: #fff; margin-left: auto; }
.simon-primary:hover { filter: brightness(0.92); }
.simon-primary:disabled { opacity: 0.6; cursor: wait; }
.simon-secondary { border: 1px solid var(--fg); background: var(--bg); color: var(--fg); }
.simon-note { color: var(--muted); font-size: 15px; margin: 6px 0; }
.simon-loading { font-weight: 700; color: var(--red); font-family: var(--ui-font-serif, serif); }
.simon-error { color: var(--red); font-weight: 700; }
.simon-result { margin-top: 20px; border-top: 1px solid var(--line); padding-top: 20px; }
.simon-scores { display: flex; align-items: flex-end; justify-content: center; gap: clamp(16px, 5vw, 48px); }
.simon-scores .score { display: flex; flex-direction: column; align-items: center; }
.simon-scores .score span { color: var(--muted); font-weight: 700; font-size: 15px; }
.simon-scores .score strong {
  font-family: var(--ui-font-serif, serif);
  font-size: clamp(56px, 3rem + 3vw, 84px);
  font-weight: 900;
  line-height: 1.05;
  font-variant-numeric: tabular-nums;
}
.simon-scores .arrow { font-size: 32px; font-weight: 900; color: var(--muted); padding-bottom: 14px; }
.simon-badge { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin: 12px 0; }
.simon-badge span {
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 4px 12px;
  font-size: 15px;
  font-weight: 700;
}
/* The verdict reads like a red-pen remark in the margin. */
.simon-roast {
  margin: 16px 0;
  padding: 4px 0 4px 18px;
  border-left: 4px solid var(--red);
  font-family: var(--ui-font-serif, serif);
  font-size: clamp(18px, 1rem + 0.4vw, 21px);
  font-weight: 700;
  line-height: 1.75;
  letter-spacing: 0.03em;
}
.simon-block h3, .simon-result h3, .simon-about h3 {
  font-size: 17px;
  font-weight: 700;
  margin: 20px 0 8px;
  letter-spacing: 0.04em;
}
.simon-block ol { margin: 0; padding-left: 1.4em; }
.simon-block li + li { margin-top: 4px; }
.simon-pre {
  white-space: pre-wrap;
  word-break: break-word;
  background: var(--soft);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 14px 16px;
  font-size: 15.5px;
  line-height: 1.8;
  max-height: 340px;
  overflow: auto;
  margin: 0;
  font-family: inherit;
}
.simon-comeback { color: var(--green); font-weight: 700; font-family: var(--ui-font-serif, serif); }
.simon-diff mark { background: #cfe8db; color: inherit; border-radius: 3px; padding: 0 2px; }
.simon-diff mark.ambiguous { background: #f6dfa8; }
.simon-about p { margin: 0 0 10px; }
.simon-links { display: flex; gap: 20px; flex-wrap: wrap; }
.simon-links a { color: var(--green); font-weight: 700; text-underline-offset: 3px; }
.simon-hidden-canvas { display: none; }
.simon-overlay--top { z-index: 2200; }
.simon-dialog--small { width: min(460px, 100%); }
.simon-quota-title {
  margin: 4px 0 8px;
  font-family: var(--ui-font-serif, serif);
  font-size: 22px;
  font-weight: 900;
  letter-spacing: 0.05em;
}
.simon-quota-body { margin: 0 0 8px; }
@media (max-width: 600px) {
  /* Sit above the mobile bottom navigation bar. */
  .simon-fab { left: 12px; bottom: 76px; padding: 8px 14px 10px; font-size: 15px; }
  .simon-primary { margin-left: 0; width: 100%; }
  .simon-dialog { border-radius: 10px; }
}
</style>
