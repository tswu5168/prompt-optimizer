// Simon Synapse Prompt Optimizer: OpenRouter free-model proxy (Cloudflare Pages Functions).
// Same approach as the 天紀紫微斗數 /api/ziwei-ai function:
//   - The OpenRouter key exists only on the server (Cloudflare secret OPENROUTER_API_KEY).
//   - Only free models (":free" or the "openrouter/free" router). The browser cannot pick a paid model.
//   - Round-robin over every free model (configured list + models discovered live from OpenRouter).
//     A model that is out of quota or failing is skipped for a while, and the next one is tried.
//     When every free model has been tried and none has quota, the reply is 429 with the header
//     "x-simon-no-quota: 1" so the page can show a "no quota, try again later" popup.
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
const MAX_TRIES = 16; // upper bound per request (the full rotation is usually shorter)
const TRY_TIMEOUT_MS = 15000; // a model that sends no response headers within 15 s is skipped
const TOTAL_BUDGET_MS = 60000; // stop searching after 60 s in total
const DISCOVERY_TTL_MS = 60 * 60 * 1000; // refresh the live free-model list hourly
const COOLDOWN_QUOTA_MS = 10 * 60 * 1000; // out of quota (429/402): skip for 10 minutes
const COOLDOWN_ERROR_MS = 2 * 60 * 1000; // other failures: skip for 2 minutes

const memCount = new Map();
const cooldownUntil = new Map(); // model id -> timestamp
let discovered = { at: 0, ids: [] };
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

export function configuredFreeModels(env) {
  const configured = listFromEnv(env.FREE_MODELS).filter((id) => id.endsWith(":free"));
  return configured.length > 0 ? configured : FREE_MODELS;
}

/** Live list of free models from OpenRouter (cached for an hour). Failures keep the last list. */
export async function discoverFreeModels(fetchImpl = fetch) {
  if (Date.now() - discovered.at < DISCOVERY_TTL_MS) return discovered.ids;
  try {
    const res = await fetchImpl("https://openrouter.ai/api/v1/models");
    if (res.ok) {
      const data = await res.json();
      const ids = (data.data || [])
        .filter((m) => typeof m.id === "string" && m.id.endsWith(":free") && (m.context_length || 0) >= 8000)
        .filter((m) => !m.architecture || String(m.architecture.output_modalities || "text").includes("text"))
        .map((m) => m.id);
      discovered = { at: Date.now(), ids };
    } else {
      discovered = { at: Date.now() - DISCOVERY_TTL_MS + 5 * 60 * 1000, ids: discovered.ids };
    }
  } catch {
    discovered = { at: Date.now() - DISCOVERY_TTL_MS + 5 * 60 * 1000, ids: discovered.ids };
  }
  return discovered.ids;
}

/** Every free model we know about: configured ones first, then newly discovered ones. */
export async function freeModels(env, fetchImpl = fetch) {
  const configured = configuredFreeModels(env);
  const live = env.DISCOVER_FREE_MODELS === "0" ? [] : await discoverFreeModels(fetchImpl);
  return [...new Set([...configured, ...live])];
}

export function markCooldown(model, ms) {
  cooldownUntil.set(model, Date.now() + ms);
}

export function resetModelState() {
  cooldownUntil.clear();
  discovered = { at: 0, ids: [] };
  rr = 0;
  memCount.clear();
}

/**
 * Round-robin order for this request: start at the next model, skip models that are cooling down,
 * then the free router as the last resort.
 */
export async function modelOrder(env, fetchImpl = fetch) {
  const list = await freeModels(env, fetchImpl);
  const start = rr++ % list.length;
  const rotated = list.map((_, i) => list[(start + i) % list.length]);
  const now = Date.now();
  const ready = rotated.filter((m) => (cooldownUntil.get(m) || 0) <= now);
  const order = [...ready.slice(0, MAX_TRIES - 1), LAST_RESORT];
  return order;
}

export function noQuota() {
  return new Response(
    JSON.stringify({ error: { code: "no_quota", message: "No free model has quota right now. Please try again later." } }),
    {
      status: 429,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "no-store",
        "retry-after": "600",
        "x-simon-no-quota": "1",
        "access-control-expose-headers": "x-simon-no-quota",
      },
    },
  );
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
  if (nAll >= global) return noQuota();
  if (nIp >= perIp) return json(429, "Your free quota for today is used up. Please come back tomorrow.");
  const bump = Promise.all([setCount(env, kIp, nIp + 1, 2 * 86400), setCount(env, kAll, nAll + 1, 2 * 86400)]).catch(() => {});
  context.waitUntil ? context.waitUntil(bump) : await bump;

  const started = Date.now();
  for (const model of await modelOrder(env)) {
    if (Date.now() - started > TOTAL_BUDGET_MS) break;
    let res;
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), TRY_TIMEOUT_MS);
    try {
      res = await fetch(OPENROUTER_URL, {
        method: "POST",
        signal: ac.signal,
        headers: {
          Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://prompt.simonsynapse.net/",
          "X-Title": "Simon Prompt Optimizer",
        },
        body: JSON.stringify(buildUpstreamBody(body, model)),
      });
    } catch {
      markCooldown(model, COOLDOWN_ERROR_MS);
      continue;
    } finally {
      clearTimeout(timer);
    }
    if (res.status === 401) {
      try { await res.body?.cancel(); } catch {}
      return json(503, "Service temporarily unavailable");
    }
    if (!res.ok || !res.body) {
      try { await res.body?.cancel(); } catch {}
      // 429 = rate limit / daily free quota used up, 402 = credits: skip this model for a while.
      markCooldown(model, res.status === 429 || res.status === 402 ? COOLDOWN_QUOTA_MS : COOLDOWN_ERROR_MS);
      continue;
    }
    const headers = new Headers();
    headers.set("content-type", res.headers.get("content-type") || "application/json");
    headers.set("cache-control", "no-store");
    headers.set("x-simon-model", model);
    return new Response(res.body, { status: 200, headers });
  }
  // Every free model was tried and none could answer.
  return noQuota();
}

export function handleModels(context) {
  if (!originAllowed(context.request, context.env)) return json(403, "Origin not allowed");
  return new Response(
    JSON.stringify({ object: "list", data: [{ id: PUBLIC_MODEL_ID, object: "model", owned_by: "simonsynapse" }] }),
    { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } },
  );
}
