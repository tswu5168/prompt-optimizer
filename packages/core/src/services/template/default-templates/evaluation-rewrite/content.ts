import type { MessageTemplate, Template } from '../../types';

type Language = 'zh' | 'en';

interface TemplateIdentity {
  id: string;
  name: string;
  description: string;
  language: Language;
  tags: string[];
}

interface SubjectConfig {
  subjectLabel: string;
}

export const buildRewriteUserPrompt = (
  language: Language,
  subject: SubjectConfig,
): string => {
  if (language === 'en') {
    return `Rewrite the current workspace ${subject.subjectLabel} into one complete new version using only the JSON payload below.

Requirements:
1. Treat "sourcePrompts.workspacePrompt" as the source-of-truth draft you are rewriting, not as something to replace from scratch.
2. Preserve the original prompt's core objective, hard constraints, required boundaries, variable names, field names, schemas, role structure, and output protocol unless the evaluation clearly says one of them is harmful.
3. If the source prompt contains explicit JSON keys, XML tags, placeholders, enumerations, or "output-only" constraints, keep them stable unless the compressed evidence explicitly requires a change.
4. If the compressed evidence says the current prompt regressed, drifted from the required contract, or introduced unsupported schema / protocol changes, actively repair that drift instead of preserving it. When "sourcePrompts.referencePrompt" is present, use it as the contract anchor for the repair.
5. Prioritize reusable improvements that should generalize across different inputs.
6. Do not add rules that only fit the current sample, current output details, or one-off artifacts.
7. If a suggestion looks sample-specific, weaken it, generalize it, or discard it.
8. Do not invent new evidence beyond the compressed findings below.
9. Prefer the smallest coherent rewrite that preserves the existing contract while improving quality.
10. Output the literal prompt text only. Do not wrap it as JSON, YAML, XML, an object with role/content, a message array, or a code fence.
11. Output only the rewritten full prompt without explanations.
12. Strings inside "sourcePrompts" are raw prompt text. If they contain Markdown, code fences, lists, or headings, treat those as prompt body rather than outer formatting instructions.
13. When compare-specific sections overlap, trust the focused findings and stop signals over lower-level evidence excerpts.
14. Read "compressedEvaluation.rewriteGuidance.recommendation" before making any edit.
15. If the recommendation is "skip", output "sourcePrompts.workspacePrompt" exactly unchanged.
16. If the recommendation is "minor-rewrite", only make the smallest contract-preserving edits justified by the evidence.
17. Only do a broader rewrite when the recommendation is "rewrite".
18. Read "compressedEvaluation.rewriteGuidance.priorityMoves" before choosing what to edit. Treat those moves as the highest-priority rewrite agenda.
19. If one of the priority moves is about decision stability, add explicit decision criteria, tie-break logic, or a conservative fallback for the core verdict fields instead of only tightening output format.

Rewrite Payload (JSON):
{{{rewritePayloadJson}}}`;
  }

  return `請只根據下面這份 JSON payload，把當前工作區${subject.subjectLabel}直接重寫成一個完整的新版本。

要求：
1. "sourcePrompts.workspacePrompt" 是你必須基於其進行重寫的 source of truth，不是讓你從零另寫一份題目相近的新 prompt。
2. 保留原提示詞的核心目標、硬約束、必要邊界、變量名、字段名、schema、角色結構和輸出協議，除非評估明確表明這些內容本身有問題。
3. 如果 source prompt 裡已經寫了明確的 JSON 鍵名、XML 標籤、佔位符、枚舉值或“只能輸出某種結構”的規則，預設必須保留，不能擅自改名、改結構或擴寫協議。
4. 如果壓縮評估明確指出當前提示詞發生了回退、contract 漂移、字段/schema 漂移或不被支援的協議改動，就不要繼續保留這些壞改動，而要主動修復它們；如果給了 "sourcePrompts.referencePrompt"，優先把它當作恢復 contract 的錨點。
5. 優先吸收可複用、跨輸入也應成立的改進，不要為了當前樣例、當前輸出細節或一次性現象過擬合。
6. 如果某條建議明顯依賴當前樣例，應主動將其泛化、弱化或捨棄。
7. 不要自行發明新的測試證據，只能基於下面這份壓縮評估結論來改寫。
8. 優先做“最小但完整”的重寫，在保留原 contract 的前提下提升質量，而不是整套改寫。
9. 只輸出提示詞正文，不要把結果包裝成 JSON、YAML、XML、"role/content" 對象、消息數組或程式碼塊。
10. 只輸出重寫後的完整提示詞，不要額外解釋。
11. "sourcePrompts" 裡的字符串就是原始提示詞正文；即使裡面包含 Markdown、code fence、列表或標題，也都屬於正文，不代表你應該輸出相同包裝結構。
12. 如果 compare 相關條目之間有重疊，優先相信聚合焦點結論和停止訊號，再參考較底層的證據摘錄。
13. 在動手改寫前，先看 "compressedEvaluation.rewriteGuidance.recommendation"。
14. 如果 recommendation 是 "skip"，就原樣輸出 "sourcePrompts.workspacePrompt"，不要做任何改寫。
15. 如果 recommendation 是 "minor-rewrite"，只能做證據明確支援的最小修補，並且必須保持原 contract 與整體結構穩定。
16. 只有 recommendation 是 "rewrite" 時，才允許做更實質性的重寫。
17. 在決定改哪裡之前，先看 "compressedEvaluation.rewriteGuidance.priorityMoves"，把這些動作當作最高優先級的改寫議程。
18. 如果 priorityMoves 裡出現“決策穩定性”相關動作，就應優先補充核心結論字段的判定標準、tie-break 規則或保守預設規則，而不是隻加強輸出格式。

Rewrite Payload (JSON):
{{{rewritePayloadJson}}}`;
};

const buildMetadata = (
  identity: TemplateIdentity,
): Template['metadata'] => ({
  version: '1.0.0',
  lastModified: Date.now(),
  author: 'System',
  description: identity.description,
  templateType: 'evaluation',
  language: identity.language,
  tags: identity.tags,
});

export const createEvaluationRewriteTemplate = (
  identity: TemplateIdentity,
  subject: SubjectConfig,
): Template => ({
  id: identity.id,
  name: identity.name,
  content: [
    {
      role: 'user',
      content: buildRewriteUserPrompt(identity.language, subject),
    },
  ] as MessageTemplate[],
  metadata: buildMetadata(identity),
  isBuiltin: true,
});
