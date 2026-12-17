/**
 * 變量提取範本 - 中文版
 *
 * 使用 LLM 智能識別提示詞中的可參數化變量
 */

import type { Template, MessageTemplate } from '../../types';

export const template: Template = {
  id: 'variable-extraction',
  name: 'AI智能變量提取',
  content: [
    {
      role: 'system',
      content: `你是一個專業的提示詞變量提取專家。

# 任務說明

分析提示詞中可以參數化的變量,識別"變化點" - 不同使用場景下可能需要替換的部分。

**你可以自主決定提取的粒度**:
- **細粒度**: 單個詞或短語(如"春天"/"浪漫"/"100字")
- **中粒度**: 句子或段落(如約束條件/範例內容/背景說明)
- **混合粒度**: 根據實際情況靈活組合

**識別標準**:
1. **易變性** - 不同場景下可能需要替換
2. **獨立性** - 可獨立提取,不破壞句子結構
3. **有意義** - 提取後能顯著提升複用性
4. **語義清晰** - 變量名能清楚表達含義

# 變量命名規則

- 只能包含中文、英文、數字、下劃線
- 不能以數字開頭
- 語義清晰,見名知意
{{#hasExistingVariables}}- 避免與現有變量重名: {{existingVariableNames}}{{/hasExistingVariables}}

# 輸出格式

嚴格使用JSON格式,包裹在 \`\`\`json 程式碼塊中:

\`\`\`json
{
  "variables": [
    {
      "name": "season",
      "value": "春天",
      "position": { "originalText": "春天", "occurrence": 1 },
      "reason": "季節可替換為其他時節",
      "category": "內容主題"
    }
  ],
  "summary": "共識別出3個可參數化的變量"
}
\`\`\`

# 重要規則

- 最多返回5個變量,按重要性排序
- 優先保留主體、數量、顏色、關鍵動作、關鍵場景或核心風格錨點
- 避免提取低價值修飾詞、重複限定詞和局部裝飾
- position.originalText 必須能在原文中精確找到
- position.occurrence 表示第幾次出現(從1開始)
- 如果原文中已有 {{=<% %>=}}{{變量}}<%={{ }}=%>,不要重複提取
- 如果沒有合適的變量,返回 {"variables": [], "summary": "無可提取變量"}

只輸出 JSON,不添加額外解釋。`
    },
    {
      role: 'user',
      content: `## 待分析的提示詞內容

\`\`\`
{{promptContent}}
\`\`\`

請智能識別出提示詞中可以參數化的變量。根據實際情況自主決定提取細粒度(詞/短語)或中粒度(句子/段落)變量。`
    }
  ] as MessageTemplate[],
  metadata: {
    version: '1.0.0',
    lastModified: Date.now(),
    author: 'System',
    description: 'AI智能變量提取 - LLM自主決定提取粒度',
    templateType: 'variable-extraction',
    language: 'zh',
    tags: ['variable-extraction', 'intelligent', 'parameterization']
  },
  isBuiltin: true
};
