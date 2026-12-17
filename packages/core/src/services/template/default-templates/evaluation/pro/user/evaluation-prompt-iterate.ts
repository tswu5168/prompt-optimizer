import { createAnalysisTemplate } from '../../builders';

export const template = createAnalysisTemplate(
  {
    id: 'evaluation-pro-variable-prompt-iterate',
    name: '變量提示詞迭代評估',
    description: '基於迭代要求評估變量提示詞',
    language: 'zh',
    tags: ['evaluation', 'prompt-iterate', 'pro', 'user', 'variable'],
  },
  {
    subjectLabel: '變量提示詞',
    roleName: '變量提示詞迭代分析專家',
  },
  true
);
