import { createAnalysisTemplate } from '../../builders';

export const template = createAnalysisTemplate(
  {
    id: 'evaluation-basic-system-prompt-only',
    name: '系統提示詞直接評估',
    description: '直接評估系統提示詞質量',
    language: 'zh',
    tags: ['evaluation', 'prompt-only', 'basic', 'system'],
  },
  {
    subjectLabel: '系統提示詞',
    roleName: '系統提示詞分析專家',
  }
);
