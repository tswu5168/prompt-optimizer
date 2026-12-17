const context = {
  zh: `{{#hasReferenceImages}}參考圖（按上傳順序）
{{{referenceRoles}}}
在正文按用途引用需要使用的圖片，並用上傳序號標明對應圖片。
{{/hasReferenceImages}}{{#hasFrameImages}}幀圖（按傳送順序）
{{{referenceRoles}}}
首幀錨定開場，尾幀（如有）錨定結尾。描述動作和運鏡如何銜接，不使用圖片編號標籤。
{{/hasFrameImages}}{{#referenceRoles}}{{^hasInputImages}}當前只有圖片列表，沒有畫面內容。以創作要求為依據，避免猜測圖中細節。
{{/hasInputImages}}{{/referenceRoles}}`,
  en: `{{#hasReferenceImages}}Reference images in upload order
{{{referenceRoles}}}
Refer to relevant images by upload number and intended use.
{{/hasReferenceImages}}{{#hasFrameImages}}Frame images in submission order
{{{referenceRoles}}}
Anchor the opening with the first frame and the ending with the last frame if supplied. Describe how the action and camera move connect without numbered image tags.
{{/hasFrameImages}}{{#referenceRoles}}{{^hasInputImages}}Only the image list is available. Rely on the creative brief for visual details instead of guessing the image contents.
{{/hasInputImages}}{{/referenceRoles}}`,
}

export const creativeBrief = {
  zh: `僅使用創作要求明確給出的時長、畫幅、解析度與時間點。沒有明確時長或秒點時，用動作順序和相對節奏表達。
${context.zh}
{{{originalPrompt}}}`,
  en: `Use any duration, aspect ratio, resolution or timestamps explicitly provided in the brief. Use action order and relative pacing when no duration or timestamps are specified.
${context.en}
{{{originalPrompt}}}`,
}

export const revisionBrief = {
  zh: `${context.zh}

{{#originalPrompt}}創作背景
{{{originalPrompt}}}

{{/originalPrompt}}待編輯稿
{{{lastOptimizedPrompt}}}

這次只改
{{{iterateInput}}}`,
  en: `${context.en}

{{#originalPrompt}}Original brief
{{{originalPrompt}}}

{{/originalPrompt}}Current draft
{{{lastOptimizedPrompt}}}

Make this change
{{{iterateInput}}}`,
}
