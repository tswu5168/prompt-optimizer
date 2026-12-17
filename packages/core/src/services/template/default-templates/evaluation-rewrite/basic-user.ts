import { createEvaluationRewriteTemplate } from './builders';

export const template = createEvaluationRewriteTemplate(
  {
    id: 'evaluation-rewrite-basic-user',
    name: '使用者提示詞評估後智能改寫',
    description: '基於評估結果重寫當前工作區使用者提示詞',
    language: 'zh',
    tags: ['evaluation', 'rewrite', 'basic', 'user'],
  },
  {
    subjectLabel: '使用者提示詞',
  }
);
