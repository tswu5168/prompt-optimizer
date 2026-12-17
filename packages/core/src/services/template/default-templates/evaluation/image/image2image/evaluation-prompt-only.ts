import { createImageAnalysisTemplate } from '../builders';

export const template = createImageAnalysisTemplate(
  {
    id: 'evaluation-image-image2image-prompt-only',
    name: '圖生圖提示詞直接評估',
    description: '直接評估圖生圖提示詞質量（圖生圖模式）',
    language: 'zh',
    tags: ['evaluation', 'prompt-only', 'scoring', 'image', 'image2image'],
  },
  {
    subjectLabel: {
      zh: '圖生圖提示詞',
      en: 'image-to-image prompt',
    },
    roleName: {
      zh: '圖生圖提示詞分析專家',
      en: 'Image_To_Image_Prompt_Analysis_Expert',
    },
    dimensions: [
      {
        key: 'modificationClarity',
        label: {
          zh: '修改意圖明確性',
          en: 'Modification Clarity',
        },
        description: {
          zh: '是否清晰描述對原圖的修改方向和目標效果？',
          en: 'Does it clearly describe the modification direction and target effect for the source image?',
        },
      },
      {
        key: 'detailGuidance',
        label: {
          zh: '細節指導準確性',
          en: 'Detail Guidance',
        },
        description: {
          zh: '是否準確說明需要保留或修改的關鍵細節？',
          en: 'Does it accurately specify which important details should be preserved or changed?',
        },
      },
      {
        key: 'styleClarity',
        label: {
          zh: '風格和約束明確性',
          en: 'Style Clarity',
        },
        description: {
          zh: '藝術風格、修改強度、質量要求等約束是否明確定義？',
          en: 'Are artistic style, edit strength, and quality constraints clearly defined?',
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
