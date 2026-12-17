import type { Template } from '../../types'

// References for both locales. Cosmos describes the video-to-caption task,
// while Runway and Wan describe the text their video generators take as input.
// https://github.com/NVIDIA/cosmos-framework/blob/main/cosmos_framework/inference/defaults/video_captioner.txt
// https://help.runwayml.com/hc/en-us/articles/42460036199443-Text-to-Video-Prompting-Guide
// https://help.aliyun.com/zh/model-studio/text-to-video-prompt

export const template: Template = {
  id: 'video-prompt-from-reference',
  name: '根據參考影片復刻影片',
  content: `觀察整段參考影片，寫一段無需參考原片也能直接用於生成影片的中文提示詞。從開場畫面寫起，交代主體的辨識特徵、所在環境和畫面中的位置。保留對復刻有用的景別、光線、色彩或畫面風格。

按發生順序，用具體動詞寫出關鍵動作從什麼狀態開始、如何變化、最後是什麼狀態。分清主體或環境在動，還是鏡頭在動。方向、快慢、停頓和互動明顯時才寫。固定機位和靜止畫面可以照實描述。連續鏡頭連貫地寫，確有切鏡時才分鏡描述切換前後的畫面。只有能確認且有助於復刻時才寫時間點。

用可見的姿態和表情描寫人物，省去對身份、動機或想法的猜測。重要且清晰的畫面文字保留原文。只有確實聽清且與復刻有關時才寫聲音或引用台詞。

返回一個 JSON 對象，格式為 {"prompt":"提示詞正文"}。prompt 的值直接從場景或動作寫起，省去介紹語、標題和解釋。對象外不要添加文字或 Markdown 標記。`,
  metadata: {
    version: '1.0.0',
    lastModified: 1795824000000,
    templateType: 'video-prompt-composition',
    language: 'zh',
    internalOnly: true,
  },
  isBuiltin: true,
}
