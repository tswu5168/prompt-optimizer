import { describe, expect, it } from 'vitest';
import type {
  EvaluationResponse,
  EvaluationType,
} from '../../../src/services/evaluation/types';
import {
  buildRewritePayload,
  buildRewriteFromEvaluationContext,
  buildRewritePromptFromEvaluation,
  normalizeRewriteLocaleLanguage,
} from '../../../src/services/evaluation/rewrite-from-evaluation';

const createEvaluationResponse = (
  overall: number,
  type: EvaluationType = 'result'
): EvaluationResponse => ({
  type,
  score: {
    overall,
    dimensions: [
      {
        key: 'overall',
        label: 'Overall',
        score: overall,
      },
    ],
  },
  improvements: [],
  summary: `score-${overall}`,
  patchPlan: [],
});

describe('rewrite-from-evaluation', () => {
  it('builds a JSON-payload compare rewrite brief in Chinese', () => {
    const input = buildRewritePromptFromEvaluation({
      type: 'compare',
      mode: {
        functionMode: 'basic',
        subMode: 'system',
      },
      workspacePrompt: [
        '你是風險分級助手。',
        '只輸出 JSON 對象，字段為 level, rationale, next_action。',
        '不要輸出解釋或程式碼塊。',
      ].join('\n'),
      referencePrompt: '你是風險分級助手。輸出 level, rationale, next_action。',
      result: {
        ...createEvaluationResponse(88, 'compare'),
        summary: '當前版本比上一版本更穩定，但和參考模型相比還有輕微格式差距。',
        improvements: [
          '把輸出結構約束寫得更前置，並明確結尾不要附加解釋。',
          '把輸出結構約束寫得更前置，並明確結尾不要附加解釋。',
        ],
        patchPlan: [
          {
            op: 'replace',
            instruction: '將輸出格式要求前置，並保留禁止附加說明的邊界。',
            oldText: '請回答問題。',
            newText: '請先按固定結構回答，並且不要附加解釋。',
          },
        ],
        metadata: {
          compareStopSignals: {
            targetVsBaseline: 'improved',
            targetVsReferenceGap: 'minor',
            improvementHeadroom: 'low',
            overfitRisk: 'medium',
            stopRecommendation: 'continue',
            stopReasons: ['still trailing the reference on format consistency'],
          },
          compareInsights: {
            progressSummary: {
              pairKey: 'target-vs-baseline',
              pairType: 'targetBaseline',
              pairLabel: 'Target vs Previous',
              pairSignal: 'improved',
              verdict: 'left-better',
              confidence: 'high',
              analysis: '當前版本結構更清晰，漏項更少。',
            },
            pairHighlights: [
              {
                pairKey: 'target-vs-baseline',
                pairType: 'targetBaseline',
                pairLabel: 'Target vs Previous',
                pairSignal: 'improved',
                verdict: 'left-better',
                confidence: 'high',
                analysis: '當前版本結構更清晰，漏項更少。',
              },
            ],
            learnableSignals: [
              '保留顯式步驟結構。',
              '保留顯式步驟結構。',
            ],
            overfitWarnings: [
              '不要為了這條樣例單獨添加領域規則。',
              '不要為了這條樣例單獨添加領域規則。',
            ],
            conflictSignals: [
              'sampleOverfitRiskVisible',
            ],
          },
        },
      },
    });

    expect(input).toContain('Rewrite Payload (JSON):');
    expect(input).toContain('"evaluationTypeLabel": "對比評估"');
    expect(input).toContain('"workspacePrompt": "你是風險分級助手。\\n只輸出 JSON 對象');
    expect(input).toContain('"referencePrompt": "你是風險分級助手。輸出 level, rationale, next_action。"');
    expect(input).toContain('"compareStopSignals"');
    expect(input).toContain('"compareInsights"');
    expect(input).toContain('"rewriteGuidance"');
    expect(input).toContain('"recommendation": "rewrite"');
    expect(input).toContain('"priorityMoves"');
    expect(input).toContain('"focusSummaryLines"');
    expect(input).toContain('"supportEvidenceLines"');
    expect(input).toContain('"sampleOverfitRiskVisible"');
    expect(input).toContain('只輸出提示詞正文');
    expect(input).toContain('如果 recommendation 是 "skip"');
    expect(input).toContain('先看 "compressedEvaluation.rewriteGuidance.priorityMoves"');
  });

  it('emits English rewrite guidance for design-only analysis', () => {
    const input = buildRewritePromptFromEvaluation(
      {
        type: 'prompt-only',
        mode: {
          functionMode: 'basic',
          subMode: 'user',
        },
        language: 'en',
        workspacePrompt: 'Return JSON with keys title and tags only.',
        result: {
          ...createEvaluationResponse(76, 'prompt-only'),
          summary: 'The prompt intent is clear, but the response boundary is still loose.',
          improvements: [
            'Move the output format requirement earlier.',
          ],
        },
      }
    );

    expect(input).toContain('Rewrite the current workspace user prompt into one complete new version');
    expect(input).toContain('Rewrite Payload (JSON):');
    expect(input).toContain('"workspacePrompt": "Return JSON with keys title and tags only."');
    expect(input).toContain('Preserve the original prompt');
    expect(input).toContain('use it as the contract anchor for the repair');
    expect(input).toContain('Do not wrap it as JSON');
    expect(input).toContain('"evaluationTypeLabel": "Prompt Design Analysis"');
    expect(input).toContain('"improvements"');
    expect(input).toContain('"rewriteGuidance"');
    expect(input).toContain('"recommendation": "rewrite"');
    expect(input).toContain('"Move the output format requirement earlier."');
    expect(input).toContain('If the recommendation is "skip"');
    expect(input).toContain('priorityMoves');
  });

  it('builds structured context with section flags for templates', () => {
    const context = buildRewriteFromEvaluationContext({
      type: 'result',
      mode: {
        functionMode: 'pro',
        subMode: 'multi',
      },
      result: {
        ...createEvaluationResponse(82, 'result'),
        improvements: ['先澄清再建議。'],
      },
    });

    expect(context.subjectLabel).toBe('多消息 system 提示詞');
    expect(context.hasDimensionScoreLines).toBe(true);
    expect(context.hasRewriteTargetLines).toBe(true);
    expect(context.isResultEvaluation).toBe(true);
    expect(context.isCompareEvaluation).toBe(false);
  });

  it('builds a structured rewrite payload object', () => {
    const payload = buildRewritePayload({
      type: 'compare',
      mode: {
        functionMode: 'basic',
        subMode: 'system',
      },
      language: 'zh',
      workspacePrompt: '當前工作區 prompt',
      referencePrompt: '上一版 prompt',
      result: {
        ...createEvaluationResponse(81, 'compare'),
        summary: '比較總結',
        improvements: ['改進 A'],
        metadata: {
          compareStopSignals: {
            targetVsBaseline: 'improved',
            stopRecommendation: 'continue',
          },
          compareInsights: {
            learnableSignals: ['結構訊號'],
            overfitWarnings: ['樣例擬合風險'],
            conflictSignals: ['sampleOverfitRiskVisible'],
          },
        },
      },
    });

    expect(payload.scenario.evaluationTypeLabel).toBe('對比評估');
    expect(payload.sourcePrompts.workspacePrompt).toBe('當前工作區 prompt');
    expect(payload.sourcePrompts.referencePrompt).toBe('上一版 prompt');
    expect(payload.compressedEvaluation.compareStopSignals?.targetVsBaseline).toBe('improved');
    expect(payload.compressedEvaluation.compareInsights?.learnableSignals).toEqual(['結構訊號']);
    expect(payload.compressedEvaluation.rewriteGuidance.recommendation).toBe('rewrite');
    expect(payload.compressedEvaluation.rewriteGuidance.focusAreas).toEqual(['generalization']);
    expect(payload.compressedEvaluation.rewriteGuidance.priorityMoves[0]).toContain('樣例觸發式規則');
    expect(payload.compressedEvaluation.learnableSignalLines).toEqual(['結構訊號']);
    expect(payload.compressedEvaluation.overfitWarningLines).toEqual(['樣例擬合風險']);
  });

  it('marks flat no-gap compare results as skip for rewrite gating', () => {
    const payload = buildRewritePayload({
      type: 'compare',
      mode: {
        functionMode: 'basic',
        subMode: 'system',
      },
      language: 'zh',
      workspacePrompt: '當前工作區 prompt',
      referencePrompt: '上一版 prompt',
      result: {
        ...createEvaluationResponse(84, 'compare'),
        summary: '核心結論等價，沒有明顯改進空間。',
        metadata: {
          compareStopSignals: {
            targetVsBaseline: 'flat',
            targetVsReferenceGap: 'none',
            improvementHeadroom: 'medium',
            overfitRisk: 'medium',
            stopRecommendation: 'continue',
          },
          compareInsights: {
            conflictSignals: ['sampleOverfitRiskVisible'],
          },
        },
      },
    });

    expect(payload.compressedEvaluation.rewriteGuidance.recommendation).toBe('skip');
    expect(payload.compressedEvaluation.rewriteGuidance.reasons[0]).toContain('flat');
  });

  it('marks low-headroom closed-gap compare results as minor rewrite', () => {
    const payload = buildRewritePayload({
      type: 'compare',
      mode: {
        functionMode: 'basic',
        subMode: 'system',
      },
      language: 'en',
      workspacePrompt: 'Current workspace prompt',
      referencePrompt: 'Previous prompt',
      result: {
        ...createEvaluationResponse(91, 'compare'),
        summary: 'Already strong, but there may still be tiny generalization polish.',
        metadata: {
          compareStopSignals: {
            targetVsBaseline: 'improved',
            targetVsReferenceGap: 'none',
            improvementHeadroom: 'low',
            overfitRisk: 'medium',
            stopRecommendation: 'review',
          },
          compareInsights: {
            conflictSignals: ['sampleOverfitRiskVisible'],
          },
        },
      },
    });

    expect(payload.compressedEvaluation.rewriteGuidance.recommendation).toBe('minor-rewrite');
    expect(payload.compressedEvaluation.rewriteGuidance.reasons.join(' ')).toContain('minimal');
  });

  it('adds decision-stability guidance when compare detects replica instability', () => {
    const payload = buildRewritePayload({
      type: 'compare',
      mode: {
        functionMode: 'basic',
        subMode: 'system',
      },
      language: 'en',
      workspacePrompt: 'Current workspace prompt',
      referencePrompt: 'Previous prompt',
      result: {
        ...createEvaluationResponse(78, 'compare'),
        summary: 'The current prompt looks stronger once, but the recommendation is unstable across replicas.',
        metadata: {
          compareStopSignals: {
            targetVsBaseline: 'improved',
            targetVsReferenceGap: 'none',
            improvementHeadroom: 'low',
            overfitRisk: 'high',
            stopRecommendation: 'review',
          },
          compareInsights: {
            conflictSignals: [
              'improvementUnstableAcrossReplicas',
              'sampleOverfitRiskVisible',
            ],
          },
        },
      },
    });

    expect(payload.compressedEvaluation.rewriteGuidance.recommendation).toBe('rewrite');
    expect(payload.compressedEvaluation.rewriteGuidance.focusAreas).toContain('decision-stability');
    expect(payload.compressedEvaluation.rewriteGuidance.priorityMoves.join(' ')).toContain('decision criteria');
    expect(payload.compressedEvaluation.rewriteGuidance.priorityMoves.join(' ')).toContain('tie-break');
  });

  it('normalizes locale into supported rewrite languages', () => {
    expect(normalizeRewriteLocaleLanguage('en-US')).toBe('en');
    expect(normalizeRewriteLocaleLanguage('EN')).toBe('en');
    expect(normalizeRewriteLocaleLanguage('zh-CN')).toBe('zh');
    expect(normalizeRewriteLocaleLanguage(undefined)).toBe('zh');
  });
});
