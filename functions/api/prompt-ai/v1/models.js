// Cloudflare Pages Function: GET /api/prompt-ai/v1/models
// The browser only ever sees one public model id; the real free model is chosen on the server.
import { handleModels } from "../../../../functions-lib/prompt-proxy.js";

export const onRequestGet = (context) => handleModels(context);
