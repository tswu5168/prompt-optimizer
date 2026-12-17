import { createAnalysisTemplate } from '../../builders';

export const template = createAnalysisTemplate(
  {
    id: 'evaluation-basic-user-prompt-iterate',
    name: '使用者提示詞迭代評估',
    description: '基於迭代要求評估使用者提示詞',
    language: 'zh',
    tags: ['evaluation', 'prompt-iterate', 'basic', 'user'],
  },
  {
    subjectLabel: '使用者提示詞',
    roleName: '使用者提示詞迭代分析專家',
  },
  true
);
