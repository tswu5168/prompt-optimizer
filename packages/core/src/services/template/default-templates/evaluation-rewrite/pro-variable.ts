import { createEvaluationRewriteTemplate } from './builders';

export const template = createEvaluationRewriteTemplate(
  {
    id: 'evaluation-rewrite-pro-variable',
    name: '變量提示詞評估後智能改寫',
    description: '基於評估結果重寫當前工作區變量使用者提示詞',
    language: 'zh',
    tags: ['evaluation', 'rewrite', 'pro', 'variable'],
  },
  {
    subjectLabel: '變量使用者提示詞',
  }
);
