// Cloudflare Pages Function: POST /api/prompt-ai/v1/chat/completions
// OpenAI-compatible endpoint backed by OpenRouter free models. See functions-lib/prompt-proxy.js.
import { handleChat, json } from "../../../../../functions-lib/prompt-proxy.js";

export const onRequestPost = (context) => handleChat(context);
export const onRequest = () => json(405, "POST only");
