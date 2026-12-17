// Simon Synapse runtime config.
// The built-in free model talks to this site's own proxy (/api/prompt-ai/v1, a Cloudflare Pages Function).
// Keys have no VITE_ prefix here (the app adds it). The "key" below is a public placeholder: the real OpenRouter key exists only on the server.
// The Docker image may replace this file with its own environment config.
(function () {
  var origin = (window.location && window.location.origin) || '';
  window.runtime_config = {
    CUSTOM_API_KEY_Simon_Free: 'public-no-secret',
    CUSTOM_API_BASE_URL_Simon_Free: origin + '/api/prompt-ai/v1',
    CUSTOM_API_MODEL_Simon_Free: 'simon-free',
    ENABLE_PROMPT_GARDEN_IMPORT: '0'
  };
})();
