import { createCompareTemplate } from '../../builders';

export const template = createCompareTemplate(
  {
    id: 'evaluation-basic-system-compare',
    name: '系統提示詞對比評估',
    description: '基於多測試快照對當前工作區系統提示詞進行對比評估',
    language: 'zh',
    tags: ['evaluation', 'compare', 'basic', 'system'],
  },
  {
    subjectLabel: '系統提示詞',
    roleName: '系統提示詞對比評估專家',
  }
);
