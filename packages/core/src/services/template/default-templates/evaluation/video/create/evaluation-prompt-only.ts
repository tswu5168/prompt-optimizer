import { createAnalysisTemplate } from '../../builders'

export const template = createAnalysisTemplate({
  id: 'evaluation-video-create-prompt-only',
  name: '影片提示詞評估',
  description: '評估動作、運鏡、時序與畫面連續性',
  language: 'zh', tags: ['evaluation', 'prompt-only', 'video'],
}, {
  subjectLabel: '影片生成提示詞',
  roleName: '評估構圖、動作時序、運鏡與畫面連續性的影片導演',
})
