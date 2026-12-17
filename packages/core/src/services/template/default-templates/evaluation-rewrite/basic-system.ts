import { createEvaluationRewriteTemplate } from './builders';

export const template = createEvaluationRewriteTemplate(
  {
    id: 'evaluation-rewrite-basic-system',
    name: '系統提示詞評估後智能改寫',
    description: '基於評估結果重寫當前工作區系統提示詞',
    language: 'zh',
    tags: ['evaluation', 'rewrite', 'basic', 'system'],
  },
  {
    subjectLabel: '系統提示詞',
  }
);
