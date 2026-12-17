import { createCompareTemplate } from '../../builders';

export const template = createCompareTemplate(
  {
    id: 'evaluation-basic-user-compare',
    name: '使用者提示詞對比評估',
    description: '基於多測試快照對當前工作區使用者提示詞進行對比評估',
    language: 'zh',
    tags: ['evaluation', 'compare', 'basic', 'user'],
  },
  {
    subjectLabel: '使用者提示詞',
    roleName: '使用者提示詞對比評估專家',
  }
);
