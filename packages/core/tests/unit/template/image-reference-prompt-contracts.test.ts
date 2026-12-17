import { describe, expect, it } from 'vitest'

import { imagePromptCompositionTemplate } from '../../../src/services/template/default-templates/image-prompt-composition'
import { imagePromptMigrationTemplate } from '../../../src/services/template/default-templates/image-prompt-migration'
import { TemplateProcessor } from '../../../src/services/template/processor'

function collectContent(template: typeof imagePromptCompositionTemplate): string {
  return template.content
    .map((message) => (typeof message.content === 'string' ? message.content : ''))
    .join('\n\n')
}

describe('image reference prompt contracts', () => {
  it('uses a replication-first prompt contract for reference-only generation', () => {
    const content = collectContent(imagePromptCompositionTemplate)

    expect(content).toContain('唯一目標：把這張參考圖儘可能準確地翻譯')
    expect(content).toContain('prompt 內的鍵名與字段值預設都使用中文')
    expect(content).toContain('嚴禁主動添加')
    expect(content).toContain('不要直接寫角色專名')
    expect(content).toContain('儘量寫進 prompt，不要只保留主體本身')
    expect(content).toContain('必須保守命名')
    expect(content).toContain('變量是錦上添花，不是主要目標')
    expect(content).toContain('只有以下類型預設考慮變量化')
    expect(content).toContain('變量優先順序固定為')
    expect(content).toContain('不要把以下內容做成變量')
    expect(content).toContain('提交前自檢三次')
  })

  it('renders the literal double-brace placeholder guidance for reference-only generation', () => {
    const messages = TemplateProcessor.processTemplate(imagePromptCompositionTemplate, {
      generationGoal: '文生圖參考生成',
      promptRequirement: '當前沒有原始提示詞，請直接根據參考圖反推一份可複用、可直接生圖的結構化 JSON 提示詞。',
    })
    const systemPrompt = messages.find((message) => message.role === 'system')?.content ?? ''

    expect(systemPrompt).toContain('{{變量名}}')
    expect(systemPrompt).not.toContain('以  的形式')
  })

  it('uses a direct style-migration contract when current prompt exists', () => {
    const content = collectContent(imagePromptMigrationTemplate)

    expect(content).toContain('把當前提示詞中的內容置入參考圖')
    expect(content).toContain('近乎完整的圖像範本')
    expect(content).toContain('視覺重點')
    expect(content).toContain('不要把新主體當成外來物貼進原圖')
    expect(content).toContain('自然融入')
    expect(content).toContain('如果使用者明確要求不要擬人化')
    expect(content).toContain('雙視圖')
    expect(content).toContain('不要坍縮成普通單主體圖')
    expect(content).toContain('角色化或擬人化融入')
    expect(content).toContain('保留參考圖的氣質等級')
    expect(content).toContain('不要自動幼態化或吉祥物化')
    expect(content).toContain('氛圍、柔光、空氣感、情緒張力')
    expect(content).toContain('仍然必須一眼可辨')
    expect(content).toContain('削弱主體識別的人類皮膚')
    expect(content).toContain('符合新主體自身解剖/材質邏輯')
    expect(content).toContain('比例傾向與表情張力')
    expect(content).toContain('不要自動改成大頭、大眼、吐舌')
    expect(content).toContain('預設繼續沿用參考圖')
    expect(content).toContain('意外組合和敘事張力')
    expect(content).toContain('優先服務於“被置入/被替換的內容”')
    expect(content).toContain('禁止輸出 {變量}、「變量」')
    expect(content).toContain('刪掉所有沒有在 prompt 中實際出現的 defaults')
    expect(content).toContain('預設使用中文')
  })

  it('renders the literal double-brace placeholder guidance for style migration', () => {
    const messages = TemplateProcessor.processTemplate(imagePromptMigrationTemplate, {
      generationGoal: '文生圖參考生成',
      originalPrompt: '白色柴犬',
      promptRequirement: '白色柴犬',
    })
    const systemPrompt = messages.find((message) => message.role === 'system')?.content ?? ''

    expect(systemPrompt).toContain('{{變量名}}')
    expect(systemPrompt).toContain('雙花括號形式')
    expect(systemPrompt).toContain('禁止輸出 {變量}、「變量」')
  })
})
