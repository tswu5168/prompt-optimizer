# Simon 提示詞最佳化（Simon Synapse 改版）

本專案改自開源專案 [Prompt Optimizer](https://github.com/linshenkx/prompt-optimizer)（作者 linshenkx），依 AGPL-3.0 授權公開修改後的原始碼。

正式網址（規劃）：https://prompt.simonsynapse.net/

## 和原版的差異

| 項目 | 原版 | Simon 版 |
| --- | --- | --- |
| 開箱即用 | 要自己填 API 金鑰 | 內建「Simon Free」免費模型，打開就能用 |
| 毒舌評審 | 無 | 先打分數、毒舌點評（溫柔 / 普通 / 地獄），再給改良版 |
| 戰力卡 | 無 | 最佳化前後分數圖卡，在瀏覽器產生 PNG，可分享 |
| 台灣用語檢查 | 無 | 簡體轉繁體，並把大陸用語改成台灣用語（全在瀏覽器處理） |
| AI 代理指令範本 | 無 | 把粗略需求改成 Claude Code / Codex 可直接執行的指令 |
| 介面語言 | 簡中、繁中、英文 | 繁中、英文、日文 |
| 內建範本 | 簡體中文 | 台灣繁體中文與台灣用語 |
| Prompt Garden | 預設開啟（連到第三方） | 關閉 |

## 架構

```
瀏覽器
  |
  v
Cloudflare Pages 專案 simon-prompt-optimizer（prompt.simonsynapse.net）
  |-- 靜態網頁：packages/web/dist
  |-- Pages Function：/api/prompt-ai/v1/chat/completions
  |                    /api/prompt-ai/v1/models
  |        |
  |        v
  |   OpenRouter 免費模型（輪詢，見下方）
  |
  +-- 金鑰只存在 Cloudflare Secret，不在網頁裡
```

相關檔案：

- `functions-lib/prompt-proxy.js`：代理主程式（免費模型清單、限流、轉送）
- `functions/api/prompt-ai/v1/*.js`：Pages Function 路由
- `packages/web/public/config.js`：前端內建模型設定（只有公開的佔位字，不含金鑰）
- `packages/web/src/simon/`：毒舌評審、戰力卡、台灣用語檢查
- `packages/ui/src/i18n/locales/ja-JP/`：日文介面
- `packages/core/src/services/template/default-templates/user-optimize/simon-agent-command*.ts`：AI 代理指令範本

## Cloudflare 設定

1. Cloudflare → Workers & Pages → 建立 → Pages → 連接 GitHub → 選 `tswu5168/prompt-optimizer`。
2. 建置設定：
   - 建置指令：`pnpm -F @prompt-optimizer/core build && pnpm -F @prompt-optimizer/ui build && pnpm -F @prompt-optimizer/web build`
   - 輸出目錄：`packages/web/dist`
   - 環境變數：`NODE_VERSION` = `24`、`PNPM_VERSION` = `10.6.1`
3. 設定 → 變數與密碼：
   - `OPENROUTER_API_KEY`（Secret，必要）：建議另開一把 OpenRouter 金鑰並設額度上限。
   - `DAILY_LIMIT_GLOBAL`（選填，預設 300）：全站每天次數。OpenRouter 免費模型每帳號每天 1000 次，天紀用 500，這裡預設 300 保留緩衝。
   - `DAILY_LIMIT_PER_IP`（選填，預設 60）
   - `FREE_MODELS`（選填）：逗號分隔的 `:free` 模型，不填就用程式內建清單（與天紀相同）。
4. KV 命名空間 `prompt-ai` 已建立，並寫在 `wrangler.jsonc` 的 `PROMPT_KV` 繫結。只存每日次數，IP 先雜湊，2 天後自動刪除。
   注意：`wrangler.jsonc` 是這個 Pages 專案變數與繫結的唯一來源，要改變數請改這個檔案；只有 Secret 在後台設定。
5. 自訂網域：`prompt.simonsynapse.net`。
6. 建議另加 WAF 限速規則：URI 路徑開頭為 `/api/prompt-ai/`，同一 IP 10 秒超過 5 次就擋 10 秒。

## 免費模型輪詢

```
請求進來
  |
  v
[模型清單] = 程式內建清單 + 每小時從 OpenRouter 自動抓到的 :free 模型
  |
  v
[輪詢] 從「下一個」模型開始，跳過冷卻中的模型
  |
  +-- 成功 --> 回傳答案
  |
  +-- 沒額度（429/402）--> 該模型冷卻 10 分鐘，換下一個
  +-- 其他錯誤或 15 秒沒回應 --> 冷卻 2 分鐘，換下一個
  |
  v
最後試 openrouter/free（OpenRouter 的免費自動路由）
  |
  v
全部失敗 --> 回 429 + 標頭 x-simon-no-quota: 1
             網頁跳出「目前沒有可用額度，請之後再試」視窗
```

全站每日上限用完時，也會出現同一個視窗。

## 隱私

- 不儲存提示詞內容與結果。
- 代理只保存匿名化的每日次數（限流用，2 天後刪除）。
- 使用者的設定、歷史與收藏只存在使用者自己的瀏覽器。
- 部分免費模型供應商可能依其政策保留請求內容，網頁「關於本站」已提醒使用者不要輸入個資或機密。

## 更新免費模型清單

到 https://openrouter.ai/models 搜尋 `:free`，修改 `functions-lib/prompt-proxy.js` 的 `FREE_MODELS`（或在 Cloudflare 設定 `FREE_MODELS` 變數），推上 `main` 後自動部署。
