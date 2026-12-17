/**
 * "Power card": a shareable PNG drawn in the browser. Nothing is uploaded.
 */
import type { RoastResult } from './roast'
import { SITE_HOST, type SimonLocale, type SimonMessages } from './messages'

const W = 1080
const H = 1350

const FONT_STACK: Record<SimonLocale, string> = {
  'zh-TW': '"Noto Sans TC","PingFang TC","Microsoft JhengHei","Heiti TC",sans-serif',
  'en-US': '"Inter","Segoe UI","Helvetica Neue",Arial,sans-serif',
  'ja-JP': '"Noto Sans JP","Hiragino Sans","Yu Gothic","Meiryo",sans-serif',
}

/** Wrap text by measured width; works for CJK (per character) and spaced languages. */
export function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const tokens = text.match(/[\u3000-\u9fff\uff00-\uffef]|[^\s\u3000-\u9fff\uff00-\uffef]+|\s+/g) || []
  const lines: string[] = []
  let line = ''
  for (const token of tokens) {
    const candidate = line + token
    if (ctx.measureText(candidate).width <= maxWidth || !line) {
      line = candidate
    } else {
      lines.push(line.trimEnd())
      line = token.trimStart()
      if (lines.length === maxLines) break
    }
  }
  if (lines.length < maxLines && line.trim()) lines.push(line.trimEnd())
  if (lines.length === maxLines && tokens.join('').length > lines.join('').length + 1) {
    let last = lines[maxLines - 1]
    while (last && ctx.measureText(last + '…').width > maxWidth) last = last.slice(0, -1)
    lines[maxLines - 1] = last + '…'
  }
  return lines
}

function scoreColor(score: number): string {
  if (score >= 80) return '#3ddc97'
  if (score >= 50) return '#ffc145'
  return '#ff5964'
}

export function drawScoreCard(canvas: HTMLCanvasElement, result: RoastResult, t: SimonMessages, locale: SimonLocale): void {
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const font = FONT_STACK[locale]

  // Background
  const bg = ctx.createLinearGradient(0, 0, W, H)
  bg.addColorStop(0, '#14111f')
  bg.addColorStop(0.55, '#231536')
  bg.addColorStop(1, '#3a1020')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Diagonal stripes
  ctx.save()
  ctx.globalAlpha = 0.05
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 14
  for (let x = -H; x < W; x += 60) {
    ctx.beginPath()
    ctx.moveTo(x, H)
    ctx.lineTo(x + H, 0)
    ctx.stroke()
  }
  ctx.restore()

  // Frame
  ctx.strokeStyle = 'rgba(255,193,69,0.65)'
  ctx.lineWidth = 4
  ctx.strokeRect(40, 40, W - 80, H - 80)

  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'center'

  // Header
  ctx.fillStyle = '#ffc145'
  ctx.font = `700 30px ${font}`
  ctx.fillText('SIMON SYNAPSE  ·  PROMPT ROAST', W / 2, 120)
  ctx.fillStyle = '#ffffff'
  ctx.font = `900 64px ${font}`
  ctx.fillText(t.cardTitle, W / 2, 205)

  // Nickname + rank
  ctx.font = `700 40px ${font}`
  ctx.fillStyle = '#ff9fb2'
  const badge = [result.nickname, result.rank].filter(Boolean).join('  ·  ')
  if (badge) ctx.fillText(wrapText(ctx, badge, W - 200, 1)[0], W / 2, 275)

  // Scores
  const drawScore = (label: string, score: number, cx: number) => {
    ctx.fillStyle = 'rgba(255,255,255,0.7)'
    ctx.font = `700 34px ${font}`
    ctx.fillText(label, cx, 370)
    ctx.fillStyle = scoreColor(score)
    ctx.font = `900 190px ${font}`
    ctx.fillText(String(score), cx, 545)
  }
  drawScore(t.roast.before, result.score, 290)
  drawScore(t.roast.after, result.improvedScore, W - 290)
  ctx.fillStyle = '#ffffff'
  ctx.font = `900 90px ${font}`
  ctx.fillText('→', W / 2, 500)
  const gain = result.improvedScore - result.score
  ctx.fillStyle = '#3ddc97'
  ctx.font = `800 40px ${font}`
  ctx.fillText(`+${gain}`, W / 2, 570)

  // Roast quote box (height follows the text)
  ctx.font = `600 40px ${font}`
  const lines = wrapText(ctx, result.roast, W - 300, 7)
  const boxTop = 640
  const boxH = 150 + lines.length * 60
  ctx.fillStyle = 'rgba(0,0,0,0.35)'
  ctx.fillRect(90, boxTop, W - 180, boxH)
  ctx.fillStyle = '#ffc145'
  ctx.fillRect(90, boxTop, 10, boxH)

  ctx.textAlign = 'left'
  ctx.fillStyle = '#ffc145'
  ctx.font = `900 120px Georgia, serif`
  ctx.fillText('“', 120, boxTop + 110)
  ctx.fillStyle = '#ffffff'
  ctx.font = `600 40px ${font}`
  lines.forEach((line, idx) => ctx.fillText(line, 150, boxTop + 120 + idx * 60))

  if (result.comeback) {
    ctx.fillStyle = '#3ddc97'
    ctx.font = `700 34px ${font}`
    const cb = wrapText(ctx, result.comeback, W - 220, 2)
    cb.forEach((line, idx) => ctx.fillText(line, 110, boxTop + boxH + 70 + idx * 48))
  }

  // Footer
  ctx.textAlign = 'center'
  ctx.fillStyle = 'rgba(255,255,255,0.75)'
  ctx.font = `600 30px ${font}`
  ctx.fillText(t.cardFooter, W / 2, H - 130)
  ctx.fillStyle = '#ffc145'
  ctx.font = `800 40px ${font}`
  ctx.fillText(SITE_HOST, W / 2, H - 80)
}

/** Draws the card off-screen and returns it as a PNG blob (nothing is added to the page). */
export async function renderScoreCard(result: RoastResult, t: SimonMessages, locale: SimonLocale): Promise<Blob | null> {
  // Make sure the web fonts are ready so the card uses them instead of a fallback.
  await document.fonts?.ready
  const canvas = document.createElement('canvas')
  drawScoreCard(canvas, result, t, locale)
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.download = filename
  link.href = url
  link.click()
  // Give the download a moment to start before releasing the memory.
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
}
