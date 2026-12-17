import { createImageAnalysisTemplate } from '../builders';

export const template = createImageAnalysisTemplate(
  {
    id: 'evaluation-image-text2image-prompt-iterate',
    name: '圖像生成提示詞迭代評估',
    description: '基於迭代要求評估圖像生成提示詞質量（文生圖模式）',
    language: 'zh',
    tags: ['evaluation', 'prompt-iterate', 'scoring', 'image', 'text2image'],
  },
  {
    subjectLabel: {
      zh: '圖像生成提示詞',
      en: 'image-generation prompt',
    },
    roleName: {
      zh: '圖像生成提示詞迭代分析專家',
      en: 'Image_Generation_Prompt_Iteration_Analysis_Expert',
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
          zh: '相比當前迭代目標，當前工作區提示詞的修改是否到位、成熟、可執行？',
          en: 'Relative to the current iteration goal, is the workspace prompt updated in a mature and executable way?',
        },
      },
    ],
  },
  true,
);
