import { createEvaluationRewriteTemplate } from './builders';

export const template = createEvaluationRewriteTemplate(
  {
    id: 'evaluation-rewrite-generic',
    name: '評估後智能改寫',
    description: '基於評估結果重寫當前工作區提示詞',
    language: 'zh',
    tags: ['evaluation', 'rewrite', 'generic'],
  },
  {
    subjectLabel: '工作區提示詞',
  }
);
