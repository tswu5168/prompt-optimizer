import { describe, expect, it } from 'vitest';
import {
  buildStructuredComparePairJudgeMessages,
  buildStructuredCompareSynthesisMessages,
} from '../../../src/services/evaluation/structured-compare-prompts';

describe('structured-compare-prompts', () => {
  it('builds zh pair-judge prompt without escaping rendered evidence', () => {
    const messages = buildStructuredComparePairJudgeMessages({
      language: 'zh',
      pairGuidance: '- 如果更強一側只是更貼合當前樣例，應下調結論。',
      payload: {
        scenario: {
          language: 'zh',
          pairKey: 'target-vs-baseline',
          pairType: 'targetBaseline',
          pairLabel: 'Target vs Previous',
          purpose: '判斷當前版本是否進步',
          signalName: 'progress',
          allowedSignalValues: ['improved', 'flat', 'regressed', 'unclear'],
          focusBrief: '優先檢查結構穩定性',
        },
        roleBindings: [
          {
            snapshotId: 'snap-a',
            snapshotLabel: 'A',
            role: 'target',
            roleLabel: 'Target',
          },
        ],
        testCases: [
          {
            id: 'tc-1',
            label: '測試用例 tc-1',
            input: {
              kind: 'text',
              label: '任務輸入',
              content: 'Input A',
            },
          },
        ],
        leftSnapshot: {
          id: 'snap-a',
          label: 'A',
          role: 'target',
          roleLabel: 'Target',
          testCaseId: 'tc-1',
          promptRef: { kind: 'workspace', label: 'Workspace' },
          promptText: 'Prompt A',
          output: 'Output A',
        },
        rightSnapshot: {
          id: 'snap-b',
          label: 'B',
          role: 'baseline',
          roleLabel: 'Baseline',
          testCaseId: 'tc-1',
          promptRef: { kind: 'version', label: 'Previous' },
          promptText: 'Prompt B',
          output: 'Output B',
        },
      },
    });

    expect(messages).toHaveLength(2);
    expect(messages[0].content).toContain('結構化對比成對判斷專家');
    expect(messages[0].content).toContain('"pairKey": "target-vs-baseline"');
    expect(messages[0].content).toContain('硬邊界違例屬於真實負面證據');
    expect(messages[0].content).toContain('“效果方向”和“泛化風險”必須分開判斷');
    expect(messages[0].content).toContain('analysis、evidence、verdict、winner 和 pairSignal 必須互相一致');
    expect(messages[1].content).toContain('Pair Judge Evidence Payload (JSON):');
    expect(messages[1].content).toContain('"roleBindings"');
    expect(messages[1].content).toContain('"allowedSignalValues"');
    expect(messages[1].content).toContain('"focusBrief": "優先檢查結構穩定性"');
    expect(messages[1].content).toContain('Output A');
    expect(messages[1].content).not.toContain('&#x3D;');
  });

  it('builds en synthesis prompt with scenario and hints', () => {
    const messages = buildStructuredCompareSynthesisMessages({
      language: 'en',
      payload: {
        scenario: {
          language: 'en',
          roleName: 'Structured System Prompt Compare Synthesizer',
          subjectLabel: 'system prompt',
          sharedCompareInputs: true,
          samePromptAcrossSnapshots: false,
          crossModelComparison: true,
          focusBrief: 'Keep reusable improvements only',
        },
        roleBindings: [
          {
            snapshotId: 'snap-a',
            snapshotLabel: 'A',
            role: 'target',
            roleLabel: 'Target',
          },
        ],
        deterministicHints: {
          priorityOrder: ['targetBaseline', 'targetReference'],
          signalSnapshot: {
            progress: 'improved',
          },
          derivedStopSignals: {
            stopRecommendation: 'review',
          },
          learnableSignals: ['Keep structure stable'],
          overfitWarnings: ['Avoid sample hacks'],
          conflictSignals: [
            {
              key: 'sampleOverfitRiskVisible',
              description: 'Prefer conservative conclusions when overfit risk is visible.',
            },
          ],
        },
        judgeResults: [
          {
            pairKey: 'target-vs-baseline',
            pairType: 'targetBaseline',
            pairSignal: 'improved',
          },
        ],
      },
    });

    expect(messages).toHaveLength(2);
    expect(messages[0].content).toContain('Structured System Prompt Compare Synthesizer');
    expect(messages[0].content).toContain('"compareMode": "generic | structured"');
    expect(messages[0].content).toContain('internal inconsistency between its analysis and its evidence');
    expect(messages[1].content).toContain('Synthesis Payload (JSON):');
    expect(messages[1].content).toContain('"sharedCompareInputs": true');
    expect(messages[1].content).toContain('"crossModelComparison": true');
    expect(messages[1].content).toContain('"deterministicHints"');
    expect(messages[1].content).toContain('"judgeResults"');
  });
});
