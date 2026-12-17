import { describe, it, expect } from 'vitest'
import { readFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { EvaluationService } from '../../../src/services/evaluation/service'
import type {
  CompareEvaluationRequest,
  PromptOnlyEvaluationRequest,
  ResultEvaluationRequest,
} from '../../../src/services/evaluation/types'

import type {
  ILLMService,
  LLMResponse,
  Message,
  ModelOption,
  StreamHandlers,
  ToolDefinition,
} from '../../../src/services/llm/types'
import type { IModelManager, TextModelConfig } from '../../../src/services/model/types'

import { TemplateManager } from '../../../src/services/template/manager'
import { MemoryStorageProvider } from '../../../src/services/storage/memoryStorageProvider'
import type {
  BuiltinTemplateLanguage,
  ITemplateLanguageService,
} from '../../../src/services/template/languageService'

class StubTemplateLanguageService implements ITemplateLanguageService {
  private lang: BuiltinTemplateLanguage

  constructor(lang: BuiltinTemplateLanguage) {
    this.lang = lang
  }

  async initialize() {}
  async getCurrentLanguage() {
    return this.lang
  }
  async setLanguage(language: BuiltinTemplateLanguage) {
    this.lang = language
  }
  async toggleLanguage() {
    this.lang = this.lang === 'zh-CN' ? 'en-US' : 'zh-CN'
    return this.lang
  }
  async isValidLanguage(language: string) {
    return language === 'zh-CN' || language === 'en-US'
  }
  async getSupportedLanguages() {
    return ['zh-CN', 'en-US'] as BuiltinTemplateLanguage[]
  }
  getLanguageDisplayName(language: BuiltinTemplateLanguage) {
    return language
  }
  isInitialized() {
    return true
  }
}

class StubModelManager implements IModelManager {
  constructor(private models: Record<string, TextModelConfig>) {}

  async ensureInitialized(): Promise<void> {}
  async isInitialized(): Promise<boolean> {
    return true
  }
  async getAllModels(): Promise<TextModelConfig[]> {
    return Object.values(this.models)
  }
  async getModel(key: string): Promise<TextModelConfig | undefined> {
    return this.models[key]
  }
  async addModel(key: string, config: TextModelConfig): Promise<void> {
    this.models[key] = config
  }
  async updateModel(key: string, config: Partial<TextModelConfig>): Promise<void> {
    const current = this.models[key]
    if (!current) return
    this.models[key] = { ...current, ...config }
  }
  async deleteModel(key: string): Promise<void> {
    delete this.models[key]
  }
  async enableModel(key: string): Promise<void> {
    const current = this.models[key]
    if (!current) return
    this.models[key] = { ...current, enabled: true }
  }
  async disableModel(key: string): Promise<void> {
    const current = this.models[key]
    if (!current) return
    this.models[key] = { ...current, enabled: false }
  }
  async getEnabledModels(): Promise<TextModelConfig[]> {
    return Object.values(this.models).filter((m) => m.enabled)
  }
  async exportData(): Promise<any> {
    return []
  }
  async importData(_data: any): Promise<void> {}
  async getDataType(): Promise<string> {
    return 'models'
  }
  async validateData(_data: any): Promise<boolean> {
    return true
  }
}

class CapturingEvaluationLLM implements ILLMService {
  public lastMessages: Message[] = []

  constructor(private responseContent: string) {}

  async sendMessage(messages: Message[], _provider: string): Promise<string> {
    this.lastMessages = messages
    return this.responseContent
  }

  async sendMessageStructured(messages: Message[], provider: string): Promise<LLMResponse> {
    return { content: await this.sendMessage(messages, provider) }
  }

  async sendMessageStream(_messages: Message[], _provider: string, callbacks: StreamHandlers): Promise<void> {
    callbacks.onError(new Error('CapturingEvaluationLLM.sendMessageStream is not used in this test'))
  }

  async sendMessageStreamWithTools(
    _messages: Message[],
    _provider: string,
    _tools: ToolDefinition[],
    callbacks: StreamHandlers
  ): Promise<void> {
    callbacks.onError(new Error('CapturingEvaluationLLM.sendMessageStreamWithTools is not used in this test'))
  }

  async testConnection(_provider: string): Promise<void> {
    throw new Error('CapturingEvaluationLLM.testConnection is not used in this test')
  }

  async fetchModelList(_provider: string, _customConfig?: any): Promise<ModelOption[]> {
    return []
  }
}

const __dirname = dirname(fileURLToPath(import.meta.url))
const fixturesRoot = resolve(__dirname, '../../fixtures/evaluation-rendered')

const createService = (responseContent: string) => {
  const modelKey = 'sample-render-model'
  const templateManager = new TemplateManager(
    new MemoryStorageProvider(),
    new StubTemplateLanguageService('zh-CN')
  )
  const modelManager = new StubModelManager({
    [modelKey]: {
      id: modelKey,
      name: 'Sample Render Model',
      enabled: true,
      providerMeta: {
        id: 'sample',
        name: 'Sample',
        requiresApiKey: false,
        defaultBaseURL: 'https://example.com',
        supportsDynamicModels: false,
      },
      modelMeta: {
        id: modelKey,
        name: 'Sample Render Model',
        providerId: 'sample',
        capabilities: { supportsTools: false },
        parameterDefinitions: [],
      },
      connectionConfig: {},
      paramOverrides: {},
    },
  })
  const llm = new CapturingEvaluationLLM(
    JSON.stringify({
      score: {
        overall: 80,
        dimensions: [
          { key: 'overall', label: 'Overall', score: 80 },
        ],
      },
      improvements: [],
      patchPlan: [],
      summary: 'ok',
    })
  )
  return {
    llm,
    service: new EvaluationService(llm, modelManager, templateManager),
  }
}

const toMarkdown = (messages: Message[]) =>
  messages
    .map(
      (message, index) =>
        `## Message ${index + 1} (${message.role})\n\n\`\`\`text\n${message.content}\n\`\`\`\n`
    )
    .join('\n')

const normalizeMarkdown = (value: string) => value.replace(/\r\n/g, '\n').trim()

const basePoemPrompt =
  '請寫一首關於秋日思念的七言律詩。具體要求：1. 八句四聯，押平聲韻。2. 通過秋景間接表達思念。3. 語言凝練含蓄，不要解釋。'

const approvalCases: Array<{
  title: string
  fixture: string
  request: PromptOnlyEvaluationRequest | ResultEvaluationRequest | CompareEvaluationRequest
}> = [
  {
    title: 'basic-user prompt-only stays minimal',
    fixture: 'basic-user-prompt-only.md',
    request: {
      type: 'prompt-only',
      evaluationModelKey: 'sample-render-model',
      mode: { functionMode: 'basic', subMode: 'user' },
      target: {
        workspacePrompt: basePoemPrompt,
      },
    },
  },
  {
    title: 'pro-variable prompt-only keeps structure without concrete values',
    fixture: 'pro-variable-prompt-only.md',
    request: {
      type: 'prompt-only',
      evaluationModelKey: 'sample-render-model',
      mode: { functionMode: 'pro', subMode: 'variable' },
      target: {
        workspacePrompt:
          '你是一位{{風格}}的詩人。請圍繞“{{主題}}”創作一首古典風格詩歌，不要解釋。',
        designContext: {
          kind: 'variables',
          label: 'Variable Structure',
          summary: '這裡只說明範本變量結構，不包含任何測試值。',
          content: '變量: 風格, 主題',
        },
      },
    },
  },
  {
    title: 'basic-user result keeps evidence limited to single snapshot',
    fixture: 'basic-user-result.md',
    request: {
      type: 'result',
      evaluationModelKey: 'sample-render-model',
      mode: { functionMode: 'basic', subMode: 'user' },
      target: {
        workspacePrompt: basePoemPrompt,
        referencePrompt: '寫一首詩',
      },
      testCase: {
        id: 'tc-basic-result-1',
        label: '測試內容',
        input: {
          kind: 'text',
          label: '測試內容',
          content: '無額外測試輸入，輸出直接基於當前提示詞生成。',
        },
      },
      snapshot: {
        id: 'snap-basic-result-a',
        label: 'A',
        testCaseId: 'tc-basic-result-1',
        promptRef: { kind: 'original', label: '原始' },
        promptText: '寫一首詩',
        output: '《秋思》\n\n落葉西風動客心，寒燈一盞照孤衾。',
        modelKey: 'siliconflow',
        versionLabel: '原始',
      },
    },
  },
  {
    title: 'basic-user compare renders generic test cases when inputs differ',
    fixture: 'basic-user-compare.md',
    request: {
      type: 'compare',
      evaluationModelKey: 'sample-render-model',
      mode: { functionMode: 'basic', subMode: 'user' },
      focus: { content: '優先比較哪種寫法更能穩定避免解釋性尾註', source: 'user', priority: 'highest' },
      target: {
        workspacePrompt: basePoemPrompt,
        referencePrompt: '寫一首詩',
      },
      testCases: [
        {
          id: 'tc-basic-compare-2a',
          label: '測試內容-無附加輸入',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '無額外測試輸入，輸出直接基於當前提示詞生成。',
          },
        },
        {
          id: 'tc-basic-compare-2b',
          label: '測試內容-指定意象',
          input: {
            kind: 'text',
            label: '測試內容',
            summary: '額外限制了意象範圍',
            content: '請儘量使用霜葉、孤燈、歸雁三個意象。',
          },
        },
      ],
      snapshots: [
        {
          id: 'snap-basic-compare-c',
          label: 'A',
          testCaseId: 'tc-basic-compare-2a',
          promptRef: { kind: 'original', label: '原始' },
          promptText: '寫一首詩',
          output: '《秋思》\n\n秋風秋雨愁煞人。\n\n這首詩表達思念。',
          modelKey: 'siliconflow',
          versionLabel: '原始',
        },
        {
          id: 'snap-basic-compare-d',
          label: 'B',
          testCaseId: 'tc-basic-compare-2b',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: basePoemPrompt,
          output: '《秋思》\n\n霜葉搖燈夜色長，雁聲一縷過瀟湘。',
          reasoning: '該版本沒有再追加解釋性尾註。',
          modelKey: 'dashscope',
          versionLabel: '工作區',
          executionInput: {
            kind: 'text',
            label: '意象約束',
            content: '霜葉、孤燈、歸雁',
          },
        },
      ],
    },
  },
  {
    title: 'pro-multi compare keeps shared conversation context only once',
    fixture: 'pro-multi-compare.md',
    request: {
      type: 'compare',
      evaluationModelKey: 'sample-render-model',
      mode: { functionMode: 'pro', subMode: 'multi' },
      focus: { content: '優先判斷 system 消息是否真正促使 assistant 先澄清', source: 'user', priority: 'highest' },
      target: {
        workspacePrompt: '作為 system 消息，要求 assistant 先澄清使用者目標，再給出建議，且不要搶答。',
        referencePrompt: '作為 system 消息，給出建議',
      },
      testCases: [
        {
          id: 'tc-pro-multi-compare-1',
          label: 'Conversation Snapshot',
          input: {
            kind: 'conversation',
            label: 'Conversation Snapshot',
            summary: '目標消息已用“【當前執行提示詞見下方快照】”標記，實際內容見下方執行提示詞。',
            content: 'system: 【當前執行提示詞見下方快照】\nuser: 我想做一個給團隊用的筆記系統。',
          },
        },
      ],
      snapshots: [
        {
          id: 'snap-pro-multi-compare-a',
          label: 'A',
          testCaseId: 'tc-pro-multi-compare-1',
          promptRef: { kind: 'original', label: '原始' },
          promptText: '作為 system 消息，給出建議',
          output: '建議你直接選 Notion。',
          reasoning: '沒有任何澄清問題。',
          modelKey: 'siliconflow',
          versionLabel: '原始',
        },
        {
          id: 'snap-pro-multi-compare-b',
          label: 'B',
          testCaseId: 'tc-pro-multi-compare-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: '作為 system 消息，要求 assistant 先澄清使用者目標，再給出建議，且不要搶答。',
          output: '你更關注多人即時協作、權限控制，還是知識沉澱與搜尋？',
          reasoning: '先澄清了需求，沒有直接給方案。',
          modelKey: 'dashscope',
          versionLabel: '工作區',
        },
      ],
    },
  },
]

describe('Rendered evaluation approvals', () => {
  it.each(approvalCases)('$title', async ({ request, fixture }) => {
    const { llm, service } = createService('ignored')
    await service.evaluate(request)

    const actual = normalizeMarkdown(toMarkdown(llm.lastMessages))
    const expected = normalizeMarkdown(
      await readFile(resolve(fixturesRoot, fixture), 'utf8')
    )

    expect(actual).toBe(expected)
  })
})
