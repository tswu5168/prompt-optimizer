/**
 * Taiwan wording check.
 * Step 1: OpenCC converts Simplified characters to Traditional (loaded only when needed).
 * Step 2: a curated list replaces mainland wording with Taiwan wording (common in AI / tech writing).
 * Everything runs in the browser.
 */
import { diffChars } from 'diff'

/** Mainland term -> Taiwan term. Longer keys are applied first. */
export const EXTRA_TERMS: Record<string, string> = {
  質量: '品質',
  優化: '最佳化',
  用戶: '使用者',
  信息: '資訊',
  視頻: '影片',
  音頻: '音訊',
  默認: '預設',
  數據: '資料',
  數據庫: '資料庫',
  項目: '專案',
  鏈接: '連結',
  文檔: '文件',
  調用: '呼叫',
  接口: '介面',
  屏幕: '螢幕',
  軟件: '軟體',
  硬件: '硬體',
  程序: '程式',
  運行: '執行',
  支持: '支援',
  登錄: '登入',
  設置: '設定',
  菜單: '選單',
  博客: '部落格',
  網絡: '網路',
  服務器: '伺服器',
  內存: '記憶體',
  硬盤: '硬碟',
  激活: '啟用',
  打印: '列印',
  字符串: '字串',
  字符: '字元',
  異步: '非同步',
  緩存: '快取',
  變量: '變數',
  函數: '函式',
  數組: '陣列',
  線程: '執行緒',
  進程: '行程',
  模塊: '模組',
  組件: '元件',
  插件: '外掛',
  交互: '互動',
  短信: '簡訊',
  二維碼: 'QR Code',
  互聯網: '網際網路',
  人工智能: '人工智慧',
  智能: '智慧',
  搜索: '搜尋',
  點擊: '點選',
  鼠標: '滑鼠',
  移動端: '行動裝置',
  賬號: '帳號',
  賬戶: '帳戶',
  反饋: '回饋',
  創建: '建立',
  導出: '匯出',
  導入: '匯入',
  刷新: '重新整理',
  加載: '載入',
  卸載: '解除安裝',
  兼容: '相容',
  調試: '除錯',
  源代碼: '原始碼',
  代碼: '程式碼',
  顆粒度: '細緻程度',
  大模型: '大型語言模型',
  水平: '水準',
  打造: '建立',
  賦能: '強化',
  落地: '實際執行',
  閉環: '完整流程',
  抓手: '切入點',
  查看: '檢視',
  保存: '儲存',
  發送: '傳送',
  全局: '全域',
  響應: '回應',
  渠道: '管道',
  運營: '營運',
  營銷: '行銷',
  界面: '介面',
  窗口: '視窗',
  文本: '文字',
  圖標: '圖示',
  模板: '範本',
  示例: '範例',
  演示: '示範',
  帖子: '貼文',
  拷貝: '複製',
  粘貼: '貼上',
  剪貼板: '剪貼簿',
  文件夾: '資料夾',
  在線: '線上',
  實時: '即時',
  高清: '高畫質',
  分辨率: '解析度',
  操作系統: '作業系統',
  局域網: '區域網路',
  光標: '游標',
  快捷鍵: '快速鍵',
  信號: '訊號',
  計算機: '電腦',
  打印機: '印表機',
  博主: '部落客',
  視頻號: '影音帳號',
  點贊: '按讚',
  鏈路: '連線路徑',
  密鑰: '金鑰',
  存儲: '儲存',
  高級: '進階',
  本地: '本機',
}

/** Terms that also have valid Taiwan meanings, shown as "please review" (Traditional and Simplified forms). */
export const AMBIGUOUS_TERMS = ['項目', '项目', '程序', '水平', '打造', '落地', '智能', '质量', '質量']

function isAmbiguous(removed: string): boolean {
  return AMBIGUOUS_TERMS.some((term) => removed.includes(term))
}

type Convert = (text: string) => string
interface Converters {
  /** Simplified -> Traditional characters (Taiwan standard), no wording changes. */
  chars: Convert
}
let convertersPromise: Promise<Converters> | null = null

function loadConverters(): Promise<Converters> {
  if (!convertersPromise) {
    // Wording uses the curated list above instead of OpenCC's phrase table,
    // which turns common IT terms into wrong ones (參數 -> 引數, 文件 -> 檔案, 儀表板 -> 儀錶板).
    convertersPromise = import('opencc-js/cn2t').then((mod) => ({
      chars: mod.Converter({ from: 'cn', to: 'tw' }),
    }))
  }
  return convertersPromise
}

/** OpenCC prefers 臺; everyday Taiwan writing uses 台. Keep 臺 only if the user wrote it. */
function keepTai(source: string, text: string): string {
  const fixed = text.replace(/儀錶/g, '儀表')
  return source.includes('臺') ? fixed : fixed.replace(/臺/g, '台')
}

function applyExtraTerms(text: string): string {
  const keys = Object.keys(EXTRA_TERMS).sort((a, b) => b.length - a.length)
  let out = ''
  let i = 0
  outer: while (i < text.length) {
    for (const key of keys) {
      if (text.startsWith(key, i)) {
        out += EXTRA_TERMS[key]
        i += key.length
        continue outer
      }
    }
    out += text[i]
    i += 1
  }
  return out
}

export interface DiffPart {
  value: string
  removed?: string
  changed: boolean
  ambiguous: boolean
}

export interface TaiwanCheckResult {
  output: string
  parts: DiffPart[]
  /** Wording changes (after Simplified characters were converted). */
  changes: number
  /** True when Simplified characters were converted to Traditional. */
  simplifiedConverted: boolean
}

/**
 * Character diff of (Traditional input) vs (Taiwan wording output).
 * A single unchanged character is merged into a change only while the change is unbalanced,
 * so 質量 -> 品質 and 用戶 -> 使用者 each become one change.
 */
export function buildParts(input: string, output: string): DiffPart[] {
  const raw = diffChars(input, output)
  const isChange = (i: number) => !!raw[i] && (!!raw[i].added || !!raw[i].removed)
  const groups: { before: string; after: string; changed: boolean }[] = []
  let i = 0
  while (i < raw.length) {
    if (!isChange(i)) {
      groups.push({ before: raw[i].value, after: raw[i].value, changed: false })
      i++
      continue
    }
    let before = ''
    let after = ''
    while (i < raw.length) {
      const p = raw[i]
      if (p.removed) before += p.value
      else if (p.added) after += p.value
      else if (p.value.length === 1 && before.length !== after.length && isChange(i + 1)) {
        before += p.value
        after += p.value
      } else break
      i++
    }
    groups.push({ before, after, changed: true })
  }
  return groups.map((g, idx) => {
    if (!g.changed) return { value: g.after, changed: false, ambiguous: false }
    const left = groups[idx - 1]?.before.slice(-2) ?? ''
    const right = groups[idx + 1]?.before.slice(0, 2) ?? ''
    return { value: g.after, removed: g.before, changed: true, ambiguous: isAmbiguous(left + g.before + right) }
  })
}

export async function checkTaiwanWording(input: string): Promise<TaiwanCheckResult> {
  const { chars } = await loadConverters()
  const traditional = keepTai(input, chars(input))
  const output = applyExtraTerms(traditional)
  const parts = buildParts(traditional, output)
  return {
    output,
    parts,
    changes: parts.filter((p) => p.changed).length,
    simplifiedConverted: traditional !== input,
  }
}
