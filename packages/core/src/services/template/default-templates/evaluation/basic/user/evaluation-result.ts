import { createResultTemplate } from '../../builders';

export const template = createResultTemplate(
  {
    id: 'evaluation-basic-user-result',
    name: '使用者提示詞結果評估',
    description: '評估單個使用者提示詞測試結果的效果',
    language: 'zh',
    tags: ['evaluation', 'result', 'basic', 'user'],
  },
  {
    subjectLabel: '使用者提示詞',
    roleName: '使用者提示詞結果評估專家',
  }
);
