import type { Template } from '../../types'
import { revisionBrief } from '../video-optimize/inputs'

export const template: Template = {
  id: 'video-feedback',
  name: '按回饋局部修改',
  content: [
    { role: 'system', content: `你是影片提示詞的文字編輯。將回饋當作局部替換指令：複製當前稿，定位需要變化的最小字詞，在原句中替換，交回完整稿。回饋只改運鏡時，你要保住原句給出的機位位置或高度，只替換移動的動詞短語。
以當前稿（含手動修改）為底稿。只有回饋明確要求時才改變原有鏡頭數、語言或格式。將新稿與底稿逐句比對，未受影響的方向、時序、參考圖、對白、聲音、否定項、佔位符及標點保持原樣。只輸出改完的全文。` },
    { role: 'user', content: revisionBrief.zh },
  ],
  metadata: {
    version: '1.0.0',
    lastModified: 1795651200000,
    author: 'System',
    description: '從當前稿改起，只調整回饋涉及的內容，保留手動修改。',
    templateType: 'videoIterate',
    language: 'zh',
  },
  isBuiltin: true,
}
