import { createStructuredCompareTemplate } from './builders';

export const template = createStructuredCompareTemplate(
  {
    id: 'evaluation-structured-compare-pair-judge',
    name: '結構化對比成對判斷',
    description: '對單個 structured compare pair 做中間判斷',
    language: 'zh',
    tags: ['evaluation', 'structured-compare', 'pair-judge'],
  },
  'pair-judge'
);
