import { createAnalysisTemplate } from '../../builders';

export const template = createAnalysisTemplate(
  {
    id: 'evaluation-basic-system-prompt-iterate',
    name: '系統提示詞迭代評估',
    description: '基於迭代要求評估系統提示詞',
    language: 'zh',
    tags: ['evaluation', 'prompt-iterate', 'basic', 'system'],
  },
  {
    subjectLabel: '系統提示詞',
    roleName: '系統提示詞迭代分析專家',
  },
  true
);
