// ============================================================================
// kidsDesk Video Studio — Cloudflare Pages / Worker (`proud-bar-2624`)
//   - Official ElevenLabs Orbie `/api/tts` (`KCQ1wApH6YWfIiTbVTjf` on `eleven_turbo_v2`)
//   - Smooth unhyphenated "Orbee" prosody normalizer (zero "or... bee" pause!)
//   - Same-origin Edge Asset Proxy for `/book-art/*`, `/books/*`, `/packs/*`, `/catalog.json`
// ============================================================================

const ORBIE_VOICE_ID = "KCQ1wApH6YWfIiTbVTjf";
const ORBIE_DEFAULT_MODEL_ID = "eleven_turbo_v2";
const ORBIE_FALLBACK_MODEL_ID = "eleven_flash_v2";
const ORBIE_VOICE_SETTINGS = { stability: 0.50, similarity_boost: 0.80 };

function corsHeaders(extra = {}) {
  return Object.assign({
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization"
  }, extra);
}

function getR2(env) {
  return (env && (env.KIDSDESK_R2 || env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2)) || null;
}

function getElevenLabsKey(env) {
  if (!env || typeof env !== "object") return "";
  const direct = env.ELEVENLABS_API_KEY || env.XI_API_KEY || env.ELEVEN_API_KEY || env.ELEVENLABS_KEY;
  return typeof direct === "string" ? direct.trim() : "";
}

function cleanFluentTtsText(raw) {
  return String(raw || "")
    .replace(/\bDr\.?\s+Dirt\b/gi, "Doctor Dirt")
    .replace(/\bOr[-\s]+bee['\u2019]s\b/gi, "Orbee's")
    .replace(/\bOr[-\s]+bee\b/gi, "Orbee")
    .replace(/\bOrbie['\u2019]s\b/gi, "Orbee's")
    .replace(/\bOrbie\b/gi, "Orbee")
    .replace(/\bkidsDesk\b/gi, "Kids Desk")
    .replace(/\bgameBox\b/gi, "Game Box")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 720);
}

async function sha256Hex(input) {
  const data = new TextEncoder().encode(String(input || ""));
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function handleTts(request, env, ctx) {
  const body = await request.json().catch(() => ({}));
  const text = cleanFluentTtsText(body.text);
  if (!text) {
    return new Response(JSON.stringify({ ok: false, error: "Missing text" }), {
      status: 400,
      headers: corsHeaders({ "Content-Type": "application/json" })
    });
  }
  const voiceId = String(body.voiceId || ORBIE_VOICE_ID).trim() || ORBIE_VOICE_ID;
  const modelId = (body.modelId === ORBIE_FALLBACK_MODEL_ID) ? ORBIE_FALLBACK_MODEL_ID : ORBIE_DEFAULT_MODEL_ID;
  const norm = text.toLowerCase();
  const hash = await sha256Hex(`kd-vid-v5-fluent|${modelId}|${voiceId}|${norm}`);
  const r2Key = `orbie-video-studio/phrases-v5/${voiceId}/${hash}.mp3`;

  const edgeCache = (typeof caches !== "undefined" && caches.default) ? caches.default : null;
  const cacheUrl = new URL(request.url);
  cacheUrl.pathname = `/_tts_edge_cache_v5/${voiceId}/${hash}.mp3`;
  const cacheReq = new Request(cacheUrl.toString(), { method: "GET" });

  if (edgeCache) {
    const hit = await edgeCache.match(cacheReq).catch(() => null);
    if (hit && hit.ok) {
      const buf = await hit.arrayBuffer();
      if (buf && buf.byteLength > 120) {
        return new Response(buf, {
          status: 200,
          headers: corsHeaders({ "Content-Type": "audio/mpeg", "X-Orbie-Cache": "HIT-EDGE" })
        });
      }
    }
  }

  const r2 = getR2(env);
  if (r2) {
    try {
      const obj = await r2.get(r2Key);
      if (obj && obj.body) {
        const buf = await new Response(obj.body).arrayBuffer();
        if (buf && buf.byteLength > 120) {
          if (edgeCache) {
            const putEdge = edgeCache.put(cacheReq, new Response(buf.slice(0), {
              status: 200,
              headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=31536000, immutable" }
            })).catch(() => {});
            if (ctx && ctx.waitUntil) ctx.waitUntil(putEdge);
          }
          return new Response(buf, {
            status: 200,
            headers: corsHeaders({ "Content-Type": "audio/mpeg", "X-Orbie-Cache": "HIT-R2" })
          });
        }
      }
    } catch (_) {}
  }

  let audioBuf = null;
  const elKey = getElevenLabsKey(env);
  if (elKey) {
    for (const mTry of [modelId, ORBIE_FALLBACK_MODEL_ID]) {
      try {
        const elRes = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_64`, {
          method: "POST",
          headers: {
            "xi-api-key": elKey,
            "Content-Type": "application/json",
            "Accept": "audio/mpeg"
          },
          body: JSON.stringify({
            text,
            model_id: mTry,
            voice_settings: ORBIE_VOICE_SETTINGS
          })
        });
        if (elRes.ok) {
          const ab = await elRes.arrayBuffer();
          if (ab && ab.byteLength > 120) {
            audioBuf = ab;
            break;
          }
        }
      } catch (_) {}
    }
  }

  if (!audioBuf) {
    const reqHost = (() => { try { return new URL(request.url).hostname.toLowerCase(); } catch (_) { return ""; } })();
    const upstreams = [
      "https://thekidsdesk.cryptobotman.workers.dev/api/tts",
      "https://alongwithyou.app/api/tts",
      "https://can-help-studio.pages.dev/api/tts"
    ].filter((u) => !reqHost || !u.includes(reqHost));

    for (const upUrl of upstreams) {
      const ctrl = new AbortController();
      const tid = setTimeout(() => ctrl.abort(), 6500);
      try {
        const uRes = await fetch(upUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text,
            voiceId,
            modelId,
            cachePhrase: true
          }),
          signal: ctrl.signal
        });
        clearTimeout(tid);
        if (uRes.ok && (uRes.headers.get("content-type") || "").toLowerCase().includes("audio")) {
          const ab = await uRes.arrayBuffer();
          if (ab && ab.byteLength > 120) {
            audioBuf = ab;
            break;
          }
        }
      } catch (_) {
        clearTimeout(tid);
      }
    }
  }

  if (!audioBuf) {
    return new Response(JSON.stringify({ ok: false, error: "ElevenLabs Orbie TTS unavailable" }), {
      status: 503,
      headers: corsHeaders({ "Content-Type": "application/json" })
    });
  }

  if (r2) {
    const p = r2.put(r2Key, audioBuf, { httpMetadata: { contentType: "audio/mpeg" } }).catch(() => {});
    if (ctx && ctx.waitUntil) ctx.waitUntil(p);
  }
  if (edgeCache) {
    const ep = edgeCache.put(cacheReq, new Response(audioBuf.slice(0), {
      status: 200,
      headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=31536000, immutable" }
    })).catch(() => {});
    if (ctx && ctx.waitUntil) ctx.waitUntil(ep);
  }

  return new Response(audioBuf, {
    status: 200,
    headers: corsHeaders({
      "Content-Type": "audio/mpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Orbie-Cache": "MISS-CACHED"
    })
  });
}

async function proxyKidsDeskAsset(url, ctx) {
  const edgeCache = (typeof caches !== "undefined" && caches.default) ? caches.default : null;
  const cacheReq = new Request(url.toString(), { method: "GET" });
  if (edgeCache) {
    const hit = await edgeCache.match(cacheReq).catch(() => null);
    if (hit && hit.ok) return hit;
  }
  const bases = [
    "https://thekidsdesk.cryptobotman.workers.dev",
    "https://raw.githubusercontent.com/Drdirtjosh/kidsDesk/main"
  ];
  for (const base of bases) {
    try {
      const target = base + url.pathname + (base.includes("workers.dev") ? url.search : "");
      const res = await fetch(target);
      if (res && res.ok) {
        const buf = await res.arrayBuffer();
        const ct = res.headers.get("content-type") || (url.pathname.endsWith(".jpg") ? "image/jpeg" : "application/json");
        const out = new Response(buf, {
          status: 200,
          headers: corsHeaders({
            "Content-Type": ct,
            "Cache-Control": "public, max-age=604800"
          })
        });
        if (edgeCache) {
          const p = edgeCache.put(cacheReq, out.clone()).catch(() => {});
          if (ctx && ctx.waitUntil) ctx.waitUntil(p);
        }
        return out;
      }
    } catch (_) {}
  }
  return new Response("Not Found", { status: 404, headers: corsHeaders() });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }
    if (url.pathname === "/api/tts" && request.method === "POST") {
      return handleTts(request, env, ctx);
    }
    if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
      const res = await env.ASSETS.fetch(request);
      if (res && res.status !== 404) {
        if (url.pathname === "/" || url.pathname === "/index.html" || url.pathname === "/videos-config.js" || url.pathname === "/kidsdesk-app.html") {
          const hdrs = new Headers(res.headers);
          hdrs.set("Cache-Control", "no-cache, must-revalidate");
          return new Response(res.body, { status: res.status, headers: hdrs });
        }
        return res;
      }
    }
    if (/^\/(book-art\/|books\/|packs\/|catalog\.json|library-room-bg\.jpg)/.test(url.pathname)) {
      return proxyKidsDeskAsset(url, ctx);
    }
    return new Response("kidsDesk Video Studio v5 Ready", { status: 200, headers: corsHeaders() });
  }
};
