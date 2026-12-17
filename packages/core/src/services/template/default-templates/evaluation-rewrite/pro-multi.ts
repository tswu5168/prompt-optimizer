import { createEvaluationRewriteTemplate } from './builders';

export const template = createEvaluationRewriteTemplate(
  {
    id: 'evaluation-rewrite-pro-multi',
    name: '多消息提示詞評估後智能改寫',
    description: '基於評估結果重寫當前工作區多消息 system 提示詞',
    language: 'zh',
    tags: ['evaluation', 'rewrite', 'pro', 'multi'],
  },
  {
    subjectLabel: '多消息 system 提示詞',
  }
);
