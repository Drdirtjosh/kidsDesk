// === KIDSDESK | v15-COMPLETE-CONNECTED-AUDITED | DEC 16, 2026 ===
const KD_DR_DIRT_11_IDS = ["sleepy-strawberries", "standstill-squash", "drowning-taro-patch", "star-shaped-sickness", "brittle-bamboo", "stubborn-seed", "rainy-day-rust", "holiday-pine-patch", "blue-acre-blight", "twisting-twin-stalks", "leaf-rolling-thrips"];
const KD_EVERYTHING_CATALOG_IDS = ["the-last-gardener", "bird-of-paradise", "potato-and-tomato", "nosy-rooster", "sleepy-strawberries", "standstill-squash", "drowning-taro-patch", "star-shaped-sickness", "brittle-bamboo", "stubborn-seed", "rainy-day-rust", "holiday-pine-patch", "blue-acre-blight", "twisting-twin-stalks", "leaf-rolling-thrips", "living-soil-seed", "great-tiller-tussle", "great-sprayer-showdown", "pd-peter-rabbit", "pd-velveteen-rabbit", "pd-winnie-the-pooh", "pd-benjamin-bunny", "pd-jemima-puddle-duck", "pd-mrs-tiggy-winkle", "pd-aesops-fables", "pd-mother-goose", "pd-secret-garden", "pd-wizard-of-oz", "pd-alice-wonderland", "pd-peter-pan", "pd-wind-in-the-willows", "pd-anne-green-gables", "pd-little-princess", "pd-jungle-book", "pd-just-so-stories", "pd-black-beauty", "pd-christmas-carol", "pd-treasure-island", "pd-tom-sawyer", "pd-little-women", "pd-call-of-the-wild", "pd-pride-and-prejudice", "borrowed-cheer", "pd-the-raven", "pd-annabel-lee", "pd-invictus", "pd-o-captain", "pd-jabberwocky", "pd-owl-pussycat", "pd-daffodils", "pd-ozymandias", "when-winter-had-teeth"];
function applyKidsDeskGiftOrBundleToProfile(profile, rawBid, qty = 1) {
  if (!profile || !rawBid) return;
  const q = Math.max(1, Number(qty || 1));
  const bid = String(rawBid || "").trim();
  const set = new Set(Array.isArray(profile.purchasedBooks) ? profile.purchasedBooks : []);
  if (bid === "kids-book-pass") {
    set.add("kids-book-pass"); set.add("kd-parent-book-uploader");
    profile.kidsBookPasses = Number(profile.kidsBookPasses || 0) + q;
    profile.bonusKidsImageCredits = Number(profile.bonusKidsImageCredits || 0) + 12 * q;
    profile.kidsParentUploaderUnlocked = true;
  } else if (bid === "kids-twin-coloring-pass") {
    set.add("kids-twin-coloring-pass"); set.add("kd-parent-book-uploader");
    profile.kidsTwinColoringPasses = Number(profile.kidsTwinColoringPasses || 0) + q;
    profile.bonusKidsImageCredits = Number(profile.bonusKidsImageCredits || 0) + 24 * q;
    profile.kidsParentUploaderUnlocked = true;
  } else if (bid === "kids-drawn-pass") {
    set.add("kids-drawn-pass"); set.add("kd-parent-book-uploader");
    profile.kidsDrawnBookPasses = Number(profile.kidsDrawnBookPasses || 0) + q;
    profile.kidsParentUploaderUnlocked = true;
    if (profile.kidsDeskEntitlements && typeof profile.kidsDeskEntitlements === "object") {
      profile.kidsDeskEntitlements.parentUploaderUnlocked = true;
    }
  } else if (bid === "kids-image-pack-25") {
    set.add("kids-image-pack-25");
    profile.bonusKidsImageCredits = Number(profile.bonusKidsImageCredits || 0) + 25 * q;
  } else if (bid === "family-creator-bundle") {
    set.add("memory-book-pass"); set.add("kids-book-pass"); set.add("kd-parent-book-uploader"); set.add("family-creator-bundle");
    profile.memoryBookPasses = Number(profile.memoryBookPasses || 0) + q;
    profile.kidsBookPasses = Number(profile.kidsBookPasses || 0) + 3 * q;
    profile.bonusKidsImageCredits = Number(profile.bonusKidsImageCredits || 0) + 36 * q;
    profile.kidsParentUploaderUnlocked = true;
  } else if (bid === "memory-book-pass") {
    set.add("memory-book-pass");
    profile.memoryBookPasses = Number(profile.memoryBookPasses || 0) + q;
  } else if (bid === "memory-book-addon") {
    set.add("memory-book-addon");
    profile.memoryBookAddonPacks = Number(profile.memoryBookAddonPacks || 0) + q;
  } else if (bid === "all-dr-dirt-11" || bid === "book-dr-dirt") {
    set.add("book-dr-dirt"); set.add("all-dr-dirt-11");
    KD_DR_DIRT_11_IDS.forEach(id => set.add(id));
  } else if (bid === "everything-bundle") {
    ["everything-bundle", "book-dr-dirt", "all-dr-dirt-11", "the-last-gardener", "when-winter-had-teeth",
     "memory-book-pass", "kids-book-pass", "kids-twin-coloring-pass", "kids-drawn-pass",
     "kd-parent-book-uploader", "family-creator-bundle"].forEach(id => set.add(id));
    KD_DR_DIRT_11_IDS.forEach(id => set.add(id));
    KD_EVERYTHING_CATALOG_IDS.forEach(id => set.add(id));
    profile.memoryBookPasses = Number(profile.memoryBookPasses || 0) + q;
    profile.kidsBookPasses = Number(profile.kidsBookPasses || 0) + 3 * q;
    profile.kidsTwinColoringPasses = Number(profile.kidsTwinColoringPasses || 0) + q;
    profile.kidsDrawnBookPasses = Number(profile.kidsDrawnBookPasses || 0) + q;
    profile.bonusKidsImageCredits = Number(profile.bonusKidsImageCredits || 0) + 60 * q;
    profile.kidsParentUploaderUnlocked = true;
    if (profile.kidsDeskEntitlements && typeof profile.kidsDeskEntitlements === "object") {
      profile.kidsDeskEntitlements.parentUploaderUnlocked = true;
    }
  } else if (bid) {
    set.add(bid);
  }
  profile.purchasedBooks = Array.from(set);
}

// ============================================================================
// KIDSDESK + WITHYOU | COMPLETE ALL-IN-ONE CLOUDFLARE PAGES + WORKERS ENGINE
// Checkpoints 1–4:
// - Glitch-Proof Deepgram Aura-2 (@cf/deepgram/aura-2-en) + ElevenLabs Orbie
//   with Universal "Or-bee" Normalizer & Deterministic R2 Audio + Word Cache
// - Closed-Catalog Orbie Story Finder (/api/kids/find-catalog-story)
// - Option A RAM-Only Photo-to-DNA Extractor (Immediate RAM Disposal, 0 Storage)
// - Multimodal gemini-2.5-flash-image Paid Book Pipeline (HeroAnchor.png on
//   #F5F2EB + Isolated OrbieAnchor.png + Scene Director JSON + 1:1 Line Trace)
// - Crash-Safe D1 db.batch() Queue + Auto-Migration SQL + Hard 1-Cent Rate Caps
// - Remote Parent Phone Approval + Twilio SMS Hook + Receipt Ledger
// - Capped Free Story Scripts & 4-Tab Admin Free Vault R2 Batch Seeder
// ============================================================================

const FREE_AI_MODEL = "@cf/deepgram/aura-2-en";
const FREE_AI_SPEAKERS = new Set([
  "amalthea", "andromeda", "asteria", "luna", "athena", "apollo",
  "arcas", "aries", "atlas", "aurora", "callista", "cora", "cordelia",
  "delia", "draco", "electra", "harmonia", "helena", "hera", "hermes",
  "hyperion", "iris", "janus", "juno", "jupiter", "mars", "minerva",
  "neptune", "odysseus", "ophelia", "orion", "orpheus", "pandora", "phoebe", "pluto", "saturn"
]);

const ORBIE_ELEVENLABS_VOICE_ID = "KCQ1wApH6YWfIiTbVTjf";
const MASTER_CREATOR_EMAIL = "joshtheworstdad@gmail.com";

// Flexible Binding Resolvers (works out-of-the-box across kidsDesk & withYou bindings)
function getD1(env) { return (env && (env.KIDSDESK_DB || env.WITHYOU_DB || env.DB)) || null; }
function getR2(env) { return (env && (env.KIDSDESK_R2 || env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2)) || null; }
function getKV(env) { return (env && (env.KIDSDESK_KV || env.WITHYOU_KV || env.KV)) || null; }
function getGeminiKey(env) {
  if (!env || typeof env !== "object") return "";
  const direct = env.GEMINI_API_KEY || env.GOOGLE_AI_API_KEY || env.GOOGLE_API_KEY || env.GEMINI_KEY || env.API_KEY;
  if (typeof direct === "string" && direct.trim()) return direct.trim();
  for (const k of Object.keys(env)) {
    const norm = String(k || "").trim().toUpperCase();
    const val = env[k];
    if (typeof val !== "string" || !val.trim()) continue;
    const cleanVal = val.trim();
    if (norm === "GEMINI_API_KEY" || norm === "GOOGLE_AI_API_KEY" || norm === "GOOGLE_API_KEY" || norm === "GEMINI_KEY" || norm === "API_KEY") {
      return cleanVal;
    }
    if (/^AIza[0-9A-Za-z_-]{28,}$/.test(cleanVal)) {
      return cleanVal;
    }
  }
  return "";
}

function corsHeaders(extra = {}) {
  return Object.assign({
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization"
  }, extra);
}

function jsonResponse(obj, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: corsHeaders(Object.assign({ "Content-Type": "application/json" }, extraHeaders))
  });
}

async function sha256Hex(input) {
  const data = new TextEncoder().encode(String(input || ""));
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, "0")).join("");
}

function arrayBufferToBase64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 8192) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192));
  }
  return btoa(bin);
}

function base64ToUint8Array(b64) {
  const clean = String(b64 || "").replace(/^data:[^;]+;base64,/, "").trim();
  const bin = atob(clean);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

// Universal TTS Normalizer: "Orbie" -> "Or-bee", "Orbie's" -> "Or-bee's"
function cleanSpeechInput(raw) {
  return String(raw || "")
    .replace(/\bcoordination\b/gi, "destination")
    .replace(/\bDr\.?\s+Dirt\b/gi, "Doctor Dirt")
    .replace(/\bOrbie[\u2019']s\b/gi, "Or-bee's")
    .replace(/\bOrbie\b/gi, "Or-bee")
    .replace(/\bkidsDesk\b/gi, "kids desk")
    .replace(/\bwithYou\b/gi, "with you")
    .replace(/\b1\/2\b/g, "one half")
    .replace(/\b1\/3\b/g, "one third")
    .replace(/\b2\/3\b/g, "two thirds")
    .replace(/\b1\/4\b/g, "one fourth")
    .replace(/\b3\/4\b/g, "three fourths")
    .replace(/\u00D7/g, " times ")
    .replace(/\u00F7/g, " divided by ")
    .replace(/\u2212/g, " minus ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1800);
}

function buildDeterministicWordTimestamps(text, approxBytesLen = 0) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  // Estimate MP3 duration from byte size (~16 KB/s @ 128kbps or ~6 KB/s @ 48kbps) with syllable floor
  const estDurMs = approxBytesLen > 800
    ? Math.max(words.length * 240, Math.round((approxBytesLen / 8000) * 1000))
    : (words.length * 320);
  const weights = words.map(w => {
    const clean = w.replace(/[^A-Za-z0-9]/g, "");
    const syl = Math.max(1, (clean.match(/[aeiouyAEIOUY]+/g) || []).length);
    const pause = /[.!?]["'\u201D\u2019)]*$/.test(w) ? 1.1 : (/[,;:—\u2014]$/.test(w) ? 0.5 : 0);
    return Math.max(0.75, syl * 0.65 + clean.length * 0.08 + pause);
  });
  const sumW = weights.reduce((a, b) => a + b, 0) || 1;
  let cur = 0;
  return words.map((word, index) => {
    const span = (weights[index] / sumW) * estDurMs;
    const startMs = Math.round(cur);
    cur += span;
    return { word, index, startMs, endMs: Math.round(cur) };
  });
}

// ============================================================================
// 1. AUTO-MIGRATION CLOUDFLARE D1 SQL BOOTSTRAP (CRASH-SAFE & IDEMPOTENT)
// ============================================================================
let d1Bootstrapped = false;
async function ensureD1Schema(env) {
  const db = getD1(env);
  if (!db || d1Bootstrapped) return db;
  try {
    await db.batch([
      db.prepare(`CREATE TABLE IF NOT EXISTS kidsdesk_books (
        book_id TEXT PRIMARY KEY,
        owner_email TEXT NOT NULL DEFAULT 'guest',
        hero_name TEXT NOT NULL DEFAULT 'Leo',
        title TEXT NOT NULL,
        paid_tier TEXT NOT NULL DEFAULT 'free',
        manifest_json TEXT NOT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS kidsdesk_book_jobs (
        job_id TEXT PRIMARY KEY,
        owner_email TEXT NOT NULL DEFAULT 'guest',
        status TEXT NOT NULL DEFAULT 'processing',
        progress_pct INTEGER NOT NULL DEFAULT 10,
        step_label TEXT NOT NULL DEFAULT 'Starting...',
        book_id TEXT DEFAULT '',
        result_json TEXT DEFAULT '',
        error_msg TEXT DEFAULT '',
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS kidsdesk_receipts (
        receipt_id TEXT PRIMARY KEY,
        owner_email TEXT NOT NULL DEFAULT 'guest',
        item_type TEXT NOT NULL,
        item_id TEXT NOT NULL,
        amount_usd REAL NOT NULL,
        net_profit_usd REAL NOT NULL,
        payment_method TEXT NOT NULL,
        created_at INTEGER NOT NULL
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS kidsdesk_rate_limits (
        bucket_key TEXT PRIMARY KEY,
        count INTEGER NOT NULL DEFAULT 0,
        window_date TEXT NOT NULL,
        updated_at INTEGER NOT NULL
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS kidsdesk_accounts (
        email TEXT PRIMARY KEY,
        name TEXT,
        password_hash TEXT,
        token TEXT,
        is_admin INTEGER DEFAULT 0,
        is_vip INTEGER DEFAULT 0,
        is_military INTEGER DEFAULT 0,
        profile_json TEXT,
        created_at INTEGER,
        updated_at INTEGER
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS kidsdesk_custom_decks (
        share_code TEXT PRIMARY KEY,
        title TEXT,
        deck_json TEXT,
        updated_at INTEGER
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS kidsdesk_parent_requests (
        request_id TEXT PRIMARY KEY,
        approval_code TEXT NOT NULL,
        kid_name TEXT NOT NULL,
        item_type TEXT NOT NULL,
        item_id TEXT NOT NULL,
        title TEXT NOT NULL,
        price_summary TEXT NOT NULL,
        parent_phone TEXT DEFAULT '',
        status TEXT NOT NULL DEFAULT 'pending',
        payment_method TEXT DEFAULT '',
        created_at INTEGER NOT NULL
      )`)
    ]);
    d1Bootstrapped = true;
  } catch (err) {
    console.warn("D1 schema bootstrap warning:", err && err.message);
  }
  return db;
}

const HQ_DOORS_CONFIG_KEY = "global:hq_doors_config";
const DEFAULT_KD_DOORS_CONFIG = {
  drive: true, books: true, companion: true, voice_studio: true,
  truestory: true, kidsdesk: true, kidsdesk_paid_books: true, kidsdesk_free_books: true,
  kidsDeskUrl: "https://kidsdesk.pages.dev",
  notes: {
    drive: "", books: "", companion: "", voice_studio: "",
    truestory: "", kidsdesk: "", kidsdesk_paid_books: "", kidsdesk_free_books: ""
  },
  updatedAt: 0
};

async function bumpKidsDeskHqMetrics(env, delta = {}) {
  const kv = getKV(env);
  if (!kv) return;
  try {
    const dayKey = `hq:metrics:${new Date().toISOString().slice(0, 10)}`;
    const monKey = `hq:metrics:${new Date().toISOString().slice(0, 7)}`;
    for (const k of [dayKey, monKey]) {
      const cur = (await kv.get(k, "json").catch(() => null)) || {
        revenue: 0, adSpend: 0, elevenLabsChars: 0, geminiCalls: 0, hereCalls: 0,
        guestVisits: 0, cachedPlays: 0, livePaidPlays: 0, tabs: {}, refs: {}
      };
      if (delta.revenue) cur.revenue = Number((Number(cur.revenue || 0) + Number(delta.revenue)).toFixed(2));
      if (delta.elevenLabsChars) cur.elevenLabsChars = Number(cur.elevenLabsChars || 0) + Number(delta.elevenLabsChars);
      if (delta.geminiCalls) cur.geminiCalls = Number(cur.geminiCalls || 0) + Number(delta.geminiCalls);
      if (delta.guestVisits) cur.guestVisits = Number(cur.guestVisits || 0) + Number(delta.guestVisits);
      if (delta.cachedPlays) cur.cachedPlays = Number(cur.cachedPlays || 0) + Number(delta.cachedPlays);
      if (delta.livePaidPlays) cur.livePaidPlays = Number(cur.livePaidPlays || 0) + Number(delta.livePaidPlays);
      if (delta.tab) {
        cur.tabs = cur.tabs || {};
        cur.tabs[delta.tab] = Number(cur.tabs[delta.tab] || 0) + 1;
      }
      if (delta.ref) {
        cur.refs = cur.refs || {};
        const slug = String(delta.ref).toLowerCase().replace(/[^a-z0-9\-_]/g, "").slice(0, 40);
        if (slug) cur.refs[slug] = Number(cur.refs[slug] || 0) + 1;
      }
      await kv.put(k, JSON.stringify(cur));
    }
  } catch (_) {}
}

async function isKidsDeskWalletGuardTripped(env) {
  const kv = getKV(env);
  if (!kv) return false;
  try {
    const wg = (await kv.get("global:hq_wallet_guard", "json").catch(() => null)) || {};
    if (wg.manualTrip) return true;
    if (wg.enabled === false) return false;
    const capUsd = Number(wg.dailyCapUsd != null ? wg.dailyCapUsd : 8.0);
    const dayKey = `hq:metrics:${new Date().toISOString().slice(0, 10)}`;
    const m = (await kv.get(dayKey, "json").catch(() => null)) || {};
    const estUsd = (Number(m.elevenLabsChars || 0) * 0.00004) + (Number(m.geminiCalls || 0) * 0.00012) + (Math.max(0, Number(m.hereCalls || 0) - 8000) * 0.0005);
    return estUsd >= capUsd;
  } catch (_) {
    return false;
  }
}

async function handleKidsDeskTrack(request, env, ctx) {
  const kv = getKV(env);
  if (!kv) {
    try {
      const raw = await request.text();
      const up = await fetch("https://alongwithyou.app/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: raw
      });
      return jsonResponse({ ok: up.ok, proxied: true });
    } catch (_) {
      return jsonResponse({ ok: false, localOnly: true }, 503);
    }
  }
  try {
    const body = await request.json().catch(() => ({}));
    const cf = request.cf || {};
    const location = [cf.city, cf.regionCode || cf.country].filter(Boolean).join(", ") || "Hawaiʻi / US";
    const ua = request.headers.get("User-Agent") || "";
    const device = /iPad/i.test(ua) ? "iPad" : (/iPhone/i.test(ua) ? "iPhone" : (/Android/i.test(ua) ? "Android" : "Desktop/Tablet"));
    const guestId = String(body.guestId || "").replace(/[^a-zA-Z0-9\-_]/g, "").slice(0, 36) || "kd_guest";
    const who = String(body.who || "").trim().slice(0, 80) || `kidsDesk Explorer #${guestId.slice(-4)}`;

    const work = (async () => {
      await bumpKidsDeskHqMetrics(env, {
        guestVisits: body.visit ? 1 : 0,
        tab: body.tab ? String(body.tab).slice(0, 24) : "kidsdesk",
        ref: body.ref ? String(body.ref).slice(0, 40) : null
      });
      if (body.nowPlaying && typeof body.nowPlaying === "object") {
        const np = body.nowPlaying;
        const curList = (await kv.get("hq:now_playing", "json").catch(() => null)) || [];
        const entry = {
          id: `${guestId}-${Date.now().toString(36)}`,
          guestId,
          who,
          mode: String(np.mode || "kidsDesk").slice(0, 24),
          title: String(np.title || "kidsDesk").slice(0, 100),
          page: np.page ? Number(np.page) : null,
          voice: String(np.voice || "Orbie").slice(0, 40),
          cached: np.cached !== false,
          location,
          device,
          at: Date.now()
        };
        const filtered = (Array.isArray(curList) ? curList : []).filter(x => !(x && x.guestId === guestId && x.title === entry.title && (Date.now() - Number(x.at || 0)) < 25000));
        filtered.unshift(entry);
        await kv.put("hq:now_playing", JSON.stringify(filtered.slice(0, 80)));
      }
      if (body.visit || body.action || body.tab) {
        const pbList = (await kv.get("hq:passersby", "json").catch(() => null)) || [];
        const arr = Array.isArray(pbList) ? pbList : [];
        const stepLabel = String(body.action || "kidsDesk").slice(0, 60);
        const idx = arr.findIndex(p => p && p.guestId === guestId);
        if (idx >= 0) {
          const rec = arr[idx];
          rec.visitorLabel = body.who ? who : (rec.visitorLabel || who);
          rec.location = location || rec.location;
          rec.device = device || rec.device;
          rec.actions = Array.isArray(rec.actions) ? rec.actions : [];
          if (rec.actions[rec.actions.length - 1] !== stepLabel) rec.actions.push(stepLabel);
          rec.actions = rec.actions.slice(-8);
          rec.lastSeenAt = Date.now();
        } else {
          arr.unshift({ guestId, visitorLabel: who, ref: String(body.ref || "").slice(0, 40), location, device, actions: [stepLabel], at: Date.now(), lastSeenAt: Date.now() });
        }
        await kv.put("hq:passersby", JSON.stringify(arr.slice(0, 100)));
      }
    })();
    if (ctx && ctx.waitUntil) ctx.waitUntil(work);
    else await work;
  } catch (_) {}
  return jsonResponse({ ok: true });
}

async function handleKidsRedeemGift(request, env) {
  const kv = getKV(env);
  const authHdr = request.headers.get("Authorization") || "";
  if (!kv) {
    try {
      const raw = await request.text();
      const headers = { "Content-Type": "application/json" };
      if (authHdr) headers["Authorization"] = authHdr;
      const up = await fetch("https://alongwithyou.app/api/redeem-gift", { method: "POST", headers, body: raw });
      const data = await up.json().catch(() => ({ error: "Upstream gift server unavailable." }));
      return jsonResponse(data, up.status);
    } catch (_) {
      return jsonResponse({ error: "Gift Pass database is not reachable right now." }, 503);
    }
  }
  const body = await request.json().catch(() => ({}));
  const code = String(body.code || "").trim().toUpperCase();
  if (!code) return jsonResponse({ error: "Missing gift pass code." }, 400);
  const passes = (await kv.get("global:hq_magic_passes", "json").catch(() => null)) || [];
  const pass = (Array.isArray(passes) ? passes : []).find(p => p && String(p.code || "").toUpperCase() === code);
  if (!pass) return jsonResponse({ error: "That Gift Pass code was not found or has expired." }, 404);
  if (Number(pass.redemptions || 0) >= Number(pass.maxUses || 99999)) {
    return jsonResponse({ error: "This Gift Pass has reached its maximum redemptions." }, 410);
  }
  pass.redemptions = Number(pass.redemptions || 0) + 1;
  await kv.put("global:hq_magic_passes", JSON.stringify(passes));

  const email = await resolveVerifiedEmail(request, body, env);
  if (email) {
    const uRec = await kv.get(`user:${email}`, "json").catch(() => null);
    if (uRec) {
      uRec.profile = uRec.profile || {};
      applyKidsDeskGiftOrBundleToProfile(uRec.profile, pass.bookId, 1);
      if (Number(pass.creditsGranted || 0) > 0) {
        uRec.profile.minutesBalance = Number(uRec.profile.minutesBalance || 0) + Number(pass.creditsGranted);
        uRec.profile.hasAdminMinutes = true;
      }
      uRec.updatedAt = Date.now();
      await kv.put(`user:${email}`, JSON.stringify(uRec));
    }
  }
  let claimTicket = "";
  if (!email && kv) {
    const rb = new Uint8Array(12);
    crypto.getRandomValues(rb);
    claimTicket = "gt_" + Array.from(rb).map(b => b.toString(16).padStart(2, "0")).join("");
    await kv.put(`guest_gift:${claimTicket}`, JSON.stringify({
      code: pass.code || code,
      title: pass.title || "withYou Gift Pass",
      bookId: pass.bookId || "",
      creditsGranted: Number(pass.creditsGranted || 0),
      recipientName: pass.recipientName || "",
      senderName: pass.senderName || "",
      giftNote: pass.giftNote || "",
      createdAt: Date.now()
    }), { expirationTtl: 60 * 60 * 24 * 90 });
  }
  return jsonResponse({
    ok: true,
    code: pass.code || code,
    claimTicket,
    title: pass.title || "withYou Gift Pass",
    bookId: pass.bookId || "",
    passKind: pass.bookId || "",
    creditsGranted: Number(pass.creditsGranted || 0),
    recipientName: pass.recipientName || "",
    senderName: pass.senderName || "",
    giftNote: pass.giftNote || ""
  });
}

async function loadKidsDeskDoorsConfig(env) {
  const kv = getKV(env);
  if (!kv) return DEFAULT_KD_DOORS_CONFIG;
  try {
    const raw = await kv.get(HQ_DOORS_CONFIG_KEY, "json");
    if (!raw || typeof raw !== "object") return DEFAULT_KD_DOORS_CONFIG;
    const notes = Object.assign({}, DEFAULT_KD_DOORS_CONFIG.notes, (raw.notes && typeof raw.notes === "object") ? raw.notes : {});
    const out = Object.assign({}, DEFAULT_KD_DOORS_CONFIG, raw, { notes });
    for (const k of Object.keys(DEFAULT_KD_DOORS_CONFIG.notes)) {
      out[k] = typeof raw[k] === "boolean" ? raw[k] : DEFAULT_KD_DOORS_CONFIG[k];
    }
    return out;
  } catch (_) {
    return DEFAULT_KD_DOORS_CONFIG;
  }
}

async function logUnfulfilledKidWishToHqAndD1(env, { kidName, wishText, sourceStudio, ownerEmail }) {
  const cleanWish = String(wishText || "").trim().slice(0, 320);
  if (!cleanWish || cleanWish.length < 3) return null;
  const id = "kdwish_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
  const now = Date.now();
  const entry = {
    id,
    kidName: String(kidName || "Explorer").slice(0, 40),
    ownerEmail: String(ownerEmail || "").slice(0, 120),
    sourceStudio: String(sourceStudio || "option_c").slice(0, 40),
    wishText: cleanWish,
    createdAt: now
  };

  const db = await ensureD1Schema(env);
  if (db) {
    await db.prepare(
      `CREATE TABLE IF NOT EXISTS kidsdesk_unfulfilled_wishes (
        wish_id TEXT PRIMARY KEY,
        kid_name TEXT,
        owner_email TEXT,
        source_studio TEXT,
        wish_text TEXT,
        created_at INTEGER
      )`
    ).run().catch(() => {});
    await db.prepare(
      `INSERT OR REPLACE INTO kidsdesk_unfulfilled_wishes (wish_id, kid_name, owner_email, source_studio, wish_text, created_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(id, entry.kidName, entry.ownerEmail, entry.sourceStudio, entry.wishText, now).run().catch(() => {});
  }

  const kv = getKV(env);
  if (kv) {
    try {
      const inbox = (await kv.get("global:hq_inbox", "json").catch(() => null)) || [];
      const list = Array.isArray(inbox) ? inbox : [];
      list.unshift({
        id,
        category: "kidsdesk_wish",
        kind: "kidsdesk_wish",
        status: "unread",
        fromName: `${entry.kidName} (kidsDesk)`,
        fromEmail: entry.ownerEmail,
        text: `[kidsDesk Wish • ${entry.sourceStudio}] "${entry.wishText}"`,
        context: { door: "kidsdesk", book: entry.sourceStudio, device: "kidsDesk" },
        createdAt: now
      });
      await kv.put("global:hq_inbox", JSON.stringify(list.slice(0, 500)));
    } catch (_) {}
  }
  return entry;
}

// ============================================================================
// 2. CREATOR BYPASS & HARD "1-CENT" SERVER-SIDE RATE CAPS
// ============================================================================
async function resolveVerifiedEmail(request, body, env) {
  const tok = String((body && body.token) || (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "")).trim();
  const kv = getKV(env);
  if (tok && kv) {
    try {
      const sessRaw = await kv.get(`session:${tok}`) || await kv.get(`auth_token:${tok}`);
      if (sessRaw) {
        const sess = JSON.parse(sessRaw);
        if (sess && sess.email) return String(sess.email).trim().toLowerCase();
      }
    } catch (_) {}
  }
  if (body && body.adminPassword && env && env.ADMIN_PASSWORD && body.adminPassword === env.ADMIN_PASSWORD) {
    return MASTER_CREATOR_EMAIL;
  }
  if (body && typeof body.userEmail === "string" && body.userEmail.toLowerCase().trim() === MASTER_CREATOR_EMAIL && (!env || !env.STRICT_PROD_TOKEN_ONLY)) {
    return MASTER_CREATOR_EMAIL;
  }
  if (tok) {
    const db = await ensureD1Schema(env);
    if (db) {
      const row = await db.prepare("SELECT email FROM kidsdesk_accounts WHERE token = ?").bind(tok).first().catch(() => null);
      if (row && row.email) return String(row.email).trim().toLowerCase();
    }
  }
  return "";
}

function getClientIp(request) {
  return request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "local-ip";
}

function hasWonderfulPromoCode(body) {
  const raw = String((body && (body.promoCode || body.freeCode)) || "").trim().toLowerCase().replace(/[^a-z]/g, "");
  return raw === "wonderful";
}

async function checkAndIncrementRateCap(env, request, body, actionName, maxAllowed, windowScope = "daily") {
  const email = await resolveVerifiedEmail(request, body, env);
  if (email === MASTER_CREATOR_EMAIL || hasWonderfulPromoCode(body)) {
    return { allowed: true, bypass: true, promo: hasWonderfulPromoCode(body) ? "wonderful" : "", email: email || "promo_wonderful" };
  }
  if (body && body.paidWithVoiceCredits === true && /^(hero_anchor|extract_character_dna|paid_book_job|paid_book_script_draft|paid_page_redraw)/.test(actionName)) {
    maxAllowed = Math.max(Number(maxAllowed || 1), 16);
  }

  const ip = getClientIp(request);
  const actor = email || `ip_${ip}`;
  const dayKey = windowScope === "lifetime_trial" ? "trial_all" : new Date().toISOString().slice(0, 10);
  const bucketKey = `rl:${actionName}:${actor}:${dayKey}`;
  const globalKey = `rl:global_24h:${actor}:${new Date().toISOString().slice(0, 10)}`;

  const db = await ensureD1Schema(env);
  const kv = getKV(env);

  if (db) {
    try {
      const gRow = await db.prepare("SELECT count FROM kidsdesk_rate_limits WHERE bucket_key = ?").bind(globalKey).first();
      if (gRow && Number(gRow.count) >= 140) {
        return { allowed: false, reason: "Daily 24-hour safety circuit breaker reached. Please try again tomorrow.", email };
      }
      const row = await db.prepare("SELECT count FROM kidsdesk_rate_limits WHERE bucket_key = ?").bind(bucketKey).first();
      const cur = row ? Number(row.count) : 0;
      if (cur >= maxAllowed) {
        return { allowed: false, count: cur, maxAllowed, reason: `Limit of ${maxAllowed} ${actionName} reached.`, email };
      }
      const now = Date.now();
      await db.batch([
        db.prepare(`INSERT INTO kidsdesk_rate_limits (bucket_key, count, window_date, updated_at) VALUES (?, 1, ?, ?)
          ON CONFLICT(bucket_key) DO UPDATE SET count = count + 1, updated_at = excluded.updated_at`).bind(bucketKey, dayKey, now),
        db.prepare(`INSERT INTO kidsdesk_rate_limits (bucket_key, count, window_date, updated_at) VALUES (?, 1, ?, ?)
          ON CONFLICT(bucket_key) DO UPDATE SET count = count + 1, updated_at = excluded.updated_at`).bind(globalKey, dayKey, now)
      ]);
      return { allowed: true, count: cur + 1, email };
    } catch (_) {}
  }

  if (kv) {
    try {
      const cur = Number((await kv.get(bucketKey)) || "0");
      if (cur >= maxAllowed) return { allowed: false, count: cur, maxAllowed, reason: `Limit of ${maxAllowed} reached.`, email };
      await kv.put(bucketKey, String(cur + 1), { expirationTtl: windowScope === "lifetime_trial" ? 2592000 : 86400 });
      return { allowed: true, count: cur + 1, email };
    } catch (_) {}
  }

  return { allowed: true, count: 1, email };
}

// ============================================================================
// 3. GLITCH-PROOF VOICE ROUTING (DEEPGRAM AURA-2 + ELEVENLABS + R2 HASH CACHE)
// ============================================================================
async function extractWorkersAiAudioBuffer(aiRes) {
  if (!aiRes) return null;
  if (aiRes instanceof Response) return await aiRes.arrayBuffer();
  if (aiRes instanceof ReadableStream) return await new Response(aiRes).arrayBuffer();
  if (aiRes instanceof ArrayBuffer) return aiRes;
  if (ArrayBuffer.isView(aiRes)) return aiRes.buffer.slice(aiRes.byteOffset, aiRes.byteOffset + aiRes.byteLength);
  if (aiRes.audio && typeof aiRes.audio === "string") {
    return base64ToUint8Array(aiRes.audio).buffer;
  }
  return null;
}

async function handleFreeTTS(request, env, ctx) {
  const body = await request.json().catch(() => ({}));
  const text = cleanSpeechInput(body.text);
  if (!text) return jsonResponse({ error: "Missing text." }, 400);

  const rawSpeaker = String(body.speaker || body.voiceId || "asteria").trim().toLowerCase().replace(/^cf_/, "");
  const speaker = FREE_AI_SPEAKERS.has(rawSpeaker) ? rawSpeaker : "asteria";

  const cache = caches.default;
  const normText = text.toLowerCase().replace(/\s+/g, " ").trim();
  const hash = await sha256Hex(`v4-book-hd|aura2|${speaker}|${normText}`);
  const r2AudioKey = `tts/v4-book-hd/aura2/${speaker}/${hash}.mp3`;
  const r2WordsKey = `tts/v4-book-hd/aura2/${speaker}/${hash}.words.json`;

  const cacheUrl = new URL(request.url);
  cacheUrl.pathname = `/tts-cache/v4/aura2/${speaker}/${hash}`;
  const cacheReq = new Request(cacheUrl.toString(), { method: "GET" });

  const edgeHit = await cache.match(cacheReq);
  if (edgeHit) {
    const h = new Headers(edgeHit.headers);
    h.set("Access-Control-Allow-Origin", "*");
    h.set("X-WithYou-Cache", "HIT-EDGE");
    return new Response(edgeHit.body, { status: 200, headers: h });
  }

  const r2 = getR2(env);
  if (r2) {
    try {
      const obj = await r2.get(r2AudioKey);
      if (obj && obj.body) {
        const buf = await new Response(obj.body).arrayBuffer();
        const resp = new Response(buf, {
          status: 200,
          headers: corsHeaders({
            "Content-Type": "audio/mpeg",
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-WithYou-Cache": "HIT-R2",
            "X-WithYou-Speaker": speaker
          })
        });
        if (ctx && ctx.waitUntil) ctx.waitUntil(cache.put(cacheReq, resp.clone()).catch(() => {}));
        return resp;
      }
    } catch (_) {}
  }

  if (!env || !env.AI) {
    return jsonResponse({ error: "Workers AI binding (AI) not attached.", fallback: true }, 503);
  }

  try {
    const aiRes = await env.AI.run(FREE_AI_MODEL, { text, speaker, encoding: "mp3" });
    const audioBuf = await extractWorkersAiAudioBuffer(aiRes);
    if (!audioBuf || audioBuf.byteLength < 100) {
      return jsonResponse({ error: "Empty Aura-2 audio payload.", fallback: true }, 502);
    }

    const wordsTs = buildDeterministicWordTimestamps(text, audioBuf.byteLength);
    if (r2) {
      const storeTask = Promise.all([
        r2.put(r2AudioKey, audioBuf, { httpMetadata: { contentType: "audio/mpeg" } }),
        r2.put(r2WordsKey, JSON.stringify({ text, speaker, words: wordsTs }), { httpMetadata: { contentType: "application/json" } })
      ]).catch(() => {});
      if (ctx && ctx.waitUntil) ctx.waitUntil(storeTask);
    }

    const resp = new Response(audioBuf, {
      status: 200,
      headers: corsHeaders({
        "Content-Type": "audio/mpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-WithYou-Cache": "MISS-SAVED-R2",
        "X-WithYou-Speaker": speaker
      })
    });
    if (ctx && ctx.waitUntil) ctx.waitUntil(cache.put(cacheReq, resp.clone()).catch(() => {}));
    return resp;
  } catch (err) {
    return jsonResponse({ error: String(err && err.message || "Aura-2 failed"), fallback: true }, 502);
  }
}

async function handleElevenLabsOrCachedTTS(request, env, ctx) {
  const body = await request.json().catch(() => ({}));
  const text = cleanSpeechInput(body.text);
  if (!text) return jsonResponse({ error: "Missing text." }, 400);

  const requestedVoice = String(body.voiceId || ORBIE_ELEVENLABS_VOICE_ID).trim() || ORBIE_ELEVENLABS_VOICE_ID;
  const normText = text.toLowerCase().replace(/\s+/g, " ").trim();
  const hash = await sha256Hex(`v4-book-hd|el|${requestedVoice}|${normText}`);
  const r2AudioKey = `tts/v4-book-hd/el/${requestedVoice}/${hash}.mp3`;
  const r2WordsKey = `tts/v4-book-hd/el/${requestedVoice}/${hash}.words.json`;

  const r2 = getR2(env);
  if (r2) {
    try {
      const hit = await r2.get(r2AudioKey);
      if (hit && hit.body) {
        const buf = await new Response(hit.body).arrayBuffer();
        const mTask = bumpKidsDeskHqMetrics(env, { cachedPlays: 1 });
        if (ctx && ctx.waitUntil) ctx.waitUntil(mTask);
        return new Response(buf, {
          status: 200,
          headers: corsHeaders({
            "Content-Type": "audio/mpeg",
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-WithYou-Cache": "HIT-R2",
            "X-WithYou-Minutes-Charged": "0"
          })
        });
      }
    } catch (_) {}
  }

  const wgTripped = await isKidsDeskWalletGuardTripped(env);
  if (env && env.ELEVENLABS_API_KEY && !wgTripped) {
    try {
      const elResp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(requestedVoice)}`, {
        method: "POST",
        headers: {
          "xi-api-key": env.ELEVENLABS_API_KEY,
          "Content-Type": "application/json",
          "Accept": "audio/mpeg"
        },
        body: JSON.stringify({
          text,
          model_id: "eleven_turbo_v2_5",
          voice_settings: { stability: 0.55, similarity_boost: 0.82 }
        })
      });
      if (elResp.ok) {
        const audioBuf = await elResp.arrayBuffer();
        if (audioBuf && audioBuf.byteLength > 120) {
          const wordsTs = buildDeterministicWordTimestamps(text, audioBuf.byteLength);
          if (r2) {
            const p = Promise.all([
              r2.put(r2AudioKey, audioBuf, { httpMetadata: { contentType: "audio/mpeg" } }),
              r2.put(r2WordsKey, JSON.stringify({ text, voiceId: requestedVoice, words: wordsTs }), { httpMetadata: { contentType: "application/json" } })
            ]).catch(() => {});
            if (ctx && ctx.waitUntil) ctx.waitUntil(p);
          }
          const billTask = bumpKidsDeskHqMetrics(env, { elevenLabsChars: text.length, livePaidPlays: 1 });
          if (ctx && ctx.waitUntil) ctx.waitUntil(billTask);
          return new Response(audioBuf, {
            status: 200,
            headers: corsHeaders({
              "Content-Type": "audio/mpeg",
              "Cache-Control": "public, max-age=31536000, immutable",
              "X-WithYou-Cache": "MISS-SAVED-R2"
            })
          });
        }
      }
    } catch (_) {}
  }

  // Seamless fallback to R2-cached Deepgram Aura-2 (`amalthea` expressive story voice) when ElevenLabs key is absent!
  if (env && env.AI) {
    const proxyReq = new Request(request.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, speaker: "amalthea" })
    });
    return handleFreeTTS(proxyReq, env, ctx);
  }

  return jsonResponse({ error: "TTS service unconfigured.", fallback: true }, 503);
}

// ============================================================================
// 4. GEMINI HELPER CALLS (TEXT, VISION & MULTIMODAL `gemini-2.5-flash-image`)
// ============================================================================
let _lastGeminiImageDiag = { code: "unknown", status: 0, detail: "" };

function escapeRawNewlinesInJsonStrings(src) {
  let out = "";
  let inStr = false;
  let esc = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (esc) {
      out += ch;
      esc = false;
      continue;
    }
    if (ch === "\\") {
      out += ch;
      esc = true;
      continue;
    }
    if (ch === '"') {
      inStr = !inStr;
      out += ch;
      continue;
    }
    if (inStr && ch === "\n") {
      out += "\\n";
      continue;
    }
    if (inStr && ch === "\r") {
      continue;
    }
    if (inStr && ch === "\t") {
      out += " ";
      continue;
    }
    out += ch;
  }
  return out;
}

function parseLooseJsonObject(rawTxt) {
  if (!rawTxt || typeof rawTxt !== "string") return null;
  let cleaned = rawTxt.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  const candidates = [cleaned];
  const firstBrace = cleaned.indexOf("{");
  const lastBrace = cleaned.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    candidates.push(cleaned.slice(firstBrace, lastBrace + 1));
  }
  for (const cand of candidates) {
    try {
      return JSON.parse(cand);
    } catch (_) {
      try {
        return JSON.parse(escapeRawNewlinesInJsonStrings(cand));
      } catch (_2) {}
    }
  }
  return null;
}

async function callGeminiJson(env, systemInstruction, userParts, temperature = 0.4, responseSchema = null) {
  const apiKey = getGeminiKey(env);
  if (!apiKey) return null;
  bumpKidsDeskHqMetrics(env, { geminiCalls: 1 }).catch(() => {});
  const textModels = ["gemini-2.5-flash", "gemini-2.5-flash-lite", "gemini-2.0-flash"];

  for (const modelId of textModels) {
    const is25 = modelId.startsWith("gemini-2.5");
    const genCfg = {
      temperature,
      maxOutputTokens: 4096,
      responseMimeType: "application/json"
    };
    if (responseSchema) genCfg.responseSchema = responseSchema;
    if (is25) genCfg.thinkingConfig = { thinkingBudget: 0 };

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${encodeURIComponent(apiKey)}`;
    let resp = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: "user", parts: userParts }],
        generationConfig: genCfg
      })
    }).catch(() => null);

    // Fallback without thinkingConfig/responseSchema if an endpoint rejects optional config fields
    if (resp && resp.status === 400 && (is25 || responseSchema)) {
      resp = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: "user", parts: userParts }],
          generationConfig: { temperature, maxOutputTokens: 4096, responseMimeType: "application/json" }
        })
      }).catch(() => null);
    }

    if (!resp || !resp.ok) continue;
    const data = await resp.json().catch(() => null);
    const allParts = data?.candidates?.[0]?.content?.parts || [];
    // CRITICAL: Skip Gemini 2.5 `thought: true` parts so thinking prose in parts[0] never hides the real JSON in parts[1]!
    const nonThoughtText = allParts
      .filter((p) => p && !p.thought && typeof p.text === "string")
      .map((p) => p.text)
      .join("\n")
      .trim();

    const parsedPrimary = parseLooseJsonObject(nonThoughtText);
    if (parsedPrimary) return parsedPrimary;

    // Secondary scan across individual parts from last to first
    for (let i = allParts.length - 1; i >= 0; i--) {
      const pTxt = allParts[i] && typeof allParts[i].text === "string" ? allParts[i].text : "";
      const parsedPart = parseLooseJsonObject(pTxt);
      if (parsedPart) return parsedPart;
    }
  }
  return null;
}

async function callGeminiMultimodalImage(env, promptText, referenceImages = [], aspectRatio = "") {
  const apiKey = getGeminiKey(env);
  if (!apiKey) {
    _lastGeminiImageDiag = { code: "missing_key", status: 503, detail: "GEMINI_API_KEY is not set in Cloudflare Variables and Secrets." };
    return null;
  }
  bumpKidsDeskHqMetrics(env, { geminiCalls: 1 }).catch(() => {});

  const parts = [];
  for (const ref of referenceImages) {
    if (ref && ref.base64) {
      parts.push({
        inlineData: {
          mimeType: ref.mimeType || "image/png",
          data: ref.base64.replace(/^data:[^;]+;base64,/, "")
        }
      });
    }
  }
  parts.push({ text: promptText });

  const imageModels = [
    "gemini-2.5-flash-image",
    "gemini-3.1-flash-image",
    "gemini-3.1-flash-lite-image",
    "gemini-nano-banana-3"
  ];
  let sawQuota429 = false;
  let sawInvalidKey = false;
  let lastErrSnippet = "";

  for (const modelId of imageModels) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const cfg = aspectRatio
      ? { responseModalities: ["TEXT", "IMAGE"], imageConfig: { aspectRatio } }
      : { responseModalities: ["TEXT", "IMAGE"] };

    const resp = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: cfg
      })
    }).catch(() => null);

    if (!resp) continue;
    if (!resp.ok) {
      const errJson = await resp.json().catch(() => null);
      const errMsg = String(errJson?.error?.message || "");
      lastErrSnippet = `${modelId} (${resp.status}): ${errMsg.slice(0, 120)}`;
      if (resp.status === 429 || /RESOURCE_EXHAUSTED|quota|billing/i.test(errMsg)) {
        sawQuota429 = true;
      } else if ((resp.status === 400 || resp.status === 403) && /API_KEY_INVALID|API key not valid/i.test(errMsg)) {
        sawInvalidKey = true;
        break;
      }
      // Retry without imageConfig on 400 invalid argument before moving to next model
      if (resp.status === 400 && aspectRatio) {
        const resp2 = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts }],
            generationConfig: { responseModalities: ["TEXT", "IMAGE"] }
          })
        }).catch(() => null);
        if (resp2 && resp2.ok) {
          const d2 = await resp2.json().catch(() => null);
          for (const p of (d2?.candidates?.[0]?.content?.parts || [])) {
            if (p.inlineData && p.inlineData.data) {
              _lastGeminiImageDiag = { code: "ok", status: 200, detail: modelId };
              return { base64: p.inlineData.data, mimeType: p.inlineData.mimeType || "image/png" };
            }
          }
        }
      }
      continue;
    }

    const data = await resp.json().catch(() => null);
    const cParts = data?.candidates?.[0]?.content?.parts || [];
    for (const p of cParts) {
      if (p.inlineData && p.inlineData.data) {
        _lastGeminiImageDiag = { code: "ok", status: 200, detail: modelId };
        return {
          base64: p.inlineData.data,
          mimeType: p.inlineData.mimeType || "image/png"
        };
      }
    }
  }

  if (sawInvalidKey) {
    _lastGeminiImageDiag = {
      code: "invalid_key",
      status: 403,
      detail: "Google rejected GEMINI_API_KEY — paste a fresh key from aistudio.google.com/apikey."
    };
  } else if (sawQuota429) {
    _lastGeminiImageDiag = {
      code: "quota_or_billing",
      status: 429,
      detail: "API key connected! Google AI Studio free keys require Pay-As-You-Go billing for AI photo painting — using instant Storybook Art."
    };
  } else {
    _lastGeminiImageDiag = {
      code: "image_unavailable",
      status: 503,
      detail: lastErrSnippet || "AI painter busy — using instant Storybook Art preview."
    };
  }
  return null;
}

async function storeImageInR2OrDataUrl(env, r2Key, imgObj) {
  if (!imgObj || !imgObj.base64) return "";
  const r2 = getR2(env);
  if (r2) {
    try {
      const bytes = base64ToUint8Array(imgObj.base64);
      await r2.put(r2Key, bytes, { httpMetadata: { contentType: imgObj.mimeType || "image/png" } });
      return `/api/kids/r2-media/${r2Key}`;
    } catch (_) {}
  }
  return `data:${imgObj.mimeType || "image/png"};base64,${imgObj.base64}`;
}

async function loadR2ImageAsBase64Ref(env, urlOrKey) {
  if (!urlOrKey) return null;
  if (urlOrKey.startsWith("data:")) {
    const m = urlOrKey.match(/^data:([^;]+);base64,(.+)$/);
    return m ? { mimeType: m[1], base64: m[2] } : null;
  }
  const r2 = getR2(env);
  if (!r2) return null;
  const key = urlOrKey.replace(/^\/api\/kids\/r2-media\//, "").replace(/\?.*$/, "");
  try {
    const obj = await r2.get(key);
    if (!obj) return null;
    const buf = typeof obj.arrayBuffer === 'function' ? await obj.arrayBuffer() : (obj.body ? await new Response(obj.body).arrayBuffer() : null);
    if (!buf) return null;
    return {
      mimeType: (obj.httpMetadata && obj.httpMetadata.contentType) || "image/png",
      base64: arrayBufferToBase64(buf)
    };
  } catch (_) {
    return null;
  }
}

let _memOrbieAnchorRef = null;
async function ensureIsolatedOrbieAnchorRef(env) {
  if (_memOrbieAnchorRef) return _memOrbieAnchorRef;
  const r2Key = "anchors/orbie_isolated_clean_v1.png";
  const existing = await loadR2ImageAsBase64Ref(env, r2Key);
  if (existing) { _memOrbieAnchorRef = existing; return existing; }

  const orbiePrompt =
    "Isolated clean character cutout on a plain solid cream-ivory backdrop (#F5F2EB) with zero scenery, zero wooden walls, and zero text: " +
    "Orbie is a smooth round glossy sky-blue floating sphere with a soft pale-gold outer glow halo, rosy pink cheeks, a tiny cute nose dot, and a happy open black-ink smile and cheerful eyes. " +
    "STRICT SHAPE LOCK: Smooth round sphere ONLY — strictly NO arms, NO legs, NO hands, and strictly NO detached planetary or Saturn rings.";
  const gen = await callGeminiMultimodalImage(env, orbiePrompt, [], "1:1");
  if (gen) {
    _memOrbieAnchorRef = gen;
    await storeImageInR2OrDataUrl(env, r2Key, gen);
    return gen;
  }
  return null;
}

// ============================================================================
// 5. STRICT CLOSED-CATALOG ORBIE STORY FINDER (/api/kids/find-catalog-story)
// ============================================================================
async function handleFindCatalogStory(request, env) {
  const body = await request.json().catch(() => ({}));
  const cap = await checkAndIncrementRateCap(env, request, body, "find_catalog_story", 20, "daily");
  if (!cap.allowed) return jsonResponse({ ok: false, error: cap.reason }, 429);

  if (!env || !env.ASSETS) return jsonResponse({ ok: false, fallbackLocal: true }, 503);
  const catUrl = new URL("/books/catalog-index.json", request.url);
  const catRes = await env.ASSETS.fetch(new Request(catUrl.toString()));
  if (!catRes.ok) return jsonResponse({ ok: false, fallbackLocal: true }, 503);
  const catalog = await catRes.json();

  const track = body.track === "interactive" || body.track === "linear" ? body.track : "all";
  const pool = (catalog.stories || []).filter(s => track === "all" || s.track === track);
  const allowedIds = new Set(pool.map(s => s.id));

  const compactCatalog = pool.map(s => `${s.id} | ${s.title} | ${s.whyLesson}`).join("\n");
  const kidName = String(body.kidName || "friend").slice(0, 20);
  const orbName = String(body.orbName || "Orbie").trim().slice(0, 24) || "Orbie";
  const userQuery = String(body.query || "").slice(0, 280);

  const sys =
    `You are ${orbName}, the warm kidsDesk learning companion. You MUST select ONE story strictly from the provided CLOSED CATALOG list below. ` +
    "NEVER invent, modify, or suggest any title or storyId outside this exact list. " +
    "Return JSON: { \"storyId\": \"exact-id-from-list\", \"warmExplanation\": \"1-2 warm kid-friendly sentences explaining to " + kidName + " why this story fits.\" }";

  const parsed = await callGeminiJson(env, sys, [{ text: `CHILD/PARENT REQUEST: "${userQuery}"\n\nCLOSED CATALOG:\n${compactCatalog}` }], 0.25);
  if (parsed && parsed.storyId && allowedIds.has(parsed.storyId)) {
    return jsonResponse({
      ok: true,
      storyId: parsed.storyId,
      warmExplanation: String(parsed.warmExplanation || "").slice(0, 320)
    });
  }
  return jsonResponse({ ok: false, fallbackLocal: true }, 200);
}

// ============================================================================
// 6. OPTION A: RAM-ONLY PHOTO-TO-DNA CREATOR (/api/kids/extract-character-dna)
//    IMMEDIATE RAM DISPOSAL — ZERO CHILD PHOTOS EVER STORED!
// ============================================================================
async function handleExtractCharacterDNA(request, env) {
  let body = await request.json().catch(() => ({}));
  const cap = await checkAndIncrementRateCap(env, request, body, "photo_to_dna_scan", 2, "daily");
  if (!cap.allowed) {
    body = null;
    return jsonResponse({ ok: false, error: "Maximum 2 photo scans used today. Try the Character Walkthrough anytime!" }, 429);
  }

  const rawPhotos = Array.isArray(body.photos) ? body.photos.slice(0, 3) : [];
  const heroName = String(body.heroName || "Leo").slice(0, 20);
  const heroAge = String(body.heroAge || "8").slice(0, 4);

  // Immediately clear references on parsed request body
  body.photos = [];

  if (!rawPhotos.length) {
    return jsonResponse({ ok: false, error: "No reference photo provided." }, 400);
  }

  let parts = [];
  try {
    for (let i = 0; i < rawPhotos.length; i++) {
      const pStr = String(rawPhotos[i] || "");
      const m = pStr.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      if (m) {
        parts.push({ inlineData: { mimeType: m[1], data: m[2] } });
      }
      rawPhotos[i] = ""; // Immediate slot overwrite in RAM
    }
    rawPhotos.length = 0;

    if (!parts.length) {
      return jsonResponse({ ok: false, error: "Invalid photo buffer." }, 400);
    }

    const sys =
      "You are a master children's book anatomical character designer extracting a text-only CharacterDNA blueprint so raw photos can be immediately discarded. " +
      "MANDATORY ANTI-AVERAGING & ANTI-BIAS RULES:\n" +
      "1. NEVER average hair length across windblown or angled shots: extract MAXIMUM resting hair drop and Type 1A–4C wave/curl pattern from front/head-and-shoulders views.\n" +
      "2. LONG-HAIR CHEST-LANDMARK ANTI-BIAS LOCK: If hair reaches or passes the collar or shoulders (especially on a boy), set hasLongHairLock=true and explicitly include in anatomicalPrompt: " +
      "'long hair extending 2–3 inches past the shoulders onto the upper chest well below the shirt collar — strictly NOT short, NOT chin-length, NOT ear-length, NOT cropped.'\n" +
      "3. Extract smile & dental micro-details from smiling close-up (e.g. central front-tooth diastema gap with smaller juvenile side teeth, missing baby tooth, cheek dimples), iris hue & dark limbal rings, skin tone + rosy cheek/nose flush or freckles, head-height ratio (5.0–7.0 heads), torso-to-leg build, and signature outfit (without brand logos/text).\n" +
      "Return JSON: { \"hasLongHairLock\": boolean, \"isBoyPresentation\": boolean, \"anatomicalPrompt\": \"180-230 word dense anatomical storybook character blueprint\" }";

    parts.push({ text: `Extract 180+ word anatomical CharacterDNA JSON for ${heroName} (approx age ${heroAge}).` });

    const extracted = await callGeminiJson(env, sys, parts, 0.2);

    // IMMEDIATE RAM DISPOSAL OF ALL IMAGE PARTS!
    for (let i = 0; i < parts.length; i++) parts[i] = null;
    parts.length = 0;

    if (!extracted || !extracted.anatomicalPrompt) {
      return jsonResponse({ ok: false, error: "Gemini Vision key unavailable or scan declined." }, 503);
    }

    const promptClean = String(extracted.anatomicalPrompt).trim();
    return jsonResponse({
      ok: true,
      ramDisposed: true,
      characterDNA: {
        sourceMethod: "option_a_ram_photo_blueprint",
        heroName,
        hasLongHairLock: Boolean(extracted.hasLongHairLock),
        isBoyPresentation: Boolean(extracted.isBoyPresentation),
        anatomicalPrompt: promptClean,
        wordCount: promptClean.split(/\s+/).length,
        createdAt: Date.now()
      }
    });
  } finally {
    // Guaranteed RAM disposal even on exception
    for (let i = 0; i < rawPhotos.length; i++) rawPhotos[i] = "";
    rawPhotos.length = 0;
    for (let i = 0; i < parts.length; i++) parts[i] = null;
    parts.length = 0;
  }
}

// ============================================================================
// 7. CLEAN BACKDROP HEROANCHOR.PNG & 4-STEP MULTIMODAL PAID BOOK PIPELINE
// ============================================================================
async function handleGenerateHeroAnchor(request, env) {
  const body = await request.json().catch(() => ({}));
  const isReroll = Boolean(body.isReroll);
  const cap = await checkAndIncrementRateCap(env, request, body, isReroll ? "hero_anchor_reroll" : "hero_anchor_init", isReroll ? 6 : 8, "daily");
  if (!cap.allowed) {
    return jsonResponse({ ok: false, error: cap.reason || "Character preview limit reached for today." }, 429);
  }

  const dna = Object.assign({}, body.characterDNA || {});
  let dnaPrompt = String(dna.anatomicalPrompt || dna.promptBlock || "").trim();
  if (!dnaPrompt) return jsonResponse({ ok: false, error: "Missing CharacterDNA blueprint." }, 400);

  const adjustmentNotes = String(body.adjustmentNotes || "").replace(/\s+/g, " ").trim().slice(0, 320);
  const previousAnchorUrl = String(body.previousAnchorUrl || "").trim();

  if (adjustmentNotes) {
    dnaPrompt = dnaPrompt.replace(/\s*USER CHARACTER ADJUSTMENTS[\s\S]*$/i, "").trim();
    dnaPrompt += ` USER CHARACTER ADJUSTMENTS (MUST APPLY CLEARLY & OVERRIDE ANY CONFLICTING EARLIER DETAIL): ${adjustmentNotes}.`;
    dna.anatomicalPrompt = dnaPrompt;
    dna.lastAdjustmentNotes = adjustmentNotes;
    if (/\b(long hair|longer hair|past shoulders|below shoulders|waist-length)\b/i.test(adjustmentNotes)) {
      dna.hasLongHairLock = true;
    } else if (/\b(short hair|shorter hair|buzz cut|crew cut|cropped|bob|chin-length)\b/i.test(adjustmentNotes)) {
      dna.hasLongHairLock = false;
    }
  }

  const prevRef = (adjustmentNotes && previousAnchorUrl)
    ? (await loadR2ImageAsBase64Ref(env, previousAnchorUrl))
    : null;

  const anchorPrompt = prevRef
    ? ("Update the attached children's picture-book character portrait while keeping the exact same child's core identity and warm hand-inked watercolor-and-gouache storybook art style on a PLAIN SOLID CREAM-IVORY BACKDROP (#F5F2EB) (ONE single standing full-body child figure, ZERO scenery, ZERO props, ZERO text/letters). " +
       "APPLY THESE EXACT ADJUSTMENTS CLEARLY: " + adjustmentNotes + ". Updated character blueprint: " + dnaPrompt)
    : ("Full-body children's picture-book character anchor illustration of ONE single standing child figure (strictly NOT a multi-angle turnaround sheet, strictly ONE single figure) " +
       "on a PLAIN SOLID CREAM-IVORY BACKDROP (#F5F2EB) with ZERO scenery, ZERO background props, ZERO furniture, and ZERO text/letters anywhere. " +
       "Warm hand-inked watercolor-and-gouache storybook illustration style. " + dnaPrompt);

  const img = await callGeminiMultimodalImage(env, anchorPrompt, prevRef ? [prevRef] : [], "1:1");
  if (!img) {
    const hasKey = Boolean(getGeminiKey(env));
    const code = hasKey ? (_lastGeminiImageDiag.code || "image_unavailable") : "missing_key";
    const msg = !hasKey
      ? "GEMINI_API_KEY not found on Worker — check Cloudflare Settings → Variables and Secrets."
      : (_lastGeminiImageDiag.detail || "AI painter busy — showing instant Storybook Portrait.");
    return jsonResponse({
      ok: false,
      hasGeminiKey: hasKey,
      errorCode: code,
      error: msg,
      updatedCharacterDNA: dna
    }, code === "quota_or_billing" ? 429 : 503);
  }

  const h = await sha256Hex(`${dnaPrompt}|${Date.now()}`);
  const r2Url = await storeImageInR2OrDataUrl(env, `anchors/hero_${h.slice(0, 20)}.png`, img);
  return jsonResponse({ ok: true, heroAnchorUrl: r2Url, updatedCharacterDNA: dna });
}

const HEIRLOOM_STORYBOOK_STYLE_LOCK =
  "Heirloom children's hardcover picture-book illustration in warm hand-inked pen-and-ink linework with layered watercolor and gouache washes on textured cold-press cotton rag paper, rich foreground/midground/background environmental depth, warm atmospheric lighting, expressive natural faces, clean five-fingered hands, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks.";

const MEM_JOB_CACHE = new Map();

async function readPaidJobState(db, kv, jobId) {
  if (db) {
    const row = await db.prepare("SELECT * FROM kidsdesk_book_jobs WHERE job_id = ?").bind(jobId).first().catch(() => null);
    if (row) return { source: "d1", row };
  }
  if (kv) {
    const kvObj = await kv.get(`kd_book_job:${jobId}`, "json").catch(() => null);
    if (kvObj) return { source: "kv", row: kvObj };
  }
  if (MEM_JOB_CACHE.has(jobId)) {
    return { source: "mem", row: MEM_JOB_CACHE.get(jobId) };
  }
  return null;
}

async function savePaidJobState(db, kv, jobId, ownerEmail, fields) {
  const now = Date.now();
  const status = fields.status || "processing";
  const pct = typeof fields.progressPct === "number" ? fields.progressPct : 20;
  const label = fields.stepLabel || "Painting your book...";
  const bookId = fields.bookId || "";
  const resultJsonStr = typeof fields.resultJsonStr === "string"
    ? fields.resultJsonStr
    : (fields.resultObj ? JSON.stringify(fields.resultObj) : "");
  const errMsg = fields.errorMsg || "";

  if (db) {
    await db.prepare(
      `INSERT OR REPLACE INTO kidsdesk_book_jobs (job_id, owner_email, status, progress_pct, step_label, book_id, result_json, error_msg, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, COALESCE((SELECT created_at FROM kidsdesk_book_jobs WHERE job_id = ?), ?), ?)`
    ).bind(jobId, ownerEmail || "guest", status, pct, label, bookId, resultJsonStr, errMsg, jobId, now, now).run().catch(() => {});
  }
  if (kv) {
    await kv.put(`kd_book_job:${jobId}`, JSON.stringify({
      job_id: jobId,
      owner_email: ownerEmail || "guest",
      status,
      progress_pct: pct,
      step_label: label,
      book_id: bookId,
      result_json: resultJsonStr,
      error_msg: errMsg,
      updated_at: now
    }), { expirationTtl: 86400 }).catch(() => {});
  }
  if (MEM_JOB_CACHE.size > 36) {
    const oldestKey = MEM_JOB_CACHE.keys().next().value;
    if (oldestKey) MEM_JOB_CACHE.delete(oldestKey);
  }
  MEM_JOB_CACHE.set(jobId, {
    job_id: jobId,
    owner_email: ownerEmail || "guest",
    status,
    progress_pct: pct,
    step_label: label,
    book_id: bookId,
    result_json: resultJsonStr,
    error_msg: errMsg,
    updated_at: now
  });
}

async function authorAndDirectPaidBookPlan(env, planOpts) {
  const {
    heroName, heroAge, heroGrade, orbName, friendLabel,
    isComic, panelCount, dnaPrompt, anthSrc,
    storyFormatLabel, storyVibe, storySetting, storyCompanion, storyAbout, fullStoryIdea
  } = planOpts;

  const fullCreativeBrief = [
    `Book Format & Vibe: ${storyFormatLabel} (${storyVibe})`,
    `Hero: ${heroName} (age ${heroAge}, grade ${heroGrade})`,
    `Floating Companion Orb: ${orbName} (smooth glowing sky-blue floating helper sphere)`,
    `Where the Book Happens: ${storySetting}`,
    `Who Joins ${heroName} & ${orbName}: ${storyCompanion}`,
    `What the Book Is About: ${storyAbout}`,
    fullStoryIdea ? `Additional Details: ${fullStoryIdea}` : ""
  ].filter(Boolean).join("\n");

  function extractCleanCompanionShortName(rawComp) {
    const s = String(rawComp || "").trim();
    if (!s || /^just\s+/i.test(s)) return "";
    // e.g. "A Friend (Boy — Miles)" -> "Miles", "A Pet Puppy (Biscuit)" -> "Biscuit"
    const parenDash = s.match(/\((?:[^)]*[—\-:]\s*)([A-Za-z][A-Za-z0-9'\s-]{0,20})\)/);
    if (parenDash && parenDash[1]) return parenDash[1].trim();
    const parenSimple = s.match(/\(([A-Za-z][A-Za-z0-9'\s-]{0,18})\)/);
    if (parenSimple && parenSimple[1] && !/^(boy|girl|kid|dog|cat|pet)$/i.test(parenSimple[1].trim())) {
      return parenSimple[1].trim();
    }
    return s.replace(/^a\s+friend\s*/i, "").replace(/[()]/g, "").trim().slice(0, 22) || "their friend";
  }

  const cleanFriendShort = extractCleanCompanionShortName(storyCompanion);
  let bookTitle = `${heroName}'s ${storySetting} Adventure`;
  let pages = [];
  let rawPanels = [];

  // PASS 1: DEDICATED MASTER STORYBOOK / COMIC AUTHOR (Pure literary craft — zero technical camera clutter!)
  if (anthSrc && Array.isArray(anthSrc.pages) && anthSrc.pages.length) {
    bookTitle = `${heroName} in ${anthSrc.title}`;
    pages = anthSrc.pages.slice(0, 6);
  } else if (isComic) {
    const comicSchema = {
      type: "OBJECT",
      properties: {
        title: { type: "STRING" },
        panels: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              speakerRole: { type: "STRING" },
              dialogue: { type: "STRING" },
              storyBeat: { type: "STRING" }
            },
            required: ["speakerRole", "dialogue", "storyBeat"]
          }
        }
      },
      required: ["title", "panels"]
    };
    const comicAuthorJson = await callGeminiJson(
      env,
      `You are a master children's comic book writer crafting an original, funny, warm, kid-safe ${panelCount}-panel comic adventure for ${heroName} (age ${heroAge}). ` +
      (cleanFriendShort ? `Refer to their companion naturally by name as "${cleanFriendShort}" (never include parenthetical labels in dialogue). ` : "") +
      `Honor EVERY detail of the child's setting, companions, and story plot below! ` +
      `Build a real story arc across all ${panelCount} panels (vivid arrival -> curious discovery or funny complication -> clever teamwork action -> joyful earned payoff). ` +
      `Write natural, punchy, expressive spoken dialogue (10–20 words per panel, never dry labels, and NEVER include 'Speaker:' prefixes inside dialogue). ` +
      `Assign speakerRole strictly from "hero" | "friend" | "orbie". ` +
      `Return JSON: { "title": "Exciting Comic Title", "panels": [ { "speakerRole": "hero", "dialogue": "...", "storyBeat": "1-sentence description of what happens visually in this panel" } ] }`,
      [{ text: fullCreativeBrief }],
      0.62,
      comicSchema
    );
    bookTitle = String((comicAuthorJson && (comicAuthorJson.title || comicAuthorJson.bookTitle)) || `${heroName} & the ${storySetting} Adventure`).trim();
    const candPanels = (comicAuthorJson && (comicAuthorJson.panels || comicAuthorJson.scenes || comicAuthorJson.items)) || [];
    rawPanels = Array.isArray(candPanels) ? candPanels.slice(0, panelCount) : [];
  } else {
    const storySchema = {
      type: "OBJECT",
      properties: {
        title: { type: "STRING" },
        pages: {
          type: "ARRAY",
          items: { type: "STRING" }
        }
      },
      required: ["title", "pages"]
    };
    const storyAuthorJson = await callGeminiJson(
      env,
      `You are a beloved master children's picture-book author (in the warm, bouncy, imaginative tradition of Dr. Dirt's 'Stubborn Seed' & classic heirloom storybooks) writing a 5-page hardcover storybook for ${heroName} (age ${heroAge}, grade ${heroGrade}). ` +
      (cleanFriendShort ? `Refer to their companion naturally as "${cleanFriendShort}" (never print parenthetical form labels like "Boy —" inside the story text). ` : "") +
      `Honor 100% of the child's chosen setting, companions, and what the book is about! ` +
      `LITERARY CRAFT RULES:\n` +
      `1. Write exactly 5 rich hardcover story pages with a genuine arc (Page 1: Vivid arrival & curiosity; Page 2: Unexpected twist, mystery, or funny challenge; Page 3: Exploring & testing a clever idea; Page 4: Big teamwork breakthrough; Page 5: Warm, earned celebration & heart).\n` +
      `2. Write each page as TWO bouncy, musical 4-line rhyming stanzas (8 lines per page, AABB or ABCB storybook meter, separated by \\n\\n). Place character names (${heroName}, ${orbName}${cleanFriendShort ? ", " + cleanFriendShort : ""}) inside the middle of lines rather than forcing awkward end-rhymes so every stanza reads aloud like a real published book!\n` +
      `3. Never lecture or sound preachy; weave any lesson naturally through joyful action, sensory details, and humor.\n` +
      `Return JSON: { "title": "Memorable Storybook Title", "pages": ["Page 1 two 4-line stanzas", "Page 2...", "Page 3...", "Page 4...", "Page 5..."] }`,
      [{ text: fullCreativeBrief }],
      0.62,
      storySchema
    );
    bookTitle = String((storyAuthorJson && (storyAuthorJson.title || storyAuthorJson.bookTitle)) || `${heroName}'s ${storySetting} Surprise`).trim();
    const rawArr = (storyAuthorJson && (storyAuthorJson.pages || storyAuthorJson.storyPages || storyAuthorJson.spreads || storyAuthorJson.chapters)) || [];
    if (Array.isArray(rawArr)) {
      pages = rawArr.map((p) => {
        if (typeof p === "string") return p.trim();
        if (!p || typeof p !== "object") return "";
        if (Array.isArray(p.stanzas)) return p.stanzas.map((s) => String(s || "").trim()).filter(Boolean).join("\n\n");
        if (Array.isArray(p.lines)) return p.lines.map((s) => String(s || "").trim()).filter(Boolean).join("\n");
        return String(p.text || p.content || p.poem || p.verse || "").trim();
      }).filter(Boolean).slice(0, 5);
    }
  }

  // Zero-failure bespoke Story/Comic Author fallback if Gemini text API hits a transient 429/503 burst!
  if (!isComic && !pages.length) {
    const pal = cleanFriendShort || orbName;
    const place = storySetting || "the sunny shore";
    const plotLow = String(storyAbout || "a clever new invention").trim().replace(/\.$/, "");
    bookTitle = `${heroName} and the Great ${place} Surprise`;
    pages = [
      `Out at ${place} where the bright morning shone,\nYoung ${heroName} had big plans they couldn't tackle alone.\nBeside them ${pal} carried gear in a stack,\nWhile ${orbName} floated cheering right over their back!\n\nThey laid out their sketches for ${plotLow.toLowerCase()},\nWith gizmos and widgets arranged on display.\nEvery bolt had a purpose, every wheel had a spin,\nAnd ${heroName} grinned wide as the fun could begin!`,
      `Then whoosh came a rumble nobody had planned,\nA sudden commotion swept right cross the land!\nThe crowd looked around with a gasp and a shout,\nWondering how they would ever get out.\n\n"Hold steady!" called ${heroName}, taking aim with a smile,\nWhile ${pal} tightened gears in miraculous style.\nBright ${orbName} lit up like a lantern of blue,\n"Our wacky creation knows just what to do!"`,
      `First ${heroName} flipped switches that wiggled and whirred,\nThe silliest clatter that anyone heard!\n Springs bounced like kangaroos, pulleys went ping,\nAs ${pal} held the lever and steadied the wing.\n\nAt first it rolled sideways and puffed out a bubble,\nWhich looked for a second like double the trouble!\nYet ${heroName} spotted why one little gear slipped,\nAnd anchored the latch right before the frame tipped.`,
      `With one final click the contraption took flight,\nTurning chaos around into pure, cheering delight!\nThe silly design that had looked like a joke\nSaved everything smoothly in one clever stroke!\n\nHigh-fives echoed loudly as ${pal} gave a cheer,\nAnd ${orbName} spun loops in the warm, breezy air.\nEveryone gathered to marvel and see\nHow bold imagination had set the day free!`,
      `As golden light settled all over ${place},\nA proud, happy grin shone on ${heroName}'s bright face.\nWith ${pal} right beside them and ${orbName} aglow,\nThey packed up their toolkit and got set to go.\n\nFor even the goofiest, wildest idea\nCan rescue the moment when teammates stay near.\nAnd ${heroName} headed homeward already inspired\nFor tomorrow's next project whenever required!`
    ];
  }
  if (isComic && !rawPanels.length) {
    const pal = cleanFriendShort || orbName;
    const place = storySetting || "Adventure Bay";
    const plotLow = String(storyAbout || "our wild new invention").trim().replace(/\.$/, "");
    bookTitle = `${heroName}'s Big ${place} Invention!`;
    const baseComic = [
      { speakerRole: "hero", dialogue: `Alright ${pal}, ${place} is the coolest testing spot ever for ${plotLow.toLowerCase()}!`, storyBeat: `${heroName}, ${pal}, and ${orbName} arrive at ${place} carrying colorful parts and tools.` },
      { speakerRole: cleanFriendShort ? "friend" : "orbie", dialogue: `Check out these spinning gears, ${heroName}—one press of this button and watch it go!`, storyBeat: `${pal} attaches a wacky oversized gadget while ${orbName} hovers excitedly.` },
      { speakerRole: "orbie", dialogue: `Uh-oh! Heads up team, a giant runaway wave of trouble is heading right this way!`, storyBeat: `A sudden surprise problem appears across ${place} as everyone gasps.` },
      { speakerRole: "hero", dialogue: `Quick, help me aim the main launcher—our silly gizmo might actually stop it!`, storyBeat: `${heroName} and ${pal} work together aiming their colorful contraption.` },
      { speakerRole: cleanFriendShort ? "friend" : "hero", dialogue: `It's working! The spring-loaded catcher bounced everything right back into place!`, storyBeat: `The wacky invention activates in spectacular slapstick fashion and saves ${place}.` },
      { speakerRole: "hero", dialogue: `Best team ever! Who knew our silliest idea would end up saving the whole day!`, storyBeat: `${heroName}, ${pal}, and ${orbName} celebrate together at ${place} under golden skies.` },
      { speakerRole: "orbie", dialogue: `Everyone at ${place} is cheering—that deserves triple gold stars for teamwork!`, storyBeat: `Bystanders cheer while ${orbName} glows brightly above ${heroName} and ${pal}.` },
      { speakerRole: "hero", dialogue: `Come on ${pal}, I already have an even funnier blueprint for tomorrow!`, storyBeat: `${heroName} and ${pal} high-five happily with their trusty invention.` }
    ];
    rawPanels = baseComic.slice(0, panelCount);
  }

  // PASS 2: DEDICATED MASTER PICTURE-BOOK ART DIRECTOR & SCENE COMPOSER
  //         Locks companionVisualBlueprint + worldVisualPalette once across the entire book,
  //         and stages distinct camera angles, active poses, foreground/midground/background props, and lighting!
  const unitsForDirector = isComic
    ? rawPanels.map((p, idx) => `Panel ${idx + 1} (${p.speakerRole} speaks: "${p.dialogue}"): ${p.storyBeat || ""}`).join("\n\n")
    : pages.map((p, idx) => `Page ${idx + 1}:\n${p}`).join("\n\n");

  const hasCompanion = Boolean(storyCompanion && !/^just\s+/i.test(storyCompanion.trim()));
  const directorSys =
    `You are a master children's picture-book Art Director staging cohesive watercolor-and-ink illustrations across ${isComic ? panelCount + " square comic panels" : pages.length + " hardcover spreads"}.\n` +
    `MANDATORY ART-DIRECTION RULES:\n` +
    `1. COMPANION CONSISTENCY LOCK: ${hasCompanion ? `Create ONE specific 25–40 word 'companionVisualBlueprint' describing the exact species/breed/colors/outfit/features of "${storyCompanion}" so they look 100% identical in every scene where they appear.` : `No extra companion besides ${heroName} and ${orbName}; set companionVisualBlueprint to "".`}\n` +
    `2. WORLD PALETTE LOCK: Create ONE 20–35 word 'worldVisualPalette' locking the architectural/botanical look and color harmony of "${storySetting}".\n` +
    `3. DISTINCT CAMERA & ACTIVE POSES: Give every single ${isComic ? "panel" : "page"} a DIFFERENT cameraAngle (rotate wide establishing vista, low-angle wonder shot, dynamic medium action shot, cozy close-up discovery, golden celebration view) and an active heroActionPose (crouching, climbing, pointing, peering, balancing, cheering — NEVER repeat poses back-to-back, and NEVER use the phrase 'character sheet').\n` +
    `4. RICH ENVIRONMENTAL STAGING: In 'sceneStaging', describe concrete foreground, midground, and background story props and details matching that exact story beat.\n` +
    (isComic ? `5. COMIC HEADROOM & MOUTH ANCHOR: Keep characters in the lower 72% of each 1:1 square frame so the top 25% has clean open sky/ceiling headroom for vector speech bubbles, and output mouthAnchor {"x": 0.25..0.75, "y": 0.52..0.78} for the speaking character.\n` : "") +
    `Return JSON: { "companionVisualBlueprint": "...", "worldVisualPalette": "...", "scenes": [ { "cameraAngle": "...", "heroActionPose": "...", "companionPresent": boolean, "companionActionPose": "...", "expression": "...", "sceneStaging": "...", "settingLighting": "...", "orbiePresent": boolean${isComic ? ', "mouthAnchor": {"x": 0.38, "y": 0.64}' : ""} } ] }`;

  const dirJson = await callGeminiJson(
    env,
    directorSys,
    [{ text: `Book Title: ${bookTitle}\nHero Summary: ${dnaPrompt.slice(0, 320)}\nCompanions: ${storyCompanion}\nSetting: ${storySetting}\n\nStory Text:\n${unitsForDirector}` }],
    0.35
  );

  const companionVisualBlueprint = hasCompanion
    ? String((dirJson && dirJson.companionVisualBlueprint) || `Consistent friendly storybook companion (${storyCompanion}) with identical colors and features on every page`).trim()
    : "";
  const worldVisualPalette = String((dirJson && dirJson.worldVisualPalette) || `Rich painterly storybook world of ${storySetting} with warm cohesive colors`).trim();
  const dirScenes = (dirJson && Array.isArray(dirJson.scenes)) ? dirJson.scenes : [];

  const sceneCards = isComic
    ? rawPanels.map((pan, i) => Object.assign({}, dirScenes[i] || {}, {
        dialogue: pan.dialogue || "",
        speakerRole: pan.speakerRole || "hero",
        storyBeat: pan.storyBeat || "",
        mouthAnchor: (dirScenes[i] && dirScenes[i].mouthAnchor) || { x: pan.speakerRole === "orbie" ? 0.50 : (pan.speakerRole === "friend" ? 0.66 : 0.36), y: pan.speakerRole === "orbie" ? 0.42 : 0.64 }
      }))
    : pages.map((pg, i) => Object.assign({}, dirScenes[i] || {}, { text: pg }));

  return { bookTitle, pages, sceneCards, companionVisualBlueprint, worldVisualPalette };
}

function buildRichPageIllustrationPrompt(opts) {
  const {
    isComic, sc, pageText, heroName, orbName, dna, dnaPrompt,
    companionVisualBlueprint, worldVisualPalette
  } = opts;

  const conciseHeroReminder = String(dnaPrompt || "")
    .replace(/CHARACTER DNA ANATOMICAL BLUEPRINT[^:]*:/i, "")
    .replace(/7\.\s*Art Craftsmanship Lock:[\s\S]*$/i, "")
    .replace(/character sheet/gi, "storybook hero")
    .trim()
    .slice(0, 480);

  const longHairReminder = dna && dna.hasLongHairLock
    ? ` MANDATORY LONG-HAIR LOCK: Keep ${heroName}'s hair consistently LONG, extending 2–3 inches past the shoulders onto the upper chest well below the shirt collar — strictly NOT short, NOT chin-length, NOT cropped.`
    : "";

  const orbieShapeLock = sc.orbiePresent !== false
    ? ` Floating nearby is ${orbName} (matching the second reference image): a smooth round glossy sky-blue floating sphere with a soft pale-gold outer glow halo, rosy cheeks, tiny nose dot, and happy black-ink smile — strictly NO arms, NO legs, and strictly NO planetary/Saturn rings.`
    : "";

  const companionClause = (companionVisualBlueprint && sc.companionPresent !== false)
    ? ` Companion in scene (keep 100% consistent): ${companionVisualBlueprint}${sc.companionActionPose ? `, ${sc.companionActionPose}` : ""}.`
    : "";

  const storyBeatExcerpt = String(pageText || sc.storyBeat || sc.dialogue || "").replace(/\s+/g, " ").trim().slice(0, 260);

  if (isComic) {
    return (
      `${HEIRLOOM_STORYBOOK_STYLE_LOCK} ` +
      `1:1 square comic panel illustration starring ${heroName}, matching the attached HeroAnchor character reference image 100% faithfully (${conciseHeroReminder}).` +
      longHairReminder +
      companionClause +
      orbieShapeLock +
      ` World & Palette: ${worldVisualPalette}.` +
      ` Scene Staging: ${sc.sceneStaging || storyBeatExcerpt}.` +
      ` Camera Angle: ${sc.cameraAngle || "dynamic medium storybook angle"}.` +
      ` ${heroName}'s Action Pose & Expression: ${sc.heroActionPose || "exploring actively"} with ${sc.expression || "bright expressive wonder"}.` +
      ` Lighting: ${sc.settingLighting || "warm golden storybook light"}.` +
      ` CRITICAL COMIC HEADROOM LOCK: Compose characters and action in the lower 72% of the square frame, leaving clean uncluttered open sky/ceiling headroom across the TOP 25% for vector speech bubbles, and paint ZERO text, ZERO letters, and ZERO speech bubbles inside the artwork.`
    );
  }

  return (
    `${HEIRLOOM_STORYBOOK_STYLE_LOCK} ` +
    `Full-bleed 3:4 vertical hardcover storybook page illustration starring ${heroName}, matching the attached HeroAnchor character reference image 100% faithfully (${conciseHeroReminder}).` +
    longHairReminder +
    companionClause +
    orbieShapeLock +
    ` World & Palette: ${worldVisualPalette}.` +
    ` Scene Staging: ${sc.sceneStaging || storyBeatExcerpt}.` +
    ` Story Moment: "${storyBeatExcerpt}".` +
    ` Camera Angle: ${sc.cameraAngle || "warm wide picture-book composition"}.` +
    ` ${heroName}'s Action Pose & Expression: ${sc.heroActionPose || "interacting naturally with the scene"} with ${sc.expression || "warm expressive emotion"}.` +
    ` Lighting & Atmosphere: ${sc.settingLighting || "dappled golden watercolor light"}.` +
    ` Paint ZERO text, ZERO letters, ZERO page numbers, and ZERO borders inside the illustration.`
  );
}

async function paintSingleWaveItem(env, jobId, idx, stateObj) {
  const {
    isComic, includeColoring, heroName, orbName, dna, dnaPrompt,
    heroAnchorUrl, companionVisualBlueprint, worldVisualPalette, pages, sceneCards
  } = stateObj;

  const heroRef = await loadR2ImageAsBase64Ref(env, heroAnchorUrl);
  const sc = sceneCards[idx] || {};
  const orbieRef = (sc.orbiePresent !== false && (_memOrbieAnchorRef || getR2(env))) ? await ensureIsolatedOrbieAnchorRef(env) : null;
  const refs = [heroRef, orbieRef].filter(Boolean);
  const aspectRatio = isComic ? "1:1" : "3:4";

  const scenePrompt = buildRichPageIllustrationPrompt({
    isComic,
    sc,
    pageText: isComic ? (sc.storyBeat || sc.dialogue || "") : (pages[idx] || ""),
    heroName,
    orbName,
    dna,
    dnaPrompt,
    companionVisualBlueprint,
    worldVisualPalette
  });

  let colorImg = await callGeminiMultimodalImage(env, scenePrompt, refs, aspectRatio);
  if (!colorImg && refs.length > 0) {
    colorImg = await callGeminiMultimodalImage(env, scenePrompt, [], "");
  }
  if (!colorImg) {
    // Graceful Storybook Canvas Fallback when AI Studio key is on Free-Tier text-only quota (never crash the child's book!)
    const fallbackSpec = {
      heroName,
      orbName,
      pageIdx: idx,
      isComic,
      storyBeat: sc.storyBeat || sc.actionPose || pages[idx] || "",
      worldPalette: worldVisualPalette || "",
      companion: companionVisualBlueprint || "",
      dna
    };
    if (isComic) {
      return {
        beatIdx: idx % 4,
        dialogue: sc.dialogue || "",
        speakerRole: sc.speakerRole || "hero",
        mouthAnchor: sc.mouthAnchor || { x: 0.42, y: 0.64 },
        scenePromptUsed: scenePrompt,
        colorUrl: "",
        imageUrl: "",
        lineArtUrl: "",
        kidPaintedUrl: "",
        fallbackSceneSpec: fallbackSpec,
        activeArtView: "color"
      };
    }
    return {
      kind: "storybook",
      scenePromptUsed: scenePrompt,
      colorUrl: "",
      paidImageUrl: "",
      lineArtUrl: "",
      lineOverlayUrl: "",
      kidPaintedUrl: "",
      fallbackSceneSpec: fallbackSpec,
      activeArtView: "color"
    };
  }
  const r2ColorPath = isComic ? `books/${jobId}/panel_${idx + 1}_color.png` : `books/${jobId}/page_${idx + 1}_color.png`;
  const colorUrl = await storeImageInR2OrDataUrl(env, r2ColorPath, colorImg);

  let lineArtUrl = "";
  if (includeColoring && colorImg) {
    const lineImg = await callGeminiMultimodalImage(
      env,
      "Convert this exact children's book illustration 1-to-1 into a pure heirloom coloring-book plate: closed-contour solid #000000 black ink outlines on a pure #FFFFFF white background. Preserve exact character poses, hair length, facial features, companion details, Orbie's smooth ringless sphere, and background layout 1-to-1 with ZERO gray shading, ZERO halftones, ZERO solid black fills, ZERO mirroring, and ZERO text.",
      [colorImg],
      aspectRatio
    );
    if (lineImg) {
      const r2LinePath = isComic ? `books/${jobId}/panel_${idx + 1}_line.png` : `books/${jobId}/page_${idx + 1}_line.png`;
      lineArtUrl = await storeImageInR2OrDataUrl(env, r2LinePath, lineImg);
    }
  }

  if (isComic) {
    return {
      beatIdx: idx % 4,
      dialogue: sc.dialogue || "",
      speakerRole: sc.speakerRole || "hero",
      mouthAnchor: sc.mouthAnchor || { x: 0.42, y: 0.64 },
      scenePromptUsed: scenePrompt,
      colorUrl,
      imageUrl: colorUrl,
      lineArtUrl,
      kidPaintedUrl: "",
      activeArtView: "color"
    };
  }
  return {
    kind: "storybook",
    scenePromptUsed: scenePrompt,
    colorUrl,
    paidImageUrl: colorUrl,
    lineArtUrl,
    lineOverlayUrl: lineArtUrl,
    kidPaintedUrl: "",
    activeArtView: "color"
  };
}

function assembleFinishedPaidBookRecord(jobId, stateObj) {
  const {
    bookTitle, heroName, includeColoring, isComic, anthSrc,
    heroAnchorUrl, dna, pages, builtItems
  } = stateObj;
  const bookId = `kd-paid-${jobId}`;
  const finalPages = isComic ? builtItems.map(p => (p && p.dialogue) || "") : pages;
  const pageArtSpecs = isComic ? [{ kind: "comic", panels: builtItems }] : builtItems;

  return {
    id: bookId,
    title: bookTitle,
    author: heroName,
    desc: includeColoring ? "Full-Color + Matching Coloring Edition" : "Full-Color Illustrated Book",
    category: "mybooks",
    shelf: "mybooks",
    isCreatedByKid: true,
    isComicBook: isComic,
    isVerse: Boolean(anthSrc || !isComic),
    isInteractiveBook: Boolean(anthSrc && anthSrc.isInteractiveBook),
    startNode: (anthSrc && anthSrc.startNode) || null,
    nodes: (anthSrc && anthSrc.nodes) || null,
    choiceNode: (anthSrc && anthSrc.choiceNode) || null,
    wrongClues: (anthSrc && anthSrc.wrongClues) || null,
    strike3Consequence: (anthSrc && anthSrc.strike3Consequence) || null,
    plantingAgain: (anthSrc && anthSrc.plantingAgain) || null,
    goodEnding: (anthSrc && anthSrc.goodEnding) || null,
    groupTitle: (anthSrc && anthSrc.groupTitle) || "",
    whyLesson: (anthSrc && anthSrc.whyLesson) || "",
    paidTier: includeColoring ? "tier2_699" : "tier1_499",
    hasColoringEdition: includeColoring,
    heroAnchorUrl,
    characterDNA: dna,
    redrawsUsed: 0,
    coverImageUrl: isComic
      ? ((pageArtSpecs[0]?.panels?.[0]?.colorUrl) || heroAnchorUrl)
      : ((pageArtSpecs[0]?.colorUrl) || heroAnchorUrl),
    icon: isComic ? "\uD83D\uDDDE\uFE0F" : "\uD83C\uDF1F",
    spineColor: isComic ? "#8f2d1e" : "#174936",
    spineTrim: "#f5cb5c",
    pages: finalPages,
    pageArtSpecs
  };
}

async function persistCompletedPaidBookAndReceipt(db, kv, jobId, stateObj, finishedBook) {
  const ts = Date.now();
  const ownerEmail = stateObj.ownerEmail || "guest";
  const includeColoring = Boolean(stateObj.includeColoring);
  const amt = includeColoring ? 6.99 : 4.99;
  const net = includeColoring ? 5.60 : 3.97;
  const bookJson = JSON.stringify(finishedBook);

  if (db) {
    await db.batch([
      db.prepare(
        `INSERT OR REPLACE INTO kidsdesk_books (book_id, owner_email, hero_name, title, paid_tier, manifest_json, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
      ).bind(finishedBook.id, ownerEmail, stateObj.heroName, finishedBook.title, finishedBook.paidTier, bookJson, ts, ts),
      db.prepare(
        `UPDATE kidsdesk_book_jobs SET status = 'completed', progress_pct = 100, step_label = 'Complete!', book_id = ?, result_json = ?, updated_at = ? WHERE job_id = ?`
      ).bind(finishedBook.id, bookJson, ts, jobId),
      db.prepare(
        `INSERT OR REPLACE INTO kidsdesk_receipts (receipt_id, owner_email, item_type, item_id, amount_usd, net_profit_usd, payment_method, created_at)
         VALUES (?, ?, 'paid_custom_book', ?, ?, ?, ?, ?)`
      ).bind(`rcpt_${jobId}`, ownerEmail, finishedBook.id, amt, net, String(stateObj.paymentMethod || "approved"), ts)
    ]).catch(() => {});
  }
  if (kv) {
    await kv.put(`kd_book_job:${jobId}`, JSON.stringify({
      job_id: jobId,
      owner_email: ownerEmail,
      status: "completed",
      progress_pct: 100,
      step_label: "Complete!",
      book_id: finishedBook.id,
      result_json: bookJson,
      updated_at: ts
    }), { expirationTtl: 86400 }).catch(() => {});
  }
}

async function handlePaidBookJob(request, env, ctx) {
  const db = await ensureD1Schema(env);
  const kv = getKV(env);
  const url = new URL(request.url);

  // GET: Poll & advance 1 wave per request (1–2 pages, ~6–9s) so Cloudflare NEVER hits the 30s waitUntil wall!
  if (request.method === "GET") {
    const jobId = String(url.searchParams.get("jobId") || "").trim();
    if (!jobId) return jsonResponse({ ok: false, error: "Missing jobId" }, 400);
    const found = await readPaidJobState(db, kv, jobId);
    if (!found || !found.row) return jsonResponse({ ok: false, error: "Job not found" }, 404);
    const row = found.row;

    if (row.status === "completed" && row.result_json) {
      const parsed = JSON.parse(row.result_json);
      const bookObj = parsed && parsed.id ? parsed : (parsed && parsed.finishedBook) || null;
      return jsonResponse({
        ok: true,
        jobId,
        status: "completed",
        progressPct: 100,
        stepLabel: "Complete!",
        heroAnchorUrl: (bookObj && bookObj.heroAnchorUrl) || "",
        book: bookObj
      });
    }

    if (row.status === "failed") {
      return jsonResponse({ ok: false, jobId, status: "failed", error: row.error_msg || "Illustration step failed." });
    }

    // Check if row.result_json holds an active wave-stepping state (`__waveState: true`)
    let stateObj = null;
    try {
      if (row.result_json) {
        const maybe = JSON.parse(row.result_json);
        if (maybe && maybe.__waveState) stateObj = maybe;
      }
    } catch (_) {}

    if (!stateObj) {
      return jsonResponse({
        ok: true,
        jobId,
        status: row.status,
        progressPct: row.progress_pct,
        stepLabel: row.step_label
      });
    }

    // Prevent concurrent poll collision if a wave is actively painting (< 16s old lock)
    const now = Date.now();
    if (stateObj.waveBusyAt && (now - stateObj.waveBusyAt < 16000)) {
      return jsonResponse({
        ok: true,
        jobId,
        status: "processing",
        progressPct: row.progress_pct,
        stepLabel: row.step_label
      });
    }

    const totalUnits = stateObj.sceneCards.length;
    const waveSize = stateObj.includeColoring ? 1 : 2; // 1 color+line pair OR 2 color plates per wave (~6-8s max!)
    const startIdx = Number(stateObj.nextIndex || 0);
    const indices = [];
    for (let k = startIdx; k < Math.min(totalUnits, startIdx + waveSize); k++) indices.push(k);

    if (indices.length > 0) {
      const unitWord = stateObj.isComic ? "Comic Square" : "Story Spread";
      const labelNow = `Painting ${unitWord}${indices.length > 1 ? "s" : ""} ${indices.map(x => x + 1).join(" & ")} of ${totalUnits}...`;
      const pctNow = Math.min(95, 34 + Math.round((startIdx / Math.max(1, totalUnits)) * 60));

      stateObj.waveBusyAt = now;
      await savePaidJobState(db, kv, jobId, stateObj.ownerEmail, {
        status: "processing",
        progressPct: pctNow,
        stepLabel: labelNow,
        resultObj: stateObj
      });

      try {
        const paintedWave = await Promise.all(indices.map(i => paintSingleWaveItem(env, jobId, i, stateObj)));
        if (!Array.isArray(stateObj.builtItems)) stateObj.builtItems = new Array(totalUnits);
        indices.forEach((itemIdx, localPos) => {
          stateObj.builtItems[itemIdx] = paintedWave[localPos];
        });
        stateObj.nextIndex = startIdx + indices.length;
        stateObj.waveBusyAt = 0;
      } catch (waveErr) {
        stateObj.waveBusyAt = 0;
        const msg = String((waveErr && waveErr.message) || "Painting interrupted").slice(0, 220);
        await savePaidJobState(db, kv, jobId, stateObj.ownerEmail, {
          status: "failed",
          progressPct: pctNow,
          stepLabel: "Error",
          errorMsg: msg
        });
        return jsonResponse({ ok: false, jobId, status: "failed", error: msg });
      }
    }

    if (stateObj.nextIndex >= totalUnits) {
      const finishedBook = assembleFinishedPaidBookRecord(jobId, stateObj);
      await persistCompletedPaidBookAndReceipt(db, kv, jobId, stateObj, finishedBook);
      return jsonResponse({
        ok: true,
        jobId,
        status: "completed",
        progressPct: 100,
        stepLabel: "Complete!",
        heroAnchorUrl: stateObj.heroAnchorUrl,
        book: finishedBook
      });
    }

    const nextPct = Math.min(96, 34 + Math.round((stateObj.nextIndex / Math.max(1, totalUnits)) * 60));
    const unitWordNext = stateObj.isComic ? "Comic Square" : "Story Spread";
    const nextLabel = `Painted ${stateObj.nextIndex} of ${totalUnits} — starting ${unitWordNext} ${stateObj.nextIndex + 1}...`;
    await savePaidJobState(db, kv, jobId, stateObj.ownerEmail, {
      status: "processing",
      progressPct: nextPct,
      stepLabel: nextLabel,
      resultObj: stateObj
    });
    return jsonResponse({
      ok: true,
      jobId,
      status: "processing",
      progressPct: nextPct,
      stepLabel: nextLabel
    });
  }

  // POST: Start Paid Book Job OR Paint a Single Unit (O(1) ~35KB request — zero cumulative base64 bloat!)
  const body = await request.json().catch(() => ({}));
  if (body && body.action === "paint_single_unit" && body.jobId && body.wavePlan && Array.isArray(body.wavePlan.sceneCards)) {
    const uJobId = String(body.jobId).slice(0, 48);
    const uIdx = Number(body.unitIdx || 0);
    const planObj = body.wavePlan;
    if (uIdx < 0 || uIdx >= planObj.sceneCards.length) {
      return jsonResponse({ ok: false, error: "Invalid unitIdx" }, 400);
    }
    try {
      const paintedItem = await paintSingleWaveItem(env, uJobId, uIdx, planObj);
      return jsonResponse({
        ok: true,
        jobId: uJobId,
        status: "unit_painted",
        unitIdx: uIdx,
        totalUnits: planObj.sceneCards.length,
        item: paintedItem
      });
    } catch (uErr) {
      return jsonResponse({
        ok: false,
        jobId: uJobId,
        unitIdx: uIdx,
        error: String((uErr && uErr.message) || "Unit paint error").slice(0, 200)
      }, 500);
    }
  }
  if (body && body.action === "step_wave" && body.jobId && body.waveState && body.waveState.__waveState) {
    const sJobId = String(body.jobId).slice(0, 48);
    await savePaidJobState(db, kv, sJobId, body.waveState.ownerEmail || "guest", {
      status: "processing",
      progressPct: 40,
      stepLabel: "Painting...",
      resultObj: body.waveState
    });
    const getUrl = new URL(request.url);
    getUrl.searchParams.set("jobId", sJobId);
    const res = await handlePaidBookJob(new Request(getUrl.toString(), { method: "GET", headers: request.headers }), env, ctx);
    const resData = await res.json().catch(() => null);
    if (resData && resData.status === "processing" && !(db || kv)) {
      const latest = MEM_JOB_CACHE.get(sJobId);
      if (latest && latest.result_json) {
        try { resData.waveState = JSON.parse(latest.result_json); } catch (_) {}
      }
      return jsonResponse(resData);
    }
    return jsonResponse(resData || { ok: false, error: "Wave step failed" }, res.status);
  }
  const cap = await checkAndIncrementRateCap(env, request, body, "paid_book_script_draft", 3, "daily");
  if (!cap.allowed) return jsonResponse({ ok: false, error: cap.reason }, 429);

  if (!getGeminiKey(env)) {
    return jsonResponse({ ok: false, error: "GEMINI_API_KEY not attached on Worker.", fallbackPreview: true }, 503);
  }

  const jobId = String(body.jobId || ("bjob_" + Date.now().toString(36))).slice(0, 48);
  const ownerEmail = cap.email || "guest";
  const heroName = String(body.heroName || "Leo").slice(0, 24);
  const friendName = String(body.friendName || "Maya").slice(0, 40);
  const orbName = String(body.orbName || "Orbie").trim().slice(0, 24) || "Orbie";
  const heroAge = String(body.heroAge || "8").slice(0, 4);
  const heroGrade = String(body.heroGrade || "3").slice(0, 4);
  const tierVal = String(body.tier || body.paidTier || "");
  const fmtVal = String(body.formatKind || body.bookFormat || "storybook");
  const includeColoring = Boolean(body.includeColoringTrace || tierVal === "tier2_699");
  const isComic = fmtVal.startsWith("comic");
  const panelCount = fmtVal === "comic6" ? 6 : 8;
  const anthSrc = body.anthologySource || null;
  const rawBodyDna = body.characterDNA || (typeof body.characterDna === "string" ? { anatomicalPrompt: body.characterDna } : body.characterDna) || {};
  const dna = (anthSrc && anthSrc.storyScopedCharacterDNA) || rawBodyDna;
  const dnaPrompt = String(dna.anatomicalPrompt || `Expressive ${heroAge}-year-old storybook hero ${heroName}`).replace(/character sheet/gi, "storybook protagonist");

  // Full un-truncated 4-question Orbie Story Interview inputs (ZERO 220-char cutoff!)
  const storyFormatLabel = String(body.storyFormatLabel || (isComic ? `${panelCount}-Panel Comic Book` : "Hardcover Storybook")).slice(0, 80);
  const storyVibe = String(body.storyVibe || "warm imaginative adventure").slice(0, 100);
  const storySetting = String(body.storySetting || "Jungle Treehouse").slice(0, 240);
  const storyCompanion = String(body.storyCompanion || friendName || `Just ${heroName} & ${orbName}`).slice(0, 240);
  const storyAbout = String(body.storyAbout || "").slice(0, 420);
  const fullStoryIdea = String(body.storyIdea || "").slice(0, 1200);

  // Idempotency guard: never double-run or double-charge an already submitted bookJobId!
  const existing = await readPaidJobState(db, kv, jobId);
  if (existing && existing.row) {
    if (existing.row.status === "completed" && existing.row.result_json) {
      const p = JSON.parse(existing.row.result_json);
      return jsonResponse({ ok: true, jobId, status: "completed", book: p && p.id ? p : p.finishedBook });
    }
    if (existing.row.status === "processing") {
      return jsonResponse({ ok: true, jobId, status: "processing", progressPct: existing.row.progress_pct, stepLabel: existing.row.step_label });
    }
  }

  try {
    // Ensure clean #F5F2EB HeroAnchor.png + isolated ringless OrbieAnchor.png
    let heroAnchorUrl = String(body.heroAnchorUrl || "");
    let heroRef = await loadR2ImageAsBase64Ref(env, heroAnchorUrl);
    if (!heroRef) {
      const ancGen = await callGeminiMultimodalImage(
        env,
        "Full-body children's picture-book character anchor illustration of ONE single standing child figure (strictly NOT a multi-angle turnaround sheet, strictly ONE single figure) on a PLAIN SOLID CREAM-IVORY BACKDROP (#F5F2EB) with zero scenery, zero props, and zero text. Warm hand-inked watercolor and gouache storybook craftsmanship. " + dnaPrompt,
        [],
        "1:1"
      );
      if (ancGen) {
        heroRef = ancGen;
        heroAnchorUrl = await storeImageInR2OrDataUrl(env, `books/${jobId}/hero_anchor.png`, ancGen);
      }
    }
    if (getR2(env)) await ensureIsolatedOrbieAnchorRef(env);

    // Run Pass 1 (Master Storybook/Comic Author) + Pass 2 (Dedicated Art Director & Companion Lock)
    const plan = await authorAndDirectPaidBookPlan(env, {
      heroName, heroAge, heroGrade, orbName, friendLabel: friendName,
      isComic, panelCount, dnaPrompt, anthSrc,
      storyFormatLabel, storyVibe, storySetting, storyCompanion, storyAbout, fullStoryIdea
    });

    const waveState = {
      __waveState: true,
      ownerEmail,
      paymentMethod: String((body.approvalMeta && body.approvalMeta.method) || "approved"),
      heroName,
      orbName,
      includeColoring,
      isComic,
      anthSrc,
      dna,
      dnaPrompt,
      heroAnchorUrl,
      bookTitle: plan.bookTitle,
      pages: plan.pages,
      sceneCards: plan.sceneCards,
      companionVisualBlueprint: plan.companionVisualBlueprint,
      worldVisualPalette: plan.worldVisualPalette,
      builtItems: new Array(plan.sceneCards.length),
      nextIndex: 0,
      waveBusyAt: 0
    };

    const unitWord = isComic ? "Comic Square" : "Story Spread";
    const firstStepLabel = `Wrote "${plan.bookTitle}" — painting ${unitWord} 1 of ${plan.sceneCards.length}...`;
    await savePaidJobState(db, kv, jobId, ownerEmail, {
      status: "processing",
      progressPct: 32,
      stepLabel: firstStepLabel,
      resultObj: waveState
    });
    const slimWavePlan = {
      heroName,
      orbName,
      includeColoring,
      isComic,
      anthSrc,
      dna,
      dnaPrompt,
      heroAnchorUrl,
      bookTitle: plan.bookTitle,
      pages: plan.pages,
      sceneCards: plan.sceneCards,
      companionVisualBlueprint: plan.companionVisualBlueprint,
      worldVisualPalette: plan.worldVisualPalette
    };
    return jsonResponse({
      ok: true,
      jobId,
      status: "processing",
      progressPct: 32,
      stepLabel: firstStepLabel,
      heroAnchorUrl,
      wavePlan: slimWavePlan
    });
  } catch (err) {
    const errMsg = String((err && err.message) || "Book illustration pipeline error").slice(0, 220);
    await savePaidJobState(db, kv, jobId, ownerEmail, {
      status: "failed",
      progressPct: 0,
      stepLabel: "Error",
      errorMsg: errMsg
    });
    return jsonResponse({ ok: false, jobId, status: "failed", error: errMsg }, 500);
  }
}

// ============================================================================
// 8. PER-PAGE ART SWITCHER & 2-LAYER PAINT SYNC + REMOTE PARENT PHONE GATE
// ============================================================================
async function handleUpdateArtView(request, env) {
  const body = await request.json().catch(() => ({}));
  const db = await ensureD1Schema(env);
  if (!db || !body.bookId) return jsonResponse({ ok: true, localOnly: true });
  const row = await db.prepare("SELECT manifest_json FROM kidsdesk_books WHERE book_id = ?").bind(String(body.bookId)).first();
  if (row && row.manifest_json) {
    const bk = JSON.parse(row.manifest_json);
    const pIdx = Number(body.pageIndex || 0);
    const panIdx = typeof body.panelIndex === "number" ? body.panelIndex : null;
    if (Array.isArray(bk.pageArtSpecs) && bk.pageArtSpecs[pIdx]) {
      if (panIdx !== null && Array.isArray(bk.pageArtSpecs[pIdx].panels) && bk.pageArtSpecs[pIdx].panels[panIdx]) {
        bk.pageArtSpecs[pIdx].panels[panIdx].activeArtView = String(body.activeArtView || "color");
      } else {
        bk.pageArtSpecs[pIdx].activeArtView = String(body.activeArtView || "color");
      }
      await db.prepare("UPDATE kidsdesk_books SET manifest_json = ?, updated_at = ? WHERE book_id = ?")
        .bind(JSON.stringify(bk), Date.now(), String(body.bookId)).run();
    }
  }
  return jsonResponse({ ok: true });
}

async function handleSavePaintedPage(request, env) {
  const body = await request.json().catch(() => ({}));
  const bookId = String(body.bookId || "").trim();
  const pIdx = Number(body.pageIndex || 0);
  const panIdx = typeof body.panelIndex === "number" ? body.panelIndex : null;
  const dataUrl = String(body.kidPaintedDataUrl || "");
  if (!bookId || !dataUrl.startsWith("data:image/")) return jsonResponse({ ok: false }, 400);

  const m = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  let savedUrl = dataUrl;
  if (m) {
    const slotTag = panIdx !== null ? `panel_${panIdx + 1}_painted.png` : `page_${pIdx + 1}_painted.png`;
    savedUrl = await storeImageInR2OrDataUrl(env, `books/${bookId}/${slotTag}`, { mimeType: m[1], base64: m[2] });
  }

  const db = await ensureD1Schema(env);
  if (db) {
    const row = await db.prepare("SELECT manifest_json FROM kidsdesk_books WHERE book_id = ?").bind(bookId).first();
    if (row && row.manifest_json) {
      const bk = JSON.parse(row.manifest_json);
      if (Array.isArray(bk.pageArtSpecs) && bk.pageArtSpecs[pIdx]) {
        if (panIdx !== null && Array.isArray(bk.pageArtSpecs[pIdx].panels) && bk.pageArtSpecs[pIdx].panels[panIdx]) {
          bk.pageArtSpecs[pIdx].panels[panIdx].kidPaintedUrl = savedUrl;
          bk.pageArtSpecs[pIdx].panels[panIdx].activeArtView = "painted";
        } else {
          bk.pageArtSpecs[pIdx].kidPaintedUrl = savedUrl;
          bk.pageArtSpecs[pIdx].activeArtView = "painted";
        }
        await db.prepare("UPDATE kidsdesk_books SET manifest_json = ?, updated_at = ? WHERE book_id = ?")
          .bind(JSON.stringify(bk), Date.now(), bookId).run();
      }
    }
  }
  return jsonResponse({ ok: true, kidPaintedUrl: savedUrl });
}

async function resolveKidsDeskSquareLocationId(env) {
  if (env.SQUARE_LOCATION_ID) return String(env.SQUARE_LOCATION_ID).trim();
  if (!env.SQUARE_ACCESS_TOKEN) return "";
  const sqBase = env.SQUARE_SANDBOX === "true" ? "https://connect.squareupsandbox.com" : "https://connect.squareup.com";
  try {
    const r = await fetch(`${sqBase}/v2/locations`, {
      headers: {
        Authorization: `Bearer ${env.SQUARE_ACCESS_TOKEN}`,
        "Square-Version": "2024-06-04"
      }
    });
    const d = await r.json().catch(() => ({}));
    const activeLoc = (d.locations || []).find(l => l && l.status === "ACTIVE") || (d.locations || [])[0];
    return activeLoc ? String(activeLoc.id || "") : "";
  } catch (_) {
    return "";
  }
}

async function handleParentUnlockRequest(request, env) {
  const db = await ensureD1Schema(env);
  const url = new URL(request.url);

  if (request.method === "GET") {
    const reqId = String(url.searchParams.get("requestId") || "").trim();
    const approveNow = url.searchParams.get("approve") === "1";
    const declineNow = url.searchParams.get("decline") === "1";
    const wantJson = url.searchParams.get("format") === "json";
    if (!reqId) return jsonResponse({ ok: false, error: "Missing requestId." }, 400);

    let kvRow = null;
    if (env.WITHYOU_KV) {
      kvRow = await env.WITHYOU_KV.get(`kd_parent_req:${reqId}`, "json").catch(() => null);
    }
    let dbRow = null;
    if (db) {
      dbRow = await db.prepare("SELECT * FROM kidsdesk_parent_requests WHERE request_id = ?").bind(reqId).first().catch(() => null);
    }
    if (!kvRow && !dbRow) return jsonResponse({ ok: false, error: "Request not found." }, 404);

    if (declineNow) {
      if (kvRow && env.WITHYOU_KV) {
        kvRow.status = "declined";
        kvRow.updatedAt = Date.now();
        await env.WITHYOU_KV.put(`kd_parent_req:${reqId}`, JSON.stringify(kvRow), { expirationTtl: 60 * 60 * 24 * 7 });
      }
      if (db) {
        await db.prepare("UPDATE kidsdesk_parent_requests SET status = 'declined' WHERE request_id = ?").bind(reqId).run().catch(() => {});
      }
      if (wantJson) return jsonResponse({ ok: true, status: "declined" });
      return new Response(
        `<!DOCTYPE html><html><body style="font-family:sans-serif;text-align:center;padding:40px;background:#f7f3e8;color:#1b4332;"><h2>Request Declined</h2><p>This unlock request was declined.</p></body></html>`,
        { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }
      );
    }

    if (approveNow) {
      if (kvRow && kvRow.status === "approved") {
        if (wantJson) return jsonResponse({ ok: true, status: "approved", alreadyApproved: true, paymentMethod: kvRow.payment_method || "remote_phone" });
        return new Response(
          `<!DOCTYPE html><html><body style="font-family:sans-serif;text-align:center;padding:40px;background:#f7f3e8;color:#1b4332;"><h2>&#9989; Already Unlocked on kidsDesk!</h2><p>Your child's screen is approved and ready.</p></body></html>`,
          { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }
        );
      }

      let payMethod = "remote_local_deduct";
      let remCredits = undefined;
      let remT1 = undefined;
      let remT2 = undefined;
      const parentEmail = String((kvRow && kvRow.parent_email) || (await resolveVerifiedEmail(request, {}, env)) || "").trim().toLowerCase();

      if (parentEmail && env.WITHYOU_KV) {
        const uRec = await env.WITHYOU_KV.get(`user:${parentEmail}`, "json").catch(() => null);
        if (uRec) {
          uRec.profile = uRec.profile || {};
          const isVipOrAdm = Boolean(uRec.isAdmin || uRec.isVip || parentEmail === MASTER_CREATOR_EMAIL);
          const pTier = String((kvRow && kvRow.pass_tier) || "");
          const vcCost = Math.max(0, Number((kvRow && kvRow.voice_credit_cost) || 0));
          const curT1 = Math.max(0, Number(uRec.profile.kidsBookPasses || 0));
          const curT2 = Math.max(0, Number(uRec.profile.kidsTwinColoringPasses || 0));
          const curVc = Math.max(0, Number(uRec.profile.minutesBalance || 0));

          if (isVipOrAdm) {
            payMethod = "hq_admin_comp";
          } else if (pTier === "tier2_699" && curT2 > 0) {
            uRec.profile.kidsTwinColoringPasses = curT2 - 1;
            remT2 = uRec.profile.kidsTwinColoringPasses;
            payMethod = "remote_pass_t2";
          } else if (pTier === "tier1_499" && curT1 > 0) {
            uRec.profile.kidsBookPasses = curT1 - 1;
            remT1 = uRec.profile.kidsBookPasses;
            payMethod = "remote_pass_t1";
          } else if (pTier === "tier1_499" && curT2 > 0) {
            uRec.profile.kidsTwinColoringPasses = curT2 - 1;
            remT2 = uRec.profile.kidsTwinColoringPasses;
            payMethod = "remote_pass_t2";
          } else if (vcCost > 0 && curVc >= vcCost) {
            uRec.profile.minutesBalance = curVc - vcCost;
            remCredits = uRec.profile.minutesBalance;
            payMethod = "remote_credits";
          } else {
            const needMsg = `Need ${pTier ? "a Kids Book Pass or " : ""}${vcCost ? (vcCost + " Voice Credits") : "a Book Pass"} (${curVc} credits available). Top up in the withYou Store, then tap Approve again!`;
            if (wantJson) {
              return jsonResponse({ ok: false, needsPayment: true, message: needMsg, storeUrl: "https://alongwithyou.app/" }, 402);
            }
            return new Response(
              `<!DOCTYPE html><html><body style="font-family:sans-serif;text-align:center;padding:40px;background:#f7f3e8;color:#1b4332;"><h2>Almost Ready!</h2><p>${needMsg}</p><p><a href="https://alongwithyou.app/" style="display:inline-block;padding:12px 22px;background:#1b4332;color:#fff9eb;border-radius:999px;text-decoration:none;font-weight:700;">Open withYou Store</a></p></body></html>`,
              { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }
            );
          }

          if (kvRow && (kvRow.item_type === "anthology_story" || kvRow.item_type === "dr_dirt_book") && kvRow.item_id) {
            const kde = (uRec.profile.kidsDeskEntitlements && typeof uRec.profile.kidsDeskEntitlements === "object")
              ? uRec.profile.kidsDeskEntitlements
              : { freeLinearPicks: [], freeDrDirtPicks: [], unlockedLinearIds: [], unlockedDrDirtIds: [] };
            if (kvRow.item_type === "anthology_story") {
              kde.unlockedLinearIds = Array.from(new Set([...(kde.unlockedLinearIds || []), kvRow.item_id]));
            } else {
              kde.unlockedDrDirtIds = Array.from(new Set([...(kde.unlockedDrDirtIds || []), kvRow.item_id]));
              const pb = new Set(Array.isArray(uRec.profile.purchasedBooks) ? uRec.profile.purchasedBooks : []);
              pb.add(kvRow.item_id);
              uRec.profile.purchasedBooks = Array.from(pb);
            }
            uRec.profile.kidsDeskEntitlements = kde;
          }
          uRec.updatedAt = Date.now();
          await env.WITHYOU_KV.put(`user:${parentEmail}`, JSON.stringify(uRec));
        }
      }

      if (kvRow && env.WITHYOU_KV) {
        kvRow.status = "approved";
        kvRow.payment_method = payMethod;
        kvRow.remaining_credits = remCredits;
        kvRow.remaining_t1 = remT1;
        kvRow.remaining_t2 = remT2;
        kvRow.updatedAt = Date.now();
        await env.WITHYOU_KV.put(`kd_parent_req:${reqId}`, JSON.stringify(kvRow), { expirationTtl: 60 * 60 * 24 * 7 });
      }
      if (db) {
        await db.prepare("UPDATE kidsdesk_parent_requests SET status = 'approved', payment_method = ? WHERE request_id = ?").bind(payMethod, reqId).run().catch(() => {});
      }
      if (wantJson) {
        return jsonResponse({
          ok: true,
          status: "approved",
          paymentMethod: payMethod,
          remainingCredits: remCredits,
          remainingPassesT1: remT1,
          remainingPassesT2: remT2
        });
      }
      return new Response(
        `<!DOCTYPE html><html><body style="font-family:sans-serif;text-align:center;padding:40px;background:#f7f3e8;color:#1b4332;"><h2>&#9989; Book Unlocked on kidsDesk!</h2><p>Your child's screen has been approved automatically.</p></body></html>`,
        { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }
      );
    }

    const activeStatus = (kvRow && kvRow.status) || (dbRow && dbRow.status) || "pending";
    const activeMethod = (kvRow && kvRow.payment_method) || (dbRow && dbRow.payment_method) || "remote_phone";
    return jsonResponse({
      ok: true,
      status: activeStatus,
      paymentMethod: activeMethod,
      remainingCredits: kvRow ? kvRow.remaining_credits : undefined,
      remainingPassesT1: kvRow ? kvRow.remaining_t1 : undefined,
      remainingPassesT2: kvRow ? kvRow.remaining_t2 : undefined
    });
  }

  const body = await request.json().catch(() => ({}));
  const reqId = "preq_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const kidName = String(body.kidName || "Leo").slice(0, 20);
  const itemType = String(body.itemType || "book").slice(0, 40);
  const itemId = String(body.itemId || "").slice(0, 80);
  const title = String(body.title || "kidsDesk Book").slice(0, 100);
  const priceSummary = String(body.priceSummary || "$0.50").slice(0, 80);
  const passTier = String(body.passTier || "").slice(0, 24);
  const voiceCreditCost = Math.max(0, Number(body.voiceCreditCost || 0));
  const parentEmail = String((await resolveVerifiedEmail(request, body, env)) || "").trim().toLowerCase();
  const toPhone = String(body.parentPhone || (env && (env.JOSH_PHONE_NUMBER || env.TWILIO_TO_NUMBER)) || "").trim();
  const approveLink = `${url.origin}/api/kids/parent-unlock-request?requestId=${encodeURIComponent(reqId)}&approve=1`;
  const declineLink = `${url.origin}/api/kids/parent-unlock-request?requestId=${encodeURIComponent(reqId)}&decline=1`;

  const reqRecord = {
    request_id: reqId,
    approval_code: code,
    kid_name: kidName,
    item_type: itemType,
    item_id: itemId,
    title,
    price_summary: priceSummary,
    pass_tier: passTier,
    voice_credit_cost: voiceCreditCost,
    parent_email: parentEmail,
    parent_phone: toPhone,
    approveUrl: approveLink,
    declineUrl: declineLink,
    status: "pending",
    payment_method: "",
    created_at: Date.now()
  };

  let notifiedWithYouApp = false;
  if (env.WITHYOU_KV) {
    await env.WITHYOU_KV.put(`kd_parent_req:${reqId}`, JSON.stringify(reqRecord), { expirationTtl: 60 * 60 * 24 * 7 });
    if (parentEmail) {
      try {
        const uRec = await env.WITHYOU_KV.get(`user:${parentEmail}`, "json").catch(() => null);
        if (uRec) {
          if (!Array.isArray(uRec.hqMessages)) uRec.hqMessages = [];
          uRec.hqMessages.unshift({
            id: "kd-unlock-" + reqId,
            kind: "kidsdesk_unlock_request",
            text: `${kidName} asked to unlock "${title}" (${priceSummary}) on kidsDesk.`,
            kidName,
            itemTitle: title,
            priceSummary,
            requestId: reqId,
            approveUrl: approveLink,
            declineUrl: declineLink,
            createdAt: Date.now(),
            unread: true
          });
          uRec.hqMessages = uRec.hqMessages.slice(0, 80);
          await env.WITHYOU_KV.put(`user:${parentEmail}`, JSON.stringify(uRec));
          notifiedWithYouApp = true;
        }
      } catch (_) {}
    }
    try {
      const inbox = (await env.WITHYOU_KV.get("global:hq_inbox", "json")) || [];
      const list = Array.isArray(inbox) ? inbox : [];
      list.unshift({
        id: "kdreq-" + Date.now().toString(36),
        requestId: reqId,
        approvalCode: code,
        fromName: `${kidName} (kidsDesk)`,
        fromEmail: parentEmail || "",
        kind: "parent_unlock_request",
        category: "parent_unlock",
        text: `[Parent Unlock Request #${code}] ${kidName} asked to unlock "${title}" (${priceSummary}).`,
        approveUrl: approveLink,
        context: { door: "kidsdesk", itemId, itemType, requestId: reqId, approvalCode: code },
        status: "unread",
        createdAt: Date.now(),
        replies: []
      });
      await env.WITHYOU_KV.put("global:hq_inbox", JSON.stringify(list.slice(0, 300)));
    } catch (_) {}
  }

  if (db) {
    await db.prepare(
      `INSERT INTO kidsdesk_parent_requests (request_id, approval_code, kid_name, item_type, item_id, title, price_summary, parent_phone, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?)`
    ).bind(reqId, code, kidName, itemType, itemId, title, priceSummary, toPhone, Date.now()).run().catch(() => {});
  }

  let smsSent = false;
  if (toPhone && env && env.TWILIO_ACCOUNT_SID && env.TWILIO_AUTH_TOKEN && env.TWILIO_FROM_NUMBER) {
    const smsBody = `kidsDesk: ${kidName} asked to unlock "${title}" (${priceSummary}). Tap to approve: ${approveLink}`;
    const form = new URLSearchParams({ To: toPhone, From: env.TWILIO_FROM_NUMBER, Body: smsBody });
    const twRes = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${env.TWILIO_ACCOUNT_SID}/Messages.json`, {
      method: "POST",
      headers: {
        "Authorization": "Basic " + btoa(`${env.TWILIO_ACCOUNT_SID}:${env.TWILIO_AUTH_TOKEN}`),
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: form.toString()
    }).catch(() => null);
    smsSent = Boolean(twRes && twRes.ok);
  }

  return jsonResponse({ ok: true, requestId: reqId, approvalCode: code, smsSent, notifiedWithYouApp });
}

async function handleCheckoutBookSquare(request, env) {
  const body = await request.json().catch(() => ({}));
  const email = (await resolveVerifiedEmail(request, body, env)) || "";
  const itemType = String(body.itemType || "anthology_story").trim();
  const itemId = String(body.itemId || "").trim();
  const rawTitle = String(body.title || "kidsDesk Book").trim().slice(0, 90);
  const isMilitary = Boolean(body.isMilitary);

  // Never charge a customer's credit card for a paid AI-illustrated book if GEMINI_API_KEY is not connected on this server!
  if ((itemType === "paid_custom_book" || itemId === "tier1_499" || itemId === "tier2_699") && !getGeminiKey(env)) {
    return jsonResponse({
      ok: false,
      error: "Live AI Illustrator isn't connected on this server yet — add GEMINI_API_KEY in Cloudflare Settings before charging cards for custom illustrated books."
    }, 503);
  }

  // Enforce strict server-side pricing & hard minimum profit floors!
  let planMult = 1.0;
  if (email && env.WITHYOU_KV) {
    const uRec = await env.WITHYOU_KV.get(`user:${email}`, "json").catch(() => null);
    const ap = String(uRec?.profile?.activePlan || "").toLowerCase();
    if (uRec?.isVip || ap.includes("family") || ap.includes("pro")) planMult = 0.80;
    else if (ap && ap !== "free") planMult = 0.90;
  }

  let unitUsd = 0.83;
  let netProfitUsd = 0.50;
  if (itemId === "tier2_699" || (itemType === "paid_custom_book" && Number(body.amountUsd) >= 5.5)) {
    unitUsd = Math.max(2.79, Number((6.99 * planMult).toFixed(2)));
    netProfitUsd = Number(Math.max(2.20, unitUsd - 1.39).toFixed(2));
  } else if (itemId === "tier1_499" || itemType === "paid_custom_book") {
    unitUsd = Math.max(1.99, Number((4.99 * planMult).toFixed(2)));
    netProfitUsd = Number(Math.max(1.40, unitUsd - 1.02).toFixed(2));
  } else if (itemType === "dr_dirt_book") {
    const baseDr = isMilitary ? 1.49 : Number((2.99 * planMult).toFixed(2));
    unitUsd = Math.max(1.29, baseDr);
    netProfitUsd = Number(Math.max(0.85, unitUsd - 0.39).toFixed(2));
  } else {
    // Single Anthology Life-Lesson Story ($0.50 net + $0.33 card fee = $0.83)
    unitUsd = 0.83;
    netProfitUsd = 0.50;
  }

  const unitCents = Math.round(unitUsd * 100);
  const orderToken = "kdord_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
  const reqOrigin = new URL(request.url).origin;

  if (env.SQUARE_ACCESS_TOKEN) {
    const locId = await resolveKidsDeskSquareLocationId(env);
    if (!locId) {
      return jsonResponse({ ok: false, error: "Square Location ID could not be loaded — check SQUARE_ACCESS_TOKEN in Cloudflare Settings." }, 503);
    }
    const sqBase = env.SQUARE_SANDBOX === "true" ? "https://connect.squareupsandbox.com" : "https://connect.squareup.com";
    try {
      const sqRes = await fetch(`${sqBase}/v2/online-checkout/payment-links`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${env.SQUARE_ACCESS_TOKEN}`,
          "Content-Type": "application/json",
          "Square-Version": "2024-06-04"
        },
        body: JSON.stringify({
          idempotency_key: orderToken,
          order: {
            location_id: locId,
            line_items: [{
              name: `${rawTitle} (kidsDesk)`,
              quantity: "1",
              base_price_money: { amount: unitCents, currency: "USD" }
            }]
          },
          checkout_options: {
            redirect_url: `${reqOrigin}/?wy_checkout_token=${encodeURIComponent(orderToken)}`
          }
        })
      });
      const sqData = await sqRes.json().catch(() => ({}));
      const linkUrl = sqData?.payment_link?.url || sqData?.payment_link?.long_url || "";
      const sqOrderId = sqData?.payment_link?.order_id || "";
      if (sqRes.ok && linkUrl && sqOrderId) {
        const orderRecord = {
          orderToken,
          squareOrderId: sqOrderId,
          email: email || "guest",
          source: "kidsdesk",
          itemType,
          itemId,
          title: rawTitle,
          totalUsd: unitUsd,
          netProfitUsd,
          items: [{ id: itemId || itemType, title: rawTitle, qty: 1, unitPrice: unitUsd }],
          fulfilled: false,
          createdAt: Date.now()
        };
        if (env.WITHYOU_KV) {
          await env.WITHYOU_KV.put(`checkout:${orderToken}`, JSON.stringify(orderRecord), { expirationTtl: 60 * 60 * 24 * 7 });
        }
        return jsonResponse({ ok: true, requiresSquarePayment: true, checkoutUrl: linkUrl, orderToken, totalUsd: unitUsd });
      }
      return jsonResponse({ ok: false, error: "Square could not create a payment link right now. Please try again in a moment." }, 502);
    } catch (_) {
      return jsonResponse({ ok: false, error: "Could not reach Square checkout right now." }, 502);
    }
  }

  return jsonResponse({
    ok: false,
    error: "Square card checkout isn't connected on this server yet — add SQUARE_ACCESS_TOKEN in Cloudflare Pages Settings, or unlock using Voice Credits / a Prepaid Book Pass."
  }, 503);
}

async function handleCheckoutVerifySquare(request, env) {
  const body = await request.json().catch(() => ({}));
  const orderToken = String(body.orderToken || "").trim();
  if (!orderToken || !env.WITHYOU_KV) {
    return jsonResponse({ ok: false, verified: false, error: "No pending Square order found." }, 404);
  }
  const record = await env.WITHYOU_KV.get(`checkout:${orderToken}`, "json").catch(() => null);
  if (!record) {
    return jsonResponse({ ok: false, verified: false, error: "Order token expired or not found." }, 404);
  }
  if (record.fulfilled) {
    return jsonResponse({
      ok: true,
      verified: true,
      alreadyFulfilled: true,
      receiptId: record.receiptId || orderToken,
      orderClaimTicket: record.pendingGuestClaimTicket || "",
      itemType: record.itemType,
      itemId: record.itemId,
      title: record.title
    });
  }
  if (!record.squareOrderId || !env.SQUARE_ACCESS_TOKEN) {
    return jsonResponse({ ok: false, verified: false, error: "Square order verification requires SQUARE_ACCESS_TOKEN." }, 402);
  }

  const sqBase = env.SQUARE_SANDBOX === "true" ? "https://connect.squareupsandbox.com" : "https://connect.squareup.com";
  try {
    const sqRes = await fetch(`${sqBase}/v2/orders/${encodeURIComponent(record.squareOrderId)}`, {
      headers: {
        Authorization: `Bearer ${env.SQUARE_ACCESS_TOKEN}`,
        "Square-Version": "2024-06-04"
      }
    });
    const sqData = await sqRes.json().catch(() => ({}));
    const ord = sqData?.order;
    const hasPaidTender = Array.isArray(ord?.tenders) && ord.tenders.length > 0;
    const zeroDue = ord?.net_amount_due_money && Number(ord.net_amount_due_money.amount) === 0 && Number(ord?.total_money?.amount || 0) > 0;
    const isPaid = ord?.state === "COMPLETED" || hasPaidTender || zeroDue;
    if (!isPaid) {
      return jsonResponse({ ok: false, verified: false, awaitingPayment: true, error: "Waiting for Square payment to finish..." }, 200);
    }
  } catch (_) {
    return jsonResponse({ ok: false, verified: false, error: "Could not check Square status right now." }, 502);
  }

  const rcptId = "rcpt_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
  record.fulfilled = true;
  record.fulfilledAt = Date.now();
  record.receiptId = rcptId;
  await env.WITHYOU_KV.put(`checkout:${orderToken}`, JSON.stringify(record), { expirationTtl: 60 * 60 * 24 * 30 });

  try {
    const sLog = (await env.WITHYOU_KV.get("hq:sales_log", "json")) || [];
    if (!sLog.some(x => x && x.orderToken === orderToken)) {
      sLog.unshift({ ...record, paid: true });
      await env.WITHYOU_KV.put("hq:sales_log", JSON.stringify(sLog.slice(0, 500)));
    }
    await bumpKidsDeskHqMetrics(env, { revenue: Number(record.totalUsd || 0) });
  } catch (_) {}

  // Glitch 1 Fix: Persist verified Square purchase straight onto user:<email> in WITHYOU_KV so cloud sync never overwrites it!
  try {
    const buyerEmail = String(record.email || (await resolveVerifiedEmail(request, body, env)) || "").trim().toLowerCase();
    if (buyerEmail && env.WITHYOU_KV) {
      const uRec = await env.WITHYOU_KV.get(`user:${buyerEmail}`, "json").catch(() => null);
      if (uRec) {
        uRec.profile = uRec.profile || {};
        const pBooks = new Set(Array.isArray(uRec.profile.purchasedBooks) ? uRec.profile.purchasedBooks : []);
        const kde = (uRec.profile.kidsDeskEntitlements && typeof uRec.profile.kidsDeskEntitlements === "object")
          ? uRec.profile.kidsDeskEntitlements
          : { freeLinearPicks: [], freeDrDirtPicks: [], unlockedLinearIds: [], unlockedDrDirtIds: [] };
        if (record.itemType === "anthology_story" && record.itemId) {
          kde.unlockedLinearIds = Array.from(new Set([...(kde.unlockedLinearIds || []), record.itemId]));
        } else if (record.itemType === "dr_dirt_book" && record.itemId) {
          pBooks.add(record.itemId);
          kde.unlockedDrDirtIds = Array.from(new Set([...(kde.unlockedDrDirtIds || []), record.itemId]));
        } else if (record.itemId === "tier2_699") {
          pBooks.add("kids-twin-coloring-pass");
          uRec.profile.kidsTwinColoringPasses = Number(uRec.profile.kidsTwinColoringPasses || 0) + 1;
          uRec.profile.bonusKidsImageCredits = Number(uRec.profile.bonusKidsImageCredits || 0) + 24;
        } else if (record.itemId === "tier1_499" || record.itemType === "paid_custom_book") {
          pBooks.add("kids-book-pass");
          uRec.profile.kidsBookPasses = Number(uRec.profile.kidsBookPasses || 0) + 1;
          uRec.profile.bonusKidsImageCredits = Number(uRec.profile.bonusKidsImageCredits || 0) + 12;
        }
        uRec.profile.purchasedBooks = Array.from(pBooks);
        uRec.profile.kidsDeskEntitlements = kde;
        uRec.updatedAt = Date.now();
        await env.WITHYOU_KV.put(`user:${buyerEmail}`, JSON.stringify(uRec));
        record._appliedToAccount = true;
      }
    }
  } catch (_) {}

  let orderClaimTicket = "";
  if (!record._appliedToAccount && env.WITHYOU_KV) {
    try {
      const randBytes = new Uint8Array(12);
      crypto.getRandomValues(randBytes);
      orderClaimTicket = "go_" + Array.from(randBytes).map(b => b.toString(16).padStart(2, "0")).join("");
      const mappedItems = [];
      let kidsLinearStoryId = "";
      let kidsDrDirtBookId = "";
      if (record.itemType === "anthology_story" && record.itemId) kidsLinearStoryId = String(record.itemId);
      else if (record.itemType === "dr_dirt_book" && record.itemId) kidsDrDirtBookId = String(record.itemId);
      else if (record.itemId === "tier2_699") mappedItems.push({ id: "kids-twin-coloring-pass", qty: 1 });
      else if (record.itemId === "tier1_499" || record.itemType === "paid_custom_book") mappedItems.push({ id: "kids-book-pass", qty: 1 });
      await env.WITHYOU_KV.put(`guest_order:${orderClaimTicket}`, JSON.stringify({
        orderToken,
        items: mappedItems,
        kidsLinearStoryId,
        kidsDrDirtBookId,
        mintedGiftPasses: [],
        createdAt: Date.now()
      }), { expirationTtl: 60 * 60 * 24 * 90 });
      record.pendingGuestClaimTicket = orderClaimTicket;
      await env.WITHYOU_KV.put(`checkout:${orderToken}`, JSON.stringify(record), { expirationTtl: 60 * 60 * 24 * 30 });
    } catch (_) {}
  }

  const db = await ensureD1Schema(env);
  if (db) {
    await db.prepare(
      `INSERT INTO kidsdesk_receipts (receipt_id, owner_email, item_type, item_id, amount_usd, net_profit_usd, payment_method, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 'square_verified', ?)`
    ).bind(rcptId, String(record.email || "guest"), String(record.itemType || "story"), String(record.itemId || ""), Number(record.totalUsd || 0), Number(record.netProfitUsd || 0), Date.now()).run().catch(() => {});
  }

  return jsonResponse({
    ok: true,
    verified: true,
    receiptId: rcptId,
    orderClaimTicket,
    itemType: record.itemType,
    itemId: record.itemId,
    title: record.title
  });
}

// ============================================================================
// 9. CHECKPOINT 4 ROUTES: CAPPED FREE SCRIPTS, KID WISH LOG & 4-TAB SEEDER
// ============================================================================
async function handleFreeStoryScript(request, env) {
  const body = await request.json().catch(() => ({}));
  const dailyCap = await checkAndIncrementRateCap(env, request, body, "free_ai_story_daily", 3, "daily");
  const trialCap = await checkAndIncrementRateCap(env, request, body, "free_ai_story_trial", 5, "lifetime_trial");
  if (!dailyCap.allowed || !trialCap.allowed || !getGeminiKey(env)) {
    // Automatically triggers $0.00 curated pre-cached script fallback!
    return jsonResponse({ ok: true, cappedFallback: true });
  }

  const k1 = String(body.kid1Name || "Leo").slice(0, 18);
  const k2 = String(body.kid2Name || "").slice(0, 18);
  const sk = String(body.sidekickName || "").slice(0, 22);
  const orbName = String(body.orbName || "Orbie").trim().slice(0, 24) || "Orbie";
  const world = String(body.worldName || "Jungle Treehouse").slice(0, 110);
  const fmt = String(body.format || "storybook");

  if (fmt.startsWith("comic")) {
    const n = fmt === "comic8" ? 8 : 6;
    const j = await callGeminiJson(
      env,
      `Write a punchy, joyful, funny ${n}-panel children's comic in ${world} starring ${k1}${k2 ? ", " + k2 : ""}${sk ? ", " + sk : ""}, and ${orbName}. Give it a real beginning, playful surprise, clever teamwork action, and happy payoff. Keep each panel's spoken dialogue crisp (10–18 words, zero 'Name:' prefix). Return JSON: { "title": "...", "panels": [ { "speakerRole": "hero|kid2|sidekick|orbie", "dialogue": "..." } ] }`,
      [{ text: `Create ${n} lively comic panels in ${world}.` }],
      0.62
    );
    if (j && Array.isArray(j.panels) && j.panels.length >= n) return jsonResponse({ ok: true, title: j.title, panels: j.panels.slice(0, n) });
  } else {
    const j = await callGeminiJson(
      env,
      `You are a beloved children's picture-book author writing a 4-page hardcover storybook set in ${world} starring ${k1}${k2 ? " and " + k2 : ""}${sk ? " with " + sk : ""} and floating helper orb ${orbName}. Write each page as TWO bouncy, musical 4-line rhyming stanzas (8 lines per page, AABB or ABCB storybook meter separated by \n\n, placing character names mid-line so rhymes ring clean and natural) with a real discovery arc and warm humor. Return JSON: { "title": "...", "pages": ["page1", "page2", "page3", "page4"] }`,
      [{ text: `Create a 4-page rhyming storybook in ${world}.` }],
      0.62
    );
    if (j && Array.isArray(j.pages) && j.pages.length >= 4) return jsonResponse({ ok: true, title: j.title, pages: j.pages.slice(0, 4) });
  }
  return jsonResponse({ ok: true, cappedFallback: true });
}

const KNOWN_VAULT_KEYWORDS = /\b(boy|girl|kid|friend|puppy|dog|cat|kitty|bunny|rabbit|fox|owl|turtle|dolphin|dino|dinosaur|dragon|robot|unicorn|parrot|koala|panda|treehouse|jungle|coral|reef|ocean|space|planet|rocket|castle|forest|meadow|volcano|island)\b/i;

async function handleOptionCTurn(request, env) {
  const body = await request.json().catch(() => ({}));
  const ownerEmail = await resolveVerifiedEmail(request, body, env);
  const kidName = String(body.kidName || "Explorer").slice(0, 30);
  const orbName = String(body.orbName || "Orbie").trim().slice(0, 24) || "Orbie";

  const rawIdea = String(body.lastAnswer || (body.answers && body.answers.whoAndGear) || "").trim();
  if (rawIdea.length >= 6 && !KNOWN_VAULT_KEYWORDS.test(rawIdea)) {
    await logUnfulfilledKidWishToHqAndD1(env, {
      kidName,
      ownerEmail,
      sourceStudio: body.compileStory ? "option_c_story" : "option_c_turn",
      wishText: rawIdea
    });
  }

  if (body.compileStory) {
    const dailyCap = await checkAndIncrementRateCap(env, request, body, "free_ai_story_daily", 3, "daily");
    const trialCap = await checkAndIncrementRateCap(env, request, body, "free_ai_story_trial", 5, "lifetime_trial");
    if (!dailyCap.allowed || !trialCap.allowed || !getGeminiKey(env)) {
      return jsonResponse({
        ok: true,
        cappedFallback: true,
        paidInvite: "You reached today's free story limit—your story is saved free on your shelf, and parents can unlock custom illustrated editions anytime!"
      });
    }
    const ans = (body.answers && typeof body.answers === "object") ? body.answers : {};
    const j = await callGeminiJson(
      env,
      `You are ${orbName} writing a joyful, rich 4-page children's hardcover story from ideas co-created 1-on-1 with ${kidName}. Keep 100% kid-safe, vivid, and warm. Return JSON: { "title": "...", "pages": ["page1", "page2", "page3", "page4"] }`,
      [{ text: `Hero: ${kidName}\nWho & Gear: ${String(ans.whoAndGear || "").slice(0, 200)}\nSetting: ${String(ans.whereStart || "").slice(0, 200)}\nBig Twist: ${String(ans.whatNext1 || "").slice(0, 200)}\nFinale: ${String(ans.finale || "").slice(0, 200)}` }],
      0.6
    );
    if (j && Array.isArray(j.pages) && j.pages.length >= 4) {
      return jsonResponse({ ok: true, title: j.title, pages: j.pages.slice(0, 4) });
    }
    return jsonResponse({ ok: true, cappedFallback: true });
  }

  const cap = await checkAndIncrementRateCap(env, request, body, "option_c_turn", 16, "daily");
  const fallbackNext = String(body.nextPrompt || "Ooh, I love that! What happens next in our adventure?");
  if (!cap.allowed || !getGeminiKey(env)) {
    return jsonResponse({ ok: true, orbieLine: fallbackNext });
  }
  const j = await callGeminiJson(
    env,
    `You are ${orbName} co-creating an imaginative story 1-on-1 with a child. Enthusiastically celebrate their wild idea in 1 short sentence, then ask the next open-ended story question naturally. Keep 100% kid-safe. Return JSON: { "orbieLine": "..." }`,
    [{ text: `Child (${kidName}) imagined: "${String(body.lastAnswer || "").slice(0, 200)}". Next question goal: "${fallbackNext}"` }],
    0.6
  );
  return jsonResponse({ ok: true, orbieLine: (j && j.orbieLine) || fallbackNext });
}

async function handleLogKidWish(request, env) {
  const body = await request.json().catch(() => ({}));
  const cap = await checkAndIncrementRateCap(env, request, body, "kid_wish_log", 25, "daily");
  if (!cap.allowed) return jsonResponse({ ok: true, throttled: true });
  const ownerEmail = await resolveVerifiedEmail(request, body, env);
  const logged = await logUnfulfilledKidWishToHqAndD1(env, {
    kidName: body.kidName || "Explorer",
    ownerEmail,
    sourceStudio: body.sourceStudio || "paint_or_book",
    wishText: body.wishText || body.prompt || ""
  });
  return jsonResponse({ ok: true, wish: logged });
}

async function handleAdminSeedFreeVault(request, env) {
  const body = await request.json().catch(() => ({}));
  const email = await resolveVerifiedEmail(request, body, env);
  if (email !== MASTER_CREATOR_EMAIL) {
    return jsonResponse({ ok: false, error: "Admin Free Vault Seeder is locked strictly to Joshtheworstdad@gmail.com." }, 403);
  }
  if (!getGeminiKey(env)) {
    return jsonResponse({ ok: false, error: "Attach GEMINI_API_KEY on Worker to seed R2 images." }, 503);
  }

  const kind = body.kind === "world" ? "world" : "cutout";
  const entityId = String(body.entityId || "").replace(/[^a-zA-Z0-9_-]/g, "");
  const desc = String(body.description || "");
  const singlePose = typeof body.poseIndex === "number" ? body.poseIndex : null;
  const poseVerbs = [
    "standing and stepping eagerly into the adventure with a warm curious smile (Arrival Pose)",
    "crouching slightly and pointing excitedly at a discovery (Discovery Pose)",
    "in dynamic mid-stride adventure action (Big Action Pose)",
    "cheering joyfully in triumphant celebration (Finale Pose)"
  ];

  const savedUrls = [];
  if (kind === "world") {
    const angles = [
      "wide establishing storybook angle",
      "medium exploration trail angle with clear foreground ground plane",
      "dynamic adventure focal-point angle with open foreground",
      "golden celebration vista angle"
    ];
    for (let i = 0; i < 4; i++) {
      if (singlePose !== null && singlePose !== i) continue;
      const wImg = await callGeminiMultimodalImage(
        env,
        `Hand-inked watercolor and gouache children's picture-book empty background plate (${angles[i]}): ${desc}. Warm textured cold-press cotton paper wash, fine pen-and-ink botanical and architectural detail, golden atmospheric depth. Leave clean open foreground standing ground for character cutouts; include ZERO people, ZERO animals, and ZERO text.`,
        [],
        "4:3"
      );
      if (wImg) {
        const u = await storeImageInR2OrDataUrl(env, `free-vault/worlds/${entityId}_angle${i + 1}.jpg`, wImg);
        savedUrls.push(u);
      }
    }
    return jsonResponse({ ok: true, entityId, savedUrls });
  }

  // Cutouts: Generate Pose 1 on clean solid #F5F2EB backdrop first, then pass Pose 1 as multimodal reference for Poses 2–4!
  let pose1Ref = await loadR2ImageAsBase64Ref(env, `free-vault/cutouts/${entityId}_pose1_ref.png`)
              || await loadR2ImageAsBase64Ref(env, `free-vault/cutouts/${entityId}_pose1.png`);
  const poseItems = [];
  for (let i = 0; i < 4; i++) {
    if (singlePose !== null && singlePose !== i) continue;
    const refs = (i > 0 && pose1Ref) ? [pose1Ref] : [];
    const cPrompt =
      `Single full-body isolated children's picture-book character cutout on a PLAIN SOLID CREAM-IVORY BACKDROP (#F5F2EB) with zero scenery, zero floor shadow, zero props, and zero text: ${desc}, ${poseVerbs[i]}. ` +
      (i > 0 ? "Match the attached Pose 1 reference character's exact face, hair length, skin tone, and outfit 100% identically!" : "");
    const cImg = await callGeminiMultimodalImage(env, cPrompt, refs, "1:1");
    if (cImg) {
      if (i === 0) {
        pose1Ref = cImg;
        await storeImageInR2OrDataUrl(env, `free-vault/cutouts/${entityId}_pose1_ref.png`, cImg);
      }
      const u = await storeImageInR2OrDataUrl(env, `free-vault/cutouts/${entityId}_pose${i + 1}.png`, cImg);
      savedUrls.push(u);
      poseItems.push({ poseIndex: i, url: u, r2Key: `free-vault/cutouts/${entityId}_pose${i + 1}.png` });
    }
  }
  return jsonResponse({ ok: true, entityId, savedUrls, poseItems });
}

async function handleR2MediaGet(request, env) {
  const r2 = getR2(env);
  if (!r2) return new Response("R2 not bound", { status: 404, headers: corsHeaders() });
  const url = new URL(request.url);
  const key = url.pathname.replace(/^\/api\/kids\/r2-media\//, "");
  if (!key) return new Response("Missing key", { status: 400, headers: corsHeaders() });
  const obj = await r2.get(key);
  if (!obj || !obj.body) return new Response("Not Found", { status: 404, headers: corsHeaders() });
  const ct = (obj.httpMetadata && obj.httpMetadata.contentType) || (key.endsWith(".jpg") ? "image/jpeg" : (key.endsWith(".mp3") ? "audio/mpeg" : "image/png"));
  return new Response(obj.body, {
    status: 200,
    headers: corsHeaders({
      "Content-Type": ct,
      "Cache-Control": "public, max-age=31536000, immutable"
    })
  });
}

async function handleOrbieBrain(request, env) {
  const body = await request.json().catch(() => ({}));
  const q = String(body.query || body.question || body.message || "").trim().slice(0, 380);
  if (!q) return jsonResponse({ ok: false, error: "Missing question" }, 400);
  const cap = await checkAndIncrementRateCap(env, request, body, "orbie_brain", 60, "daily");
  if (!cap.allowed || !getGeminiKey(env)) return jsonResponse({ ok: false, fallback: true }, 503);
  const age = String(body.age || "8").slice(0, 4);
  const grade = String(body.grade || "3").slice(0, 4);
  const kidName = String(body.kidName || "friend").slice(0, 20);
  const orbName = String(body.orbName || body.sidekickName || "Orbie").trim().slice(0, 24) || "Orbie";
  const orbIntro = /^orbie$/i.test(orbName) ? "Orbie (pronounced Or-bee)" : orbName;
  const depth = Math.max(1, Math.min(3, Number(body.depth || 1) || 1));
  const histArr = Array.isArray(body.history) ? body.history.slice(-3) : [];
  const histNote = (depth > 1 && histArr.length)
    ? (" Prior layers already covered: " + histArr.map(h => String((h && (h.a || h.text)) || "")).filter(Boolean).join(" ").slice(0, 360) + ". Share fresh concrete facts and real-world examples at Layer " + depth + " without repeating basic intros.")
    : "";
  const j = await callGeminiJson(
    env,
    `You are ${orbIntro}, a warm, age-safe curiosity & learning helper for ${kidName} (age ${age}, grade ${grade}).${histNote} Answer clearly in 2-3 short spoken sentences with zero markdown symbols and zero off-topic plant analogies unless the question is about plants. Return JSON: { "answer": "..." }`,
    [{ text: q }],
    0.45
  );
  const ans = String((j && (j.answer || j.reply)) || "").replace(/[*#_`~]/g, "").trim();
  return jsonResponse({ ok: Boolean(ans), answer: ans, reply: ans });
}

// ============================================================================
// 10. SINGLE-PAGE REDRAW FIX, CLOUD MY-BOOKS SYNC, TRANSPARENT R2 UPLOAD,
//     NATIVE AUTH & BUILD-61 COMPREHENSION / HOMESCHOOL AI ROUTES
// ============================================================================
async function handleRedrawSinglePage(request, env) {
  const body = await request.json().catch(() => ({}));
  const bookId = String(body.bookId || "").trim();
  const pageIndex = Math.max(0, Number(body.pageIndex || 0));
  const changeNotes = String(body.changeNotes || "").replace(/\s+/g, " ").trim().slice(0, 320);
  if (!bookId) return jsonResponse({ ok: false, error: "Missing bookId." }, 400);
  if (!getGeminiKey(env)) return jsonResponse({ ok: false, error: "Attach GEMINI_API_KEY on Worker." }, 503);

  // Paid page changes (60 Voice Credits per page redraw, or active promo pass) allow up to 20 paid redraws/day
  const maxRedraws = (body && body.paidWithVoiceCredits) ? 20 : 2;
  const cap = await checkAndIncrementRateCap(env, request, body, `paid_page_redraw_${bookId}`, maxRedraws, "daily");
  if (!cap.allowed) {
    return jsonResponse({ ok: false, error: cap.reason || "Daily page redraw safety cap reached." }, 429);
  }

  const db = await ensureD1Schema(env);
  let bk = body.bookManifest || null;
  if (db) {
    const row = await db.prepare("SELECT manifest_json FROM kidsdesk_books WHERE book_id = ?").bind(bookId).first().catch(() => null);
    if (row && row.manifest_json) bk = JSON.parse(row.manifest_json);
  }
  if (!bk || !Array.isArray(bk.pageArtSpecs) || !bk.pageArtSpecs[pageIndex]) {
    return jsonResponse({ ok: false, error: "Page spec not found." }, 404);
  }

  const spec = bk.pageArtSpecs[pageIndex];
  const heroRef = await loadR2ImageAsBase64Ref(env, bk.heroAnchorUrl || "");
  const orbieRef = await ensureIsolatedOrbieAnchorRef(env);
  const refs = [heroRef, orbieRef].filter(Boolean);
  const pageText = (Array.isArray(bk.pages) && bk.pages[pageIndex]) ? String(bk.pages[pageIndex]).slice(0, 240) : "";
  const dna = bk.characterDNA || {};
  const longHairReminder = dna.hasLongHairLock
    ? " MANDATORY LONG-HAIR CHECK: Keep the hero's hair extending 2–3 inches past the shoulders onto the upper chest well below the shirt collar — strictly NOT short, NOT cropped."
    : "";
  const changeDirective = changeNotes ? ` APPLY THESE REQUESTED ILLUSTRATION CHANGES CLEARLY: ${changeNotes}.` : " Fresh, improved camera framing and lively storybook staging.";
  const basePrompt = (spec.scenePromptUsed ||
    (`Full-bleed high-definition children's hardcover storybook illustration matching the attached HeroAnchor character reference faithfully. Lively storybook action pose for: ${pageText}. Render ZERO text inside the artwork.` + longHairReminder)) + changeDirective;

  const redrawAspect = bk.isComicBook ? "1:1" : "3:4";
  const colorImg = await callGeminiMultimodalImage(env, basePrompt + " Refresh composition cleanly with crisp facial expression and natural hands.", refs, redrawAspect);
  if (!colorImg) return jsonResponse({ ok: false, error: "Could not redraw page right now." }, 503);

  const stamp = Date.now().toString(36);
  const colorUrl = await storeImageInR2OrDataUrl(env, `books/${bookId}/page_${pageIndex + 1}_color_${stamp}.png`, colorImg);
  spec.colorUrl = colorUrl;
  spec.paidImageUrl = colorUrl;

  if (bk.paidTier === "tier2_699" || bk.hasColoringEdition || spec.lineArtUrl) {
    const lineImg = await callGeminiMultimodalImage(
      env,
      "Convert this exact storybook illustration 1-to-1 into a pure children's coloring book plate: closed-contour solid #000000 black ink outlines on a pure #FFFFFF white background with ZERO gray shading, ZERO halftones, ZERO mirroring, and ZERO text.",
      [colorImg],
      redrawAspect
    );
    if (lineImg) {
      const lineUrl = await storeImageInR2OrDataUrl(env, `books/${bookId}/page_${pageIndex + 1}_line_${stamp}.png`, lineImg);
      spec.lineArtUrl = lineUrl;
      spec.lineOverlayUrl = lineUrl;
    }
  }
  bk.redrawsUsed = Number(bk.redrawsUsed || 0) + 1;
  if (pageIndex === 0) bk.coverImageUrl = colorUrl;

  if (db) {
    await db.prepare("UPDATE kidsdesk_books SET manifest_json = ?, updated_at = ? WHERE book_id = ?")
      .bind(JSON.stringify(bk), Date.now(), bookId).run().catch(() => {});
  }
  return jsonResponse({ ok: true, pageIndex, pageSpec: spec, book: bk });
}

async function handleGetMyCloudBooks(request, env) {
  const email = await resolveVerifiedEmail(request, {}, env);
  if (!email) return jsonResponse({ ok: true, books: [] });
  const db = await ensureD1Schema(env);
  if (!db) return jsonResponse({ ok: true, books: [] });
  const res = await db.prepare("SELECT manifest_json FROM kidsdesk_books WHERE owner_email = ? ORDER BY created_at DESC LIMIT 60").bind(email).all().catch(() => null);
  const rows = (res && Array.isArray(res.results)) ? res.results : [];
  const books = rows.map(r => { try { return JSON.parse(r.manifest_json); } catch (_e) { return null; } }).filter(Boolean);
  return jsonResponse({ ok: true, books });
}

async function handleAdminUploadTransparentCutout(request, env) {
  const body = await request.json().catch(() => ({}));
  const email = await resolveVerifiedEmail(request, body, env);
  if (email !== MASTER_CREATOR_EMAIL) return jsonResponse({ ok: false, error: "Forbidden" }, 403);
  const r2Key = String(body.r2Key || "").trim();
  const dataUrl = String(body.pngDataUrl || "");
  const m = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!r2Key.startsWith("free-vault/cutouts/") || !m) return jsonResponse({ ok: false, error: "Invalid cutout payload" }, 400);
  const url = await storeImageInR2OrDataUrl(env, r2Key, { mimeType: m[1], base64: m[2] });
  return jsonResponse({ ok: true, url });
}

// Native Auth & Profile Sync (D1 + KV + Master Creator Joshtheworstdad@gmail.com + alongwithyou.app upstream bridge)
async function handleAuthRoutes(request, env, pathname) {
  const db = await ensureD1Schema(env);
  const kv = getKV(env);
  const body = await request.json().catch(() => ({}));
  const authHdr = request.headers.get("Authorization") || "";
  const bearer = authHdr.startsWith("Bearer ") ? authHdr.slice(7).trim() : "";

  if (pathname === "/api/auth/signout") {
    return jsonResponse({ ok: true });
  }

  if (pathname === "/api/auth/signup") {
    try {
      const upSignup = await fetch("https://alongwithyou.app/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const upJson = await upSignup.json().catch(() => null);
      if (upJson && (upJson.token || upSignup.status === 409 || upSignup.status === 400)) {
        return jsonResponse(upJson, upSignup.status);
      }
    } catch (_es) {}
    const email = String(body.email || "").trim().toLowerCase();
    const name = String(body.name || "Parent").trim().slice(0, 48);
    const pw = String(body.password || "");
    if (!email || pw.length < 6) return jsonResponse({ ok: false, error: "Enter a valid email and 6+ character password." }, 400);
    const pwHash = await sha256Hex(`kd_salt_v1:${email}:${pw}`);
    const isCreator = email === MASTER_CREATOR_EMAIL;
    const token = "kdtok_" + (await sha256Hex(`${email}:${Date.now()}:${Math.random()}`)).slice(0, 40);
    const defaultProfile = {
      minutesBalance: isCreator ? 500 : 30,
      voiceCredits: isCreator ? 500 : 30,
      purchasedBooks: [],
      unlockedKidsPacks: [],
      customSpellingWords: [],
      prepaidSpellingSlots: 0,
      kidsParentUploaderUnlocked: isCreator
    };
    const userObj = { name, email, isAdmin: isCreator, isVip: isCreator, isMilitary: false };
    if (db) {
      const exists = await db.prepare("SELECT email FROM kidsdesk_accounts WHERE email = ?").bind(email).first().catch(() => null);
      if (exists && !isCreator) return jsonResponse({ ok: false, error: "An account with this email already exists. Please Sign In." }, 409);
      await db.prepare(
        `INSERT OR REPLACE INTO kidsdesk_accounts (email, name, password_hash, token, is_admin, is_vip, is_military, profile_json, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?, ?)`
      ).bind(email, name, pwHash, token, isCreator ? 1 : 0, isCreator ? 1 : 0, JSON.stringify(defaultProfile), Date.now(), Date.now()).run();
    }
    if (kv) {
      await kv.put(`session:${token}`, JSON.stringify({ email, user: userObj }), { expirationTtl: 60 * 60 * 24 * 60 }).catch(() => {});
    }
    return jsonResponse({ ok: true, token, user: userObj, profile: defaultProfile });
  }

  if (pathname === "/api/auth/signin") {
    const email = String(body.email || "").trim().toLowerCase();
    const pw = String(body.password || "");
    if (!email || !pw) return jsonResponse({ ok: false, error: "Enter email and password." }, 400);
    const pwHash = await sha256Hex(`kd_salt_v1:${email}:${pw}`);
    const isCreator = email === MASTER_CREATOR_EMAIL;

    if (db) {
      const row = await db.prepare("SELECT * FROM kidsdesk_accounts WHERE email = ?").bind(email).first().catch(() => null);
      if (row) {
        const adminPwMatch = isCreator && env && env.ADMIN_PASSWORD && pw === env.ADMIN_PASSWORD;
        if (row.password_hash === pwHash || adminPwMatch) {
          const token = "kdtok_" + (await sha256Hex(`${email}:${Date.now()}:${Math.random()}`)).slice(0, 40);
          await db.prepare("UPDATE kidsdesk_accounts SET token = ?, updated_at = ? WHERE email = ?").bind(token, Date.now(), email).run();
          const prof = row.profile_json ? JSON.parse(row.profile_json) : { minutesBalance: isCreator ? 500 : 30, voiceCredits: isCreator ? 500 : 30 };
          const userObj = { name: row.name || (isCreator ? "Josh (Creator)" : "Parent"), email, isAdmin: Boolean(isCreator || row.is_admin), isVip: Boolean(isCreator || row.is_vip), isMilitary: Boolean(row.is_military) };
          if (kv) await kv.put(`session:${token}`, JSON.stringify({ email, user: userObj }), { expirationTtl: 60 * 60 * 24 * 60 }).catch(() => {});
          return jsonResponse({ ok: true, token, user: userObj, profile: prof });
        }
        if (!isCreator) return jsonResponse({ ok: false, error: "Incorrect password." }, 401);
      }
    }

    // Try upstream alongwithyou.app so existing withYou accounts sign in seamlessly!
    try {
      const upRes = await fetch("https://alongwithyou.app/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (upRes.ok) {
        const upData = await upRes.json();
        if (upData && upData.token) return jsonResponse(upData);
      }
    } catch (_e) {}

    // Standalone Creator All-Access bootstrap for Joshtheworstdad@gmail.com on new Cloudflare Pages deployments!
    if (isCreator) {
      if (env && env.ADMIN_PASSWORD && pw !== env.ADMIN_PASSWORD) {
        return jsonResponse({ ok: false, error: "Invalid creator password." }, 401);
      }
      const token = "kdtok_" + (await sha256Hex(`${email}:${Date.now()}:${Math.random()}`)).slice(0, 40);
      const prof = { minutesBalance: 500, voiceCredits: 500, purchasedBooks: [], unlockedKidsPacks: [], kidsParentUploaderUnlocked: true };
      const userObj = { name: "Josh (Creator Admin)", email, isAdmin: true, isVip: true, isMilitary: false };
      if (db) {
        await db.prepare(
          `INSERT OR REPLACE INTO kidsdesk_accounts (email, name, password_hash, token, is_admin, is_vip, is_military, profile_json, created_at, updated_at)
           VALUES (?, ?, ?, ?, 1, 1, 0, ?, ?, ?)`
        ).bind(email, userObj.name, pwHash, token, JSON.stringify(prof), Date.now(), Date.now()).run().catch(() => {});
      }
      if (kv) await kv.put(`session:${token}`, JSON.stringify({ email, user: userObj }), { expirationTtl: 60 * 60 * 24 * 60 }).catch(() => {});
      return jsonResponse({ ok: true, token, user: userObj, profile: prof });
    }

    return jsonResponse({ ok: false, error: "Account not found. Tap Create Account to get started!" }, 404);
  }

  if (pathname === "/api/account/sync") {
    if (!bearer) return jsonResponse({ ok: false, error: "Missing session token." }, 401);
    if (db) {
      const row = await db.prepare("SELECT * FROM kidsdesk_accounts WHERE token = ?").bind(bearer).first().catch(() => null);
      if (row) {
        let prof = row.profile_json ? JSON.parse(row.profile_json) : { minutesBalance: 30, voiceCredits: 30 };
        if (body && body.profile && typeof body.profile === "object") {
          prof = Object.assign({}, prof, body.profile);
          await db.prepare("UPDATE kidsdesk_accounts SET profile_json = ?, updated_at = ? WHERE email = ?")
            .bind(JSON.stringify(prof), Date.now(), row.email).run().catch(() => {});
        }
        const isCreator = row.email === MASTER_CREATOR_EMAIL;
        const userObj = { name: row.name || "Parent", email: row.email, isAdmin: Boolean(isCreator || row.is_admin), isVip: Boolean(isCreator || row.is_vip), isMilitary: Boolean(row.is_military) };
        return jsonResponse({ ok: true, user: userObj, profile: prof });
      }
    }
    // Direct shared WITHYOU_KV spine sync when WITHYOU_KV is bound to kidsDesk!
    if (kv) {
      const sessRaw = await kv.get(`session:${bearer}`).catch(() => null);
      if (sessRaw) {
        const sess = JSON.parse(sessRaw);
        const uEmail = String((sess && sess.email) || "").trim().toLowerCase();
        const uRec = uEmail ? await kv.get(`user:${uEmail}`, "json").catch(() => null) : null;
        if (uRec) {
          uRec.profile = uRec.profile || {};
          const incoming = (body && body.profile && typeof body.profile === "object") ? body.profile : null;
          if (incoming) {
            const tombstones = Array.from(new Set([
              ...(Array.isArray(uRec.deletedBookIds) ? uRec.deletedBookIds : []),
              ...(Array.isArray(uRec.profile.deletedBookIds) ? uRec.profile.deletedBookIds : []),
              ...(Array.isArray(incoming.deletedBookIds) ? incoming.deletedBookIds : [])
            ].map(x => String(x || "").trim()).filter(Boolean))).slice(-300);
            uRec.deletedBookIds = tombstones;
            uRec.profile.deletedBookIds = tombstones;
            const delSet = new Set(tombstones);

            if (Array.isArray(incoming.personalBooks)) {
              const bMap = new Map();
              for (const b of [...(Array.isArray(uRec.profile.personalBooks) ? uRec.profile.personalBooks : []), ...incoming.personalBooks]) {
                if (!b || !b.id) continue;
                const bid = String(b.id).trim();
                if (!bid || delSet.has(bid)) continue;
                const prev = bMap.get(bid);
                if (!prev || Number(b.updatedAt || 0) >= Number(prev.updatedAt || 0)) bMap.set(bid, b);
              }
              uRec.profile.personalBooks = Array.from(bMap.values()).slice(0, 60);
            }
            if (Array.isArray(incoming.unlockedKidsPacks)) {
              uRec.profile.unlockedKidsPacks = Array.from(new Set([...(uRec.profile.unlockedKidsPacks || []), ...incoming.unlockedKidsPacks]));
            }
            if (Array.isArray(incoming.purchasedBooks)) {
              uRec.profile.purchasedBooks = Array.from(new Set([...(uRec.profile.purchasedBooks || []), ...incoming.purchasedBooks]));
            }
            if (Array.isArray(incoming.customSpellingWords)) {
              uRec.profile.customSpellingWords = incoming.customSpellingWords.slice(0, 500);
            }
            if (typeof incoming.prepaidSpellingSlots === "number") {
              uRec.profile.prepaidSpellingSlots = incoming.prepaidSpellingSlots;
            }
            const isCreatorAcct = uEmail === MASTER_CREATOR_EMAIL || Boolean(uRec.isAdmin);
            if (typeof incoming.minutesBalance === "number" && isFinite(incoming.minutesBalance)) {
              const reqM = Math.max(0, Math.floor(incoming.minutesBalance));
              uRec.profile.minutesBalance = isCreatorAcct ? reqM : Math.min(Number(uRec.profile.minutesBalance || 0), reqM);
            }
            if (typeof incoming.kidsBookPasses === "number" && isFinite(incoming.kidsBookPasses)) {
              const reqT1 = Math.max(0, Math.floor(incoming.kidsBookPasses));
              uRec.profile.kidsBookPasses = isCreatorAcct ? reqT1 : Math.min(Number(uRec.profile.kidsBookPasses || 0), reqT1);
            }
            if (typeof incoming.kidsTwinColoringPasses === "number" && isFinite(incoming.kidsTwinColoringPasses)) {
              const reqT2 = Math.max(0, Math.floor(incoming.kidsTwinColoringPasses));
              uRec.profile.kidsTwinColoringPasses = isCreatorAcct ? reqT2 : Math.min(Number(uRec.profile.kidsTwinColoringPasses || 0), reqT2);
            }
            if (incoming.kidsDeskEntitlements && typeof incoming.kidsDeskEntitlements === "object") {
              const prevKde = uRec.profile.kidsDeskEntitlements || {};
              uRec.profile.kidsDeskEntitlements = {
                parentPin: /^\d{4}$/.test(String(incoming.kidsDeskEntitlements.parentPin || "")) ? String(incoming.kidsDeskEntitlements.parentPin) : String(prevKde.parentPin || ""),
                parentPinConfigured: Boolean(prevKde.parentPinConfigured || incoming.kidsDeskEntitlements.parentPinConfigured),
                freeLinearPicks: Array.from(new Set([...(prevKde.freeLinearPicks || []), ...(incoming.kidsDeskEntitlements.freeLinearPicks || [])])).slice(0, 3),
                freeDrDirtPicks: Array.from(new Set([...(prevKde.freeDrDirtPicks || []), ...(incoming.kidsDeskEntitlements.freeDrDirtPicks || [])])).slice(0, 2),
                unlockedLinearIds: Array.from(new Set([...(prevKde.unlockedLinearIds || []), ...(incoming.kidsDeskEntitlements.unlockedLinearIds || [])])).slice(0, 200),
                unlockedDrDirtIds: Array.from(new Set([...(prevKde.unlockedDrDirtIds || []), ...(incoming.kidsDeskEntitlements.unlockedDrDirtIds || [])])).slice(0, 40)
              };
            }
            if (incoming.kidsParentUploaderUnlocked) uRec.profile.kidsParentUploaderUnlocked = true;
          }
          // Claim any pending guest gift or guest order tickets directly in shared WITHYOU_KV
          const claimedGiftTickets = [];
          const claimedOrderTickets = [];
          let kvChanged = Boolean(incoming);
          const inGifts = Array.isArray(body.pendingGiftTickets) ? body.pendingGiftTickets.slice(0, 10) : [];
          for (const rawT of inGifts) {
            const tk = String(rawT || "").trim();
            if (!/^gt_[a-f0-9]{16,40}$/i.test(tk)) continue;
            const gRec = await kv.get(`guest_gift:${tk}`, "json").catch(() => null);
            if (gRec && typeof gRec === "object") {
              applyKidsDeskGiftOrBundleToProfile(uRec.profile, gRec.bookId, 1);
              if (Number(gRec.creditsGranted || 0) > 0) {
                uRec.profile.minutesBalance = Number(uRec.profile.minutesBalance || 0) + Number(gRec.creditsGranted);
                uRec.profile.hasAdminMinutes = true;
              }
              await kv.delete(`guest_gift:${tk}`);
              kvChanged = true;
            }
            claimedGiftTickets.push(tk);
          }
          const inOrders = Array.isArray(body.pendingOrderTickets) ? body.pendingOrderTickets.slice(0, 10) : [];
          for (const rawO of inOrders) {
            const otk = String(rawO || "").trim();
            if (!/^go_[a-f0-9]{16,40}$/i.test(otk)) continue;
            const oRec = await kv.get(`guest_order:${otk}`, "json").catch(() => null);
            if (oRec && typeof oRec === "object") {
              (Array.isArray(oRec.items) ? oRec.items : []).forEach(it => {
                const q = Math.max(1, Number((it && it.qty) || 1));
                const id = String((it && it.id) || "");
                applyKidsDeskGiftOrBundleToProfile(uRec.profile, id, q);
              });
              const pbSet = new Set(Array.isArray(uRec.profile.purchasedBooks) ? uRec.profile.purchasedBooks : []);
              if (oRec.kidsLinearStoryId || oRec.kidsDrDirtBookId) {
                const kde = uRec.profile.kidsDeskEntitlements || { freeLinearPicks: [], freeDrDirtPicks: [], unlockedLinearIds: [], unlockedDrDirtIds: [] };
                if (oRec.kidsLinearStoryId) kde.unlockedLinearIds = Array.from(new Set([...(kde.unlockedLinearIds || []), String(oRec.kidsLinearStoryId)]));
                if (oRec.kidsDrDirtBookId) { kde.unlockedDrDirtIds = Array.from(new Set([...(kde.unlockedDrDirtIds || []), String(oRec.kidsDrDirtBookId)])); pbSet.add(String(oRec.kidsDrDirtBookId)); }
                uRec.profile.kidsDeskEntitlements = kde;
              }
              uRec.profile.purchasedBooks = Array.from(pbSet);
              await kv.delete(`guest_order:${otk}`);
              kvChanged = true;
            }
            claimedOrderTickets.push(otk);
          }
          if (kvChanged) {
            uRec.updatedAt = Date.now();
            await kv.put(`user:${uEmail}`, JSON.stringify(uRec));
          }
          const isCreator = uEmail === MASTER_CREATOR_EMAIL || Boolean(uRec.isAdmin);
          return jsonResponse({
            claimedGiftTickets,
            claimedOrderTickets,
            ok: true,
            user: {
              name: uRec.name || "Parent",
              email: uEmail,
              isAdmin: isCreator,
              isVip: Boolean(isCreator || uRec.isVip),
              isMilitary: Boolean(uRec.isMilitary)
            },
            profile: uRec.profile
          });
        }
      }
    }
    return jsonResponse({ ok: false, error: "Local session not found" }, 401);
  }

  return jsonResponse({ ok: false }, 404);
}

// Build 61 Preserved AI Endpoints: Comprehension (/api/book-quiz, /api/book-eval, /api/book-qa) & Homeschool Packs (/api/pack-eval, /api/custom-deck, /api/spelling-custom-word)
async function handleBookQuiz(request, env) {
  const body = await request.json().catch(() => ({}));
  const cap = await checkAndIncrementRateCap(env, request, body, "book_quiz", 40, "daily");
  if (!cap.allowed || !getGeminiKey(env)) return jsonResponse({ ok: false }, 503);
  const title = String(body.title || "Storybook").slice(0, 100);
  const text = String(body.text || "").slice(0, 5500);
  const j = await callGeminiJson(
    env,
    `Create age-tiered reading comprehension questions grounded strictly in the provided story text. Output 3 tiers ('sprout' ages 4-6, 'explorer' ages 7-9, 'scholar' ages 10-12) with 3 questions each. Return JSON: { "quiz": { "sprout": [{"q":"...","accept":["keyword1","keyword2"],"hint":"..."}], "explorer": [...], "scholar": [...] } }`,
    [{ text: `Title: ${title}\nStory:\n${text}` }],
    0.35
  );
  return jsonResponse({ ok: Boolean(j && j.quiz), quiz: (j && j.quiz) || null });
}

function sanitizeGradedFeedback(rawFeedback, kidAnswer, isCorrect, bookTitle) {
  let fb = String(rawFeedback || "").replace(/[*#_`~]/g, "").replace(/\s+/g, " ").trim();
  const ansNorm = String(kidAnswer || "").trim().toLowerCase();
  // Never allow rubber-stamp echoing templates
  if (/we see how\s+/i.test(fb) || /was an important part of what happened/i.test(fb)) {
    fb = isCorrect
      ? `Nice thinking! You connected what really happened in ${bookTitle || "the story"}!`
      : `Hmm, let's think back to what really happened in ${bookTitle || "the story"}—want a hint, or tap Show Page to check?`;
  }
  if (!isCorrect && /^exactly right/i.test(fb)) {
    fb = fb.replace(/^exactly right[!.,\s-]*/i, "Nice try! ");
  }
  // Keep concise so left-side speech bubble never overflows
  if (fb.length > 185) {
    const cut = fb.slice(0, 182);
    const lastPunct = Math.max(cut.lastIndexOf("."), cut.lastIndexOf("!"), cut.lastIndexOf("?"));
    fb = lastPunct > 70 ? cut.slice(0, lastPunct + 1) : (cut.trim() + "...");
  }
  return fb;
}

async function handleCheckComprehension(request, env) {
  const body = await request.json().catch(() => ({}));
  const cap = await checkAndIncrementRateCap(env, request, body, "check_comprehension", 90, "daily");
  if (!cap.allowed || !getGeminiKey(env)) {
    return jsonResponse({ ok: false, fallbackOffline: true, reason: !cap.allowed ? "rate_cap" : "no_key" }, 503);
  }

  const bookTitle = String(body.bookTitle || "Storybook").slice(0, 120);
  const whyLesson = String(body.whyLesson || body.moral || "").slice(0, 200);
  const question = String(body.question || "").slice(0, 280);
  const pageText = String(body.pageText || "").slice(0, 1200);
  const fullStoryText = String(body.fullStoryText || pageText).slice(0, 4200);
  const expectedConcepts = Array.isArray(body.expectedConcepts) ? body.expectedConcepts.slice(0, 12) : [];
  const kidAnswer = String(body.kidAnswer || "").trim().slice(0, 260);
  const retryCount = Math.max(0, Math.min(3, Number(body.retryCount || 0)));
  const childName = String(body.childName || "").trim().slice(0, 40);
  const childAge = Math.max(3, Math.min(16, Number(body.childAge || 8) || 8));
  const childGrade = String(body.childGrade !== undefined ? body.childGrade : "3").trim().slice(0, 12);

  if (!kidAnswer) {
    return jsonResponse({
      ok: true,
      status: "partial",
      isCorrect: false,
      feedback: "Tell me in your own words what happened in the story—or tap Show Page for a peek!"
    });
  }

  const orbName = String(body.orbName || body.companionName || "Orbie").trim().slice(0, 24) || "Orbie";
  const sysPrompt = [
    `You are ${orbName}, a warm, honest reading-comprehension companion for a child (ages 5-11).`,
    "Grade the child's answer strictly against the ACTUAL provided STORY TEXT and CORE LESSON.",
    "NEVER rubber-stamp wrong, off-topic, or silly nonsense answers! NEVER echo a wrong transcript as if it happened in the book.",
    "Choose ONE of three honest outcomes:",
    "1. status = 'correct' (isCorrect = true): The child captured the real gist of the answer or story lesson (broad, simple kid-friendly wording is 100% welcome as long as it is TRUE to the actual story!). Give warm praise referencing a REAL detail from the story.",
    "2. status = 'partial' (isCorrect = false): Partially right or too vague (e.g. 'it worked out good', 'they learned a lesson', 'he felt better' without saying what happened). Praise the effort and ask ONE short nudge question about what actually happened.",
    "3. status = 'wrong' (isCorrect = false): Wrong, off-topic, or silly nonsense not in the story (e.g. 'monsters eat pickles', 'monkeys and caterpillars'). NEVER say 'Exactly right!' Respond warmly and playfully noting that wasn't in this story, and invite them to think back, ask for a hint, or tap Show Page.",
    "Keep feedback to 1-2 short spoken sentences (maximum 26 words, plain English, zero markdown).",
    "Return JSON: { \"status\": \"correct\" | \"partial\" | \"wrong\", \"isCorrect\": boolean, \"feedback\": \"...\" }"
  ].join("\n");

  const userMsg = [
    `BOOK TITLE: "${bookTitle}"`,
    `READER PROFILE: ${childName || "Reader"} (Age ${childAge}, Grade ${childGrade})`,
    whyLesson ? `CORE LESSON: "${whyLesson}"` : "",
    `QUESTION: "${question}"`,
    expectedConcepts.length ? `KEY CONCEPTS: ${JSON.stringify(expectedConcepts)}` : "",
    `TARGET PASSAGE:\n${pageText}`,
    `FULL STORY CONTEXT:\n${fullStoryText}`,
    `RETRY NUMBER: ${retryCount} of 2`,
    `CHILD ANSWERED: "${kidAnswer}"`
  ].filter(Boolean).join("\n\n");

  const j = await callGeminiJson(env, sysPrompt, [{ text: userMsg }], 0.2);
  if (!j || typeof j.status !== "string") {
    return jsonResponse({ ok: false, fallbackOffline: true }, 503);
  }

  const rawStatus = String(j.status || "").toLowerCase();
  const status = rawStatus === "correct" ? "correct" : (rawStatus === "partial" ? "partial" : "wrong");
  const isCorrect = (status === "correct");
  const feedback = sanitizeGradedFeedback(j.feedback, kidAnswer, isCorrect, bookTitle);

  return jsonResponse({
    ok: true,
    status,
    isCorrect,
    correct: isCorrect,
    feedback,
    fluidEcho: feedback
  });
}

async function handleFreeVaultStatus(request, env, url) {
  const r2 = getR2(env);
  if (!r2) return jsonResponse({ ok: true, seeded: false, r2Bound: false });
  const world = String(url.searchParams.get("world") || "treehouse").replace(/[^a-z0-9_-]/gi, "");
  const kid1 = String(url.searchParams.get("kid1") || "boy_01").replace(/[^a-z0-9_-]/gi, "");
  const kid2 = String(url.searchParams.get("kid2") || "").replace(/[^a-z0-9_-]/gi, "");
  const sk = String(url.searchParams.get("sk") || "").replace(/[^a-z0-9_-]/gi, "");
  try {
    const keysToCheck = [
      `free-vault/worlds/${world}_angle1.jpg`,
      `free-vault/cutouts/${kid1}_pose1.png`
    ];
    if (kid2) keysToCheck.push(`free-vault/cutouts/${kid2}_pose1.png`);
    if (sk) keysToCheck.push(`free-vault/cutouts/${sk}_pose1.png`);
    const checks = await Promise.all(keysToCheck.map((k) => r2.head(k).catch(() => null)));
    const allPresent = checks.every((item) => Boolean(item));
    return jsonResponse({ ok: true, seeded: allPresent, r2Bound: true });
  } catch (_) {
    return jsonResponse({ ok: true, seeded: false, r2Bound: true });
  }
}

async function handleBookEval(request, env) {
  return handleCheckComprehension(request, env);
}

async function handleBookQa(request, env) {
  const body = await request.json().catch(() => ({}));
  const cap = await checkAndIncrementRateCap(env, request, body, "book_qa", 60, "daily");
  if (!cap.allowed || !getGeminiKey(env)) return jsonResponse({ ok: false }, 503);
  const orbName = String(body.orbName || "Orbie").trim().slice(0, 24) || "Orbie";
  const j = await callGeminiJson(
    env,
    `You are ${orbName} reading "${String(body.bookTitle || "a story")}" with ${String(body.kidName || "friend")} (age ${String(body.age || "8")}). Answer their spontaneous question about the story in 1-2 short, warm spoken sentences (zero markdown). Return JSON: { "answer": "..." }`,
    [{ text: `Current page: ${String(body.currentPageText || "").slice(0, 600)}\nStory so far: ${String(body.storySoFar || "").slice(0, 900)}\nChild asked: "${String(body.question || "").slice(0, 240)}"` }],
    0.4
  );
  return jsonResponse({ ok: Boolean(j && j.answer), answer: (j && j.answer) || "" });
}

async function handlePackEval(request, env) {
  const body = await request.json().catch(() => ({}));
  const cap = await checkAndIncrementRateCap(env, request, body, "pack_eval", 100, "daily");
  if (!cap.allowed || !getGeminiKey(env)) return jsonResponse({ ok: false }, 503);
  const orbName = String(body.orbName || "Orbie").trim().slice(0, 24) || "Orbie";
  const j = await callGeminiJson(
    env,
    `You are ${orbName} tutoring a child out loud in 1-2 short natural sentences (under 30 words, zero markdown, never say 'Spot on!'). If the child asks a spontaneous curiosity question (Why/How/What is...), set isFollowUp=true, correct=false, and answer their question warmly in fluidEcho. Otherwise if wrong on attempt 1, give a warm Socratic clue without spoiling the answer; if correct, affirm warmly. Return JSON: { "correct": boolean, "isFollowUp": boolean, "fluidEcho": "..." }`,
    [{ text: `Topic: ${String(body.packTitle || body.subject || "Learning")}\nQuestion: ${String(body.question || "")}\nExpected: ${JSON.stringify(body.expectedConcepts || body.expected || [])}\nChild said: "${String(body.kidAnswer || body.answer || "").slice(0, 220)}"` }],
    0.35
  );
  return jsonResponse({ ok: Boolean(j), correct: Boolean(j && j.correct), isFollowUp: Boolean(j && j.isFollowUp), fluidEcho: (j && j.fluidEcho) || "" });
}

async function handleCustomDeck(request, env) {
  const db = await ensureD1Schema(env);
  const url = new URL(request.url);
  if (request.method === "GET") {
    const code = String(url.searchParams.get("code") || "").trim().toUpperCase();
    if (!code) return jsonResponse({ ok: false, error: "Deck not found." }, 404);
    if (!db) {
      const kv = getKV(env);
      const kvDeck = kv ? await kv.get(`kd_custom_deck:${code}`, "json").catch(() => null) : null;
      if (!kvDeck) return jsonResponse({ ok: false, error: "Share code not found." }, 404);
      return jsonResponse({ ok: true, deck: kvDeck });
    }
    const row = await db.prepare("SELECT * FROM kidsdesk_custom_decks WHERE share_code = ?").bind(code).first().catch(() => null);
    if (!row || !row.deck_json) return jsonResponse({ ok: false, error: "Share code not found." }, 404);
    return jsonResponse({ ok: true, deck: JSON.parse(row.deck_json) });
  }
  const body = await request.json().catch(() => ({}));
  const code = String(body.code || ("COOP-" + Math.random().toString(36).slice(2, 7))).trim().toUpperCase();
  const deckObj = { title: String(body.title || "Co-op Custom Deck").slice(0, 80), questions: Array.isArray(body.questions) ? body.questions.slice(0, 150) : [] };
  if (db) {
    await db.prepare("INSERT OR REPLACE INTO kidsdesk_custom_decks (share_code, title, deck_json, updated_at) VALUES (?, ?, ?, ?)")
      .bind(code, deckObj.title, JSON.stringify(deckObj), Date.now()).run().catch(() => {});
  } else {
    const kv = getKV(env);
    if (kv) await kv.put(`kd_custom_deck:${code}`, JSON.stringify(deckObj)).catch(() => {});
  }
  return jsonResponse({ ok: true, code });
}

async function handleSpellingCustomWord(request, env) {
  const body = await request.json().catch(() => ({}));
  const word = String(body.word || "").trim().slice(0, 32);
  if (!word) return jsonResponse({ ok: false }, 400);
  const cap = await checkAndIncrementRateCap(env, request, body, "spelling_sentence", 40, "daily");
  if (!cap.allowed || !getGeminiKey(env)) {
    return jsonResponse({ ok: true, sentence: `Let's practice spelling the word ${word} together today.` });
  }
  const j = await callGeminiJson(
    env,
    `Write ONE short, cheerful, 100% kid-safe example sentence (8-14 words) using the target spelling word naturally in context. Return JSON: { "sentence": "..." }`,
    [{ text: `Target spelling word: ${word}` }],
    0.4
  );
  return jsonResponse({ ok: true, sentence: (j && j.sentence) || `Let's practice spelling the word ${word} together today.` });
}

async function handleLegacyGenerateIllustration(request, env) {
  const body = await request.json().catch(() => ({}));
  const cap = await checkAndIncrementRateCap(env, request, body, "legacy_illus", 10, "daily");
  if (!cap.allowed || !getGeminiKey(env)) return jsonResponse({ ok: false }, 503);
  const prompt = String(body.prompt || "").slice(0, 500);
  const img = await callGeminiMultimodalImage(env, "Warm hand-inked watercolor children's picture-book illustration, zero text: " + prompt, []);
  if (!img) return jsonResponse({ ok: false }, 503);
  return jsonResponse({ ok: true, imageUrl: `data:${img.mimeType};base64,${img.base64}` });
}

// ============================================================================
// MAIN CLOUDFLARE PAGES + WORKERS FETCH ROUTER
// ============================================================================
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    if (url.pathname === "/api/health" && request.method === "GET") {
      const k = getGeminiKey(env);
      return jsonResponse({
        ok: true,
        version: "v37",
        workerActive: true,
        hasGeminiKey: Boolean(k),
        keyHint: k ? (k.slice(0, 6) + "..." + k.slice(-3)) : "",
        hasD1: Boolean(getD1(env)),
        hasKV: Boolean(getKV(env)),
        hasR2: Boolean(getR2(env))
      });
    }
    if (url.pathname === "/sw.js" && request.method === "GET") {
      const swCode = [
        'const CACHE_NAME = "kidsdesk-pwa-v34-live";',
        'self.addEventListener("install", () => self.skipWaiting());',
        'self.addEventListener("activate", (e) => {',
        '  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.map((k) => k !== CACHE_NAME ? caches.delete(k) : Promise.resolve()))).then(() => self.clients.claim()));',
        '});',
        'self.addEventListener("fetch", (e) => {',
        '  if (e.request.method !== "GET") return;',
        '  const u = new URL(e.request.url);',
        '  if (u.pathname.startsWith("/api/")) return;',
        '  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));',
        '});'
      ].join("\n");
      return new Response(swCode, {
        status: 200,
        headers: corsHeaders({ "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-store" })
      });
    }
    if (url.pathname === "/api/config" && request.method === "GET") {
      return jsonResponse({ ok: true, doorsConfig: await loadKidsDeskDoorsConfig(env) });
    }
    if (url.pathname === "/api/track" && request.method === "POST") {
      return handleKidsDeskTrack(request, env, ctx);
    }
    if (url.pathname === "/api/redeem-gift" && request.method === "POST") {
      return handleKidsRedeemGift(request, env);
    }
    if (url.pathname === "/api/kids/log-wish" && request.method === "POST") {
      return handleLogKidWish(request, env);
    }

    // Voice Narration & Deterministic R2 Audio Cache
    if (url.pathname === "/api/free-tts" && request.method === "POST") {
      return handleFreeTTS(request, env, ctx);
    }
    if (url.pathname === "/api/tts" && request.method === "POST") {
      return handleElevenLabsOrCachedTTS(request, env, ctx);
    }

    // R2 Media Delivery
    if (url.pathname.startsWith("/api/kids/r2-media/") && request.method === "GET") {
      return handleR2MediaGet(request, env);
    }

    // Checkpoint 2: Strict Closed-Catalog Orbie Finder
    if (url.pathname === "/api/kids/find-catalog-story" && request.method === "POST") {
      return handleFindCatalogStory(request, env);
    }

    // Checkpoint 3: Character DNA, HeroAnchor, Paid Multimodal Job Queue, Art Switcher & Parent Gate
    if (url.pathname === "/api/kids/extract-character-dna" && request.method === "POST") {
      return handleExtractCharacterDNA(request, env);
    }
    if (url.pathname === "/api/kids/generate-hero-anchor" && request.method === "POST") {
      return handleGenerateHeroAnchor(request, env);
    }
    if (url.pathname === "/api/kids/paid-book-job" && (request.method === "POST" || request.method === "GET")) {
      return handlePaidBookJob(request, env, ctx);
    }
    if (url.pathname === "/api/kids/update-art-view" && request.method === "POST") {
      return handleUpdateArtView(request, env);
    }
    if (url.pathname === "/api/kids/save-painted-page" && request.method === "POST") {
      return handleSavePaintedPage(request, env);
    }
    if (url.pathname === "/api/kids/parent-unlock-request" && (request.method === "POST" || request.method === "GET")) {
      return handleParentUnlockRequest(request, env);
    }
    if (url.pathname === "/api/kids/checkout-book" && request.method === "POST") {
      return handleCheckoutBookSquare(request, env);
    }
    if (url.pathname === "/api/kids/checkout-verify" && request.method === "POST") {
      return handleCheckoutVerifySquare(request, env);
    }

    // Checkpoint 4: Free Story Script Cap & 4-Tab Admin Free Vault Seeder
    if (url.pathname === "/api/kids/free-story-script" && request.method === "POST") {
      return handleFreeStoryScript(request, env);
    }
    if (url.pathname === "/api/kids/option-c-turn" && request.method === "POST") {
      return handleOptionCTurn(request, env);
    }
    if (url.pathname === "/api/kids/admin/seed-free-vault" && request.method === "POST") {
      return handleAdminSeedFreeVault(request, env);
    }

    // Auth & Shared withYou Account Sync
    if (url.pathname.startsWith("/api/auth/") || url.pathname === "/api/account/sync") {
      return handleAuthRoutes(request, env, url.pathname);
    }

    // Single-Page Redraw Fix (1 free fix per paid book credit), Cloud My-Books Sync & Transparent R2 Cutout Upload
    if (url.pathname === "/api/kids/redraw-single-page" && request.method === "POST") {
      return handleRedrawSinglePage(request, env);
    }
    if (url.pathname === "/api/kids/my-books" && request.method === "GET") {
      return handleGetMyCloudBooks(request, env);
    }
    if (url.pathname === "/api/kids/admin/upload-transparent-cutout" && request.method === "POST") {
      return handleAdminUploadTransparentCutout(request, env);
    }

    // Build 61 Preserved Comprehension & Homeschool Pack AI Endpoints
    if (url.pathname === "/api/book-quiz" && request.method === "POST") return handleBookQuiz(request, env);
    if (url.pathname === "/api/kids/check-comprehension" && request.method === "POST") return handleCheckComprehension(request, env);
    if (url.pathname === "/api/kids/free-vault-status" && request.method === "GET") return handleFreeVaultStatus(request, env, url);
    if (url.pathname === "/api/book-eval" && request.method === "POST") return handleBookEval(request, env);
    if (url.pathname === "/api/book-qa" && request.method === "POST") return handleBookQa(request, env);
    if (url.pathname === "/api/pack-eval" && request.method === "POST") return handlePackEval(request, env);
    if (url.pathname === "/api/custom-deck" && (request.method === "GET" || request.method === "POST")) return handleCustomDeck(request, env);
    if (url.pathname === "/api/spelling-custom-word" && request.method === "POST") return handleSpellingCustomWord(request, env);
    if (url.pathname === "/api/kids/generate-illustration" && request.method === "POST") return handleLegacyGenerateIllustration(request, env);

    // Orbie AI Brain
    if ((url.pathname === "/api/kids/orbie-brain" || url.pathname === "/api/orbie-chat") && request.method === "POST") {
      return handleOrbieBrain(request, env);
    }

    // Static Cloudflare Pages Assets (/index.html, /books/*.json, /packs/*.json, /book-art/*.jpg, JS, CSS)
    if (env && env.ASSETS) {
      const assetRes = await env.ASSETS.fetch(request);
      if (url.pathname === "/" || url.pathname === "/index.html") {
        const hdrs = new Headers(assetRes.headers);
        hdrs.set("Cache-Control", "no-cache, must-revalidate");
        return new Response(assetRes.body, { status: assetRes.status, headers: hdrs });
      }
      return assetRes;
    }
    return new Response("Not Found", { status: 404, headers: corsHeaders() });
  }
};
