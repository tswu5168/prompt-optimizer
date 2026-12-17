import type {
  CompareConflictSignal,
  CompareJudgementPairType,
  CompareStopSignals,
  EvaluationModeConfig,
} from '../../../evaluation/types';

export type ComparePromptLanguage = 'zh' | 'en';

export interface StructuredCompareRoleBindingView {
  snapshotId: string;
  snapshotLabel: string;
  roleLabel: string;
}

export interface StructuredCompareTestCaseView {
  id: string;
  label: string;
  hasLabel: boolean;
  inputLabel: string;
  inputSummary: string;
  hasInputSummary: boolean;
  inputContent: string;
  settingsSummary: string;
  hasSettingsSummary: boolean;
}

export interface StructuredCompareSnapshotView {
  label: string;
  promptRefLabel: string;
  promptText: string;
  output: string;
  roleLabel: string;
  hasRole: boolean;
  modelKey: string;
  hasModelKey: boolean;
  versionLabel: string;
  hasVersionLabel: boolean;
  executionInputLabel: string;
  executionInputSummary: string;
  hasExecutionInputSummary: boolean;
  executionInputContent: string;
  hasExecutionInput: boolean;
  reasoning: string;
  hasReasoning: boolean;
}

export interface StructuredCompareJudgeResultView {
  pairKey: string;
  pairType: string;
  verdict: string;
  winner: string;
  confidence: string;
  pairSignal: string;
  analysis: string;
  evidence: string[];
  learnableSignals: string[];
  overfitWarnings: string[];
}

export interface StructuredCompareSignalSnapshotView {
  progress?: string;
  gap?: string;
  promptValidity?: string;
  stability?: string;
}

export interface StructuredCompareSubjectConfig {
  subjectLabel: string;
  roleName: string;
}

export const resolveStructuredComparePromptSubjectConfig = (
  mode: EvaluationModeConfig,
  language: ComparePromptLanguage,
): StructuredCompareSubjectConfig => {
  if (language === 'en') {
    if (mode.functionMode === 'basic' && mode.subMode === 'system') {
      return {
        subjectLabel: 'system prompt',
        roleName: 'Structured System Prompt Compare Synthesizer',
      };
    }
    if (mode.functionMode === 'basic') {
      return {
        subjectLabel: 'user prompt',
        roleName: 'Structured User Prompt Compare Synthesizer',
      };
    }
    if (mode.functionMode === 'pro' && mode.subMode === 'multi') {
      return {
        subjectLabel: 'conversation prompt',
        roleName: 'Structured Conversation Prompt Compare Synthesizer',
      };
    }
    if (mode.functionMode === 'pro') {
      return {
        subjectLabel: 'variable prompt',
        roleName: 'Structured Variable Prompt Compare Synthesizer',
      };
    }
    return {
      subjectLabel: 'workspace prompt',
      roleName: 'Structured Prompt Compare Synthesizer',
    };
  }

  if (mode.functionMode === 'basic' && mode.subMode === 'system') {
    return {
      subjectLabel: '系統提示詞',
      roleName: '結構化系統提示詞對比綜合專家',
    };
  }
  if (mode.functionMode === 'basic') {
    return {
      subjectLabel: '使用者提示詞',
      roleName: '結構化使用者提示詞對比綜合專家',
    };
  }
  if (mode.functionMode === 'pro' && mode.subMode === 'multi') {
    return {
      subjectLabel: '上下文消息提示詞',
      roleName: '結構化上下文消息對比綜合專家',
    };
  }
  if (mode.functionMode === 'pro') {
    return {
      subjectLabel: '變量提示詞',
      roleName: '結構化變量提示詞對比綜合專家',
    };
  }
  return {
    subjectLabel: '工作區提示詞',
    roleName: '結構化提示詞對比綜合專家',
  };
};

export const renderStructuredComparePairGuidance = (
  pairType: CompareJudgementPairType,
  language: ComparePromptLanguage,
): string => {
  if (language === 'en') {
    switch (pairType) {
      case 'targetBaseline':
        return [
          '- This pair decides whether the current target is actually worth keeping instead of the previous version.',
          '- Do not reward cosmetic rewrites, longer wording, or more confident tone if task completion, boundary control, or required structure got weaker.',
          '- If the target is genuinely more helpful on this sample but the gain mainly comes from sample-tied wording, keywords, or one-off rules, prefer pairSignal=improved or flat first, then expose the fragility in overfitWarnings instead of defaulting to unclear.',
          '- Only use unclear when you truly cannot determine the direction after weighing both sides, not merely because overfit risk exists.',
        ].join('\n');
      case 'targetReference':
        return [
          '- This pair is for learnable gap analysis, not raw model worship.',
          '- Separate transferable prompt-side structure from differences that mainly look like model ceiling or raw reasoning ability.',
          '- Only use "major" when the reference shows a clear structural advantage that the target could realistically learn from.',
          '- If your evidence says the reference missed a required action or violated the prompt-side rule while the target followed it, do not still conclude "right-better". Downgrade or flip the verdict so it matches the evidence.',
        ].join('\n');
      case 'referenceBaseline':
        return [
          '- This pair checks whether the prompt change itself is supported on the reference side.',
          '- Prefer "supported" only when the newer reference-side prompt clearly improves in the same direction as the target-side gain.',
          '- If the reference side does not support the change, call that out explicitly because it raises overfit risk for the target-side improvement.',
        ].join('\n');
      case 'targetReplica':
        return [
          '- This pair checks stability across repeated executions with the same target prompt.',
          '- Treat requirement-preserving variation as acceptable, but mark "unstable" when key boundaries, task structure, or output intent drift across runs.',
          '- If one run obeys an explicit output-only contract and another adds prose, markdown, code fences, renamed fields, extra keys, or wrapper text, that is instability rather than harmless variation.',
          '- Do not confuse one lucky output with reliable stability.',
        ].join('\n');
      default:
        return '- Judge only the provided pair and keep the conclusion conservative.';
    }
  }

  switch (pairType) {
    case 'targetBaseline':
      return [
        '- 這一組決定當前 target 是否真的值得替換上一版本，而不是隻看起來更“像最佳化版”。',
        '- 如果 left 只是寫得更長、語氣更強或表面更完整，但任務完成度、邊界控制或關鍵結構更差，不能判成 left-better。',
        '- 如果 target 在當前樣例下確實更有幫助，但收益主要來自樣例關鍵詞、一次性規則或特定觸發條件，優先先判斷 pairSignal=improved 或 flat，再把脆弱性寫進 overfitWarnings，不要直接因為有過擬合風險就退成 unclear。',
        '- 只有在你綜合兩側後仍無法判斷方向時，才允許寫 unclear；“存在過擬合風險”本身不等於“沒有方向”。',
      ].join('\n');
    case 'targetReference':
      return [
        '- 這一組是為了找“可學習差距”，不是為了盲目崇拜更強模型。',
        '- 要區分“可遷移的提示詞結構優勢”和“純模型能力上限”造成的差異。',
        '- 只有當 reference 展示出 target 可以現實學習的清晰結構優勢時，才應給出 major。',
        '- 如果 evidence 已經表明 reference 漏掉了必須動作、沒遵守 prompt 規則，而 target 做到了，就不能繼續寫成 right-better；結論必須和證據一致。',
      ].join('\n');
    case 'referenceBaseline':
      return [
        '- 這一組用於判斷 prompt 改動本身是否也在 reference 側成立。',
        '- 只有當 reference 新版本在方向上明確支撐 target 側收益時，才應給出 supported。',
        '- 如果 reference 側並不支援這次改動，要明確指出，因為這會抬高 target 側收益只是樣例擬合的風險。',
      ].join('\n');
    case 'targetReplica':
      return [
        '- 這一組用於判斷同一個 target prompt 在重複執行下是否穩定。',
        '- 如果只是措辭波動但仍滿足同樣邊界與任務要求，可視為穩定；如果關鍵邊界、結構或輸出意圖飄移，應判為 unstable。',
        '- 如果一次執行嚴格滿足 output-only 約束，而另一次多出解釋、Markdown、code fence、字段改名、額外鍵或包裹文字，這屬於不穩定，不是無害波動。',
        '- 不要把一次走運的輸出誤判成穩定收益。',
      ].join('\n');
    default:
      return '- 只判斷當前這一組 pair，並保持結論保守。';
  }
};

export const renderStructuredCompareConflictSignal = (
  signal: CompareConflictSignal,
  language: ComparePromptLanguage,
): string => {
  switch (signal) {
    case 'improvementNotSupportedOnReference':
      return language === 'en'
        ? 'The target improved over baseline, but the same prompt change is not supported on the reference side.'
        : 'Target 相比 baseline 有進步，但同一類 prompt 改動在 reference 側並未得到支援。';
    case 'improvementUnstableAcrossReplicas':
      return language === 'en'
        ? 'The target improved in one comparison, but replica evidence suggests the gain may be unstable.'
        : 'Target 在單組比較裡有進步，但 replica 證據提示該收益可能不穩定。';
    case 'regressionOutweighsCosmeticGains':
      return language === 'en'
        ? 'Regression against the baseline should outweigh cosmetic improvements elsewhere.'
        : '相對 baseline 的回退應優先於其他表面最佳化。';
    case 'sampleOverfitRiskVisible':
      return language === 'en'
        ? 'When reusable gains and sample-fitting gains coexist, prefer conservative conclusions and keep the overfit risk visible.'
        : '如果“可複用收益”和“樣例貼合收益”並存，應優先採用保守結論，並保持過擬合風險可見。';
    default:
      return signal;
  }
};

export const renderStructuredCompareRoleBindings = (
  roleBindings: StructuredCompareRoleBindingView[],
  language: ComparePromptLanguage,
): string => {
  if (!roleBindings.length) {
    return '';
  }

  const lines = roleBindings.map((binding) =>
    language === 'en'
      ? `- Snapshot ${binding.snapshotLabel} (${binding.snapshotId}): ${binding.roleLabel}`
      : `- 快照 ${binding.snapshotLabel}（${binding.snapshotId}）：${binding.roleLabel}`
  );

  return language === 'en'
    ? `## Structured Compare Roles\n${lines.join('\n')}\n\n`
    : `## Structured Compare 角色\n${lines.join('\n')}\n\n`;
};

export const renderStructuredCompareTestCases = (
  testCases: StructuredCompareTestCaseView[],
  language: ComparePromptLanguage,
): string => {
  if (!testCases.length) {
    return '';
  }

  const header =
    language === 'en'
      ? `## Relevant Test Cases (${testCases.length})`
      : `## 相關測試用例（${testCases.length}）`;
  const sections = testCases.map((testCase) => {
    if (language === 'en') {
      return `### Test Case ${testCase.hasLabel ? testCase.label : testCase.id}
#### Input (${testCase.inputLabel})
${testCase.hasInputSummary ? `${testCase.inputSummary}\n` : ''}${testCase.inputContent}
${testCase.hasSettingsSummary ? `\n#### Settings\n${testCase.settingsSummary}` : ''}`;
    }

    return `### 測試用例 ${testCase.hasLabel ? testCase.label : testCase.id}
#### 輸入（${testCase.inputLabel}）
${testCase.hasInputSummary ? `${testCase.inputSummary}\n` : ''}${testCase.inputContent}
${testCase.hasSettingsSummary ? `\n#### 設定\n${testCase.settingsSummary}` : ''}`;
  });

  return `${header}\n${sections.join('\n\n')}\n\n`;
};

export const renderStructuredCompareSnapshot = (
  snapshot: StructuredCompareSnapshotView,
  language: ComparePromptLanguage,
): string => {
  const lines = [
    language === 'en' ? `- Snapshot: ${snapshot.label}` : `- 快照：${snapshot.label}`,
  ];

  if (snapshot.hasRole) {
    lines.push(
      language === 'en'
        ? `- Compare Role: ${snapshot.roleLabel}`
        : `- 對比角色：${snapshot.roleLabel}`
    );
  }
  lines.push(
    language === 'en'
      ? `- Prompt Source: ${snapshot.promptRefLabel}`
      : `- 提示詞來源：${snapshot.promptRefLabel}`
  );
  if (snapshot.hasModelKey) {
    lines.push(language === 'en' ? `- Model: ${snapshot.modelKey}` : `- 模型：${snapshot.modelKey}`);
  }
  if (snapshot.hasVersionLabel) {
    lines.push(
      language === 'en'
        ? `- Version: ${snapshot.versionLabel}`
        : `- 版本：${snapshot.versionLabel}`
    );
  }

  return `${lines.join('\n')}
${language === 'en' ? '#### Executed Prompt' : '#### 執行提示詞'}
${snapshot.promptText}
${snapshot.hasExecutionInput
  ? `\n\n${language === 'en' ? `#### Additional Execution Input (${snapshot.executionInputLabel})` : `#### 額外執行輸入（${snapshot.executionInputLabel}）`}
${snapshot.hasExecutionInputSummary ? `${snapshot.executionInputSummary}\n` : ''}${snapshot.executionInputContent}`
  : ''}

${language === 'en' ? '#### Output' : '#### 輸出'}
${snapshot.output}${snapshot.hasReasoning ? `\n\n${language === 'en' ? '#### Reasoning' : '#### 推理'}\n${snapshot.reasoning}` : ''}`;
};

export const renderStructuredCompareJudgeResults = (
  judgeResults: StructuredCompareJudgeResultView[],
  language: ComparePromptLanguage,
): string => {
  const header =
    language === 'en'
      ? `## Pairwise Judge Results (${judgeResults.length})`
      : `## 成對判斷結果（${judgeResults.length}）`;
  const sections = judgeResults.map((result, index) => {
    const evidenceLines =
      result.evidence.length > 0
        ? result.evidence.map((item) => `- ${item}`).join('\n')
        : language === 'en'
          ? '- none'
          : '- 無';
    const signalLines =
      result.learnableSignals.length > 0
        ? result.learnableSignals.map((item) => `- ${item}`).join('\n')
        : language === 'en'
          ? '- none'
          : '- 無';
    const overfitLines =
      result.overfitWarnings.length > 0
        ? result.overfitWarnings.map((item) => `- ${item}`).join('\n')
        : language === 'en'
          ? '- none'
          : '- 無';

    return language === 'en'
      ? `### Result ${index + 1}
- Pair Key: ${result.pairKey}
- Pair Type: ${result.pairType}
- Verdict: ${result.verdict}
- Winner: ${result.winner}
- Confidence: ${result.confidence}
- Pair Signal: ${result.pairSignal}
#### Analysis
${result.analysis}
#### Evidence
${evidenceLines}
#### Learnable Signals
${signalLines}
#### Overfit Warnings
${overfitLines}`
      : `### 結果 ${index + 1}
- Pair Key：${result.pairKey}
- Pair Type：${result.pairType}
- Verdict：${result.verdict}
- Winner：${result.winner}
- Confidence：${result.confidence}
- Pair Signal：${result.pairSignal}
#### Analysis
${result.analysis}
#### Evidence
${evidenceLines}
#### Learnable Signals
${signalLines}
#### Overfit Warnings
${overfitLines}`;
  });

  return `${header}\n${sections.join('\n\n')}\n\n`;
};

export const renderStructuredCompareSynthesisHints = (params: {
  language: ComparePromptLanguage;
  signalSnapshot: StructuredCompareSignalSnapshotView;
  derivedStopSignals?: CompareStopSignals;
  learnableSignals: string[];
  overfitWarnings: string[];
  conflictChecks: string[];
}): string => {
  const { language, signalSnapshot, derivedStopSignals, learnableSignals, overfitWarnings, conflictChecks } = params;
  const signalLines = [
    language === 'en'
      ? `- Progress Signal: ${signalSnapshot.progress || 'n/a'}`
      : `- Progress Signal：${signalSnapshot.progress || 'n/a'}`,
    language === 'en'
      ? `- Reference Gap Signal: ${signalSnapshot.gap || 'n/a'}`
      : `- Reference Gap Signal：${signalSnapshot.gap || 'n/a'}`,
    language === 'en'
      ? `- Prompt Validity Signal: ${signalSnapshot.promptValidity || 'n/a'}`
      : `- Prompt Validity Signal：${signalSnapshot.promptValidity || 'n/a'}`,
    language === 'en'
      ? `- Stability Signal: ${signalSnapshot.stability || 'n/a'}`
      : `- Stability Signal：${signalSnapshot.stability || 'n/a'}`,
    language === 'en'
      ? `- Derived Stop Recommendation: ${derivedStopSignals?.stopRecommendation || 'n/a'}`
      : `- Derived Stop Recommendation：${derivedStopSignals?.stopRecommendation || 'n/a'}`,
  ];

  const learnableSection =
    learnableSignals.length > 0
      ? learnableSignals.map((item) => `- ${item}`).join('\n')
      : language === 'en'
        ? '- none'
        : '- 無';
  const overfitSection =
    overfitWarnings.length > 0
      ? overfitWarnings.map((item) => `- ${item}`).join('\n')
      : language === 'en'
        ? '- none'
        : '- 無';
  const conflictSection =
    conflictChecks.length > 0
      ? conflictChecks.map((item) => `- ${item}`).join('\n')
      : language === 'en'
        ? '- none'
        : '- 無';

  return language === 'en'
    ? `## Deterministic Synthesis Hints
- Priority Order: targetBaseline > targetReference > referenceBaseline > targetReplica
${signalLines.join('\n')}

### Reusable Signal Candidates
${learnableSection}

### Overfit / Risk Candidates
${overfitSection}

### Conflict Checks
${conflictSection}

`
    : `## 綜合提示（確定性）
- Priority Order：targetBaseline > targetReference > referenceBaseline > targetReplica
${signalLines.join('\n')}

### 可複用訊號候選
${learnableSection}

### 過擬合 / 風險候選
${overfitSection}

### 衝突檢查
${conflictSection}

`;
};
