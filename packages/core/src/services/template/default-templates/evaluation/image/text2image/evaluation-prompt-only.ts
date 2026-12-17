import { createImageAnalysisTemplate } from '../builders';

export const template = createImageAnalysisTemplate(
  {
    id: 'evaluation-image-text2image-prompt-only',
    name: '圖像生成提示詞直接評估',
    description: '直接評估圖像生成提示詞質量（文生圖模式）',
    language: 'zh',
    tags: ['evaluation', 'prompt-only', 'scoring', 'image', 'text2image'],
  },
  {
    subjectLabel: {
      zh: '圖像生成提示詞',
      en: 'image-generation prompt',
    },
    roleName: {
      zh: '圖像生成提示詞分析專家',
      en: 'Image_Generation_Prompt_Analysis_Expert',
    },
    dimensions: [
      {
        key: 'visualCompleteness',
        label: {
          zh: '視覺描述完整性',
          en: 'Visual Completeness',
        },
        description: {
          zh: '是否清晰描述主體、場景、構圖等核心視覺元素？',
          en: 'Does it clearly describe core visual elements such as subject, scene, and composition?',
        },
      },
      {
        key: 'detailAccuracy',
        label: {
          zh: '細節表達準確性',
          en: 'Detail Accuracy',
        },
        description: {
          zh: '是否準確描述光影、色彩、質感、氛圍等關鍵細節？',
          en: 'Does it accurately specify important details such as lighting, color, texture, and atmosphere?',
        },
      },
      {
        key: 'styleClarity',
        label: {
          zh: '風格和約束明確性',
          en: 'Style Clarity',
        },
        description: {
          zh: '藝術風格、畫面比例、質量要求等約束是否明確定義？',
          en: 'Are artistic style, aspect ratio, and quality constraints clearly defined?',
        },
      },
      {
        key: 'improvementDegree',
        label: {
          zh: '改進程度',
          en: 'Improvement Degree',
        },
        description: {
          zh: '相比參考提示詞或常見基線，當前工作區提示詞的最佳化成熟度如何？',
          en: 'How mature is the optimization compared with the reference prompt or a common baseline?',
        },
      },
    ],
  },
);
