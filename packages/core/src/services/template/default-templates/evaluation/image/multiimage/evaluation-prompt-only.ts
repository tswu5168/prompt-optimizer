import { createImageAnalysisTemplate } from '../builders';

export const template = createImageAnalysisTemplate(
  {
    id: 'evaluation-image-multiimage-prompt-only',
    name: '多圖生圖提示詞直接評估',
    description: '直接評估多圖生圖提示詞質量（多圖模式）',
    language: 'zh',
    tags: ['evaluation', 'prompt-only', 'scoring', 'image', 'multiimage'],
  },
  {
    subjectLabel: {
      zh: '多圖生圖提示詞',
      en: 'multi-image generation prompt',
    },
    roleName: {
      zh: '多圖生圖提示詞分析專家',
      en: 'Multi_Image_Prompt_Analysis_Expert',
    },
    dimensions: [
      {
        key: 'referenceIntegration',
        label: {
          zh: '參考圖融合明確性',
          en: 'Reference Integration',
        },
        description: {
          zh: '是否清晰說明多張參考圖各自的作用、取捨和融合關係？',
          en: 'Does it clearly state each reference image role, priority, and integration relationship?',
        },
      },
      {
        key: 'generationIntent',
        label: {
          zh: '生成目標清晰度',
          en: 'Generation Intent',
        },
        description: {
          zh: '是否明確描述最終畫面的主體、場景、構圖和目標效果？',
          en: 'Does it clearly describe the final subject, scene, composition, and target effect?',
        },
      },
      {
        key: 'constraintClarity',
        label: {
          zh: '保留與修改約束',
          en: 'Preservation and Edit Constraints',
        },
        description: {
          zh: '是否準確說明哪些元素應保留、替換、強化或弱化？',
          en: 'Does it accurately specify which elements should be preserved, replaced, emphasized, or reduced?',
        },
      },
      {
        key: 'styleConsistency',
        label: {
          zh: '風格一致性',
          en: 'Style Consistency',
        },
        description: {
          zh: '是否給出足夠的風格、光影、色彩和質量約束來統一多圖來源？',
          en: 'Does it provide enough style, lighting, color, and quality constraints to unify multiple image sources?',
        },
      },
    ],
  },
);
