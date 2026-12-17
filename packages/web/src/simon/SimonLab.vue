<template>
  <button class="simon-fab" type="button" aria-haspopup="dialog" @click="open = true">
    <span class="simon-fab__fire" aria-hidden="true"></span>
    {{ t.fab }}
  </button>

  <!-- Native modal dialog: top layer, focus trap, Esc / back gesture, light dismiss. -->
  <dialog
    ref="labDialog"
    class="simon-dialog"
    closedby="any"
    aria-labelledby="simon-lab-title"
    @close="open = false"
    @click="lightDismiss"
  >
    <header class="simon-head">
      <div>
        <h2 id="simon-lab-title">{{ t.title }}</h2>
        <p>{{ t.subtitle }}</p>
      </div>
      <button class="simon-close" type="button" :aria-label="t.close" @click="open = false">×</button>
    </header>

    <nav class="simon-tabs" role="tablist" :aria-label="t.title" @keydown="onTabKey">
      <button
        v-for="key in tabKeys"
        :id="`simon-tab-${key}`"
        :key="key"
        type="button"
        role="tab"
        :aria-selected="tab === key"
        :aria-controls="`simon-panel-${key}`"
        :tabindex="tab === key ? 0 : -1"
        :class="{ active: tab === key }"
        @click="tab = key"
      >{{ t.tabs[key] }}</button>
    </nav>

    <!-- Prompt Roast -->
    <section v-if="tab === 'roast'" id="simon-panel-roast" class="simon-body" role="tabpanel" aria-labelledby="simon-tab-roast">
      <label class="simon-label" for="simon-roast-input">{{ t.roast.inputLabel }}</label>
      <textarea id="simon-roast-input" v-model="roastInput" rows="5" :placeholder="t.roast.placeholder" :maxlength="MAX_PROMPT_CHARS"></textarea>
      <div class="simon-row">
        <span id="simon-heat-label" class="simon-label">{{ t.roast.heat }}</span>
        <div class="simon-heat" role="group" aria-labelledby="simon-heat-label">
          <button
            v-for="h in heats"
            :key="h"
            type="button"
            :aria-pressed="heat === h"
            :class="['heat-' + h, { active: heat === h }]"
            @click="heat = h"
          >{{ t.roast.heats[h] }}</button>
        </div>
        <button class="simon-primary" type="button" :disabled="loading" @click="runRoast">
          {{ result ? t.roast.retry : t.roast.submit }}
        </button>
      </div>
      <p class="simon-note">{{ t.roast.note }}</p>

      <p class="simon-loading" role="status">{{ loading ? loadingLine : '' }}</p>
      <p v-if="error" class="simon-error" role="alert">{{ error }}</p>

      <div v-if="result && !loading" class="simon-result">
        <div class="simon-scores">
          <div class="score">
            <span>{{ t.roast.before }}</span>
            <strong :style="{ color: scoreColor(result.score) }">{{ shownBefore }}</strong>
          </div>
          <div class="arrow" aria-hidden="true">→</div>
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
          <h3 id="simon-improved-title">{{ t.roast.improved }}</h3>
          <pre class="simon-pre" role="region" tabindex="0" aria-labelledby="simon-improved-title">{{ result.improvedPrompt }}</pre>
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
    <section v-else-if="tab === 'taiwan'" id="simon-panel-taiwan" class="simon-body" role="tabpanel" aria-labelledby="simon-tab-taiwan">
      <p id="simon-tw-intro" class="simon-note">{{ t.taiwan.intro }}</p>
      <textarea v-model="twInput" rows="6" :placeholder="t.taiwan.placeholder" aria-labelledby="simon-tw-intro"></textarea>
      <div class="simon-row">
        <button class="simon-primary" type="button" :disabled="twLoading || !twInput.trim()" @click="runTaiwan">
          {{ twLoading ? t.taiwan.loading : t.taiwan.submit }}
        </button>
      </div>
      <div v-if="twResult" class="simon-result">
        <p class="simon-badge" role="status">
          <span>{{ twResult.changes ? format(t.taiwan.found, { n: twResult.changes }) : t.taiwan.none }}</span>
        </p>
        <h3 id="simon-tw-result-title">{{ t.taiwan.result }}</h3>
        <div class="simon-pre simon-diff" role="region" tabindex="0" aria-labelledby="simon-tw-result-title">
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
    <section v-else id="simon-panel-about" class="simon-body simon-about" role="tabpanel" aria-labelledby="simon-tab-about">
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
  </dialog>

  <!-- Popup: every free model has been tried and none has quota -->
  <dialog
    ref="quotaDialog"
    class="simon-dialog simon-dialog--small"
    role="alertdialog"
    closedby="any"
    aria-labelledby="simon-quota-title"
    aria-describedby="simon-quota-body"
    @close="noQuotaOpen = false"
    @click="lightDismiss"
  >
    <div class="simon-body">
      <h2 id="simon-quota-title" class="simon-quota-title">{{ t.noQuota.title }}</h2>
      <p id="simon-quota-body" class="simon-quota-body">{{ t.noQuota.body }}</p>
      <div class="simon-row">
        <button class="simon-primary" type="button" autofocus @click="noQuotaOpen = false">{{ t.noQuota.ok }}</button>
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { i18n } from '@prompt-optimizer/ui'
import { SIMON_MESSAGES, SOURCE_URL, UPSTREAM_URL, toSimonLocale } from './messages'
import { MAX_PROMPT_CHARS, RoastError, roastPrompt, type Heat, type RoastResult } from './roast'
import type { TaiwanCheckResult } from './taiwan'
import { NO_QUOTA_EVENT } from './quotaGuard'

type TabKey = 'roast' | 'taiwan' | 'about'
const tabKeys: TabKey[] = ['roast', 'taiwan', 'about']
const heats: Heat[] = ['gentle', 'normal', 'hell']

const locale = computed(() => toSimonLocale(String(i18n.global.locale.value || 'en-US')))
const t = computed(() => SIMON_MESSAGES[locale.value])

// ---------- dialogs ----------
const labDialog = ref<HTMLDialogElement | null>(null)
const quotaDialog = ref<HTMLDialogElement | null>(null)
const open = ref(false)
const noQuotaOpen = ref(false)

/** Keep a <dialog> in step with its open flag (showModal puts it in the top layer). */
function bindDialog(flag: typeof open, el: typeof labDialog) {
  watch(flag, (v) => {
    const d = el.value
    if (!d) return
    if (v && !d.open) d.showModal()
    else if (!v && d.open) d.close()
  })
}
bindDialog(open, labDialog)
bindDialog(noQuotaOpen, quotaDialog)

/** Light-dismiss fallback for browsers without <dialog closedby> (Safari). */
const supportsClosedBy = typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype
function lightDismiss(event: MouseEvent) {
  if (supportsClosedBy) return
  const d = event.currentTarget as HTMLDialogElement
  if (event.target !== d) return
  const r = d.getBoundingClientRect()
  const inside = r.top <= event.clientY && event.clientY <= r.bottom && r.left <= event.clientX && event.clientX <= r.right
  if (!inside) d.close()
}

function onNoQuota() {
  noQuotaOpen.value = true
}

// ---------- tabs (arrow keys move between tabs) ----------
const tab = ref<TabKey>('roast')
function onTabKey(e: KeyboardEvent) {
  const i = tabKeys.indexOf(tab.value)
  const next =
    e.key === 'ArrowRight' ? (i + 1) % tabKeys.length
    : e.key === 'ArrowLeft' ? (i - 1 + tabKeys.length) % tabKeys.length
    : e.key === 'Home' ? 0
    : e.key === 'End' ? tabKeys.length - 1
    : -1
  if (next < 0) return
  e.preventDefault()
  tab.value = tabKeys[next]
  document.getElementById(`simon-tab-${tabKeys[next]}`)?.focus()
}

// ---------- roast ----------
const roastInput = ref('')
const heat = ref<Heat>('hell')
const loading = ref(false)
const loadingIndex = ref(0)
const error = ref('')
const result = ref<RoastResult | null>(null)
const shownBefore = ref(0)
const shownAfter = ref(0)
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
  // Respect reduced motion: show the final numbers at once.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    shownBefore.value = r.score
    shownAfter.value = r.improvedScore
    return
  }
  shownBefore.value = 0
  shownAfter.value = 0
  const start = performance.now()
  const duration = 1200
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / duration)
    const eased = 1 - (1 - p) ** 3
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

async function downloadCard() {
  if (!result.value) return
  // The card renderer loads only when someone asks for a card.
  const { renderScoreCard, downloadBlob } = await import('./scoreCard')
  const blob = await renderScoreCard(result.value, t.value, locale.value)
  if (blob) downloadBlob(blob, `prompt-power-${result.value.score}-to-${result.value.improvedScore}.png`)
}

// ---------- Taiwan wording ----------
const twInput = ref('')
const twLoading = ref(false)
const twResult = ref<TaiwanCheckResult | null>(null)

async function runTaiwan() {
  twLoading.value = true
  try {
    // OpenCC and the diff engine load only when the check is used.
    const { checkTaiwanWording } = await import('./taiwan')
    twResult.value = await checkTaiwanWording(twInput.value)
  } finally {
    twLoading.value = false
  }
}

function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? ''))
}

// ---------- shared ----------
const copied = ref<'' | 'roast' | 'taiwan'>('')
let copiedTimer: ReturnType<typeof setTimeout> | undefined
async function copy(text: string, which: 'roast' | 'taiwan') {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = which
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => (copied.value = ''), 1500)
  } catch {
    /* clipboard unavailable */
  }
}

onMounted(() => window.addEventListener(NO_QUOTA_EVENT, onNoQuota))
onBeforeUnmount(() => {
  window.removeEventListener(NO_QUOTA_EVENT, onNoQuota)
  clearInterval(loadingTimer)
  clearTimeout(copiedTimer)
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
  rotate: -1.5deg;
}

.simon-dialog {
  --bg: #ffffff;
  --fg: #17212b;
  --muted: #364152;
  --line: #7d8b84;
  --soft: #f2f5f3;
  --red: #b42318;
  --green: #1f6b52;
  --edge: clamp(8px, 2vw, 24px);
  box-sizing: border-box;
  width: min(820px, 100% - 2 * var(--edge));
  max-width: none;
  max-height: min(92dvh, 100dvh - 2 * var(--edge));
  margin: auto;
  padding: 0;
  overflow: auto;
  overscroll-behavior: contain;
  background: var(--bg);
  color: var(--fg);
  border-radius: 12px;
  border: 1px solid var(--line);
  box-shadow: 0 24px 60px rgba(23, 33, 43, 0.3);
  font-size: clamp(15px, 0.9rem + 0.2vw, 17px);
  line-height: 1.75;
  letter-spacing: 0.02em;
}
.simon-dialog::backdrop {
  background: rgba(23, 33, 43, 0.5);
  overflow: hidden;
  overscroll-behavior: contain;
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
/* The status line stays in the page (for screen readers) but takes no room while idle. */
.simon-loading:empty { display: contents; }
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
  overflow-wrap: anywhere;
  background: var(--soft);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 14px 16px;
  font-size: 15.5px;
  line-height: 1.8;
  max-height: 340px;
  overflow: auto;
  overscroll-behavior: contain;
  margin: 0;
  font-family: inherit;
}
.simon-pre:focus-visible { outline: 2px solid var(--green); outline-offset: 1px; }
.simon-comeback { color: var(--green); font-weight: 700; font-family: var(--ui-font-serif, serif); }
.simon-diff mark { background: #cfe8db; color: inherit; border-radius: 3px; padding: 0 2px; }
.simon-diff mark.ambiguous { background: #f6dfa8; }
.simon-about p { margin: 0 0 10px; }
.simon-links { display: flex; gap: 20px; flex-wrap: wrap; }
.simon-links a { color: var(--green); font-weight: 700; text-underline-offset: 3px; }
.simon-dialog--small { width: min(460px, 100% - 2 * var(--edge)); }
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

<style>
/* Dark theme follows the app's own switch (html.dark), no script needed. */
html.dark .simon-dialog {
  --bg: #1c1f24;
  --fg: #f1f3f5;
  --muted: #c5ccd6;
  --line: #3a414b;
  --soft: #262a31;
  --red: #f0776d;
  --green: #5fc39b;
}
</style>
