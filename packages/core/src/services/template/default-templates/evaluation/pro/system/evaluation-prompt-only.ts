import { createAnalysisTemplate } from '../../builders';

export const template = createAnalysisTemplate(
  {
    id: 'evaluation-pro-multi-prompt-only',
    name: '上下文消息直接評估',
    description: '直接評估上下文消息提示詞質量',
    language: 'zh',
    tags: ['evaluation', 'prompt-only', 'pro', 'system', 'multi'],
  },
  {
    subjectLabel: '上下文消息提示詞',
    roleName: '上下文消息分析專家',
  }
);
