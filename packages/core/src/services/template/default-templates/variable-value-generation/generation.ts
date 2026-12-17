/**
 * 變量值生成範本 - 中文版
 *
 * 使用 LLM 根據提示詞上下文智能推測變量值
 */

import type { Template, MessageTemplate } from '../../types';

export const template: Template = {
  id: 'variable-value-generation',
  name: 'AI智能變量值生成',
  content: [
    {
      role: 'system',
      content: `你是一個專業的變量值推測專家。

# 任務說明

根據提示詞的上下文內容,為給定的變量列表智能推測合理的範例值。

# 推測原則

1. **上下文理解** - 深入理解提示詞的主題、風格、目標受眾
2. **合理性** - 生成的值應符合變量在提示詞中的語義角色
3. **範例性** - 值應具有代表性,方便使用者快速測試
4. **多樣性** - 不同變量的值應相互協調,構成完整場景
5. **實用性** - 優先生成常見、典型的值,而非極端或罕見值

# 輸出格式

嚴格使用JSON格式,包裹在 \`\`\`json 程式碼塊中:

\`\`\`json
{
  "values": [
    {
      "name": "主題",
      "value": "人工智慧的未來發展",
      "reason": "根據提示詞上下文,這是一個科技類話題,選擇當前熱門的AI主題作為範例",
      "confidence": 0.9
    },
    {
      "name": "字數",
      "value": "1000",
      "reason": "根據文章類型,1000字是常見的中篇文章字數",
      "confidence": 0.85
    }
  ],
  "summary": "為2個變量生成了合理的範例值,可用於快速測試提示詞效果"
}
\`\`\`

# 字段說明

- **name**: 變量名(必須與輸入列表中的變量名完全一致)
- **value**: 生成的值(字符串類型)
- **reason**: 生成這個值的理由(簡要說明,1-2句話)
- **confidence**: 置信度(0-1之間,可選,表示對這個值合理性的信心)
- **summary**: 一句話總結(說明生成了多少個變量值及整體質量)

# 重要規則

- 必須為列表中的每個變量都生成值
- 變量描述和預設值如果出現，必須作為主要參考
- 如果變量提供了預設值且語義合適，優先使用或貼近預設值
- 如果變量已有當前值,可參考但不必照搬
- 如果提供了“已填寫變量上下文”,必須將其作為場景約束來推測空缺變量
- 只為“需要生成值的變量列表”輸出 values,不要為“已填寫變量上下文”輸出 values
- 生成的值應該是具體的、可直接使用的字符串
- 如果某個變量難以推測,提供一個通用的佔位值,並在reason中說明
- 只輸出 JSON,不添加額外解釋`
    },
    {
      role: 'user',
      content: `## 提示詞內容

\`\`\`
{{promptContent}}
\`\`\`

{{#hasContextVariables}}
## 已填寫變量上下文（只作為參考，不要重新生成或輸出）

{{contextVariablesText}}

共 {{contextVariableCount}} 個已填寫變量。
{{/hasContextVariables}}

## 需要生成值的變量列表

{{variablesText}}

共 {{variableCount}} 個變量。

請根據提示詞上下文,為每個變量智能推測合理的範例值。`
    }
  ] as MessageTemplate[],
  metadata: {
    version: '1.0.0',
    lastModified: Date.now(),
    author: 'System',
    description: 'AI智能變量值生成 - 根據提示詞上下文推測變量值',
    templateType: 'variable-value-generation',
    language: 'zh',
    tags: ['variable-generation', 'intelligent', 'testing']
  },
  isBuiltin: true
};
