import { createCompareTemplate } from '../../builders';

export const template = createCompareTemplate(
  {
    id: 'evaluation-pro-multi-compare',
    name: '上下文消息對比評估',
    description: '基於多測試快照對當前工作區上下文消息提示詞進行對比評估',
    language: 'zh',
    tags: ['evaluation', 'compare', 'pro', 'system', 'multi'],
  },
  {
    subjectLabel: '上下文消息提示詞',
    roleName: '上下文消息對比評估專家',
  }
);
