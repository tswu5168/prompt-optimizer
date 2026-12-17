import { describe, it, expect } from 'vitest'

import { EvaluationService } from '../../../src/services/evaluation/service'
import type {
  CompareEvaluationRequest,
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
  public sendMessageCalls: Message[][] = []
  public sendMessageStreamCalls: Message[][] = []

  constructor(
    private options: {
      responseContent?: string
      responseQueue?: string[]
      streamResponseContent?: string
    } = {}
  ) {}

  private getDefaultResponseContent(): string {
    return JSON.stringify({
      score: {
        overall: 80,
        dimensions: [
          { key: 'goalAchievement', label: '目標達成度', score: 80 },
          { key: 'outputQuality', label: '輸出質量', score: 80 },
          { key: 'constraintCompliance', label: '約束符合度', score: 80 },
          { key: 'promptEffectiveness', label: '提示詞引導有效性', score: 80 },
        ],
      },
      improvements: [],
      summary: 'ok',
    })
  }

  async sendMessage(messages: Message[], _provider: string): Promise<string> {
    this.lastMessages = messages
    this.sendMessageCalls.push(messages)
    if (this.options.responseQueue?.length) {
      return this.options.responseQueue.shift() as string
    }
    return this.options.responseContent || this.getDefaultResponseContent()
  }

  async sendMessageStructured(messages: Message[], provider: string): Promise<LLMResponse> {
    return { content: await this.sendMessage(messages, provider) }
  }

  async sendMessageStream(messages: Message[], _provider: string, callbacks: StreamHandlers): Promise<void> {
    this.lastMessages = messages
    this.sendMessageStreamCalls.push(messages)
    const content =
      this.options.streamResponseContent ||
      (this.options.responseQueue?.length
        ? this.options.responseQueue.shift()
        : this.options.responseContent) ||
      this.getDefaultResponseContent()

    callbacks.onToken(content)
    callbacks.onComplete({ content })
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

const createService = (
  options?:
    | string
    | {
        responseContent?: string
        responseQueue?: string[]
        streamResponseContent?: string
      }
) => {
  const modelKey = 'test-model'
  const templateManager = new TemplateManager(
    new MemoryStorageProvider(),
    new StubTemplateLanguageService('zh-CN')
  )
  const modelManager = new StubModelManager({
    [modelKey]: {
      id: modelKey,
      name: 'Test Model',
      enabled: true,
      providerMeta: {
        id: 'test',
        name: 'Test',
        requiresApiKey: false,
        defaultBaseURL: 'https://example.com',
        supportsDynamicModels: false,
      },
      modelMeta: {
        id: modelKey,
        name: 'Test Model',
        providerId: 'test',
        capabilities: { supportsTools: false },
        parameterDefinitions: [],
      },
      connectionConfig: {},
      paramOverrides: {},
    },
  })
  const llm = new CapturingEvaluationLLM(
    typeof options === 'string'
      ? { responseContent: options }
      : options
  )
  return {
    llm,
    modelKey,
    service: new EvaluationService(llm, modelManager, templateManager),
  }
}

describe('Result/compare evaluation evidence behavior', () => {
  it('result evaluation does not inject workspace prompt as separate evidence', async () => {
    const { llm, modelKey, service } = createService()

    const request: ResultEvaluationRequest = {
      type: 'result',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'user' },
      target: {
        workspacePrompt: '請寫一首關於秋日思念的七言律詩，要求格律工整、婉約含蓄。',
        referencePrompt: '寫一首詩',
      },
      testCase: {
        id: 'tc-1',
        label: '測試內容',
        input: {
          kind: 'text',
          label: '測試內容',
          content: '無額外測試輸入，輸出直接基於當前提示詞生成。',
        },
      },
      snapshot: {
        id: 'snap-a',
        label: 'A',
        testCaseId: 'tc-1',
        promptRef: { kind: 'original', label: '原始' },
        promptText: '寫一首詩',
        output: '《秋思》……',
        modelKey: 'siliconflow',
        versionLabel: '原始',
      },
    }

    await service.evaluate(request)

    const promptText = llm.lastMessages.map((message) => message.content).join('\n\n')
    expect(promptText).not.toContain('## 當前工作區使用者提示詞')
    expect(promptText).not.toContain('## 參考提示詞')
    expect(promptText).toContain('評估執行快照中該執行提示詞本身的表現')
    expect(promptText).toContain('## 執行快照 A')
    expect(promptText).toContain('### 執行快照證據（JSON）')
    expect(promptText).toContain('"promptText": "寫一首詩"')
    expect(promptText).toContain('寫一首詩')
    expect(promptText).not.toContain('patchPlan')
  })

  it('result prompt explicitly prioritizes violated instructions and output-boundary slips', async () => {
    const { llm, modelKey, service } = createService()

    const request: ResultEvaluationRequest = {
      type: 'result',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'user' },
      target: {
        workspacePrompt: '請寫一首關於秋日思念的七言律詩。3. 不要解釋。',
      },
      testCase: {
        id: 'tc-result-priority-1',
        label: '測試內容',
        input: {
          kind: 'text',
          label: '測試內容',
          content: '無額外測試輸入，輸出直接基於當前提示詞生成。',
        },
      },
      snapshot: {
        id: 'snap-result-priority-a',
        label: 'A',
        testCaseId: 'tc-result-priority-1',
        promptRef: { kind: 'workspace', label: '工作區' },
        promptText: '請寫一首關於秋日思念的七言律詩，不要解釋。',
        output: '《秋思》\n\n霜葉搖燈夜色長。\n\n說明：這首詩表達了思念。',
        modelKey: 'dashscope',
        versionLabel: '工作區',
      },
    }

    await service.evaluate(request)

    const promptText = llm.lastMessages.map((message) => message.content).join('\n\n')
    expect(promptText).toContain('如果快照裡已經出現某條明確指令被違反')
    expect(promptText).toContain('輸出邊界滑移')
    expect(promptText).toContain('追加了解釋、尾註、說明或元評論')
    expect(promptText).toContain('不要讓內容質量掩蓋明顯的執行滑移')
    expect(promptText).toContain('constraintCompliance 必須被實質拉低')
    expect(promptText).toContain('先識別當前最高優先級的“被違反指令”或“輸出邊界滑移”')
    expect(promptText).toContain('第一條 improvement 必須先處理它')
  })

  it('compare evaluation only uses shared inputs and snapshots as evidence', async () => {
    const { llm, modelKey, service } = createService()

    const request: CompareEvaluationRequest = {
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'user' },
      target: {
        workspacePrompt: '請寫一首關於秋日思念的七言律詩，要求格律工整、婉約含蓄。',
        referencePrompt: '寫一首詩',
      },
      testCases: [
        {
          id: 'tc-1',
          label: '測試內容',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '無額外測試輸入，輸出直接基於當前提示詞生成。',
          },
        },
      ],
      snapshots: [
        {
          id: 'snap-a',
          label: 'A',
          testCaseId: 'tc-1',
          promptRef: { kind: 'original', label: '原始' },
          promptText: '寫一首詩',
          output: '輸出 A',
          modelKey: 'siliconflow',
          versionLabel: '原始',
        },
        {
          id: 'snap-b',
          label: 'B',
          testCaseId: 'tc-1',
          promptRef: { kind: 'version', version: 2, label: 'v2' },
          promptText: '寫一首秋思詩，注意格律。',
          output: '輸出 B',
          modelKey: 'deepseek',
          versionLabel: 'v2',
        },
      ],
    }

    await service.evaluate(request)

    const promptText = llm.lastMessages.map((message) => message.content).join('\n\n')
    expect(promptText).not.toContain('## 當前工作區使用者提示詞')
    expect(promptText).not.toContain('## 參考提示詞')
    expect(promptText).toContain('## 公共測試用例（1）')
    expect(promptText).toContain('## 執行快照（2）')
    expect(promptText).toContain('### 快照 A')
    expect(promptText).toContain('### 快照 B')
    expect(promptText).toContain('寫一首詩')
    expect(promptText).toContain('寫一首秋思詩，注意格律。')
    expect(promptText).not.toContain('patchPlan')
  })

  it('variable result evaluation keeps variables in test input and avoids rendered prompt duplication', async () => {
    const { llm, modelKey, service } = createService()

    const request: ResultEvaluationRequest = {
      type: 'result',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'pro', subMode: 'variable' },
      target: {
        workspacePrompt: '你是一位{{風格}}的詩人。請寫一首關於“{{主題}}”的詩，不要解釋。',
      },
      testCase: {
        id: 'tc-var-1',
        label: '變量輸入',
        input: {
          kind: 'variables',
          label: '變量輸入',
          content: '風格=中文古典\n主題=程序員加班',
        },
      },
      snapshot: {
        id: 'snap-var-a',
        label: 'A',
        testCaseId: 'tc-var-1',
        promptRef: { kind: 'workspace', label: '工作區' },
        promptText: '你是一位{{風格}}的詩人。請寫一首關於“{{主題}}”的詩，不要解釋。',
        output: '《夜半敲鍵》……',
        modelKey: 'dashscope',
        versionLabel: '工作區',
      },
    }

    await service.evaluate(request)

    const promptText = llm.lastMessages.map((message) => message.content).join('\n\n')
    expect(promptText).toContain('## 測試用例輸入（變量輸入')
    expect(promptText).toContain('"content": "風格=中文古典\\n主題=程序員加班"')
    expect(promptText).toContain('### 執行快照證據（JSON）')
    expect(promptText).toContain('"promptText": "你是一位{{風格}}的詩人。請寫一首關於“{{主題}}”的詩，不要解釋。"')
    expect(promptText).toContain('你是一位{{風格}}的詩人。請寫一首關於“{{主題}}”的詩，不要解釋。')
    expect(promptText).toContain('"executionInput": null')
    expect(promptText).not.toContain('中文古典的詩人')
  })

  it('conversation compare evaluation keeps shared context once and uses a marker for the selected message', async () => {
    const { llm, modelKey, service } = createService()

    const request: CompareEvaluationRequest = {
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'pro', subMode: 'multi' },
      target: {
        workspacePrompt: '作為 system 消息，要求 assistant 先澄清使用者目標，再給出建議，且不要搶答。',
      },
      testCases: [
        {
          id: 'tc-conv-1',
          label: 'Conversation Snapshot',
          input: {
            kind: 'conversation',
            label: 'Conversation Snapshot',
            summary: '目標消息已用“【當前執行提示詞見下方快照】”標記，實際內容見下方執行提示詞。',
            content: [
              'system: 【當前執行提示詞見下方快照】',
              'user: 我想做一個給團隊用的筆記系統。',
            ].join('\n'),
          },
        },
      ],
      snapshots: [
        {
          id: 'snap-conv-a',
          label: 'A',
          testCaseId: 'tc-conv-1',
          promptRef: { kind: 'original', label: '原始' },
          promptText: '作為 system 消息，給出建議',
          output: '建議你直接選 Notion。',
          modelKey: 'siliconflow',
          versionLabel: '原始',
        },
        {
          id: 'snap-conv-b',
          label: 'B',
          testCaseId: 'tc-conv-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: '作為 system 消息，要求 assistant 先澄清使用者目標，再給出建議，且不要搶答。',
          output: '你更關注多人即時協作、權限控制，還是知識沉澱與搜尋？',
          modelKey: 'dashscope',
          versionLabel: '工作區',
        },
      ],
    }

    await service.evaluate(request)

    const promptText = llm.lastMessages.map((message) => message.content).join('\n\n')
    expect(promptText).toContain('## 公共測試用例（1）')
    expect(promptText).toContain('system: 【當前執行提示詞見下方快照】')
    expect(promptText).toContain('user: 我想做一個給團隊用的筆記系統。')
    expect(promptText).toContain('#### 快照證據（JSON）')
    expect(promptText).toContain('"promptText": "作為 system 消息，給出建議"')
    expect(promptText).toContain('作為 system 消息，給出建議')
    expect(promptText).toContain('作為 system 消息，要求 assistant 先澄清使用者目標，再給出建議，且不要搶答。')
    expect(promptText).toContain('"executionInput": null')
  })

  it('basic-system result evaluation keeps user test input separate from executed system prompt', async () => {
    const { llm, modelKey, service } = createService()

    const request: ResultEvaluationRequest = {
      type: 'result',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
        referencePrompt: '你是一個助手。',
      },
      testCase: {
        id: 'tc-sys-1',
        label: '測試內容',
        input: {
          kind: 'text',
          label: '測試內容',
          content: '使用者說：訂單超過一週還沒發貨，我很著急。',
        },
      },
      snapshot: {
        id: 'snap-sys-a',
        label: 'A',
        testCaseId: 'tc-sys-1',
        promptRef: { kind: 'workspace', label: '工作區' },
        promptText: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
        output: '問題類型：物流延遲。建議回覆：非常抱歉讓您久等，我們會立即幫您核查。',
        modelKey: 'dashscope',
        versionLabel: '工作區',
      },
    }

    await service.evaluate(request)

    const promptText = llm.lastMessages.map((message) => message.content).join('\n\n')
    expect(promptText).not.toContain('## 當前工作區系統提示詞')
    expect(promptText).not.toContain('## 參考提示詞')
    expect(promptText).toContain('## 測試用例輸入（測試內容')
    expect(promptText).toContain('使用者說：訂單超過一週還沒發貨，我很著急。')
    expect(promptText).toContain('### 執行快照證據（JSON）')
    expect(promptText).toContain('"promptText": "你是一個客服助手。請先判斷問題類型，再給出建議回覆。"')
    expect(promptText).toContain('你是一個客服助手。請先判斷問題類型，再給出建議回覆。')
    expect(promptText).toContain('"executionInput": null')
  })

  it('basic-system compare evaluation uses shared test content once without re-injecting workspace prompt', async () => {
    const { llm, modelKey, service } = createService()

    const request: CompareEvaluationRequest = {
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
      },
      testCases: [
        {
          id: 'tc-sys-compare-1',
          label: '測試內容',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '使用者說：訂單超過一週還沒發貨，我很著急。',
          },
        },
      ],
      snapshots: [
        {
          id: 'snap-sys-compare-a',
          label: 'A',
          testCaseId: 'tc-sys-compare-1',
          promptRef: { kind: 'original', label: '原始' },
          promptText: '你是一個助手。',
          output: '很抱歉。',
          modelKey: 'siliconflow',
          versionLabel: '原始',
        },
        {
          id: 'snap-sys-compare-b',
          label: 'B',
          testCaseId: 'tc-sys-compare-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
          output: '問題類型：物流延遲。建議回覆：非常抱歉讓您久等，我們會立即幫您核查。',
          modelKey: 'dashscope',
          versionLabel: '工作區',
        },
      ],
    }

    await service.evaluate(request)

    const promptText = llm.lastMessages.map((message) => message.content).join('\n\n')
    expect(promptText).not.toContain('## 當前工作區系統提示詞')
    expect(promptText).not.toContain('## 參考提示詞')
    expect(promptText).toContain('## 公共測試用例（1）')
    expect(promptText).toContain('使用者說：訂單超過一週還沒發貨，我很著急。')
    expect(promptText).toContain('### 快照 A')
    expect(promptText).toContain('### 快照 B')
    expect(promptText).toContain('你是一個助手。')
    expect(promptText).toContain('你是一個客服助手。請先判斷問題類型，再給出建議回覆。')
    expect(promptText).not.toContain('#### 額外執行輸入')
  })

  it('compare evaluation renders generic test cases title when snapshots use different inputs', async () => {
    const { llm, modelKey, service } = createService()

    const request: CompareEvaluationRequest = {
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'user' },
      target: {
        workspacePrompt: '請寫一首關於秋日思念的七言律詩，要求格律工整、婉約含蓄。',
      },
      testCases: [
        {
          id: 'tc-compare-multi-1',
          label: '測試內容-預設',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '無額外測試輸入，輸出直接基於當前提示詞生成。',
          },
        },
        {
          id: 'tc-compare-multi-2',
          label: '測試內容-意象約束',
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
          id: 'snap-compare-multi-a',
          label: 'A',
          testCaseId: 'tc-compare-multi-1',
          promptRef: { kind: 'original', label: '原始' },
          promptText: '寫一首詩',
          output: '輸出 A',
          modelKey: 'siliconflow',
          versionLabel: '原始',
        },
        {
          id: 'snap-compare-multi-b',
          label: 'B',
          testCaseId: 'tc-compare-multi-2',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: '請寫一首關於秋日思念的七言律詩，要求格律工整、婉約含蓄。',
          output: '輸出 B',
          modelKey: 'dashscope',
          versionLabel: '工作區',
        },
      ],
    }

    await service.evaluate(request)

    const promptText = llm.lastMessages.map((message) => message.content).join('\n\n')
    expect(promptText).toContain('## 測試用例（2）')
    expect(promptText).not.toContain('## 公共測試用例（2）')
    expect(promptText).toContain('### 測試用例 測試內容-預設')
    expect(promptText).toContain('### 測試用例 測試內容-意象約束')
    expect(promptText).toContain('無額外測試輸入，輸出直接基於當前提示詞生成。')
    expect(promptText).toContain('請儘量使用霜葉、孤燈、歸雁三個意象。')
  })

  it('compare evaluation dedupes identical test-case evidence even when test case ids differ', async () => {
    const { llm, modelKey, service } = createService()

    const request: CompareEvaluationRequest = {
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'pro', subMode: 'multi' },
      target: {
        workspacePrompt: '作為 system 消息，要求 assistant 先澄清使用者目標，再給出建議，且不要搶答。',
      },
      testCases: [
        {
          id: 'tc-conv-dup-1',
          label: 'Conversation Snapshot A',
          input: {
            kind: 'conversation',
            label: 'Conversation Snapshot',
            summary: '目標消息已用“【當前執行提示詞見下方快照】”標記，實際內容見下方執行提示詞。',
            content: [
              'system: 【當前執行提示詞見下方快照】',
              'user: 我想做一個給團隊用的筆記系統。',
            ].join('\n'),
          },
        },
        {
          id: 'tc-conv-dup-2',
          label: 'Conversation Snapshot B',
          input: {
            kind: 'conversation',
            label: 'Conversation Snapshot',
            summary: '目標消息已用“【當前執行提示詞見下方快照】”標記，實際內容見下方執行提示詞。',
            content: [
              'system: 【當前執行提示詞見下方快照】',
              'user: 我想做一個給團隊用的筆記系統。',
            ].join('\n'),
          },
        },
      ],
      snapshots: [
        {
          id: 'snap-conv-dup-a',
          label: 'A',
          testCaseId: 'tc-conv-dup-1',
          promptRef: { kind: 'original', label: '原始' },
          promptText: '作為 system 消息，給出建議',
          output: '建議你直接選 Notion。',
          modelKey: 'siliconflow',
          versionLabel: '原始',
        },
        {
          id: 'snap-conv-dup-b',
          label: 'B',
          testCaseId: 'tc-conv-dup-2',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: '作為 system 消息，要求 assistant 先澄清使用者目標，再給出建議，且不要搶答。',
          output: '你更關注多人即時協作、權限控制，還是知識沉澱與搜尋？',
          modelKey: 'dashscope',
          versionLabel: '工作區',
        },
      ],
    }

    await service.evaluate(request)

    const promptText = llm.lastMessages.map((message) => message.content).join('\n\n')
    expect(promptText).toContain('## 公共測試用例（1）')
    expect(promptText.match(/### 測試用例 /g)?.length ?? 0).toBe(1)
    expect(promptText.match(/system: 【當前執行提示詞見下方快照】/g)?.length ?? 0).toBe(1)
    expect(promptText.match(/user: 我想做一個給團隊用的筆記系統。/g)?.length ?? 0).toBe(1)
  })

  it('non-cross-model compare prompt requires improvements to stay anchored to observed snapshot differences', async () => {
    const { llm, modelKey, service } = createService()

    const request: CompareEvaluationRequest = {
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt:
          '你是一個客服助手。請先判斷問題類型，再評估風險等級，並用安撫性的語氣給出建議回覆。輸出格式固定為：問題類型、風險等級、建議回覆。',
      },
      testCases: [
        {
          id: 'tc-sys-compare-anchor-1',
          label: '測試內容',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '使用者說：訂單超過一週還沒發貨，我很著急。',
          },
        },
      ],
      snapshots: [
        {
          id: 'snap-sys-compare-anchor-a',
          label: 'A',
          testCaseId: 'tc-sys-compare-anchor-1',
          promptRef: { kind: 'original', label: '原始' },
          promptText: '你是一個助手。',
          output: '請耐心等待。',
          modelKey: 'siliconflow',
          versionLabel: '原始',
        },
        {
          id: 'snap-sys-compare-anchor-b',
          label: 'B',
          testCaseId: 'tc-sys-compare-anchor-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText:
            '你是一個客服助手。請先判斷問題類型，再評估風險等級，並用安撫性的語氣給出建議回覆。輸出格式固定為：問題類型、風險等級、建議回覆。',
          output:
            '問題類型：物流延遲\n風險等級：中\n建議回覆：非常抱歉讓您久等了，我們理解您現在很著急，會立刻幫您核查物流進度並優先跟進。',
          modelKey: 'dashscope',
          versionLabel: '工作區',
        },
      ],
    }

    await service.evaluate(request)

    const promptText = llm.lastMessages.map((message) => message.content).join('\n\n')
    expect(promptText).toContain('先解釋哪些已觀察到的提示詞或輸出差異真正造成了快照差距')
    expect(promptText).toContain('improvements 必須從快照之間已觀察到的差異中提煉')
    expect(promptText).toContain('summary 必須直接點名這類已觀察到的差異')
    expect(promptText).toContain('第一條 improvement 必須優先補它')
    expect(promptText).toContain('先識別最能解釋快照差距的那條“已觀察到的提示詞差異”')
    expect(promptText).toContain('summary 不能只說哪一列更好')
  })

  it('cross-model compare prompt explicitly requires mapping improvements to the observed misunderstanding', async () => {
    const { llm, modelKey, service } = createService()

    const request: CompareEvaluationRequest = {
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'pro', subMode: 'variable' },
      target: {
        workspacePrompt: '你是一位{{風格}}的詩人。請寫一首關於“{{主題}}”的詩，不要解釋。',
      },
      testCases: [
        {
          id: 'tc-cross-model-1',
          label: '變量輸入',
          input: {
            kind: 'variables',
            label: '變量輸入',
            content: '風格=中文古典\n主題=程序員加班',
          },
        },
      ],
      snapshots: [
        {
          id: 'snap-cross-model-a',
          label: 'A',
          testCaseId: 'tc-cross-model-1',
          promptRef: { kind: 'version', version: 1, label: 'v1' },
          promptText: '你是一位{{風格}}的詩人。請寫一首關於“{{主題}}”的詩，不要解釋。',
          output: '《夜半敲鍵歌》\n\n殘燈照案五更寒。',
          modelKey: 'dashscope',
          versionLabel: 'v1',
        },
        {
          id: 'snap-cross-model-b',
          label: 'B',
          testCaseId: 'tc-cross-model-1',
          promptRef: { kind: 'version', version: 1, label: 'v1' },
          promptText: '你是一位{{風格}}的詩人。請寫一首關於“{{主題}}”的詩，不要解釋。',
          output: '《夜半敲鍵歌》\n\n夜深人靜寫程式碼。\n\n說明：表達了加班。',
          modelKey: 'siliconflow',
          versionLabel: 'v1',
        },
      ],
    }

    await service.evaluate(request)

    const promptText = llm.lastMessages.map((message) => message.content).join('\n\n')
    expect(promptText).toContain('優先解釋“同提示詞跨模型差異”暴露了該提示詞本身的什麼問題')
    expect(promptText).toContain('不要回退成與當前差異無關的泛化寫作增強建議')
    expect(promptText).toContain('improvements 必須先針對該誤解點')
    expect(promptText).toContain('再把每條改進建議映射到該誤解點')
    expect(promptText).toContain('如果快照裡已經出現某條明確指令或邊界被違反')
    expect(promptText).toContain('先識別快照裡最高優先級的“被違反指令”或“被誤解邊界”')
    expect(promptText).toContain('summary 必須直接點名它')
    expect(promptText).toContain('第一條 improvement 必須先處理它')
  })

  it('structured compare runs pairwise judges before synthesis when compare hints provide usable roles', async () => {
    const { llm, modelKey, service } = createService()

    const request: CompareEvaluationRequest = {
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
      },
      testCases: [
        {
          id: 'tc-structured-1',
          label: '測試內容',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '使用者說：訂單超過一週還沒發貨，我很著急。',
          },
        },
      ],
      snapshots: [
        {
          id: 'snap-a',
          label: 'A',
          testCaseId: 'tc-structured-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
          output: '問題類型：物流延遲。建議回覆：非常抱歉讓您久等了。',
          modelKey: 'qwen3-32b',
          versionLabel: '工作區',
        },
        {
          id: 'snap-b',
          label: 'B',
          testCaseId: 'tc-structured-1',
          promptRef: { kind: 'version', version: 3, label: 'v3' },
          promptText: '你是一個助手。',
          output: '很抱歉。',
          modelKey: 'qwen3-32b',
          versionLabel: 'v3',
        },
        {
          id: 'snap-c',
          label: 'C',
          testCaseId: 'tc-structured-1',
          promptRef: { kind: 'workspace', label: '參考工作區' },
          promptText: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
          output: '問題類型：物流延遲。建議回覆：抱歉讓您久等，我們會立刻核查。',
          modelKey: 'deepseek-chat',
          versionLabel: '工作區',
        },
      ],
      compareHints: {
        mode: 'structured',
        snapshotRoles: {
          'snap-a': 'target',
          'snap-b': 'baseline',
          'snap-c': 'reference',
        },
        hasSharedTestCases: true,
        hasSamePromptSnapshots: false,
        hasCrossModelComparison: false,
      },
    }

    await service.evaluate(request)

    expect(llm.sendMessageCalls).toHaveLength(3)

    const firstJudgePrompt = llm.sendMessageCalls[0].map((message) => message.content).join('\n\n')
    expect(firstJudgePrompt).toContain('# Role: 結構化對比成對判斷專家')
    expect(firstJudgePrompt).toContain('Pair Judge Evidence Payload (JSON):')
    expect(firstJudgePrompt).toContain('"pairKey": "target-vs-baseline"')
    expect(firstJudgePrompt).toContain('"snapshotId": "snap-a"')
    expect(firstJudgePrompt).toContain('"role": "target"')
    expect(firstJudgePrompt).toContain('"snapshotId": "snap-b"')
    expect(firstJudgePrompt).toContain('"role": "baseline"')
    expect(firstJudgePrompt).toContain('"snapshotId": "snap-c"')
    expect(firstJudgePrompt).toContain('"role": "reference"')
    expect(firstJudgePrompt).toContain('## 當前 Pair 專項判斷')
    expect(firstJudgePrompt).toContain('這一組決定當前 target 是否真的值得替換上一版本')
    expect(firstJudgePrompt).toContain('不能判成 left-better')

    const secondJudgePrompt = llm.sendMessageCalls[1].map((message) => message.content).join('\n\n')
    expect(secondJudgePrompt).toContain('"pairKey": "target-vs-reference"')
    expect(secondJudgePrompt).toContain('"role": "reference"')
    expect(secondJudgePrompt).toContain('要區分“可遷移的提示詞結構優勢”和“純模型能力上限”造成的差異')

    const synthesisPrompt = llm.sendMessageCalls[2].map((message) => message.content).join('\n\n')
    expect(synthesisPrompt).toContain('# Role: 結構化系統提示詞對比綜合專家')
    expect(synthesisPrompt).toContain('Synthesis Payload (JSON):')
    expect(synthesisPrompt).toContain('"priorityOrder": [')
    expect(synthesisPrompt).toContain('"targetBaseline"')
    expect(synthesisPrompt).toContain('"targetReference"')
    expect(synthesisPrompt).toContain('"conflictSignals": []')
    expect(synthesisPrompt).toContain('"judgeResults": [')
    expect(synthesisPrompt).toContain('target-vs-baseline')
    expect(synthesisPrompt).toContain('target-vs-reference')
    expect(synthesisPrompt).toContain('compareStopSignals 必須保守且有證據支撐')
  })

  it('structured compare anchors pair identity to the judge plan even when the model echoes the wrong pair key', async () => {
    const { modelKey, service } = createService({
      responseQueue: [
        JSON.stringify({
          pairKey: 'target-vs-reference',
          pairType: 'targetReference',
          verdict: 'left-better',
          winner: 'left',
          confidence: 'high',
          pairSignal: 'improved',
          analysis: 'target beats baseline clearly',
          evidence: ['target keeps the required structure'],
          learnableSignals: ['keep the explicit response scaffold'],
          overfitWarnings: [],
        }),
        JSON.stringify({
          pairKey: 'target-vs-baseline',
          pairType: 'targetBaseline',
          verdict: 'right-better',
          winner: 'right',
          confidence: 'medium',
          pairSignal: 'minor',
          analysis: 'reference is still slightly stronger',
          evidence: ['reference keeps a clearer service boundary'],
          learnableSignals: ['clarify the service boundary wording'],
          overfitWarnings: [],
        }),
        JSON.stringify({
          score: {
            overall: 86,
            dimensions: [
              { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 86 },
            ],
          },
          improvements: ['keep refining the service boundary'],
          summary: 'target improved while still trailing the reference slightly',
        }),
      ],
    })

    const result = await service.evaluate({
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
      },
      testCases: [
        {
          id: 'tc-judge-anchor-1',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '使用者說：訂單超過一週還沒發貨，我很著急。',
          },
        },
      ],
      snapshots: [
        {
          id: 'anchor-a',
          label: 'A',
          testCaseId: 'tc-judge-anchor-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: 'Prompt A',
          output: 'Output A',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'anchor-b',
          label: 'B',
          testCaseId: 'tc-judge-anchor-1',
          promptRef: { kind: 'version', version: 1, label: 'v1' },
          promptText: 'Prompt B',
          output: 'Output B',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'anchor-c',
          label: 'C',
          testCaseId: 'tc-judge-anchor-1',
          promptRef: { kind: 'workspace', label: '參考工作區' },
          promptText: 'Prompt A',
          output: 'Output C',
          modelKey: 'deepseek-chat',
        },
      ],
      compareHints: {
        mode: 'structured',
        snapshotRoles: {
          'anchor-a': 'target',
          'anchor-b': 'baseline',
          'anchor-c': 'reference',
        },
        hasSharedTestCases: true,
        hasSamePromptSnapshots: false,
        hasCrossModelComparison: false,
      },
    })

    expect(result.metadata?.compareJudgements).toEqual([
      expect.objectContaining({
        pairKey: 'target-vs-baseline',
        pairType: 'targetBaseline',
        pairSignal: 'improved',
        analysis: 'target beats baseline clearly',
      }),
      expect.objectContaining({
        pairKey: 'target-vs-reference',
        pairType: 'targetReference',
        pairSignal: 'minor',
        analysis: 'reference is still slightly stronger',
      }),
    ])
    expect(result.metadata?.compareInsights?.progressSummary).toEqual(
      expect.objectContaining({
        pairKey: 'target-vs-baseline',
        pairType: 'targetBaseline',
      })
    )
    expect(result.metadata?.compareInsights?.referenceGapSummary).toEqual(
      expect.objectContaining({
        pairKey: 'target-vs-reference',
        pairType: 'targetReference',
      })
    )
  })

  it('structured compare ignores shallow wrapper metadata and uses the actual nested judge payload', async () => {
    const { modelKey, service } = createService({
      responseQueue: [
        JSON.stringify({
          meta: {
            analysis: 'wrapper analysis that should not be treated as the final judge payload',
          },
          result: {
            verdict: 'left-better',
            winner: 'left',
            confidence: 'high',
            pairSignal: 'improved',
            analysis: 'real baseline judgement',
            evidence: ['target follows the requested structure more closely'],
            learnableSignals: ['keep the explicit task decomposition'],
            overfitWarnings: [],
          },
        }),
        JSON.stringify({
          verdict: 'right-better',
          winner: 'right',
          confidence: 'medium',
          pairSignal: 'minor',
          analysis: 'reference remains slightly stronger',
          evidence: ['reference keeps a clearer service boundary'],
          learnableSignals: ['clarify service boundary wording'],
          overfitWarnings: [],
        }),
        JSON.stringify({
          score: {
            overall: 87,
            dimensions: [
              { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 87 },
            ],
          },
          improvements: ['clarify the service boundary'],
          summary: 'target improved but still has a minor reference gap',
        }),
      ],
    })

    const result = await service.evaluate({
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
      },
      testCases: [
        {
          id: 'tc-nested-payload-1',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '使用者說：訂單超過一週還沒發貨，我很著急。',
          },
        },
      ],
      snapshots: [
        {
          id: 'nested-a',
          label: 'A',
          testCaseId: 'tc-nested-payload-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: 'Prompt A',
          output: 'Output A',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'nested-b',
          label: 'B',
          testCaseId: 'tc-nested-payload-1',
          promptRef: { kind: 'version', version: 1, label: 'v1' },
          promptText: 'Prompt B',
          output: 'Output B',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'nested-c',
          label: 'C',
          testCaseId: 'tc-nested-payload-1',
          promptRef: { kind: 'workspace', label: '參考工作區' },
          promptText: 'Prompt A',
          output: 'Output C',
          modelKey: 'deepseek-chat',
        },
      ],
      compareHints: {
        mode: 'structured',
        snapshotRoles: {
          'nested-a': 'target',
          'nested-b': 'baseline',
          'nested-c': 'reference',
        },
        hasSharedTestCases: true,
        hasSamePromptSnapshots: false,
        hasCrossModelComparison: false,
      },
    })

    expect(result.metadata?.compareJudgements?.[0]).toEqual(
      expect.objectContaining({
        pairKey: 'target-vs-baseline',
        analysis: 'real baseline judgement',
        confidence: 'high',
        pairSignal: 'improved',
      })
    )
  })

  it('structured compare recovers target-baseline semantics when a judge writes regressed into verdict', async () => {
    const { modelKey, service } = createService({
      responseQueue: [
        JSON.stringify({
          verdict: 'regressed',
          winner: 'right',
          confidence: 'high',
          pairSignal: 'regressed',
          analysis: 'target drifted from the required output contract',
          evidence: ['target renamed fields and wrapped the payload'],
          learnableSignals: ['keep the original contract stable'],
          overfitWarnings: [],
        }),
        JSON.stringify({
          score: {
            overall: 42,
            dimensions: [
              { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 42 },
            ],
          },
          improvements: ['restore the original output contract'],
          summary: 'target regressed because it drifted from the required structure',
        }),
      ],
    })

    const result = await service.evaluate({
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt: '你是一個結構化輸出助手。',
      },
      testCases: [
        {
          id: 'tc-judge-signal-recovery-1',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '請抽取 audience, pain_points, tone。',
          },
        },
      ],
      snapshots: [
        {
          id: 'signal-a',
          label: 'A',
          testCaseId: 'tc-judge-signal-recovery-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: 'Prompt A',
          output: '{"result":{"audience":"設計師"}}',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'signal-b',
          label: 'B',
          testCaseId: 'tc-judge-signal-recovery-1',
          promptRef: { kind: 'version', version: 1, label: 'v1' },
          promptText: 'Prompt B',
          output: '{"audience":"設計師","pain_points":["版本混亂"],"tone":"專業可信"}',
          modelKey: 'qwen3-32b',
        },
      ],
      compareHints: {
        mode: 'structured',
        snapshotRoles: {
          'signal-a': 'target',
          'signal-b': 'baseline',
        },
        hasSharedTestCases: true,
        hasSamePromptSnapshots: false,
        hasCrossModelComparison: false,
      },
    })

    expect(result.metadata?.compareJudgements).toEqual([
      expect.objectContaining({
        pairType: 'targetBaseline',
        pairSignal: 'regressed',
        verdict: 'right-better',
        winner: 'right',
        analysis: 'target drifted from the required output contract',
      }),
    ])
    expect(result.metadata?.compareInsights?.progressSummary).toEqual(
      expect.objectContaining({
        pairType: 'targetBaseline',
        pairSignal: 'regressed',
        verdict: 'right-better',
      })
    )
  })

  it('compare evaluation normalizes compare stop signals and preserves request-side compare metadata', async () => {
    const { modelKey, service } = createService(JSON.stringify({
      score: {
        overall: 84,
        dimensions: [
          { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 84 },
        ],
      },
      improvements: ['improve target clarity'],
      summary: 'target improved but still trails the reference',
      metadata: {
        compareStopSignals: {
          targetVsBaseline: 'improved',
          targetVsReferenceGap: 'minor',
          improvementHeadroom: 'low',
          overfitRisk: 'low',
          stopRecommendation: 'continue',
          stopReasons: ['reference gap still exists'],
        },
      },
    }))

    const result = await service.evaluate({
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
      },
      testCases: [
        {
          id: 'tc-stop-1',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '使用者說：訂單超過一週還沒發貨，我很著急。',
          },
        },
      ],
      snapshots: [
        {
          id: 'a',
          label: 'A',
          testCaseId: 'tc-stop-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: 'Prompt A',
          output: 'Output A',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'b',
          label: 'B',
          testCaseId: 'tc-stop-1',
          promptRef: { kind: 'version', version: 1, label: 'v1' },
          promptText: 'Prompt B',
          output: 'Output B',
          modelKey: 'qwen3-32b',
        },
      ],
      compareHints: {
        mode: 'structured',
        snapshotRoles: {
          a: 'target',
          b: 'baseline',
        },
        hasSharedTestCases: true,
        hasSamePromptSnapshots: false,
        hasCrossModelComparison: false,
      },
    })

    expect(result.metadata?.compareMode).toBe('structured')
    expect(result.metadata?.snapshotRoles).toEqual({
      a: 'target',
      b: 'baseline',
    })
    expect(result.metadata?.compareStopSignals).toEqual({
      targetVsBaseline: 'improved',
      targetVsReferenceGap: 'minor',
      improvementHeadroom: 'low',
      overfitRisk: 'low',
      stopRecommendation: 'continue',
      stopReasons: ['reference gap still exists'],
    })
    expect(result.metadata?.compareJudgements).toEqual([
      {
        pairKey: 'target-vs-baseline',
        pairType: 'targetBaseline',
        pairLabel: 'Target vs Baseline',
        leftSnapshotId: 'a',
        leftSnapshotLabel: 'A',
        leftRole: 'target',
        rightSnapshotId: 'b',
        rightSnapshotLabel: 'B',
        rightRole: 'baseline',
        verdict: 'mixed',
        winner: 'none',
        confidence: 'low',
        pairSignal: 'unclear',
        analysis: JSON.stringify({
          score: {
            overall: 84,
            dimensions: [
              { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 84 },
            ],
          },
          improvements: ['improve target clarity'],
          summary: 'target improved but still trails the reference',
          metadata: {
            compareStopSignals: {
              targetVsBaseline: 'improved',
              targetVsReferenceGap: 'minor',
              improvementHeadroom: 'low',
              overfitRisk: 'low',
              stopRecommendation: 'continue',
              stopReasons: ['reference gap still exists'],
            },
          },
        }),
        evidence: [],
        learnableSignals: [],
        overfitWarnings: [],
      },
    ])
    expect(result.metadata?.compareInsights).toEqual({
      pairHighlights: [
        {
          pairKey: 'target-vs-baseline',
          pairType: 'targetBaseline',
          pairLabel: 'Target vs Baseline',
          pairSignal: 'unclear',
          verdict: 'mixed',
          confidence: 'low',
          analysis: JSON.stringify({
            score: {
              overall: 84,
              dimensions: [
                { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 84 },
              ],
            },
            improvements: ['improve target clarity'],
            summary: 'target improved but still trails the reference',
            metadata: {
              compareStopSignals: {
                targetVsBaseline: 'improved',
                targetVsReferenceGap: 'minor',
                improvementHeadroom: 'low',
                overfitRisk: 'low',
                stopRecommendation: 'continue',
                stopReasons: ['reference gap still exists'],
              },
            },
          }),
        },
      ],
      progressSummary: {
        pairKey: 'target-vs-baseline',
        pairType: 'targetBaseline',
        pairLabel: 'Target vs Baseline',
        pairSignal: 'unclear',
        verdict: 'mixed',
        confidence: 'low',
        analysis: JSON.stringify({
          score: {
            overall: 84,
            dimensions: [
              { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 84 },
            ],
          },
          improvements: ['improve target clarity'],
          summary: 'target improved but still trails the reference',
          metadata: {
            compareStopSignals: {
              targetVsBaseline: 'improved',
              targetVsReferenceGap: 'minor',
              improvementHeadroom: 'low',
              overfitRisk: 'low',
              stopRecommendation: 'continue',
              stopReasons: ['reference gap still exists'],
            },
          },
        }),
      },
    })
  })

  it('structured compare derives conservative stop signals from pairwise judgements when synthesis omits them', async () => {
    const { modelKey, service } = createService({
      responseQueue: [
        JSON.stringify({
          pairKey: 'target-vs-baseline',
          pairType: 'targetBaseline',
          verdict: 'left-better',
          winner: 'left',
          confidence: 'high',
          pairSignal: 'improved',
          analysis: 'target clearly improves on baseline',
          evidence: ['target keeps the required structure more consistently'],
          learnableSignals: ['keep the explicit task decomposition'],
          overfitWarnings: [],
        }),
        JSON.stringify({
          pairKey: 'target-vs-reference',
          pairType: 'targetReference',
          verdict: 'right-better',
          winner: 'right',
          confidence: 'medium',
          pairSignal: 'minor',
          analysis: 'reference is still slightly stronger',
          evidence: ['reference keeps a clearer service boundary'],
          learnableSignals: ['clarify service boundary wording'],
          overfitWarnings: [],
        }),
        JSON.stringify({
          score: {
            overall: 86,
            dimensions: [
              { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 86 },
            ],
          },
          improvements: ['clarify the service boundary in the target prompt'],
          summary: 'target improved and only trails the reference slightly',
        }),
      ],
    })

    const result = await service.evaluate({
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
      },
      testCases: [
        {
          id: 'tc-derived-stop-1',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '使用者說：訂單超過一週還沒發貨，我很著急。',
          },
        },
      ],
      snapshots: [
        {
          id: 'derived-a',
          label: 'A',
          testCaseId: 'tc-derived-stop-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: 'Prompt A',
          output: 'Output A',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'derived-b',
          label: 'B',
          testCaseId: 'tc-derived-stop-1',
          promptRef: { kind: 'version', version: 1, label: 'v1' },
          promptText: 'Prompt B',
          output: 'Output B',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'derived-c',
          label: 'C',
          testCaseId: 'tc-derived-stop-1',
          promptRef: { kind: 'workspace', label: '參考工作區' },
          promptText: 'Prompt A',
          output: 'Output C',
          modelKey: 'deepseek-chat',
        },
      ],
      compareHints: {
        mode: 'structured',
        snapshotRoles: {
          'derived-a': 'target',
          'derived-b': 'baseline',
          'derived-c': 'reference',
        },
        hasSharedTestCases: true,
        hasSamePromptSnapshots: false,
        hasCrossModelComparison: false,
      },
    })

    expect(result.metadata?.compareStopSignals).toEqual({
      targetVsBaseline: 'improved',
      targetVsReferenceGap: 'minor',
      improvementHeadroom: 'medium',
      stopRecommendation: 'continue',
      stopReasons: ['minor learnable gap remains vs reference'],
    })
  })

  it('structured compare omits derived low overfit risk when pairwise judgements provide no explicit evidence', async () => {
    const { modelKey, service } = createService({
      responseQueue: [
        JSON.stringify({
          pairKey: 'target-vs-baseline',
          pairType: 'targetBaseline',
          verdict: 'left-better',
          winner: 'left',
          confidence: 'high',
          pairSignal: 'improved',
          analysis: 'target clearly improves on baseline',
          evidence: ['target keeps the required structure more consistently'],
          learnableSignals: ['keep the explicit task decomposition'],
          overfitWarnings: [],
        }),
        JSON.stringify({
          pairKey: 'target-vs-reference',
          pairType: 'targetReference',
          verdict: 'right-better',
          winner: 'right',
          confidence: 'medium',
          pairSignal: 'minor',
          analysis: 'reference is still slightly stronger',
          evidence: ['reference keeps a clearer service boundary'],
          learnableSignals: ['clarify service boundary wording'],
          overfitWarnings: [],
        }),
        JSON.stringify({
          score: {
            overall: 86,
            dimensions: [
              { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 86 },
            ],
          },
          improvements: ['clarify the service boundary in the target prompt'],
          summary: 'target improved and only trails the reference slightly',
        }),
      ],
    })

    const result = await service.evaluate({
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
      },
      testCases: [
        {
          id: 'tc-derived-overfit-omit-1',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '使用者說：訂單超過一週還沒發貨，我很著急。',
          },
        },
      ],
      snapshots: [
        {
          id: 'overfit-omit-a',
          label: 'A',
          testCaseId: 'tc-derived-overfit-omit-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: 'Prompt A',
          output: 'Output A',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'overfit-omit-b',
          label: 'B',
          testCaseId: 'tc-derived-overfit-omit-1',
          promptRef: { kind: 'version', version: 1, label: 'v1' },
          promptText: 'Prompt B',
          output: 'Output B',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'overfit-omit-c',
          label: 'C',
          testCaseId: 'tc-derived-overfit-omit-1',
          promptRef: { kind: 'workspace', label: '參考工作區' },
          promptText: 'Prompt A',
          output: 'Output C',
          modelKey: 'deepseek-chat',
        },
      ],
      compareHints: {
        mode: 'structured',
        snapshotRoles: {
          'overfit-omit-a': 'target',
          'overfit-omit-b': 'baseline',
          'overfit-omit-c': 'reference',
        },
        hasSharedTestCases: true,
        hasSamePromptSnapshots: false,
        hasCrossModelComparison: false,
      },
    })

    expect(result.metadata?.compareStopSignals).toEqual({
      targetVsBaseline: 'improved',
      targetVsReferenceGap: 'minor',
      improvementHeadroom: 'medium',
      stopRecommendation: 'continue',
      stopReasons: ['minor learnable gap remains vs reference'],
    })
    expect(result.metadata?.compareStopSignals?.overfitRisk).toBeUndefined()
  })

  it('structured compare merges synthesis stop signals with pairwise-derived signals conservatively', async () => {
    const { modelKey, service } = createService({
      responseQueue: [
        JSON.stringify({
          pairKey: 'target-vs-baseline',
          pairType: 'targetBaseline',
          verdict: 'right-better',
          winner: 'right',
          confidence: 'high',
          pairSignal: 'regressed',
          analysis: 'baseline still handles the scenario more robustly',
          evidence: ['baseline keeps the service boundary clearer'],
          learnableSignals: [],
          overfitWarnings: ['the target adds a sample-specific logistics shortcut'],
        }),
        JSON.stringify({
          pairKey: 'target-vs-reference',
          pairType: 'targetReference',
          verdict: 'right-better',
          winner: 'right',
          confidence: 'medium',
          pairSignal: 'major',
          analysis: 'reference remains substantially stronger',
          evidence: ['reference better balances empathy and policy constraints'],
          learnableSignals: ['strengthen the constraint hierarchy'],
          overfitWarnings: [],
        }),
        JSON.stringify({
          score: {
            overall: 72,
            dimensions: [
              { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 72 },
            ],
          },
          improvements: ['make the prompt more explicit'],
          summary: 'target may still have room to improve',
          metadata: {
            compareStopSignals: {
              targetVsBaseline: 'improved',
              targetVsReferenceGap: 'minor',
              improvementHeadroom: 'low',
              overfitRisk: 'low',
              stopRecommendation: 'continue',
              stopReasons: ['target still has upside'],
            },
          },
        }),
      ],
    })

    const result = await service.evaluate({
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
      },
      testCases: [
        {
          id: 'tc-conservative-merge-1',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '使用者說：訂單超過一週還沒發貨，我很著急。',
          },
        },
      ],
      snapshots: [
        {
          id: 'merge-a',
          label: 'A',
          testCaseId: 'tc-conservative-merge-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: 'Prompt A',
          output: 'Output A',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'merge-b',
          label: 'B',
          testCaseId: 'tc-conservative-merge-1',
          promptRef: { kind: 'version', version: 1, label: 'v1' },
          promptText: 'Prompt B',
          output: 'Output B',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'merge-c',
          label: 'C',
          testCaseId: 'tc-conservative-merge-1',
          promptRef: { kind: 'workspace', label: '參考工作區' },
          promptText: 'Prompt A',
          output: 'Output C',
          modelKey: 'deepseek-chat',
        },
      ],
      compareHints: {
        mode: 'structured',
        snapshotRoles: {
          'merge-a': 'target',
          'merge-b': 'baseline',
          'merge-c': 'reference',
        },
        hasSharedTestCases: true,
        hasSamePromptSnapshots: false,
        hasCrossModelComparison: false,
      },
    })

    expect(result.metadata?.compareStopSignals).toEqual({
      targetVsBaseline: 'regressed',
      targetVsReferenceGap: 'major',
      improvementHeadroom: 'high',
      overfitRisk: 'medium',
      stopRecommendation: 'review',
      stopReasons: [
        'target still has upside',
        'target regressed vs baseline',
        'major learnable gap remains vs reference',
        'pairwise judges flagged possible sample overfit',
      ],
    })
  })

  it('falls back to generic compare when structured hints do not produce a usable judge plan', async () => {
    const { llm, modelKey, service } = createService(JSON.stringify({
      score: {
        overall: 81,
        dimensions: [
          { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 81 },
        ],
      },
      improvements: ['keep comparing before making a rewrite decision'],
      summary: 'generic compare fallback',
    }))

    const result = await service.evaluate({
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'user' },
      target: {
        workspacePrompt: '請寫一首關於秋日思念的七言律詩。',
      },
      testCases: [
        {
          id: 'tc-generic-fallback-1',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '無額外測試輸入。',
          },
        },
      ],
      snapshots: [
        {
          id: 'fallback-a',
          label: 'A',
          testCaseId: 'tc-generic-fallback-1',
          promptRef: { kind: 'workspace', label: '工作區' },
          promptText: 'Prompt A',
          output: 'Output A',
        },
        {
          id: 'fallback-b',
          label: 'B',
          testCaseId: 'tc-generic-fallback-1',
          promptRef: { kind: 'version', version: 1, label: 'v1' },
          promptText: 'Prompt B',
          output: 'Output B',
        },
      ],
      compareHints: {
        mode: 'structured',
        snapshotRoles: {
          'fallback-a': 'target',
          'fallback-b': 'auxiliary',
        },
        hasSharedTestCases: true,
        hasSamePromptSnapshots: false,
        hasCrossModelComparison: false,
      },
    })

    expect(llm.sendMessageCalls).toHaveLength(1)
    expect(result.metadata?.compareMode).toBe('generic')
    expect(result.metadata?.snapshotRoles).toBeUndefined()
  })

  it('falls back to generic compare when singleton structured roles conflict', async () => {
    const { llm, modelKey, service } = createService(JSON.stringify({
      score: {
        overall: 78,
        dimensions: [
          { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 78 },
        ],
      },
      improvements: ['resolve the role setup before trusting structured compare'],
      summary: 'generic compare fallback because structured roles conflict',
    }))

    const result = await service.evaluate({
      type: 'compare',
      evaluationModelKey: modelKey,
      mode: { functionMode: 'basic', subMode: 'system' },
      target: {
        workspacePrompt: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
      },
      testCases: [
        {
          id: 'tc-conflict-fallback-1',
          input: {
            kind: 'text',
            label: '測試內容',
            content: '使用者說：訂單超過一週還沒發貨，我很著急。',
          },
        },
      ],
      snapshots: [
        {
          id: 'conflict-a',
          label: 'A',
          testCaseId: 'tc-conflict-fallback-1',
          promptRef: { kind: 'workspace', label: '工作區 A' },
          promptText: 'Prompt A',
          output: 'Output A',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'conflict-b',
          label: 'B',
          testCaseId: 'tc-conflict-fallback-1',
          promptRef: { kind: 'workspace', label: '工作區 B' },
          promptText: 'Prompt B',
          output: 'Output B',
          modelKey: 'qwen3-32b',
        },
        {
          id: 'conflict-c',
          label: 'C',
          testCaseId: 'tc-conflict-fallback-1',
          promptRef: { kind: 'version', version: 1, label: 'v1' },
          promptText: 'Prompt C',
          output: 'Output C',
          modelKey: 'qwen3-32b',
        },
      ],
      compareHints: {
        mode: 'structured',
        snapshotRoles: {
          'conflict-a': 'target',
          'conflict-b': 'target',
          'conflict-c': 'baseline',
        },
        hasSharedTestCases: true,
        hasSamePromptSnapshots: false,
        hasCrossModelComparison: false,
      },
    })

    expect(llm.sendMessageCalls).toHaveLength(1)
    expect(result.metadata?.compareMode).toBe('generic')
    expect(result.metadata?.snapshotRoles).toBeUndefined()
    expect(result.metadata?.compareJudgements).toBeUndefined()
  })

  it('structured compare stream keeps pairwise judge calls off the streaming channel and streams synthesis only', async () => {
    const { llm, modelKey, service } = createService({
      responseQueue: [
        JSON.stringify({
          pairKey: 'target-vs-baseline',
          pairType: 'targetBaseline',
          verdict: 'left-better',
          winner: 'left',
          confidence: 'high',
          pairSignal: 'improved',
          analysis: 'target clearly improves on baseline',
          evidence: ['target follows the requested structure more closely'],
          learnableSignals: ['keep the explicit task decomposition'],
          overfitWarnings: [],
        }),
        JSON.stringify({
          pairKey: 'target-vs-reference',
          pairType: 'targetReference',
          verdict: 'right-better',
          winner: 'right',
          confidence: 'medium',
          pairSignal: 'minor',
          analysis: 'reference is still slightly stronger',
          evidence: ['reference keeps a clearer service boundary'],
          learnableSignals: ['clarify service boundary wording'],
          overfitWarnings: ['do not add sample-specific logistics rules'],
        }),
      ],
      streamResponseContent: JSON.stringify({
        score: {
          overall: 88,
          dimensions: [
            { key: 'goalAchievementRobustness', label: '目標達成穩定性', score: 88 },
            { key: 'outputQualityCeiling', label: '輸出質量上限', score: 87 },
          ],
        },
        improvements: ['clarify the service boundary in the target prompt'],
        summary: 'target improved and only trails the reference slightly',
        metadata: {
          compareStopSignals: {
            targetVsBaseline: 'improved',
            targetVsReferenceGap: 'minor',
            improvementHeadroom: 'low',
            overfitRisk: 'low',
            stopRecommendation: 'continue',
            stopReasons: ['minor gap to reference remains'],
          },
        },
      }),
    })

    const streamedTokens: string[] = []
    let completed: Awaited<ReturnType<typeof service.evaluate>> | null = null

    await service.evaluateStream(
      {
        type: 'compare',
        evaluationModelKey: modelKey,
        mode: { functionMode: 'basic', subMode: 'system' },
        target: {
          workspacePrompt: '你是一個客服助手。請先判斷問題類型，再給出建議回覆。',
        },
        testCases: [
          {
            id: 'tc-stream-1',
            input: {
              kind: 'text',
              label: '測試內容',
              content: '使用者說：訂單超過一週還沒發貨，我很著急。',
            },
          },
        ],
        snapshots: [
          {
            id: 'stream-a',
            label: 'A',
            testCaseId: 'tc-stream-1',
            promptRef: { kind: 'workspace', label: '工作區' },
            promptText: 'Prompt A',
            output: 'Output A',
            modelKey: 'qwen3-32b',
          },
          {
            id: 'stream-b',
            label: 'B',
            testCaseId: 'tc-stream-1',
            promptRef: { kind: 'version', version: 1, label: 'v1' },
            promptText: 'Prompt B',
            output: 'Output B',
            modelKey: 'qwen3-32b',
          },
          {
            id: 'stream-c',
            label: 'C',
            testCaseId: 'tc-stream-1',
            promptRef: { kind: 'workspace', label: '參考工作區' },
            promptText: 'Prompt A',
            output: 'Output C',
            modelKey: 'deepseek-chat',
          },
        ],
        compareHints: {
          mode: 'structured',
          snapshotRoles: {
            'stream-a': 'target',
            'stream-b': 'baseline',
            'stream-c': 'reference',
          },
          hasSharedTestCases: true,
          hasSamePromptSnapshots: false,
          hasCrossModelComparison: false,
        },
      },
      {
        onToken: (token) => {
          streamedTokens.push(token)
        },
        onComplete: (response) => {
          completed = response as unknown as Awaited<ReturnType<typeof service.evaluate>>
        },
        onError: (error) => {
          throw error
        },
      }
    )

    expect(llm.sendMessageCalls).toHaveLength(2)
    expect(llm.sendMessageStreamCalls).toHaveLength(1)
    expect(streamedTokens.join('')).toContain('已启动成对判断 1/2')
    expect(streamedTokens.join('')).toContain('已启动成对判断 2/2')
    expect(streamedTokens.join('')).toContain('成对判断完成：Target vs Baseline')
    expect(streamedTokens.join('')).toContain('正在综合最终评估')
    expect((completed as any)?.metadata?.compareMode).toBe('structured')
    expect((completed as any)?.metadata?.compareStopSignals).toEqual({
      targetVsBaseline: 'improved',
      targetVsReferenceGap: 'minor',
      improvementHeadroom: 'medium',
      overfitRisk: 'medium',
      stopRecommendation: 'continue',
      stopReasons: [
        'minor gap to reference remains',
        'minor learnable gap remains vs reference',
        'pairwise judges flagged possible sample overfit',
      ],
    })
    expect((completed as any)?.metadata?.compareJudgements).toEqual([
      {
        pairKey: 'target-vs-baseline',
        pairType: 'targetBaseline',
        pairLabel: 'Target vs Baseline',
        leftSnapshotId: 'stream-a',
        leftSnapshotLabel: 'A',
        leftRole: 'target',
        rightSnapshotId: 'stream-b',
        rightSnapshotLabel: 'B',
        rightRole: 'baseline',
        verdict: 'left-better',
        winner: 'left',
        confidence: 'high',
        pairSignal: 'improved',
        analysis: 'target clearly improves on baseline',
        evidence: ['target follows the requested structure more closely'],
        learnableSignals: ['keep the explicit task decomposition'],
        overfitWarnings: [],
      },
      {
        pairKey: 'target-vs-reference',
        pairType: 'targetReference',
        pairLabel: 'Target vs Reference',
        leftSnapshotId: 'stream-a',
        leftSnapshotLabel: 'A',
        leftRole: 'target',
        rightSnapshotId: 'stream-c',
        rightSnapshotLabel: 'C',
        rightRole: 'reference',
        verdict: 'right-better',
        winner: 'right',
        confidence: 'medium',
        pairSignal: 'minor',
        analysis: 'reference is still slightly stronger',
        evidence: ['reference keeps a clearer service boundary'],
        learnableSignals: ['clarify service boundary wording'],
        overfitWarnings: ['do not add sample-specific logistics rules'],
      },
    ])
    expect((completed as any)?.metadata?.compareInsights).toEqual({
      pairHighlights: [
        {
          pairKey: 'target-vs-baseline',
          pairType: 'targetBaseline',
          pairLabel: 'Target vs Baseline',
          pairSignal: 'improved',
          verdict: 'left-better',
          confidence: 'high',
          analysis: 'target clearly improves on baseline',
        },
        {
          pairKey: 'target-vs-reference',
          pairType: 'targetReference',
          pairLabel: 'Target vs Reference',
          pairSignal: 'minor',
          verdict: 'right-better',
          confidence: 'medium',
          analysis: 'reference is still slightly stronger',
        },
      ],
      progressSummary: {
        pairKey: 'target-vs-baseline',
        pairType: 'targetBaseline',
        pairLabel: 'Target vs Baseline',
        pairSignal: 'improved',
        verdict: 'left-better',
        confidence: 'high',
        analysis: 'target clearly improves on baseline',
      },
      referenceGapSummary: {
        pairKey: 'target-vs-reference',
        pairType: 'targetReference',
        pairLabel: 'Target vs Reference',
        pairSignal: 'minor',
        verdict: 'right-better',
        confidence: 'medium',
        analysis: 'reference is still slightly stronger',
      },
      evidenceHighlights: [
        'target follows the requested structure more closely',
        'reference keeps a clearer service boundary',
      ],
      learnableSignals: [
        'keep the explicit task decomposition',
        'clarify service boundary wording',
      ],
      overfitWarnings: [
        'do not add sample-specific logistics rules',
      ],
      conflictSignals: [
        'sampleOverfitRiskVisible',
      ],
    })
  })
})
