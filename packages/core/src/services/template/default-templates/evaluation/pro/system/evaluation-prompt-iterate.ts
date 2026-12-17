import { createAnalysisTemplate } from '../../builders';

export const template = createAnalysisTemplate(
  {
    id: 'evaluation-pro-multi-prompt-iterate',
    name: '上下文消息迭代評估',
    description: '基於迭代要求評估上下文消息提示詞',
    language: 'zh',
    tags: ['evaluation', 'prompt-iterate', 'pro', 'system', 'multi'],
  },
  {
    subjectLabel: '上下文消息提示詞',
    roleName: '上下文消息迭代分析專家',
  },
  true
);
