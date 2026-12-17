import { createStructuredCompareTemplate } from './builders';

export const template = createStructuredCompareTemplate(
  {
    id: 'evaluation-structured-compare-synthesis',
    name: '結構化對比綜合評估',
    description: '綜合多條 structured compare pair 結果輸出最終評估',
    language: 'zh',
    tags: ['evaluation', 'structured-compare', 'synthesis'],
  },
  'synthesis'
);
