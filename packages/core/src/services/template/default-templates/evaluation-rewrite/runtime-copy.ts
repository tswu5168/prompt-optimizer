import type {
  CompareConflictSignal,
  CompareInsights,
  CompareStopSignals,
  EvaluationModeConfig,
  EvaluationResponse,
  EvaluationType,
} from '../../../evaluation/types';

export type RewriteLanguage = 'zh' | 'en';
export type RewriteRecommendation = 'skip' | 'minor-rewrite' | 'rewrite';
export type RewriteFocusArea =
  | 'contract-repair'
  | 'generalization'
  | 'decision-stability';

const normalizeInlineText = (content: string | undefined): string =>
  (content || '').replace(/\s+/gu, ' ').trim();

const truncateInline = (value: string | undefined, maxLength = 140): string => {
  const normalized = normalizeInlineText(value);
  if (!normalized) return '';

  return normalized.length > maxLength
    ? `${normalized.slice(0, maxLength)}...`
    : normalized;
};

const collectUniqueLines = (
  values: Array<string | undefined>,
  options?: {
    limit?: number;
    maxLength?: number;
  },
): string[] => {
  const limit = options?.limit ?? 5;
  const maxLength = options?.maxLength ?? 220;
  const seen = new Set<string>();
  const lines: string[] = [];

  for (const value of values) {
    const normalized = normalizeInlineText(value);
    if (!normalized) continue;

    const dedupeKey = normalized.toLocaleLowerCase();
    if (seen.has(dedupeKey)) continue;

    seen.add(dedupeKey);
    lines.push(truncateInline(normalized, maxLength));

    if (lines.length >= limit) {
      break;
    }
  }

  return lines;
};

const subjectLabelsZh: Record<string, string> = {
  'basic:system': '系統提示詞',
  'basic:user': '使用者提示詞',
  'pro:multi': '多消息 system 提示詞',
  'pro:variable': '變量使用者提示詞',
  'image:text2image': '文生圖提示詞',
  'image:image2image': '圖生圖提示詞',
};

const subjectLabelsEn: Record<string, string> = {
  'basic:system': 'system prompt',
  'basic:user': 'user prompt',
  'pro:multi': 'multi-message system prompt',
  'pro:variable': 'variable user prompt',
  'image:text2image': 'text-to-image prompt',
  'image:image2image': 'image-to-image prompt',
};

const evaluationTypeLabels = {
  zh: {
    result: '單結果評估',
    compare: '對比評估',
    'prompt-only': '提示詞分析',
    'prompt-iterate': '迭代分析',
  },
  en: {
    result: 'Single Result Evaluation',
    compare: 'Compare Evaluation',
    'prompt-only': 'Prompt Design Analysis',
    'prompt-iterate': 'Prompt Iterate Analysis',
  },
} as const;

export const resolveEvaluationRewriteSubjectLabel = (
  mode: EvaluationModeConfig,
  language: RewriteLanguage,
): string => {
  const key = `${mode.functionMode}:${mode.subMode}`;
  const labels = language === 'en' ? subjectLabelsEn : subjectLabelsZh;

  return labels[key] || (language === 'en' ? 'workspace prompt' : '工作區提示詞');
};

export const resolveEvaluationRewriteTypeLabel = (
  type: EvaluationType,
  language: RewriteLanguage,
): string | undefined => {
  const labels = language === 'en' ? evaluationTypeLabels.en : evaluationTypeLabels.zh;

  return labels[type];
};

export const formatEvaluationRewriteConflictSignal = (
  signal: CompareConflictSignal,
  language: RewriteLanguage,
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

export const buildEvaluationRewriteGuidance = (params: {
  type: EvaluationType;
  language: RewriteLanguage;
  workspacePrompt?: string;
  stopSignals?: CompareStopSignals;
  compareInsights?: CompareInsights;
}): {
  recommendation: RewriteRecommendation;
  reasons: string[];
  focusAreas: RewriteFocusArea[];
  priorityMoves: string[];
} => {
  const { type, language, workspacePrompt, stopSignals, compareInsights } = params;
  const conflictSignals = new Set(compareInsights?.conflictSignals || []);
  const reasons: string[] = [];
  const focusAreas = new Set<RewriteFocusArea>();
  const priorityMoves: string[] = [];

  if (type !== 'compare') {
    return {
      recommendation: 'rewrite',
      reasons: [
        language === 'en'
          ? 'This is not a compare evaluation, so the rewrite flow should apply the evaluation evidence normally.'
          : '當前不是對比評估結果，應按評估證據正常執行改寫。',
      ],
      focusAreas: [],
      priorityMoves: [],
    };
  }

  if (!workspacePrompt?.trim()) {
    return {
      recommendation: 'rewrite',
      reasons: [
        language === 'en'
          ? 'No workspace prompt snapshot is available, so the rewrite flow cannot safely short-circuit.'
          : '缺少當前工作區提示詞快照，無法安全短路為 no-op。',
      ],
      focusAreas: [],
      priorityMoves: [],
    };
  }

  if (stopSignals?.stopRecommendation === 'stop') {
    reasons.push(
      language === 'en'
        ? 'Compare already recommends stopping, so the safest action is to keep the current workspace prompt unchanged.'
        : '對比評估已經建議停止最佳化，最保守的動作就是保持當前工作區提示詞不變。'
    );

    return {
      recommendation: 'skip',
      reasons,
      focusAreas: [],
      priorityMoves: [],
    };
  }

  const hasRegressionConflict = conflictSignals.has('regressionOutweighsCosmeticGains');
  const hasUnsupportedImprovementConflict = conflictSignals.has('improvementNotSupportedOnReference');
  const hasInstabilityConflict = conflictSignals.has('improvementUnstableAcrossReplicas');
  const hasOverfitRisk =
    stopSignals?.overfitRisk === 'medium' ||
    stopSignals?.overfitRisk === 'high' ||
    conflictSignals.has('sampleOverfitRiskVisible');

  if (hasRegressionConflict || hasUnsupportedImprovementConflict) {
    focusAreas.add('contract-repair');
    priorityMoves.push(
      language === 'en'
        ? 'Repair regressions first: preserve the stable schema, field names, output contract, and protocol boundaries before adding nicer wording.'
        : '先修復回退：優先恢復穩定的 schema、字段名、輸出 contract 與協議邊界，再考慮更好看的表達。'
    );
  }

  if (hasOverfitRisk) {
    focusAreas.add('generalization');
    priorityMoves.push(
      language === 'en'
        ? 'Remove or weaken sample-specific trigger rules. Prefer reusable principles that should still hold on different inputs.'
        : '刪除或弱化樣例觸發式規則，優先改寫成跨輸入也應成立的通用原則。'
    );
  }

  if (hasInstabilityConflict) {
    focusAreas.add('decision-stability');
    priorityMoves.push(
      language === 'en'
        ? 'Add explicit decision criteria for core verdict fields, so the model does not change its conclusion across replicas when the evidence is similar.'
        : '為核心結論字段補上顯式判定標準，避免證據相近時在不同執行裡得出不同結論。'
    );
    priorityMoves.push(
      language === 'en'
        ? 'Add a tie-break or conservative fallback rule for mixed or underspecified evidence, instead of leaving the final recommendation implicit.'
        : '為證據混合或不足的情況補上 tie-break / 保守預設規則，不要把最終結論留給模型自由發揮。'
    );
    priorityMoves.push(
      language === 'en'
        ? 'Separate formatting requirements from decision logic: keep the JSON contract, but prioritize stabilizing recommendation logic over cosmetic wording.'
        : '把格式要求和決策邏輯分開寫：保留 JSON contract，但優先穩定 recommendation 的判定邏輯，而不是隻修表面措辭。'
    );
  }

  const isFlatAndClosedGap =
    stopSignals?.targetVsBaseline === 'flat' &&
    stopSignals?.targetVsReferenceGap === 'none' &&
    stopSignals?.improvementHeadroom !== 'high' &&
    !hasRegressionConflict &&
    !hasUnsupportedImprovementConflict &&
    !hasInstabilityConflict;

  if (isFlatAndClosedGap) {
    reasons.push(
      language === 'en'
        ? 'Target vs baseline is flat and the reference gap is already closed, so a rewrite is more likely to create noise than value.'
        : '當前版本相對 baseline 為 flat，且與 reference 的差距已經閉合，再改寫更可能引入噪音而不是帶來真實收益。'
    );

    if (stopSignals?.overfitRisk === 'medium' || stopSignals?.overfitRisk === 'high') {
      reasons.push(
        language === 'en'
          ? 'Keep the current prompt unchanged unless later evidence shows a real generalization issue.'
          : '即使存在一定過擬合擔憂，也應先保持當前 prompt 不變，等待後續更強證據再改。'
      );
    }

    return {
      recommendation: 'skip',
      reasons,
      focusAreas: Array.from(focusAreas),
      priorityMoves: Array.from(new Set(priorityMoves)),
    };
  }

  const isNearDoneButNotStop =
    (stopSignals?.targetVsBaseline === 'improved' || stopSignals?.targetVsBaseline === 'flat') &&
    stopSignals?.targetVsReferenceGap === 'none' &&
    stopSignals?.improvementHeadroom === 'low' &&
    !hasRegressionConflict &&
    !hasUnsupportedImprovementConflict &&
    !hasInstabilityConflict;

  if (isNearDoneButNotStop) {
    reasons.push(
      language === 'en'
        ? 'Most of the useful gain is already present, so only minimal, contract-preserving edits are justified.'
        : '當前主要收益已經基本到位，只適合做最小、保守、保持 contract 的微調。'
    );

    if (stopSignals?.overfitRisk === 'medium' || conflictSignals.has('sampleOverfitRiskVisible')) {
      reasons.push(
        language === 'en'
          ? 'If you touch the prompt at all, focus on small generalization-oriented wording repairs rather than a broad rewrite.'
          : '如果還要改，只能做輕量泛化修補，不能再做大幅重寫。'
      );
    }

    return {
      recommendation: 'minor-rewrite',
      reasons,
      focusAreas: Array.from(focusAreas),
      priorityMoves: Array.from(new Set(priorityMoves)),
    };
  }

  reasons.push(
    language === 'en'
      ? 'There is still meaningful improvement headroom or unresolved risk, so a substantive rewrite remains justified.'
      : '當前仍存在明確改進空間或未解決風險，繼續做實質性改寫仍然有必要。'
  );

  if (hasRegressionConflict) {
    reasons.push(
      language === 'en'
        ? 'Regression against the baseline must be repaired before pursuing cosmetic gains.'
        : '需要先修復相對 baseline 的回退，再談其他表層最佳化。'
    );
  }

  if (hasUnsupportedImprovementConflict) {
    reasons.push(
      language === 'en'
        ? 'The current prompt change is not supported on the reference side, so the rewrite should actively repair unsupported drift.'
        : '當前改動在 reference 側不被支援，改寫時應主動修復這種不被支援的漂移。'
    );
  }

  if (hasInstabilityConflict) {
    reasons.push(
      language === 'en'
        ? 'Replica evidence shows instability, so the rewrite should target decision stability rather than superficial formatting.'
        : 'replica 證據顯示當前行為不穩定，改寫時應優先修復決策穩定性，而不是隻修表面格式。'
    );
  }

  return {
    recommendation: 'rewrite',
    reasons,
    focusAreas: Array.from(focusAreas),
    priorityMoves: Array.from(new Set(priorityMoves)),
  };
};

export const buildEvaluationRewriteFocusSummaryLines = (
  compareInsights: CompareInsights | undefined,
  language: RewriteLanguage,
): string[] =>
  collectUniqueLines(
    [
      compareInsights?.progressSummary
        ? `${language === 'en' ? 'Progress' : '進步判斷'}: ${compareInsights.progressSummary.pairLabel} | signal=${compareInsights.progressSummary.pairSignal} | verdict=${compareInsights.progressSummary.verdict} | confidence=${compareInsights.progressSummary.confidence} | ${compareInsights.progressSummary.analysis}`
        : undefined,
      compareInsights?.referenceGapSummary
        ? `${language === 'en' ? 'Reference Gap' : '參考差距'}: ${compareInsights.referenceGapSummary.pairLabel} | signal=${compareInsights.referenceGapSummary.pairSignal} | verdict=${compareInsights.referenceGapSummary.verdict} | confidence=${compareInsights.referenceGapSummary.confidence} | ${compareInsights.referenceGapSummary.analysis}`
        : undefined,
      compareInsights?.promptChangeSummary
        ? `${language === 'en' ? 'Prompt Change Validity' : '改動有效性'}: ${compareInsights.promptChangeSummary.pairLabel} | signal=${compareInsights.promptChangeSummary.pairSignal} | verdict=${compareInsights.promptChangeSummary.verdict} | confidence=${compareInsights.promptChangeSummary.confidence} | ${compareInsights.promptChangeSummary.analysis}`
        : undefined,
      compareInsights?.stabilitySummary
        ? `${language === 'en' ? 'Stability' : '穩定性'}: ${compareInsights.stabilitySummary.pairLabel} | signal=${compareInsights.stabilitySummary.pairSignal} | verdict=${compareInsights.stabilitySummary.verdict} | confidence=${compareInsights.stabilitySummary.confidence} | ${compareInsights.stabilitySummary.analysis}`
        : undefined,
    ],
    { limit: 4, maxLength: 260 }
  );

export const buildEvaluationRewriteTargetLines = (
  result: EvaluationResponse,
  language: RewriteLanguage,
): string[] =>
  collectUniqueLines(
    [
      result.summary
        ? `${language === 'en' ? 'Overall' : '總評'}: ${result.summary}`
        : undefined,
      ...(result.improvements || []).map((line) =>
        `${language === 'en' ? 'Priority' : '優先項'}: ${line}`
      ),
    ],
    { limit: 6, maxLength: 240 }
  );
