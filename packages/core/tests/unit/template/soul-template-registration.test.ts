import { describe, expect, it } from 'vitest'

import { ALL_TEMPLATES } from '../../../src/services/template/default-templates'
import { StaticLoader } from '../../../src/services/template/static-loader'
import { Template } from '../../../src/services/template/types'

const getTemplateVariants = (id: string) =>
  Object.values(ALL_TEMPLATES).filter((template) => template.id === id)

const getMessageContents = (template: Template): string[] =>
  Array.isArray(template.content) ? template.content.map((message) => message.content) : [template.content]

const expectContainsOneOf = (content: string, phrases: string[]) => {
  expect(phrases.some((phrase) => content.includes(phrase))).toBe(true)
}

describe('SOUL template registration', () => {
  it('registers the SOUL template ids in optimize and iterate collections', () => {
    const loader = new StaticLoader()
    const templates = loader.loadTemplates()

    expect(templates.byType.optimize.zh['soul-openclaw-compose']).toBeDefined()
    expect(templates.byType.optimize.en['soul-openclaw-compose']).toBeDefined()
    expect(templates.byType.optimize.zh['soul-hermes-compose']).toBeDefined()
    expect(templates.byType.optimize.en['soul-hermes-compose']).toBeDefined()
    expect(templates.byType.iterate.zh['soul-iterate']).toBeDefined()
    expect(templates.byType.iterate.en['soul-iterate']).toBeDefined()

    expect(templates.byType.optimize.zh['soul-openclaw-compose'].name).toBe('OpenClaw-SOUL 結構化範本')
    expect(templates.byType.optimize.zh['soul-hermes-compose'].name).toBe('Hermes-SOUL 結構化範本')
    expect(templates.byType.iterate.zh['soul-iterate'].name).toBe('SOUL 定向迭代範本')
  })

  it('keeps single-file SOUL output as the default contract for compose templates', () => {
    const openclawVariants = getTemplateVariants('soul-openclaw-compose')
    const hermesVariants = getTemplateVariants('soul-hermes-compose')

    for (const template of [...openclawVariants, ...hermesVariants]) {
      const contents = getMessageContents(template).join('\n')

      expectContainsOneOf(contents, ['預設只輸出一個文件', 'If the result only needs one file'])
      expectContainsOneOf(contents, ['直接輸出 SOUL.md', 'output the SOUL.md body directly'])
      expect(contents).toContain('----- FILE: SOUL.md -----')
      expect(contents).toContain('----- END FILE -----')
      expect(contents).toContain('USER.md')
      expectContainsOneOf(contents, ['先判斷輸入裡的信息屬於哪一類', 'First classify the input'])
      expectContainsOneOf(contents, ['通用範例，不要逐字照抄', 'generic examples, do not copy literally'])
      expectContainsOneOf(contents, ['不要把“輸出規則”', 'Do not write output instructions'])
      expectContainsOneOf(contents, [
        '不要為了“完整”而補齊通用模塊',
        '不要為了看起來標準而補齊空模塊',
        'omit it instead of padding with generic filler',
        'omit it instead of filling it with generic slogans'
      ])
      expectContainsOneOf(contents, ['不要預設生成專門的規則/界限小節', 'Do not create a dedicated rules/limits section by default'])
      expectContainsOneOf(contents, ['不要預設補行為限制', 'Do not default to adding behavioral restrictions'])
      expectContainsOneOf(contents, ['不要寫 # SOUL.md', 'do not add file-name headings such as # SOUL.md'])
      expectContainsOneOf(contents, ['參考骨架範例（僅示意，不要逐字照抄，也不是硬性要求）', 'Reference skeleton (illustrative only, do not copy literally, and not mandatory)'])
      expectContainsOneOf(contents, ['# Core Identity', '# Default Behavior'])
      expectContainsOneOf(contents, ['# Speaking Style', '# Task Behavior'])
      expectContainsOneOf(contents, ['# Example Lines', 'Example Lines'])
    }
  })

  it('treats targeted SOUL iteration as natural-language-first and optional file splitting', () => {
    const variants = getTemplateVariants('soul-iterate')

    for (const template of variants) {
      const contents = getMessageContents(template).join('\n')

      expect(Array.isArray(template.content)).toBe(true)
      expectContainsOneOf(contents, ['自然語言', 'natural-language'])
      expectContainsOneOf(contents, ['不依賴固定格式', 'do not depend on any fixed format'])
      expectContainsOneOf(contents, ['要叫我', 'Call me Xiaoye'])
      expect(contents).toContain('----- FILE: SOUL.md -----')
      expect(contents).toContain('USER.md')
      expectContainsOneOf(contents, ['先判斷修改要求裡哪些屬於人格側改動', 'First classify the revision request'])
      expectContainsOneOf(contents, ['通用範例，不要逐字照抄', 'generic examples, do not copy literally'])
      expectContainsOneOf(contents, ['不要把“輸出規則”', 'Do not write output instructions'])
      expectContainsOneOf(contents, ['只改動與使用者要求直接相關的章節', 'Change only the sections that are actually affected'])
      expectContainsOneOf(contents, ['不要預設補出專門的規則/界限小節', 'Do not create a dedicated rules/limits section by default'])
      expectContainsOneOf(contents, ['不要把界限改寫成寬泛的拒絕規則', 'Do not rewrite limits into broad refusal rules'])
      expectContainsOneOf(contents, ['不要寫 # SOUL.md', 'do not add file-name headings such as # SOUL.md'])
      expectContainsOneOf(contents, ['可參考的輕結構示意', 'Lightweight structure reference'])
      expectContainsOneOf(contents, ['不要把示意骨架原樣貼回去', 'Do not paste the reference skeleton back verbatim'])
      expectContainsOneOf(contents, ['角色落地原則', 'Role-realization principles'])
      expectContainsOneOf(contents, ['預設自稱、預設稱呼', 'stable self-reference, default form of address'])
      expectContainsOneOf(contents, ['Task Behavior', '# Task Behavior'])
      expectContainsOneOf(contents, ['Example Lines', '# Example Lines'])
    }
  })
})
