import { createAnalysisTemplate } from '../../builders';

export const template = createAnalysisTemplate(
  {
    id: 'evaluation-pro-variable-prompt-only',
    name: '變量提示詞直接評估',
    description: '直接評估變量提示詞質量',
    language: 'zh',
    tags: ['evaluation', 'prompt-only', 'pro', 'user', 'variable'],
  },
  {
    subjectLabel: '變量提示詞',
    roleName: '變量提示詞分析專家',
  }
);
