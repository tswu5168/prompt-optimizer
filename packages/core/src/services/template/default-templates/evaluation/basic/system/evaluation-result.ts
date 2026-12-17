import { createResultTemplate } from '../../builders';

export const template = createResultTemplate(
  {
    id: 'evaluation-basic-system-result',
    name: '系統提示詞結果評估',
    description: '評估單個系統提示詞測試結果的效果',
    language: 'zh',
    tags: ['evaluation', 'result', 'basic', 'system'],
  },
  {
    subjectLabel: '系統提示詞',
    roleName: '系統提示詞結果評估專家',
  }
);
