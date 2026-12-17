import { createCompareTemplate } from '../../builders';

export const template = createCompareTemplate(
  {
    id: 'evaluation-pro-variable-compare',
    name: '變量模式對比評估',
    description: '基於多測試快照對當前工作區變量提示詞進行對比評估',
    language: 'zh',
    tags: ['evaluation', 'compare', 'pro', 'user', 'variable'],
  },
  {
    subjectLabel: '變量提示詞',
    roleName: '變量提示詞對比評估專家',
  }
);
