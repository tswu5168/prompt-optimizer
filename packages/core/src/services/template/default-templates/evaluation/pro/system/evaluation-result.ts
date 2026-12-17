import { createResultTemplate } from '../../builders';

export const template = createResultTemplate(
  {
    id: 'evaluation-pro-multi-result',
    name: '上下文消息結果評估',
    description: '評估多消息模式下單個結果的效果',
    language: 'zh',
    tags: ['evaluation', 'result', 'pro', 'system', 'multi'],
  },
  {
    subjectLabel: '上下文消息提示詞',
    roleName: '上下文消息結果評估專家',
  }
);
