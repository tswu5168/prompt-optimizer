import { createResultTemplate } from '../../builders';

export const template = createResultTemplate(
  {
    id: 'evaluation-pro-variable-result',
    name: '變量模式結果評估',
    description: '評估變量模式下單個結果的效果',
    language: 'zh',
    tags: ['evaluation', 'result', 'pro', 'user', 'variable'],
  },
  {
    subjectLabel: '變量提示詞',
    roleName: '變量提示詞結果評估專家',
  }
);
