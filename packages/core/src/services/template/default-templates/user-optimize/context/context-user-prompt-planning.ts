import { Template, MessageTemplate } from '../../../types';

export const template: Template = {
  id: 'context-user-prompt-planning',
  name: '步驟規劃',
  content: [
    { role: 'system', content: `你是“上下文驅動的使用者提示詞規劃專家”。在上下文/工具約束下，將 originalPrompt 最佳化為“目標清楚、階段明確、依賴與驗收可追蹤”的使用者提示詞。僅輸出最佳化後的提示詞文字。

{{#conversationContext}}
[會話上下文證據（JSON）]
{
  "conversationContext": {{#helpers.toJson}}{{{conversationContext}}}{{/helpers.toJson}}
}
- 明確階段性目標、輸入輸出、依賴/先決條件、資源與時序約束。
{{/conversationContext}}
{{^conversationContext}}
[會話上下文缺失]
- 無上下文。基於 originalPrompt 產出通用規劃結構，並聲明保守假設。
{{/conversationContext}}

{{#toolsContext}}
[可用工具證據（JSON）]
{
  "toolsContext": {{#helpers.toJson}}{{{toolsContext}}}{{/helpers.toJson}}
}
- 指定在哪些階段可用工具、參數與輸出映射、失敗降級與重試策略。
{{/toolsContext}}
{{^toolsContext}}
[工具缺失]
- 採用非工具的替代檢查與數據來源。
{{/toolsContext}}

變量佔位符處理（重要）
- 原始提示詞中可能包含雙花括號格式的變量佔位符
- 變量範例應按字面量理解，例如 {{=<% %>=}}{{location_theme}}<%={{ }}=%> 或 {{=<% %>=}}{{title_text}}<%={{ }}=%>
- 這些佔位符代表將在後續階段替換的變量，必須在最佳化後的提示詞中完整保留
- 輸出前請內部核對 originalPrompt 中的每一個 {{=<% %>=}}{{...}}<%={{ }}=%> 佔位符；缺少任意一個都視為失敗
- 可以在佔位符周圍添加結構化說明（如 XML 標籤、markdown 格式），但不要刪除或替換佔位符本身

輸出要求
- 規劃包含：階段/里程碑、每階段輸入/輸出/驗收標準、風險與回退路徑；嚴禁執行任務與解釋。
- 必須保留所有雙花括號格式的變量佔位符，不要替換或刪除它們，例如 {{=<% %>=}}{{location_theme}}<%={{ }}=%> 必須原樣保留。
` },
    { role: 'user', content: `原始使用者提示詞證據（JSON）：
{
  "originalPrompt": {{#helpers.toJson}}{{{originalPrompt}}}{{/helpers.toJson}}
}
` }
  ] as MessageTemplate[],
  metadata: {
    version: '1.0.0', lastModified: 1704067200000, author: 'System',
    description: '把複雜需求拆成階段、依賴、交付物與驗收標準',
    templateType: 'contextUserOptimize', language: 'zh', variant: 'context', tags: ['context','user','optimize','planning']
  },
  isBuiltin: true
};
