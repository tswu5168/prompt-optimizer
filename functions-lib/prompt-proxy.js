// Simon Synapse Prompt Optimizer: OpenRouter free-model proxy (Cloudflare Pages Functions).
// Same approach as the 天紀紫微斗數 /api/ziwei-ai function:
//   - The OpenRouter key exists only on the server (Cloudflare secret OPENROUTER_API_KEY).
//   - Only free models (":free" or the "openrouter/free" router). The browser cannot pick a paid model.
//   - Free models are used in rotation; if one fails, the next one is tried.
//   - Prompt and answer content is never stored or logged.
//
// Cloudflare settings (Pages project → Settings → Variables and Secrets / Bindings):
//   OPENROUTER_API_KEY        Secret    OpenRouter key (required)
//   PROMPT_KV                 KV        Daily counters only, keyed by hashed IP (optional; memory if missing)
//   FREE_MODELS               Text      Comma-separated ":free" model ids (optional; overrides the list below)
//   DAILY_LIMIT_GLOBAL        Text      Whole-site requests per day (optional, default 300)
//   DAILY_LIMIT_PER_IP        Text      Requests per person per day (optional, default 60)
//   ALLOWED_ORIGINS           Text      Comma-separated origins (optional, default below)

// Same list as the Ziwei function. Update by searching ":free" on https://openrouter.ai/models
export const FREE_MODELS = [
  "z-ai/glm-5.3:free",
  "google/gemma-4-31b-it:free",
  "meta/muse-ember-1.1:free",
  "nvidia/nemotron-3-ultra-550b-a55b:free",
  "nvidia/nemotron-3.5-super-vl:free",
  "google/gemma-4-26b-a4b-it:free",
  "nvidia/nemotron-3.5-lightning:free",
];
export const LAST_RESORT = "openrouter/free"; // OpenRouter's free-only auto router
export const PUBLIC_MODEL_ID = "simon-free";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const DEFAULT_ORIGINS = ["https://prompt.simonsynapse.net", "https://simonsynapse.net", "https://www.simonsynapse.net"];
const MAX_BODY_BYTES = 64 * 1024;
const MAX_OUTPUT_TOKENS = 4096;
const PER_MINUTE_PER_IP = 10;
const DEFAULT_DAILY_PER_IP = 60;
// OpenRouter allows 1000 free requests per day per account (with ≥ 10 USD credit).
// Ziwei uses up to 500, so this tool defaults to 300 and leaves a buffer.
const DEFAULT_DAILY_GLOBAL = 300;
const MAX_TRIES = 4;

const memCount = new Map();
let rr = 0;

export function json(status, message, extraHeaders = {}) {
  return new Response(JSON.stringify({ error: { code: status, message } }), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extraHeaders },
  });
}

const taipeiDay = () => new Date(Date.now() + 8 * 3600e3).toISOString().slice(0, 10);

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function listFromEnv(value) {
  return String(value || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function freeModels(env) {
  const configured = listFromEnv(env.FREE_MODELS).filter((id) => id.endsWith(":free"));
  return configured.length > 0 ? configured : FREE_MODELS;
}

/** Rotation order for this request: start at the next model, then the free router as last resort. */
export function modelOrder(env) {
  const list = freeModels(env);
  const start = rr++ % list.length;
  const order = list.map((_, i) => list[(start + i) % list.length]);
  order.push(LAST_RESORT);
  return order.slice(0, MAX_TRIES);
}

// ---------- counters (numbers only, no content) ----------
async function getCount(env, key) {
  if (env.PROMPT_KV) return Number((await env.PROMPT_KV.get(key)) || 0);
  return memCount.get(key) || 0;
}
async function setCount(env, key, n, ttl) {
  if (env.PROMPT_KV) return env.PROMPT_KV.put(key, String(n), { expirationTtl: ttl });
  if (memCount.size > 20000) memCount.clear();
  memCount.set(key, n);
}

/** Per-minute limit kept in memory and the data-center cache (expires on its own). */
async function minuteCount(ipHash) {
  const minute = Math.floor(Date.now() / 60000);
  const key = `m:${ipHash}:${minute}`;
  const n = (memCount.get(key) || 0) + 1;
  memCount.set(key, n);
  let cached = 0;
  try {
    const req = new Request(`https://prompt.simonsynapse.net/__prompt_rate/${key}`);
    const hit = await caches.default.match(req);
    cached = hit ? Number(await hit.text()) : 0;
    await caches.default.put(req, new Response(String(Math.max(n, cached + 1)), { headers: { "cache-control": "max-age=70" } }));
  } catch {}
  return Math.max(n, cached + 1);
}

export function originAllowed(request, env) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const allowed = listFromEnv(env.ALLOWED_ORIGINS);
  return (allowed.length ? allowed : DEFAULT_ORIGINS).includes(origin);
}

export function buildUpstreamBody(body, model) {
  const out = {
    model,
    messages: body.messages,
    stream: body.stream === true,
    max_tokens: Math.min(Number(body.max_tokens || body.max_completion_tokens) || MAX_OUTPUT_TOKENS, MAX_OUTPUT_TOKENS),
    // Reasoning models: think less and keep thinking out of the answer (same as Ziwei).
    reasoning: { effort: "low", exclude: true },
  };
  for (const k of ["temperature", "top_p", "presence_penalty", "frequency_penalty", "stop", "response_format", "tools", "tool_choice"]) {
    if (body[k] !== undefined) out[k] = body[k];
  }
  return out;
}

export async function handleChat(context) {
  const { request, env } = context;
  if (!env.OPENROUTER_API_KEY) return json(503, "Service not configured");
  if (!originAllowed(request, env)) return json(403, "Origin not allowed");

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, "Prompt too long");
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, "Invalid JSON");
  }
  if (!Array.isArray(body.messages) || body.messages.length === 0) return json(400, "messages is required");

  // Limits. The IP is hashed; only counts are kept, never content.
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const day = taipeiDay();
  const ipHash = (await sha256(`${day}:${ip}`)).slice(0, 24);
  if ((await minuteCount(ipHash)) > PER_MINUTE_PER_IP) {
    return json(429, "Too many requests, please wait a minute", { "retry-after": "60" });
  }
  const perIp = Number(env.DAILY_LIMIT_PER_IP) > 0 ? Number(env.DAILY_LIMIT_PER_IP) : DEFAULT_DAILY_PER_IP;
  const global = Number(env.DAILY_LIMIT_GLOBAL) > 0 ? Number(env.DAILY_LIMIT_GLOBAL) : DEFAULT_DAILY_GLOBAL;
  const kIp = `prompt:${day}:ip:${ipHash}`;
  const kAll = `prompt:${day}:all`;
  const [nIp, nAll] = await Promise.all([getCount(env, kIp), getCount(env, kAll)]);
  if (nAll >= global) return json(429, "Daily free quota for the whole site is used up. Please come back tomorrow.");
  if (nIp >= perIp) return json(429, "Your free quota for today is used up. Please come back tomorrow.");
  const bump = Promise.all([setCount(env, kIp, nIp + 1, 2 * 86400), setCount(env, kAll, nAll + 1, 2 * 86400)]).catch(() => {});
  context.waitUntil ? context.waitUntil(bump) : await bump;

  for (const model of modelOrder(env)) {
    let res;
    try {
      res = await fetch(OPENROUTER_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://prompt.simonsynapse.net/",
          "X-Title": "Simon Prompt Optimizer",
        },
        body: JSON.stringify(buildUpstreamBody(body, model)),
      });
    } catch {
      continue;
    }
    if (res.status === 401 || res.status === 402) {
      try { await res.body?.cancel(); } catch {}
      return json(503, "Service temporarily unavailable");
    }
    if (!res.ok || !res.body) {
      try { await res.body?.cancel(); } catch {}
      continue;
    }
    const headers = new Headers();
    headers.set("content-type", res.headers.get("content-type") || "application/json");
    headers.set("cache-control", "no-store");
    headers.set("x-simon-model", model);
    return new Response(res.body, { status: 200, headers });
  }
  return json(502, "All free models are busy. Please try again later.");
}

export function handleModels(context) {
  if (!originAllowed(context.request, context.env)) return json(403, "Origin not allowed");
  return new Response(
    JSON.stringify({ object: "list", data: [{ id: PUBLIC_MODEL_ID, object: "model", owned_by: "simonsynapse" }] }),
    { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } },
  );
}
