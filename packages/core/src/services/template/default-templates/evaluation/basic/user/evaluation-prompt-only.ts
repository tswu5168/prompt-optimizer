import { createAnalysisTemplate } from '../../builders';

export const template = createAnalysisTemplate(
  {
    id: 'evaluation-basic-user-prompt-only',
    name: '使用者提示詞直接評估',
    description: '直接評估使用者提示詞質量',
    language: 'zh',
    tags: ['evaluation', 'prompt-only', 'basic', 'user'],
  },
  {
    subjectLabel: '使用者提示詞',
    roleName: '使用者提示詞分析專家',
  }
);
