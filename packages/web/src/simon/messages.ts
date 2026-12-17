/**
 * Simon Lab UI strings (zh-TW / en-US / ja-JP).
 * zh-CN falls back to zh-TW on this site.
 */

export type SimonLocale = 'zh-TW' | 'en-US' | 'ja-JP'

export const SOURCE_URL = 'https://github.com/tswu5168/prompt-optimizer'
export const UPSTREAM_URL = 'https://github.com/linshenkx/prompt-optimizer'
export const SITE_HOST = 'prompt.simonsynapse.net'

export function toSimonLocale(locale: string): SimonLocale {
  if (locale.startsWith('ja')) return 'ja-JP'
  if (locale.startsWith('zh')) return 'zh-TW'
  return 'en-US'
}

const zhTW = {
  fab: '毒舌評審',
  title: 'Simon 實驗室',
  subtitle: '先被罵，再變強。',
  tabs: { roast: '毒舌評審', taiwan: '台灣用語檢查', about: '關於本站' },
  roast: {
    inputLabel: '貼上你的提示詞',
    placeholder: '例如：幫我寫一個登入頁',
    heat: '嗆度',
    heats: { gentle: '溫柔', normal: '普通', hell: '地獄' },
    submit: '開始被罵',
    retry: '再被罵一次',
    loading: ['評審正在戴上老花眼鏡…', '評審深吸一口氣…', '評審正在找適合的形容詞…', '評審翻了一個白眼…'],
    before: '最佳化前',
    after: '最佳化後',
    nickname: '本提示詞外號',
    issues: '致命傷',
    improved: '改良版提示詞',
    comeback: '評審改口',
    copy: '複製改良版',
    copied: '已複製',
    card: '下載戰力卡',
    empty: '先貼上提示詞，評審才有東西可以罵。',
    tooLong: '提示詞太長了，請控制在 4000 字以內。',
    rateLimited: '評審罵累了（次數已達上限），請稍後再來。',
    failed: '評審突然斷線，請稍後再試。',
    parseFailed: '評審講話太激動，內容沒辦法解析，請再試一次。',
    note: '只嗆提示詞，不嗆人。內容不會被儲存。',
  },
  taiwan: {
    intro: '把簡體字與大陸用語轉成台灣繁體與台灣用語。全部在你的瀏覽器裡處理，不會送到伺服器。',
    placeholder: '貼上要檢查的文字，例如 AI 產生的結果',
    submit: '開始檢查',
    loading: '正在載入字典…',
    found: '找到 {n} 處需要修改',
    none: '沒有發現大陸用語，這段很台。',
    result: '修正後',
    copy: '複製修正後內容',
    copied: '已複製',
    hint: '「項目」「程序」等詞在台灣也有原本的意思，請自己確認標示處。',
  },
  about: {
    disclaimerTitle: '免責聲明',
    disclaimer: '本站免費提供，不收費、不保證服務品質與可用性。AI 產生的內容可能有錯，請自行判斷後使用。使用本站造成的任何損失，本站不負責。',
    privacyTitle: '隱私',
    privacy: '本站不儲存你的提示詞與使用紀錄。AI 請求經由本站代理轉送到 OpenRouter 的免費模型，代理不記錄內容，只保留匿名化的每日次數（用來限流，2 天後自動刪除）。部分免費模型的供應商可能依其政策保留請求內容，請勿輸入個人資料或機密。你在主畫面的設定與收藏只存在你自己的瀏覽器裡。',
    sourceTitle: '原始碼與授權',
    source: '本站改自開源專案 Prompt Optimizer（作者 linshenkx），依 AGPL-3.0 授權公開修改後的原始碼。',
    sourceLink: '本站原始碼',
    upstreamLink: '原始專案',
    limitTitle: '使用限制',
    limit: '免費模型有次數限制：每人每分鐘約 10 次、每天約 60 次，全站每天也有上限。尖峰時段可能較慢。',
  },
  cardTitle: '提示詞戰力鑑定書',
  cardFooter: '免費・不儲存・先被罵再變強',
  close: '關閉',
}

const enUS: typeof zhTW = {
  fab: 'Roast My Prompt',
  title: 'Simon Lab',
  subtitle: 'Get roasted. Get better.',
  tabs: { roast: 'Prompt Roast', taiwan: 'Taiwan Wording Check', about: 'About' },
  roast: {
    inputLabel: 'Paste your prompt',
    placeholder: 'e.g. Make me a login page',
    heat: 'Heat',
    heats: { gentle: 'Gentle', normal: 'Medium', hell: 'Inferno' },
    submit: 'Roast me',
    retry: 'Roast me again',
    loading: ['The judge is putting on reading glasses…', 'The judge takes a deep breath…', 'The judge is searching for the right adjective…', 'The judge rolls their eyes…'],
    before: 'Before',
    after: 'After',
    nickname: 'Nickname',
    issues: 'Fatal flaws',
    improved: 'Improved prompt',
    comeback: 'The judge takes it back',
    copy: 'Copy improved prompt',
    copied: 'Copied',
    card: 'Download power card',
    empty: 'Paste a prompt first. The judge needs something to roast.',
    tooLong: 'That prompt is too long. Keep it under 4000 characters.',
    rateLimited: 'The judge needs a break (limit reached). Please try again later.',
    failed: 'The judge lost connection. Please try again later.',
    parseFailed: 'The judge got too worked up to make sense. Please try again.',
    note: 'We roast prompts, never people. Nothing is stored.',
  },
  taiwan: {
    intro: 'Converts Simplified Chinese and mainland wording into Traditional Chinese with Taiwan terms. Runs entirely in your browser.',
    placeholder: 'Paste Chinese text to check',
    submit: 'Check',
    loading: 'Loading dictionary…',
    found: '{n} changes found',
    none: 'No mainland wording found.',
    result: 'Corrected',
    copy: 'Copy corrected text',
    copied: 'Copied',
    hint: 'Some words have other valid meanings in Taiwan. Please review the highlighted changes.',
  },
  about: {
    disclaimerTitle: 'Disclaimer',
    disclaimer: 'This site is free, with no guarantee of quality or availability. AI output can be wrong; use your own judgment. The site accepts no liability for any loss arising from its use.',
    privacyTitle: 'Privacy',
    privacy: 'We do not store your prompts or usage history. AI requests pass through this site\'s proxy to free models on OpenRouter, and the proxy does not log content; it only keeps anonymized daily counts for rate limiting, deleted after 2 days. Some free-model providers may retain requests under their own policies, so do not enter personal or confidential information. Settings and favorites in the main workspace stay in your own browser.',
    sourceTitle: 'Source code and license',
    source: 'This site is a modified version of the open-source Prompt Optimizer by linshenkx. The modified source code is published under AGPL-3.0.',
    sourceLink: 'This site\'s source',
    upstreamLink: 'Original project',
    limitTitle: 'Limits',
    limit: 'Free models are rate limited: about 10 requests per minute and 60 per day per person, plus a daily cap for the whole site. Peak hours may be slower.',
  },
  cardTitle: 'Prompt Power Certificate',
  cardFooter: 'Free · Nothing stored · Roasted to perfection',
  close: 'Close',
}

const jaJP: typeof zhTW = {
  fab: '辛口審査',
  title: 'Simon ラボ',
  subtitle: 'まず酷評、それから強くなる。',
  tabs: { roast: '辛口審査', taiwan: '台湾用語チェック', about: 'このサイトについて' },
  roast: {
    inputLabel: 'プロンプトを貼り付け',
    placeholder: '例：ログイン画面を作って',
    heat: '辛さ',
    heats: { gentle: 'やさしめ', normal: 'ふつう', hell: '地獄' },
    submit: '酷評してもらう',
    retry: 'もう一度酷評',
    loading: ['審査員が老眼鏡をかけています…', '審査員が深呼吸しています…', '審査員がちょうどいい形容詞を探しています…', '審査員が白目をむきました…'],
    before: '改善前',
    after: '改善後',
    nickname: 'このプロンプトのあだ名',
    issues: '致命傷',
    improved: '改善版プロンプト',
    comeback: '審査員の手のひら返し',
    copy: '改善版をコピー',
    copied: 'コピーしました',
    card: '戦闘力カードを保存',
    empty: 'まずプロンプトを貼り付けてください。審査員が酷評する対象がありません。',
    tooLong: 'プロンプトが長すぎます。4000 文字以内にしてください。',
    rateLimited: '審査員が疲れました（回数の上限に達しました）。しばらくしてからどうぞ。',
    failed: '審査員の接続が切れました。しばらくしてからお試しください。',
    parseFailed: '審査員が興奮しすぎて内容を読み取れませんでした。もう一度お試しください。',
    note: '酷評するのはプロンプトだけ、人ではありません。内容は保存されません。',
  },
  taiwan: {
    intro: '簡体字と中国大陸の用語を、台湾の繁体字と台湾の用語に変換します。処理はすべてブラウザ内で行われます。',
    placeholder: 'チェックしたい中国語の文章を貼り付け',
    submit: 'チェック',
    loading: '辞書を読み込み中…',
    found: '{n} か所の修正が見つかりました',
    none: '大陸の用語は見つかりませんでした。',
    result: '修正後',
    copy: '修正後をコピー',
    copied: 'コピーしました',
    hint: '台湾でも別の意味で使われる語があります。ハイライト部分を確認してください。',
  },
  about: {
    disclaimerTitle: '免責事項',
    disclaimer: '本サイトは無料で提供しており、品質や可用性は保証しません。AI の出力には誤りが含まれる場合があります。ご自身の判断でお使いください。本サイトの利用による損害について、本サイトは責任を負いません。',
    privacyTitle: 'プライバシー',
    privacy: 'プロンプトや利用履歴は保存しません。AI へのリクエストは本サイトのプロキシ経由で OpenRouter の無料モデルに送られ、プロキシは内容を記録せず、回数制限のための匿名化された日次カウントのみを保持します（2 日後に自動削除）。一部の無料モデル提供者は独自のポリシーでリクエストを保持する場合があるため、個人情報や機密情報は入力しないでください。メイン画面の設定やお気に入りはお使いのブラウザ内にのみ保存されます。',
    sourceTitle: 'ソースコードとライセンス',
    source: '本サイトは linshenkx 氏のオープンソース Prompt Optimizer を改変したものです。改変後のソースコードを AGPL-3.0 で公開しています。',
    sourceLink: '本サイトのソース',
    upstreamLink: '元のプロジェクト',
    limitTitle: '利用制限',
    limit: '無料モデルには回数制限があります（1 人あたり毎分約 10 回、1 日約 60 回、サイト全体にも 1 日の上限あり）。混雑時は遅くなることがあります。',
  },
  cardTitle: 'プロンプト戦闘力鑑定書',
  cardFooter: '無料・保存なし・酷評で強くなる',
  close: '閉じる',
}

export const SIMON_MESSAGES: Record<SimonLocale, typeof zhTW> = {
  'zh-TW': zhTW,
  'en-US': enUS,
  'ja-JP': jaJP,
}

export type SimonMessages = typeof zhTW
