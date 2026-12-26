// === KIDSDESK | v15-COMPLETE-CONNECTED-AUDITED | DEC 16, 2026 ===
const KD_DR_DIRT_11_IDS = ["sleepy-strawberries", "standstill-squash", "drowning-taro-patch", "star-shaped-sickness", "brittle-bamboo", "stubborn-seed", "rainy-day-rust", "holiday-pine-patch", "blue-acre-blight", "twisting-twin-stalks", "leaf-rolling-thrips"];
const KD_EVERYTHING_CATALOG_IDS = ["bird-of-paradise", "nosy-rooster", "potato-and-tomato", "twisting-twin-stalks", "holiday-pine-patch", "rainy-day-rust", "sleepy-strawberries", "standstill-squash", "drowning-taro-patch", "star-shaped-sickness", "brittle-bamboo", "stubborn-seed", "blue-acre-blight", "leaf-rolling-thrips", "living-soil-seed", "great-tiller-tussle", "great-sprayer-showdown", "the-last-gardener"];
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
const ELEVENLABS_ENGLISH_FLASH_MODEL = "eleven_flash_v2";
const ELEVENLABS_ENGLISH_TURBO_MODEL = "eleven_turbo_v2";
const ELEVENLABS_TUNED_VOICE_SETTINGS = { stability: 0.50, similarity_boost: 0.80 };
const MASTER_CREATOR_EMAIL = "joshtheworstdad@gmail.com";
const MASTER_CREATOR_ALT_EMAIL = "joshthebestdad@gmail.com";
function isMasterCreatorEmail(em) {
  const clean = String(em || "").trim().toLowerCase();
  return clean === MASTER_CREATOR_EMAIL || clean === MASTER_CREATOR_ALT_EMAIL;
}

// Flexible Binding Resolvers (works out-of-the-box across kidsDesk & withYou bindings)
function getD1(env) { return (env && (env.KIDSDESK_DB || env.WITHYOU_DB || env.DB)) || null; }
function getR2(env) { return (env && (env.KIDSDESK_R2 || env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2)) || null; }
function getKV(env) { return (env && (env.MEET_JOSH_KV || env.KIDSDESK_KV || env.WITHYOU_KV || env.KV)) || null; }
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

function getElevenLabsKey(env) {
  if (!env || typeof env !== "object") return "";
  const direct = env.ELEVENLABS_API_KEY || env.XI_API_KEY || env.ELEVEN_API_KEY || env.ELEVENLABS_KEY;
  if (typeof direct === "string" && direct.trim()) return direct.trim();
  for (const k of Object.keys(env)) {
    const norm = String(k || "").trim().toUpperCase();
    const val = env[k];
    if (typeof val !== "string" || !val.trim()) continue;
    if (norm === "ELEVENLABS_API_KEY" || norm === "XI_API_KEY" || norm === "ELEVEN_API_KEY" || norm === "ELEVENLABS_KEY") {
      return val.trim();
    }
  }
  return "";
}

function getOpenAiKey(env) {
  if (!env || typeof env !== "object") return "";
  const direct = env.OPENAI_API_KEY || env.OPENAI_KEY;
  if (typeof direct === "string" && direct.trim()) return direct.trim();
  for (const k of Object.keys(env)) {
    const norm = String(k || "").trim().toUpperCase();
    const val = env[k];
    if (typeof val !== "string" || !val.trim()) continue;
    if (norm === "OPENAI_API_KEY" || norm === "OPENAI_KEY") return val.trim();
  }
  return "";
}

function corsHeaders(extra = {}) {
  return Object.assign({
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-KidsDesk-Email, X-Creator-Pin, X-R2-Key, X-R2-Encoding, X-Admin-Password"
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

// Zero-Plaintext Server-Side FNV-1a Kid-Safe Word Shield (matches kid-safe.js)
const KD_BAD_EXACT_H = new Set([35318560,114200763,114692382,120938107,127071247,259887262,336914794,393612970,477198310,565441057,601369519,629832879,846393306,905967144,931162246,935924835,1006861250,1037949861,1087657408,1110234139,1418208120,1524301857,1555842200,1666915128,1674552575,1698156692,1716878860,1764242560,1825958011,1827790677,1905087418,1931933751,1943570852,2063483987,2090526271,2113294878,2123226675,2150367198,2170560880,2200002029,2233071915,2275427973,2279733433,2281838293,2283036957,2285825857,2302528950,2307522440,2326647249,2350429947,2444789715,2447652168,2450813147,2460286864,2491417249,2505785029,2562532229,2602054512,2718368501,2758825305,2761596009,2773387833,2786418730,2824268595,2885938328,2907961273,2985822365,3017570559,3070944574,3104482549,3114006918,3130294067,3148373210,3166622297,3184963045,3302188873,3478407156,3510611045,3525777895,3567499394,3610473989,3634523446,3646700319,3656079069,3666295138,3685727517,3691556361,3758695880,3789793402,3866578250,3907494234,3931047319,3981844376,4137990222,4156838336,4173567898,4249104160,4250961641]);
const KD_ALLOW_H = new Set([9443301,57379021,64338276,75267428,249334498,278263110,291241145,300022785,303365353,326262884,356750488,362552098,443061475,572251184,600925081,620831206,714777353,798201864,967958004,1006037481,1042847193,1135768689,1149270866,1151164318,1183260654,1185602526,1210346835,1228841522,1245529025,1335831723,1337982687,1355602398,1359129774,1362933657,1391910105,1406973818,1427937943,1451114930,1482556819,1496872435,1508461632,1509931909,1538658136,1544569995,1566496302,1598624517,1610597623,1611098822,1615333603,1646046990,1648153180,1692522924,1766400707,1882039975,1905371212,1936877844,1951870143,1952023000,1968423677,2002176353,2015621088,2054000395,2066133050,2071622424,2279887479,2330123144,2340004237,2367874380,2390360794,2460798565,2464784077,2480491554,2481757990,2518895572,2556802313,2560431594,2562746230,2628574755,2652484074,2724300331,2731070344,2753264687,2777748945,2813576878,2830650686,2863084168,2872970239,2893541840,2975855089,2993663101,3041399728,3102473181,3126319221,3156543011,3210751535,3270784407,3395096245,3414482721,3437532244,3484767074,3501173708,3564168618,3589913811,3620438587,3624707248,3664073176,3719282755,3736060374,3749132497,3772712288,3823258362,3877744695,3897642455,3922446924,3943087151,3958886743,3995703702,4007438884,4031722721,4033682508,4060326187,4068581324,4130218563,4148286707,4238790658,1389654550,667699257,3293280143,3121485268,915004943,484989664,3210541578,2226353104]);
const KD_BAD_SUB_SETS = {
  4: new Set([2090526271,2824268595,3866578250]),
  5: new Set([2233071915,2444789715,3656079069]),
  6: new Set([2505785029,2758825305]),
  7: new Set([2460286864]),
  8: new Set([3403705867])
};

function kdFnv32(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function isServerDirtyToken(rawToken) {
  if (!rawToken) return false;
  const trimmed = String(rawToken).trim();
  if (/^[a-z]\*{2,}[a-z]?$/i.test(trimmed)) return true;
  let t = trimmed.toLowerCase();
  if (typeof t.normalize === "function") t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (/^[\d.,+\-*/=:%$]+$/.test(t) || /^\$?\d+(?:[.,]\d+)?[a-z]?$/i.test(t)) return false;
  if (/[a-z]/i.test(t) && /[0134578@$!*]/.test(t)) {
    t = t.replace(/0/g, "o").replace(/[1!]/g, "i").replace(/3/g, "e")
         .replace(/[4@]/g, "a").replace(/[5$]/g, "s").replace(/7/g, "t").replace(/8/g, "b");
  }
  const clean = t.replace(/[^a-z]/g, "");
  if (!clean) return false;
  const ch = kdFnv32(clean);
  if (KD_ALLOW_H.has(ch)) return false;
  const phonSkel = clean.replace(/ph/g, "f").replace(/que(?=$|s$)/g, "k").replace(/ck|cq|kk/g, "k").replace(/y/g, "i");
  const isSafeQueWord = /^(?:queue|queued|queues|unique|uniquely|antique|antiques|boutique|boutiques|technique|techniques|critique|critiques|opaque|plaque|plaques|mosque|mosques|torque|cheque|cheques|pique|piqued|applique|communique|mystique|physique|oblique|grotesque|picturesque|statuesque|arabesque|burlesque|bisque|risque|brusque|masque|basque|barbecue|fugue|fugues|fuel|fuels)$/.test(clean);
  if (!isSafeQueWord && /(?:fuque|phuck|phuk|fvck|fxck|fuk$|shyt|biatch|pussee)/.test(clean)) return true;
  if (!isSafeQueWord && /(?:fuk|shit|bich)$/.test(phonSkel) && !KD_ALLOW_H.has(kdFnv32(clean))) return true;
  const variants = [clean, clean.replace(/(.)\1{2,}/g, "$1"), clean.replace(/(.)\1{2,}/g, "$1$1")];
  for (const v of variants) {
    if (!v) continue;
    const vh = kdFnv32(v);
    if (KD_ALLOW_H.has(vh)) continue;
    if (KD_BAD_EXACT_H.has(vh)) return true;
    for (const L of [4, 5, 6, 7, 8]) {
      if (v.length < L) continue;
      const sSet = KD_BAD_SUB_SETS[L];
      for (let start = 0; start <= v.length - L; start++) {
        if (sSet.has(kdFnv32(v.slice(start, start + L)))) return true;
      }
    }
  }
  return false;
}

function safeCompanionOrbName(raw) {
  const s = String(raw || "Orbie").trim().slice(0, 24) || "Orbie";
  return hasServerKidSafeViolation(s) ? "Orbie" : s;
}
function safeChildDisplayName(raw, fallback = "Explorer") {
  const s = String(raw || fallback).trim().slice(0, 28) || fallback;
  return hasServerKidSafeViolation(s) ? fallback : s;
}

function hasServerKidSafeViolation(text) {
  if (!text || typeof text !== "string") return false;
  const baseText = text
    .replace(/\b(?:blue|great|coal|crested|long-tailed|marsh|willow|bearded)\s+tits\b/gi, "songbirds")
    .replace(/\bprick(?:s|ed|ing)?\s+(?:every|a|an|my|your|his|her|their|the)\s+(?:thumb|thumbs|finger|fingers|hand|hands|skin|ear|ears)\b/gi, "poke")
    .replace(/\bears\s+prick(?:ed)?\s+up\b/gi, "ears perked up");
  const collapsed = baseText.replace(/\b(?:[a-zA-Z][\s._\-]+){2,}[a-zA-Z]\b/g, (m) => m.replace(/[\s._\-]+/g, ""));
  const tokens = (baseText + " " + collapsed).split(/[\s,.;:!?()"'\/\\\u2013\u2014]+/).filter(Boolean);
  for (const tok of tokens) {
    if (isServerDirtyToken(tok)) return true;
  }
  return false;
}

// Universal TTS Normalizer: "Orbie" -> "Or-bee", "Orbie's" -> "Or-bee's"
function cleanSpeechInput(raw) {
  return String(raw || "")
    .replace(/\bcoordination\b/gi, "destination")
    .replace(/\bDr\.?\s+Dirt\b/gi, "Doctor Dirt")
    .replace(/\bOr[-\s]*bee[\u2019']s\b/gi, "Orby's")
    .replace(/\bOr[-\s]*bee\b/gi, "Orby")
    .replace(/\bOrbie[\u2019']s\b/gi, "Orby's")
    .replace(/\bOrbie\b/gi, "Orby")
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
      )`),
      db.prepare(`CREATE TABLE IF NOT EXISTS kidsdesk_kv_store (
        kv_key TEXT PRIMARY KEY,
        kv_val TEXT NOT NULL,
        expires_at INTEGER NOT NULL DEFAULT 0,
        updated_at INTEGER NOT NULL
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

// Zero-Fail-Open EdgeKV: Bound KV -> Bound D1 (kidsdesk_kv_store) -> Cloudflare caches.default + Isolate RAM Map
const MEM_KV_FALLBACK = new Map();

function getEdgeCacheObj() {
  try {
    return (typeof caches !== "undefined" && caches && caches.default) ? caches.default : null;
  } catch (_) {
    return null;
  }
}

function getEdgeKV(env) {
  const nativeKv = getKV(env);
  if (nativeKv) return nativeKv;

  return {
    async get(key, type = "text") {
      const k = String(key || "");
      const now = Date.now();
      const db = await ensureD1Schema(env);
      if (db) {
        try {
          const row = await db.prepare("SELECT kv_val, expires_at FROM kidsdesk_kv_store WHERE kv_key = ?").bind(k).first();
          if (row) {
            if (Number(row.expires_at || 0) > 0 && Number(row.expires_at) < now) {
              await db.prepare("DELETE FROM kidsdesk_kv_store WHERE kv_key = ?").bind(k).run().catch(() => {});
              return null;
            }
            return type === "json" ? JSON.parse(row.kv_val) : String(row.kv_val);
          }
        } catch (_) {}
      }
      const memHit = MEM_KV_FALLBACK.get(k);
      if (memHit) {
        if (memHit.exp > 0 && memHit.exp < now) {
          MEM_KV_FALLBACK.delete(k);
        } else {
          return type === "json" ? JSON.parse(memHit.val) : memHit.val;
        }
      }
      const edgeCache = getEdgeCacheObj();
      if (edgeCache) {
        try {
          const cReq = new Request("https://edge-kv.kidsdesk.internal/" + encodeURIComponent(k), { method: "GET" });
          const cHit = await edgeCache.match(cReq);
          if (cHit && cHit.ok) {
            const raw = await cHit.text();
            MEM_KV_FALLBACK.set(k, { val: raw, exp: now + 300000 });
            return type === "json" ? JSON.parse(raw) : raw;
          }
        } catch (_) {}
      }
      return null;
    },
    async put(key, value, opts = {}) {
      const k = String(key || "");
      const raw = typeof value === "string" ? value : JSON.stringify(value);
      const ttlSec = Math.max(0, Number((opts && opts.expirationTtl) || 0));
      const now = Date.now();
      const expAt = ttlSec > 0 ? (now + ttlSec * 1000) : 0;
      MEM_KV_FALLBACK.set(k, { val: raw, exp: expAt });
      if (MEM_KV_FALLBACK.size > 4000) {
        const firstKey = MEM_KV_FALLBACK.keys().next().value;
        if (firstKey !== undefined) MEM_KV_FALLBACK.delete(firstKey);
      }
      const db = await ensureD1Schema(env);
      if (db) {
        try {
          await db.prepare(
            "INSERT OR REPLACE INTO kidsdesk_kv_store (kv_key, kv_val, expires_at, updated_at) VALUES (?, ?, ?, ?)"
          ).bind(k, raw, expAt, now).run();
        } catch (_) {}
      }
      const edgeCache = getEdgeCacheObj();
      if (edgeCache) {
        try {
          const cReq = new Request("https://edge-kv.kidsdesk.internal/" + encodeURIComponent(k), { method: "GET" });
          const maxAge = ttlSec > 0 ? ttlSec : 2592000;
          await edgeCache.put(cReq, new Response(raw, {
            status: 200,
            headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": `public, max-age=${maxAge}` }
          }));
        } catch (_) {}
      }
    },
    async delete(key) {
      const k = String(key || "");
      MEM_KV_FALLBACK.delete(k);
      const db = await ensureD1Schema(env);
      if (db) {
        await db.prepare("DELETE FROM kidsdesk_kv_store WHERE kv_key = ?").bind(k).run().catch(() => {});
      }
      const edgeCache = getEdgeCacheObj();
      if (edgeCache) {
        const cReq = new Request("https://edge-kv.kidsdesk.internal/" + encodeURIComponent(k), { method: "GET" });
        await edgeCache.delete(cReq).catch(() => {});
      }
    }
  };
}

async function bumpKidsDeskHqMetrics(env, delta = {}) {
  const kv = getEdgeKV(env);
  try {
    const dayKey = `hq:metrics:${new Date().toISOString().slice(0, 10)}`;
    const monKey = `hq:metrics:${new Date().toISOString().slice(0, 7)}`;
    for (const k of [dayKey, monKey]) {
      const cur = (await kv.get(k, "json").catch(() => null)) || {
        revenue: 0, adSpend: 0, elevenLabsChars: 0, geminiCalls: 0, geminiTextCalls: 0, geminiImageCalls: 0, hereCalls: 0,
        guestVisits: 0, cachedPlays: 0, livePaidPlays: 0, tabs: {}, refs: {}
      };
      if (delta.revenue) cur.revenue = Number((Number(cur.revenue || 0) + Number(delta.revenue)).toFixed(2));
      if (delta.elevenLabsChars) cur.elevenLabsChars = Number(cur.elevenLabsChars || 0) + Number(delta.elevenLabsChars);
      if (delta.geminiCalls) cur.geminiCalls = Number(cur.geminiCalls || 0) + Number(delta.geminiCalls);
      if (delta.geminiTextCalls) cur.geminiTextCalls = Number(cur.geminiTextCalls || 0) + Number(delta.geminiTextCalls);
      if (delta.geminiImageCalls) cur.geminiImageCalls = Number(cur.geminiImageCalls || 0) + Number(delta.geminiImageCalls);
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
      await kv.put(k, JSON.stringify(cur), { expirationTtl: 86400 * 40 });
    }
  } catch (_) {}
}

async function isKidsDeskWalletGuardTripped(env) {
  const kv = getEdgeKV(env);
  try {
    const wg = (await kv.get("global:hq_wallet_guard", "json").catch(() => null)) || {};
    if (wg.manualTrip) return true;
    if (wg.enabled === false) return false;
    const capUsd = Number(wg.dailyCapUsd != null ? wg.dailyCapUsd : 8.0);
    const dayKey = `hq:metrics:${new Date().toISOString().slice(0, 10)}`;
    const m = (await kv.get(dayKey, "json").catch(() => null)) || {};
    const imgCalls = Number(m.geminiImageCalls || 0);
    const txtCalls = Number(m.geminiTextCalls != null ? m.geminiTextCalls : Math.max(0, Number(m.geminiCalls || 0) - imgCalls));
    const estUsd =
      (Number(m.elevenLabsChars || 0) * 0.00002) +
      (imgCalls * 0.040) +
      (txtCalls * 0.0012) +
      (Math.max(0, Number(m.hereCalls || 0) - 8000) * 0.0005);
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
    const db = await ensureD1Schema(env);
    if (db) {
      const d1Row = await db.prepare("SELECT profile_json FROM kidsdesk_accounts WHERE email = ?").bind(email).first().catch(() => null);
      if (d1Row) {
        const d1Prof = d1Row.profile_json ? JSON.parse(d1Row.profile_json) : {};
        applyKidsDeskGiftOrBundleToProfile(d1Prof, pass.bookId, 1);
        if (Number(pass.creditsGranted || 0) > 0) {
          const nextCr = Number(d1Prof.voiceCredits != null ? d1Prof.voiceCredits : (d1Prof.minutesBalance || 0)) + Number(pass.creditsGranted);
          d1Prof.voiceCredits = nextCr;
          d1Prof.minutesBalance = nextCr;
          d1Prof.hasAdminMinutes = true;
        }
        await db.prepare("UPDATE kidsdesk_accounts SET profile_json = ?, updated_at = ? WHERE email = ?")
          .bind(JSON.stringify(d1Prof), Date.now(), email).run().catch(() => {});
      }
    }
    const uRec = await kv.get(`user:${email}`, "json").catch(() => null);
    if (uRec) {
      uRec.profile = uRec.profile || {};
      applyKidsDeskGiftOrBundleToProfile(uRec.profile, pass.bookId, 1);
      if (Number(pass.creditsGranted || 0) > 0) {
        const nextKvCr = Number(uRec.profile.minutesBalance != null ? uRec.profile.minutesBalance : (uRec.profile.voiceCredits || 0)) + Number(pass.creditsGranted);
        uRec.profile.minutesBalance = nextKvCr;
        uRec.profile.voiceCredits = nextKvCr;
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
const PROMO_V42_SHA256 = "bef318761087750edd3e4d6fc028b515ef623e3d816cc34fbceb38f1f9001388";
const LIGHT_CLASSROOM_ACTIONS = new Set([
  "kids_stt", "pack_eval", "check_comprehension", "book_quiz", "book_qa",
  "spelling_sentence", "orbie_brain", "find_catalog_story", "kid_wish_log"
]);

async function fetchUpstreamWithYouProfile(tok, env) {
  if (!tok || (env && env.DISABLE_UPSTREAM_AUTH_FETCH)) return null;
  const ctrl = new AbortController();
  const tId = setTimeout(() => { try { ctrl.abort(); } catch (_) {} }, 8000);
  try {
    const upRes = await fetch("https://alongwithyou.app/api/account/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${tok}` },
      body: JSON.stringify({ clientSyncedAt: Date.now() }),
      signal: ctrl.signal
    });
    clearTimeout(tId);
    if (!upRes || !upRes.ok) return null;
    const upData = await upRes.json().catch(() => null);
    if (!upData || upData.ok === false) return null;
    const upUser = (upData && upData.user && typeof upData.user === "object") ? upData.user : {};
    const upFlags = (upData && upData.userFlags && typeof upData.userFlags === "object") ? upData.userFlags : {};
    const upProf = (upData && (upData.serverProfile || upData.profile) && typeof (upData.serverProfile || upData.profile) === "object")
      ? (upData.serverProfile || upData.profile)
      : null;
    if (!upProf && !upUser.email) return null;
    const prof = upProf || {};
    const bal = typeof prof.minutesBalance === "number"
      ? Math.max(0, Math.floor(prof.minutesBalance))
      : (typeof prof.voiceCredits === "number" ? Math.max(0, Math.floor(prof.voiceCredits)) : null);
    const kde = (prof.kidsDeskEntitlements && typeof prof.kidsDeskEntitlements === "object") ? prof.kidsDeskEntitlements : {};
    const passesT1 = Math.max(0, Math.floor(Number(prof.kidsBookPasses != null ? prof.kidsBookPasses : (kde.prepaidBookPassesT1 || 0))));
    const passesT2 = Math.max(0, Math.floor(Number(prof.kidsTwinColoringPasses != null ? prof.kidsTwinColoringPasses : (kde.prepaidBookPassesT2 || 0))));
    return {
      upData,
      upUser,
      upFlags,
      upProf: prof,
      balance: bal,
      passesT1,
      passesT2
    };
  } catch (_) {
    clearTimeout(tId);
    return null;
  }
}

async function pushUpstreamWithYouProfilePatch(tok, patchObj, env) {
  if (!tok || !patchObj || (env && env.DISABLE_UPSTREAM_AUTH_FETCH)) return false;
  const ctrl = new AbortController();
  const tId = setTimeout(() => { try { ctrl.abort(); } catch (_) {} }, 5000);
  try {
    const res = await fetch("https://alongwithyou.app/api/account/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${tok}` },
      body: JSON.stringify({ clientSyncedAt: Date.now(), profile: patchObj }),
      signal: ctrl.signal
    });
    clearTimeout(tId);
    return Boolean(res && res.ok);
  } catch (_) {
    clearTimeout(tId);
    return false;
  }
}

async function resolveVerifiedAccount(request, body, env) {
  const simulateCustomer = Boolean(body && body.simulateCustomerView);
  const tok = String((body && body.token) || (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "")).trim();
  const rawHintEmail = String(
    (body && (body.email || (body.user && body.user.email))) ||
    request.headers.get("X-KidsDesk-Email") ||
    ""
  ).trim().toLowerCase();
  const hintEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawHintEmail) ? rawHintEmail : "";

  if (body && body.adminPassword && env && env.ADMIN_PASSWORD && String(env.ADMIN_PASSWORD).trim() && body.adminPassword === env.ADMIN_PASSWORD) {
    return { email: MASTER_CREATOR_EMAIL, isCreator: !simulateCustomer, isRawAdmin: true, source: "admin_pw" };
  }
  if (!tok) return { email: "", isCreator: false, source: "none" };

  const kv = getEdgeKV(env);
  const db = await ensureD1Schema(env);

  if (db) {
    let row = await db.prepare("SELECT email, profile_json, is_admin, is_vip FROM kidsdesk_accounts WHERE token = ?").bind(tok).first().catch(() => null);
    if (!row && kv) {
      const sRaw = await kv.get(`session:${tok}`).catch(() => null);
      if (sRaw) {
        try {
          const sObj = JSON.parse(sRaw);
          const sEm = String((sObj && sObj.email) || "").trim().toLowerCase();
          if (sEm) {
            row = await db.prepare("SELECT email, profile_json, is_admin, is_vip FROM kidsdesk_accounts WHERE email = ?").bind(sEm).first().catch(() => null);
          }
        } catch (_se) {}
      }
    }
    if (row && row.email) {
      const em = String(row.email).trim().toLowerCase();
      const rawAdmin = isMasterCreatorEmail(em) || Boolean(row.is_admin);
      return { email: em, isCreator: !simulateCustomer && rawAdmin, isRawAdmin: rawAdmin, source: "d1", d1Row: row, token: tok };
    }
  }

  try {
    const sessRaw = (await kv.get(`session:${tok}`)) || (await kv.get(`auth_token:${tok}`));
    if (sessRaw) {
      const sess = typeof sessRaw === "string" ? JSON.parse(sessRaw) : sessRaw;
      if (sess && sess.email) {
        const em = String(sess.email).trim().toLowerCase();
        const rawAdmin = isMasterCreatorEmail(em) || Boolean(sess.user && sess.user.isAdmin);
        const d1ByEmail = db ? await db.prepare("SELECT email, profile_json, is_admin, is_vip FROM kidsdesk_accounts WHERE email = ?").bind(em).first().catch(() => null) : null;
        return { email: em, isCreator: !simulateCustomer && rawAdmin, isRawAdmin: rawAdmin, source: "kv_session", d1Row: d1ByEmail, token: tok };
      }
    }
  } catch (_) {}

  try {
    const cachedUp = await kv.get(`wy_sess_cache:${tok}`, "json").catch(() => null);
    if (cachedUp && cachedUp.email) {
      const em = (cachedUp.email === "member@alongwithyou.app" && hintEmail) ? hintEmail : String(cachedUp.email).trim().toLowerCase();
      const rawAdmin = isMasterCreatorEmail(em) || Boolean(cachedUp.isAdmin);
      const d1ByEmail = db ? await db.prepare("SELECT email, profile_json, is_admin, is_vip FROM kidsdesk_accounts WHERE email = ?").bind(em).first().catch(() => null) : null;
      return {
        email: em,
        isCreator: !simulateCustomer && rawAdmin,
        isRawAdmin: rawAdmin,
        source: "upstream_cached",
        upstreamBalance: cachedUp.upstreamBalance,
        upstreamPassesT1: cachedUp.upstreamPassesT1,
        upstreamPassesT2: cachedUp.upstreamPassesT2,
        d1Row: d1ByEmail,
        token: tok
      };
    }
  } catch (_) {}

  const upLive = await fetchUpstreamWithYouProfile(tok, env);
  if (upLive) {
    const em = String(
      upLive.upUser.email ||
      upLive.upProf.email ||
      (upLive.upProf.user && upLive.upProf.user.email) ||
      hintEmail ||
      "member@alongwithyou.app"
    ).trim().toLowerCase();
    const rawAdmin = isMasterCreatorEmail(em) || Boolean(upLive.upUser.isAdmin || upLive.upFlags.isAdmin);
    await kv.put(`wy_sess_cache:${tok}`, JSON.stringify({
      email: em,
      isAdmin: rawAdmin,
      upstreamBalance: upLive.balance,
      upstreamPassesT1: upLive.passesT1,
      upstreamPassesT2: upLive.passesT2
    }), { expirationTtl: 300 }).catch(() => {});
    if (em && em !== "member@alongwithyou.app") {
      await kv.put(`session:${tok}`, JSON.stringify({
        email: em,
        user: { email: em, name: upLive.upUser.name || upLive.upProf.name || "Parent", isAdmin: rawAdmin, isVip: Boolean(rawAdmin || upLive.upFlags.isVip) }
      }), { expirationTtl: 60 * 60 * 24 * 30 }).catch(() => {});
    }
    const d1ByEmail = (db && em) ? await db.prepare("SELECT email, profile_json, is_admin, is_vip FROM kidsdesk_accounts WHERE email = ?").bind(em).first().catch(() => null) : null;
    return {
      email: em,
      isCreator: !simulateCustomer && rawAdmin,
      isRawAdmin: rawAdmin,
      source: "upstream_live",
      upstreamBalance: upLive.balance,
      upstreamPassesT1: upLive.passesT1,
      upstreamPassesT2: upLive.passesT2,
      upstreamProfile: upLive.upProf,
      d1Row: d1ByEmail,
      token: tok
    };
  }

  return { email: "", isCreator: false, source: "unverified" };
}

async function resolveVerifiedEmail(request, body, env) {
  const acc = await resolveVerifiedAccount(request, body, env);
  return acc.email || "";
}

function getClientIp(request) {
  return request.headers.get("CF-Connecting-IP") || request.headers.get("X-Forwarded-For") || "local-ip";
}

async function isPromoCodeValid(rawCode, env) {
  const clean = String(rawCode || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!clean) return false;
  if (env && env.PROMO_CODE_WORD) {
    const envClean = String(env.PROMO_CODE_WORD).trim().toLowerCase().replace(/[^a-z0-9]/g, "");
    if (envClean && clean === envClean) return true;
  }
  const digest = await sha256Hex(`kd_promo_v42:${clean}`);
  return digest === PROMO_V42_SHA256;
}

function getSpendTokenSecret(env) {
  const s = (env && (env.SPEND_TOKEN_SECRET || env.ADMIN_PASSWORD || getGeminiKey(env))) || "";
  return `kd_spend_hmac_v42:${s || "local_edge_secret_v42"}`;
}

function toBase64UrlStr(str) {
  return btoa(unescape(encodeURIComponent(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64UrlStr(b64u) {
  let s = String(b64u || "").replace(/-/g, "+").replace(/_/g, "/");
  while (s.length % 4) s += "=";
  return decodeURIComponent(escape(atob(s)));
}

async function hmacSha256Hex(secretStr, messageStr) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secretStr),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(messageStr));
  return Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, "0")).join("");
}

async function mintSpendPassToken(env, claims) {
  const rand = new Uint8Array(10);
  crypto.getRandomValues(rand);
  const jti = "sp_" + Date.now().toString(36) + "_" + Array.from(rand).map(b => b.toString(16).padStart(2, "0")).join("");
  const payloadObj = Object.assign({
    v: 42,
    jti,
    iat: Date.now(),
    exp: Date.now() + 86400 * 1000
  }, claims || {});
  const pB64 = toBase64UrlStr(JSON.stringify(payloadObj));
  const sigHex = await hmacSha256Hex(getSpendTokenSecret(env), pB64);
  return `kdsp1.${pB64}.${sigHex}`;
}

async function verifySpendPassToken(env, rawToken, expectedKinds = null) {
  const tok = String(rawToken || "").trim();
  if (!tok.startsWith("kdsp1.")) return { valid: false, error: "Payment authorization required." };
  const parts = tok.split(".");
  if (parts.length !== 3) return { valid: false, error: "Invalid spend pass token." };
  const expectedSig = await hmacSha256Hex(getSpendTokenSecret(env), parts[1]);
  if (expectedSig !== parts[2]) return { valid: false, error: "Invalid or forged spend authorization." };
  let claims = null;
  try {
    claims = JSON.parse(fromBase64UrlStr(parts[1]));
  } catch (_) {
    return { valid: false, error: "Malformed spend token." };
  }
  if (!claims || !claims.jti || Number(claims.exp || 0) < Date.now()) {
    return { valid: false, error: "Spend authorization expired — please reopen Book Maker." };
  }
  if (Array.isArray(expectedKinds) && expectedKinds.indexOf(claims.kind) === -1) {
    return { valid: false, error: "Spend token kind mismatch." };
  }
  const kv = getEdgeKV(env);
  const revoked = await kv.get(`kd_sp_revoked:${claims.jti}`).catch(() => null);
  if (revoked) {
    return { valid: false, error: "This spend pass was already refunded or cancelled." };
  }
  return { valid: true, claims };
}

async function checkAndIncrementRateCap(env, request, body, actionName, maxAllowed, windowScope = "daily") {
  const acc = await resolveVerifiedAccount(request, body, env);
  const email = acc.email;
  if (acc.isCreator) {
    return { allowed: true, bypass: true, email: MASTER_CREATOR_EMAIL };
  }

  const ip = getClientIp(request);
  const actor = email || `ip_${ip}`;
  const todayStr = new Date().toISOString().slice(0, 10);
  const dayKey = windowScope === "lifetime_trial" ? "trial_all" : todayStr;
  const bucketKey = `rl:${actionName}:${actor}:${dayKey}`;
  const globalKey = `rl:global_24h:${actor}:${todayStr}`;
  const countTowardHeavyGlobal = !LIGHT_CLASSROOM_ACTIONS.has(actionName);

  const db = await ensureD1Schema(env);
  if (db) {
    try {
      if (countTowardHeavyGlobal) {
        const gRow = await db.prepare("SELECT count FROM kidsdesk_rate_limits WHERE bucket_key = ?").bind(globalKey).first();
        if (gRow && Number(gRow.count) >= 140) {
          return { allowed: false, reason: "Daily 24-hour safety circuit breaker reached. Please try again tomorrow.", email };
        }
      }
      const row = await db.prepare("SELECT count FROM kidsdesk_rate_limits WHERE bucket_key = ?").bind(bucketKey).first();
      const cur = row ? Number(row.count) : 0;
      if (cur >= maxAllowed) {
        return { allowed: false, count: cur, maxAllowed, reason: `Daily limit of ${maxAllowed} reached for ${actionName}.`, email };
      }
      const now = Date.now();
      const stmts = [
        db.prepare(`INSERT INTO kidsdesk_rate_limits (bucket_key, count, window_date, updated_at) VALUES (?, 1, ?, ?)
          ON CONFLICT(bucket_key) DO UPDATE SET count = count + 1, updated_at = excluded.updated_at`).bind(bucketKey, dayKey, now)
      ];
      if (countTowardHeavyGlobal) {
        stmts.push(
          db.prepare(`INSERT INTO kidsdesk_rate_limits (bucket_key, count, window_date, updated_at) VALUES (?, 1, ?, ?)
            ON CONFLICT(bucket_key) DO UPDATE SET count = count + 1, updated_at = excluded.updated_at`).bind(globalKey, todayStr, now)
        );
      }
      await db.batch(stmts);
      return { allowed: true, count: cur + 1, email };
    } catch (_) {}
  }

  // Guaranteed EdgeKV fallback (bound KV -> D1 kv_store -> caches.default + MEM_KV_FALLBACK): NEVER fails open!
  const kv = getEdgeKV(env);
  if (countTowardHeavyGlobal) {
    const gCur = Number((await kv.get(globalKey)) || "0");
    if (gCur >= 140) {
      return { allowed: false, reason: "Daily 24-hour safety circuit breaker reached. Please try again tomorrow.", email };
    }
    await kv.put(globalKey, String(gCur + 1), { expirationTtl: 86400 });
  }
  const cur = Number((await kv.get(bucketKey)) || "0");
  if (cur >= maxAllowed) {
    return { allowed: false, count: cur, maxAllowed, reason: `Daily limit of ${maxAllowed} reached.`, email };
  }
  await kv.put(bucketKey, String(cur + 1), { expirationTtl: windowScope === "lifetime_trial" ? 2592000 : 86400 });
  return { allowed: true, count: cur + 1, email };
}

async function handleAuthorizeSpend(request, env) {
  const body = await request.json().catch(() => ({}));
  const action = String(body.action || "book_unlock").trim();
  let method = String(body.method || "voice_credits").trim();
  const explicitSpendMethod = Boolean(body.explicitSpendMethod);
  const tier = body.tier === "tier2_699" ? "tier2_699" : "tier1_499";
  const acc = await resolveVerifiedAccount(request, body, env);
  const kv = getEdgeKV(env);
  const db = await ensureD1Schema(env);

  if (method === "creator_bypass" && !acc.isCreator && body.fallbackMethod) {
    method = String(body.fallbackMethod).trim();
  }

  // 1. Creator bypass (only when Creator requested bypass or didn't explicitly ask to test a Pass / Voice Credits!)
  if (acc.isCreator && action !== "promo_verify" && (method === "creator_bypass" || !explicitSpendMethod)) {
    const kind = action === "char_change" ? "char_change" : (action === "page_redraw" ? "page_redraw" : (action === "sibling_create" ? "sibling_create" : (action === "sibling_reuse" ? "sibling_reuse" : "book_session")));
    const spendPassToken = await mintSpendPassToken(env, {
      kind,
      tier,
      method: "creator_bypass",
      email: acc.email || MASTER_CREATOR_EMAIL,
      creditsCharged: 0
    });
    return jsonResponse({ ok: true, spendPassToken, chargedCredits: 0, serverDeducted: false });
  }

  // 2. Promo verification / promo spend (SHA-256 verified, daily rate-capped, NEVER plaintext!)
  if (action === "promo_verify" || method === "promo_code") {
    let promoOk = false;
    let promoPassToken = String(body.promoPassToken || "").trim();
    if (promoPassToken) {
      const vPromo = await verifySpendPassToken(env, promoPassToken, ["promo_pass", "book_session"]);
      if (vPromo.valid && vPromo.claims && vPromo.claims.method === "promo_code") {
        promoOk = true;
      }
    }
    if (!promoOk && body.promoCode) {
      promoOk = await isPromoCodeValid(body.promoCode, env);
      if (promoOk) {
        promoPassToken = await mintSpendPassToken(env, {
          kind: "promo_pass",
          method: "promo_code",
          creditsCharged: 0,
          exp: Date.now() + 7 * 86400 * 1000
        });
      }
    }
    if (!promoOk) {
      return jsonResponse({ ok: false, error: "Code not recognized — check spelling or unlock with your Book Pass or Voice Credits." }, 403);
    }
    if (action === "promo_verify") {
      return jsonResponse({ ok: true, promoValid: true, promoPassToken });
    }

    const promoBucket = action === "book_unlock" ? "promo_book_unlock_daily" : "promo_art_adjust_daily";
    const promoMax = action === "book_unlock" ? 25 : 50;
    const pCap = await checkAndIncrementRateCap(env, request, body, promoBucket, promoMax, "daily");
    if (!pCap.allowed) {
      return jsonResponse({ ok: false, error: `Daily Free Pass safety limit (${promoMax}/day) reached. Please try again tomorrow!` }, 429);
    }
    const kind = action === "char_change" ? "char_change" : (action === "page_redraw" ? "page_redraw" : (action === "sibling_create" ? "sibling_create" : (action === "sibling_reuse" ? "sibling_reuse" : "book_session")));
    const spendPassToken = await mintSpendPassToken(env, {
      kind,
      tier,
      method: "promo_code",
      email: acc.email || "promo_guest",
      creditsCharged: 0,
      maxUnits: tier === "tier2_699" ? 20 : 12,
      exp: Date.now() + (kind === "book_session" ? 86400 * 1000 : 3600 * 1000)
    });
    return jsonResponse({ ok: true, spendPassToken, promoPassToken, chargedCredits: 0, serverDeducted: false });
  }

  // 3. Prepaid Square / Gift Book Pass unlock
  if (action === "book_unlock" && method === "prepaid_pass") {
    const passCap = await checkAndIncrementRateCap(env, request, body, "prepaid_pass_book_daily", 24, "daily");
    if (!passCap.allowed) return jsonResponse({ ok: false, error: passCap.reason }, 429);

    let serverPassDeducted = false;
    let deductedPassTier = "";
    let nextPassesT1 = undefined;
    let nextPassesT2 = undefined;
    if (acc.email) {
      if (db && acc.d1Row) {
        const prof = acc.d1Row.profile_json ? JSON.parse(acc.d1Row.profile_json) : {};
        const t2 = Math.max(0, Number(prof.kidsTwinColoringPasses || (prof.kidsDeskEntitlements && prof.kidsDeskEntitlements.prepaidBookPassesT2) || 0));
        const t1 = Math.max(0, Number(prof.kidsBookPasses || (prof.kidsDeskEntitlements && prof.kidsDeskEntitlements.prepaidBookPassesT1) || 0));
        if (tier === "tier2_699" && t2 > 0) {
          nextPassesT2 = t2 - 1;
          nextPassesT1 = t1;
          prof.kidsTwinColoringPasses = nextPassesT2;
          if (prof.kidsDeskEntitlements) prof.kidsDeskEntitlements.prepaidBookPassesT2 = nextPassesT2;
          serverPassDeducted = true;
        } else if (tier !== "tier2_699" && (t1 > 0 || t2 > 0)) {
          if (t1 > 0) {
            nextPassesT1 = t1 - 1;
            nextPassesT2 = t2;
            prof.kidsBookPasses = nextPassesT1;
            if (prof.kidsDeskEntitlements) prof.kidsDeskEntitlements.prepaidBookPassesT1 = nextPassesT1;
          } else {
            nextPassesT1 = t1;
            nextPassesT2 = t2 - 1;
            prof.kidsTwinColoringPasses = nextPassesT2;
            if (prof.kidsDeskEntitlements) prof.kidsDeskEntitlements.prepaidBookPassesT2 = nextPassesT2;
          }
          serverPassDeducted = true;
        }
        if (serverPassDeducted) {
          await db.prepare("UPDATE kidsdesk_accounts SET profile_json = ?, updated_at = ? WHERE email = ?")
            .bind(JSON.stringify(prof), Date.now(), acc.email).run().catch(() => {});
        }
      }
      const uRec = await kv.get(`user:${acc.email}`, "json").catch(() => null);
      if (uRec && uRec.profile) {
        const t2 = Math.max(0, Number(uRec.profile.kidsTwinColoringPasses || 0));
        const t1 = Math.max(0, Number(uRec.profile.kidsBookPasses || 0));
        if (tier === "tier2_699" && t2 > 0) {
          uRec.profile.kidsTwinColoringPasses = t2 - 1;
          nextPassesT2 = t2 - 1;
          serverPassDeducted = true;
        } else if (tier !== "tier2_699" && (t1 > 0 || t2 > 0)) {
          if (t1 > 0) { uRec.profile.kidsBookPasses = t1 - 1; nextPassesT1 = t1 - 1; }
          else { uRec.profile.kidsTwinColoringPasses = t2 - 1; nextPassesT2 = t2 - 1; }
          serverPassDeducted = true;
        }
        if (serverPassDeducted) {
          uRec.updatedAt = Date.now();
          await kv.put(`user:${acc.email}`, JSON.stringify(uRec));
        }
      }
      if (!serverPassDeducted && acc.token && !acc.token.startsWith("kdtok_")) {
        const upLive = acc.upstreamProfile ? { passesT1: acc.upstreamPassesT1 || 0, passesT2: acc.upstreamPassesT2 || 0 } : await fetchUpstreamWithYouProfile(acc.token, env);
        if (upLive) {
          const t1 = Math.max(0, Number(upLive.passesT1 || 0));
          const t2 = Math.max(0, Number(upLive.passesT2 || 0));
          const patch = {};
          if (tier === "tier2_699" && t2 > 0) {
            patch.kidsTwinColoringPasses = t2 - 1;
            nextPassesT2 = t2 - 1;
            serverPassDeducted = true;
          } else if (tier !== "tier2_699" && (t1 > 0 || t2 > 0)) {
            if (t1 > 0) { patch.kidsBookPasses = t1 - 1; nextPassesT1 = t1 - 1; }
            else { patch.kidsTwinColoringPasses = t2 - 1; nextPassesT2 = t2 - 1; }
            serverPassDeducted = true;
          }
          if (serverPassDeducted) {
            await pushUpstreamWithYouProfilePatch(acc.token, patch, env);
            await kv.delete(`wy_sess_cache:${acc.token}`).catch(() => {});
          }
        }
      }
    }

    // Guest pass holder verification: consume 1 verified Square guest_order: or guest_gift: ticket from EdgeKV!
    const rawClaimTicket = String(body.claimTicket || "").trim();
    if (!serverPassDeducted && rawClaimTicket) {
      if (rawClaimTicket.startsWith("go_")) {
        const gOrd = await kv.get(`guest_order:${rawClaimTicket}`, "json").catch(() => null);
        if (gOrd && Array.isArray(gOrd.items)) {
          const idxT2 = gOrd.items.findIndex(it => it && it.id === "kids-twin-coloring-pass" && Number(it.qty || 0) > 0);
          const idxT1 = gOrd.items.findIndex(it => it && it.id === "kids-book-pass" && Number(it.qty || 0) > 0);
          const pickIdx = (tier === "tier2_699") ? idxT2 : (idxT1 !== -1 ? idxT1 : idxT2);
          if (pickIdx !== -1) {
            deductedPassTier = gOrd.items[pickIdx].id === "kids-twin-coloring-pass" ? "tier2_699" : "tier1_499";
            gOrd.items[pickIdx].qty = Math.max(0, Number(gOrd.items[pickIdx].qty || 1) - 1);
            await kv.put(`guest_order:${rawClaimTicket}`, JSON.stringify(gOrd), { expirationTtl: 60 * 60 * 24 * 90 });
            serverPassDeducted = true;
          }
        }
      } else if (rawClaimTicket.startsWith("gt_")) {
        const gGift = await kv.get(`guest_gift:${rawClaimTicket}`, "json").catch(() => null);
        if (gGift && !gGift.consumedForBook) {
          const gBid = String(gGift.bookId || "").trim();
          const grantsT2 = gBid === "kids-twin-coloring-pass";
          const grantsT1 = gBid === "kids-book-pass" || gBid === "family-creator-bundle";
          if ((tier === "tier2_699" && grantsT2) || (tier !== "tier2_699" && (grantsT1 || grantsT2))) {
            deductedPassTier = grantsT2 ? "tier2_699" : "tier1_499";
            const remPasses = gBid === "family-creator-bundle" ? Math.max(0, Number(gGift.remainingPasses != null ? gGift.remainingPasses : 3) - 1) : 0;
            gGift.remainingPasses = remPasses;
            if (remPasses <= 0) gGift.consumedForBook = true;
            await kv.put(`guest_gift:${rawClaimTicket}`, JSON.stringify(gGift), { expirationTtl: 60 * 60 * 24 * 90 });
            serverPassDeducted = true;
          }
        }
      }
    }

    if (!serverPassDeducted) {
      return jsonResponse({
        ok: false,
        needsPass: true,
        error: tier === "tier2_699"
          ? "No Full-Color + Coloring Book Pass available — please buy a Book Pass, redeem a Gift Pass, or sign in."
          : "No Prepaid Book Pass available — please buy a Book Pass, redeem a Gift Pass, or sign in."
      }, 402);
    }

    if (serverPassDeducted && !deductedPassTier) {
      deductedPassTier = (tier === "tier2_699") ? "tier2_699" : ((typeof nextPassesT1 === "number") ? "tier1_499" : "tier2_699");
    }
    const spendPassToken = await mintSpendPassToken(env, {
      kind: "book_session",
      tier,
      method: "prepaid_pass",
      passDeductedTier: serverPassDeducted ? deductedPassTier : "",
      email: acc.email || "guest_pass_holder",
      creditsCharged: 0,
      maxUnits: tier === "tier2_699" ? 20 : 12,
      exp: Date.now() + 86400 * 1000
    });
    return jsonResponse({
      ok: true,
      spendPassToken,
      chargedCredits: 0,
      serverPassDeducted,
      remainingPassesT1: nextPassesT1,
      remainingPassesT2: nextPassesT2
    });
  }

  // 4. Paid Voice Credits (book_unlock: 350 / 480 / 130 upgrade; char_change: 35; page_redraw: 60)
  if (!acc.email) {
    return jsonResponse({
      ok: false,
      needsSignIn: true,
      error: "Please sign in to your parent account to spend Voice Credits."
    }, 401);
  }

  let requiredCredits = action === "char_change" ? 35 : (action === "sibling_create" ? 105 : (action === "sibling_reuse" ? 35 : (action === "page_redraw" ? 60 : (tier === "tier2_699" ? 480 : 350))));
  if (action === "book_unlock" && body.previousSpendPassToken && tier === "tier2_699") {
    const prevV = await verifySpendPassToken(env, body.previousSpendPassToken, ["book_session"]);
    if (prevV.valid && prevV.claims && prevV.claims.tier === "tier1_499") {
      requiredCredits = 130;
    }
  }

  const paidCap = await checkAndIncrementRateCap(env, request, body, `paid_spend_${action}`, 30, "daily");
  if (!paidCap.allowed) return jsonResponse({ ok: false, error: paidCap.reason }, 429);

  let serverDeducted = false;
  let remainingCredits = undefined;

  // Refresh live upstream balance if user is signed in with an alongwithyou.app token so newly purchased credits are always available
  let liveUpstreamBal = typeof acc.upstreamBalance === "number" ? acc.upstreamBalance : null;
  if (acc.token && !acc.token.startsWith("kdtok_") && (liveUpstreamBal === null || liveUpstreamBal < requiredCredits)) {
    const freshUp = await fetchUpstreamWithYouProfile(acc.token, env);
    if (freshUp && typeof freshUp.balance === "number") {
      liveUpstreamBal = freshUp.balance;
    }
  }

  if (db && acc.d1Row) {
    const prof = acc.d1Row.profile_json ? JSON.parse(acc.d1Row.profile_json) : { minutesBalance: 0, voiceCredits: 0 };
    let curBal = Math.max(0, Math.floor(Number(prof.voiceCredits != null ? prof.voiceCredits : (prof.minutesBalance || 0))));
    if (typeof liveUpstreamBal === "number" && liveUpstreamBal > curBal) {
      curBal = liveUpstreamBal;
    }
    if (curBal < requiredCredits) {
      return jsonResponse({
        ok: false,
        needsCredits: true,
        available: curBal,
        required: requiredCredits,
        error: `Need ${requiredCredits} Voice Credits (${curBal} available).`
      }, 402);
    }
    remainingCredits = curBal - requiredCredits;
    prof.voiceCredits = remainingCredits;
    prof.minutesBalance = remainingCredits;
    await db.prepare("UPDATE kidsdesk_accounts SET profile_json = ?, updated_at = ? WHERE email = ?")
      .bind(JSON.stringify(prof), Date.now(), acc.email).run();
    serverDeducted = true;
  }

  const kvUser = await kv.get(`user:${acc.email}`, "json").catch(() => null);
  if (kvUser && kvUser.profile) {
    let curKvBal = Math.max(0, Math.floor(Number(kvUser.profile.minutesBalance != null ? kvUser.profile.minutesBalance : (kvUser.profile.voiceCredits || 0))));
    if (typeof liveUpstreamBal === "number" && liveUpstreamBal > curKvBal) {
      curKvBal = liveUpstreamBal;
    }
    if (!serverDeducted && curKvBal < requiredCredits) {
      return jsonResponse({
        ok: false,
        needsCredits: true,
        available: curKvBal,
        required: requiredCredits,
        error: `Need ${requiredCredits} Voice Credits (${curKvBal} available).`
      }, 402);
    }
    const nextKvBal = serverDeducted ? remainingCredits : (curKvBal - requiredCredits);
    kvUser.profile.minutesBalance = nextKvBal;
    kvUser.profile.voiceCredits = nextKvBal;
    kvUser.updatedAt = Date.now();
    await kv.put(`user:${acc.email}`, JSON.stringify(kvUser));
    remainingCredits = nextKvBal;
    serverDeducted = true;
  }

  if (!serverDeducted && typeof liveUpstreamBal === "number") {
    if (liveUpstreamBal < requiredCredits) {
      return jsonResponse({
        ok: false,
        needsCredits: true,
        available: liveUpstreamBal,
        required: requiredCredits,
        error: `Need ${requiredCredits} Voice Credits (${liveUpstreamBal} available).`
      }, 402);
    }
    remainingCredits = liveUpstreamBal - requiredCredits;
    serverDeducted = true;
  }

  if (acc.token && !acc.token.startsWith("kdtok_") && typeof remainingCredits === "number") {
    await pushUpstreamWithYouProfilePatch(acc.token, {
      minutesBalance: remainingCredits,
      voiceCredits: remainingCredits
    }, env);
    await kv.delete(`wy_sess_cache:${acc.token}`).catch(() => {});
  }

  const kind = action === "char_change" ? "char_change" : (action === "page_redraw" ? "page_redraw" : (action === "sibling_create" ? "sibling_create" : (action === "sibling_reuse" ? "sibling_reuse" : "book_session")));
  const spendPassToken = await mintSpendPassToken(env, {
    kind,
    tier,
    method: "voice_credits",
    email: acc.email,
    bookId: String(body.bookId || "").slice(0, 80),
    creditsCharged: requiredCredits,
    maxUnits: tier === "tier2_699" ? 20 : 12,
    exp: Date.now() + ((kind === "book_session" || kind === "sibling_create" || kind === "sibling_reuse") ? 86400 * 1000 : 3600 * 1000)
  });

  return jsonResponse({
    ok: true,
    spendPassToken,
    chargedCredits: requiredCredits,
    serverDeducted,
    remainingCredits
  });
}

async function handleRefundSpend(request, env) {
  const body = await request.json().catch(() => ({}));
  const rawTok = String(body.spendPassToken || "").trim();
  const v = await verifySpendPassToken(env, rawTok, ["char_change", "page_redraw", "book_session", "sibling_create", "sibling_reuse"]);
  if (!v.valid || !v.claims) {
    return jsonResponse({ ok: false, error: v.error || "Invalid spend token." }, 400);
  }
  const kv = getEdgeKV(env);
  const db = await ensureD1Schema(env);
  const jti = v.claims.jti;

  // Prevent double refunds and immediately revoke the spend token
  const alreadyRefunded = await kv.get(`kd_sp_refunded:${jti}`).catch(() => null);
  if (alreadyRefunded) {
    return jsonResponse({ ok: false, alreadyRefunded: true, error: "Already refunded." }, 409);
  }
  const completedPaint = await kv.get(`kd_sp_completed:${jti}`).catch(() => null);
  if (completedPaint) {
    return jsonResponse({ ok: false, error: "Artwork already completed for this token." }, 409);
  }

  await kv.put(`kd_sp_refunded:${jti}`, "1", { expirationTtl: 86400 * 7 });
  await kv.put(`kd_sp_revoked:${jti}`, "1", { expirationTtl: 86400 * 7 });

  const refundAmt = Math.max(0, Math.floor(Number(v.claims.creditsCharged || 0)));
  let serverRefunded = false;
  let remainingCredits = undefined;
  const ownerEmail = String(v.claims.email || "").trim().toLowerCase();

  if (refundAmt > 0 && ownerEmail) {
    if (db) {
      const row = await db.prepare("SELECT profile_json FROM kidsdesk_accounts WHERE email = ?").bind(ownerEmail).first().catch(() => null);
      if (row) {
        const prof = row.profile_json ? JSON.parse(row.profile_json) : {};
        const cur = Math.max(0, Math.floor(Number(prof.voiceCredits != null ? prof.voiceCredits : (prof.minutesBalance || 0))));
        remainingCredits = cur + refundAmt;
        prof.voiceCredits = remainingCredits;
        prof.minutesBalance = remainingCredits;
        await db.prepare("UPDATE kidsdesk_accounts SET profile_json = ?, updated_at = ? WHERE email = ?")
          .bind(JSON.stringify(prof), Date.now(), ownerEmail).run().catch(() => {});
        serverRefunded = true;
      }
    }
    const kvUser = await kv.get(`user:${ownerEmail}`, "json").catch(() => null);
    if (kvUser && kvUser.profile) {
      const cur = Math.max(0, Math.floor(Number(kvUser.profile.minutesBalance != null ? kvUser.profile.minutesBalance : (kvUser.profile.voiceCredits || 0))));
      const nextBal = serverRefunded ? remainingCredits : (cur + refundAmt);
      kvUser.profile.minutesBalance = nextBal;
      kvUser.profile.voiceCredits = nextBal;
      kvUser.updatedAt = Date.now();
      await kv.put(`user:${ownerEmail}`, JSON.stringify(kvUser));
      remainingCredits = nextBal;
      serverRefunded = true;
    }
  }

  let refundedPassTier = "";
  let remainingPassesT1 = undefined;
  let remainingPassesT2 = undefined;
  if (v.claims.method === "prepaid_pass" && v.claims.passDeductedTier && ownerEmail && ownerEmail !== "guest_pass_holder") {
    refundedPassTier = v.claims.passDeductedTier === "tier2_699" ? "tier2_699" : "tier1_499";
    if (db) {
      const row = await db.prepare("SELECT profile_json FROM kidsdesk_accounts WHERE email = ?").bind(ownerEmail).first().catch(() => null);
      if (row) {
        const prof = row.profile_json ? JSON.parse(row.profile_json) : {};
        if (refundedPassTier === "tier2_699") {
          remainingPassesT2 = Math.max(0, Number(prof.kidsTwinColoringPasses || 0)) + 1;
          prof.kidsTwinColoringPasses = remainingPassesT2;
          if (prof.kidsDeskEntitlements) prof.kidsDeskEntitlements.prepaidBookPassesT2 = remainingPassesT2;
        } else {
          remainingPassesT1 = Math.max(0, Number(prof.kidsBookPasses || 0)) + 1;
          prof.kidsBookPasses = remainingPassesT1;
          if (prof.kidsDeskEntitlements) prof.kidsDeskEntitlements.prepaidBookPassesT1 = remainingPassesT1;
        }
        await db.prepare("UPDATE kidsdesk_accounts SET profile_json = ?, updated_at = ? WHERE email = ?")
          .bind(JSON.stringify(prof), Date.now(), ownerEmail).run().catch(() => {});
        serverRefunded = true;
      }
    }
    const kvUser = await kv.get(`user:${ownerEmail}`, "json").catch(() => null);
    if (kvUser && kvUser.profile) {
      if (refundedPassTier === "tier2_699") {
        const nextT2 = typeof remainingPassesT2 === "number" ? remainingPassesT2 : (Math.max(0, Number(kvUser.profile.kidsTwinColoringPasses || 0)) + 1);
        kvUser.profile.kidsTwinColoringPasses = nextT2;
        remainingPassesT2 = nextT2;
      } else {
        const nextT1 = typeof remainingPassesT1 === "number" ? remainingPassesT1 : (Math.max(0, Number(kvUser.profile.kidsBookPasses || 0)) + 1);
        kvUser.profile.kidsBookPasses = nextT1;
        remainingPassesT1 = nextT1;
      }
      kvUser.updatedAt = Date.now();
      await kv.put(`user:${ownerEmail}`, JSON.stringify(kvUser));
      serverRefunded = true;
    }
  }

  return jsonResponse({
    ok: true,
    refundedCredits: refundAmt,
    refundedPassTier,
    remainingPassesT1,
    remainingPassesT2,
    serverRefunded,
    remainingCredits
  });
}

// ============================================================================
// 3. GLITCH-PROOF VOICE ROUTING (DEEPGRAM AURA-2 + ELEVENLABS + R2 HASH CACHE)
// ============================================================================
async function extractWorkersAiAudioBuffer(aiRes) {
  if (!aiRes) return null;
  if (aiRes instanceof Response) return await aiRes.arrayBuffer();
  if (typeof ReadableStream !== "undefined" && aiRes instanceof ReadableStream) {
    return await new Response(aiRes).arrayBuffer();
  }
  if (aiRes instanceof ArrayBuffer) return aiRes;
  if (ArrayBuffer.isView(aiRes)) return aiRes.buffer.slice(aiRes.byteOffset, aiRes.byteOffset + aiRes.byteLength);
  if (aiRes.audio && typeof aiRes.audio === "string") {
    return base64ToUint8Array(aiRes.audio).buffer;
  }
  if (typeof aiRes.getReader === "function") {
    return await new Response(aiRes).arrayBuffer();
  }
  return null;
}

async function synthesizeResilientLunaFallback(env, requestOriginUrl, text, speaker = "luna") {
  if (env && env.AI && typeof env.AI.run === "function") {
    const attempts = [
      [FREE_AI_MODEL, { text, speaker, encoding: "mp3" }],
      [FREE_AI_MODEL, { text, speaker }],
      ["@cf/deepgram/aura-1", { text, speaker }]
    ];
    for (const [mdl, payload] of attempts) {
      try {
        const aiRes = await env.AI.run(mdl, payload);
        const buf = await extractWorkersAiAudioBuffer(aiRes);
        if (buf && buf.byteLength > 120) return buf;
      } catch (_) {}
    }
  }
  const originHost = (() => { try { return new URL(requestOriginUrl || "").hostname.toLowerCase(); } catch (_) { return ""; } })();
  const freeUps = [
    "https://alongwithyou.app/api/free-tts",
    "https://can-help-studio.pages.dev/api/free-tts"
  ].filter((u) => !originHost || !u.includes(originHost));
  for (const up of freeUps) {
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 2600);
    try {
      const r = await fetch(up, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, speaker, voiceId: speaker }),
        signal: ctrl.signal
      });
      clearTimeout(tid);
      if (r.ok && (r.headers.get("content-type") || "").toLowerCase().includes("audio")) {
        const ab = await r.arrayBuffer();
        if (ab && ab.byteLength > 120) return ab;
      }
    } catch (_) {
      clearTimeout(tid);
    }
  }
  return null;
}

async function handleFreeTTS(request, env, ctx) {
  const body = await request.json().catch(() => ({}));
  const text = cleanSpeechInput(body.text);
  if (!text) return jsonResponse({ error: "Missing text." }, 400);

  const rawSpeaker = String(body.speaker || body.voiceId || "luna").trim().toLowerCase().replace(/^cf_/, "");
  const speaker = FREE_AI_SPEAKERS.has(rawSpeaker) ? rawSpeaker : "luna";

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
    h.set("X-WithYou-Minutes-Charged", "0");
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
            "X-WithYou-Speaker": speaker,
            "X-WithYou-Minutes-Charged": "0"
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
    const audioBuf = await synthesizeResilientLunaFallback(env, request.url, text, speaker);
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
        "X-WithYou-Speaker": speaker,
        "X-WithYou-Minutes-Charged": "0"
      })
    });
    if (ctx && ctx.waitUntil) ctx.waitUntil(cache.put(cacheReq, resp.clone()).catch(() => {}));
    return resp;
  } catch (err) {
    return jsonResponse({ error: String(err && err.message || "Aura-2 failed"), fallback: true }, 502);
  }
}

function resolveRequestedElevenLabsVoiceId(rawVoiceId) {
  const s = String(rawVoiceId || "").trim();
  if (!s || s === "cf_luna" || s === "luna" || s === "el_orbie" || s === ORBIE_ELEVENLABS_VOICE_ID) {
    return ORBIE_ELEVENLABS_VOICE_ID;
  }
  const stripped = s.replace(/^custom_el_/, "").trim();
  if (!stripped || stripped === "cf_luna" || stripped === "luna" || stripped === "el_orbie") {
    return ORBIE_ELEVENLABS_VOICE_ID;
  }
  return stripped;
}

function normalizeDictionaryWordKey(normText) {
  const cleaned = String(normText || "").toLowerCase().replace(/^[\s"'.,!?;:()\-]+|[\s"'.,!?;:()\-]+$/g, "");
  if (/^[a-z0-9][a-z0-9'\-]{0,29}$/.test(cleaned) && cleaned.indexOf(" ") === -1) {
    return cleaned;
  }
  return "";
}

function packBufToBase64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(bin);
}

async function getOrSynthesizeElevenLabsClip(env, ctx, requestOriginUrl, rawText, rawVoiceId, opts) {
  const options = opts || {};
  const text = cleanSpeechInput(rawText);
  if (!text) return { ok: false, status: 400, error: "Missing text." };

  const requestedVoice = resolveRequestedElevenLabsVoiceId(rawVoiceId);
  const effectiveModel = (options.modelId === ELEVENLABS_ENGLISH_TURBO_MODEL)
    ? ELEVENLABS_ENGLISH_TURBO_MODEL
    : ELEVENLABS_ENGLISH_FLASH_MODEL;
  const altModel = (effectiveModel === ELEVENLABS_ENGLISH_FLASH_MODEL)
    ? ELEVENLABS_ENGLISH_TURBO_MODEL
    : ELEVENLABS_ENGLISH_FLASH_MODEL;
  const normText = text.toLowerCase().replace(/\s+/g, " ").trim();
  const dictWord = normalizeDictionaryWordKey(normText);
  const hash = await sha256Hex(`v74-${effectiveModel}|${requestedVoice}|${normText}`);
  const altHash = await sha256Hex(`v74-${altModel}|${requestedVoice}|${normText}`);

  const r2DictWordKey = dictWord ? `orbie-offline-packs/words-v74/${requestedVoice}/${dictWord}.mp3` : "";
  const r2PackPhraseKey = `orbie-offline-packs/phrases-v74/${requestedVoice}/${hash}.mp3`;
  const r2LegacyAudioKey = `orbie-offline-packs/phrases-v74/${requestedVoice}/${altHash}.mp3`;
  const r2WordsKey = `tts/v74/el/${requestedVoice}/${hash}.words.json`;

  const edgeCache = getEdgeCacheObj();
  const cacheUrl = new URL(requestOriginUrl || "https://kidsdesk.alongwithyou.app/");
  cacheUrl.pathname = `/tts-cache/v74/${effectiveModel}/${encodeURIComponent(requestedVoice)}/${dictWord ? ("w-" + encodeURIComponent(dictWord)) : hash}`;
  const cacheReq = new Request(cacheUrl.toString(), { method: "GET" });

  if (edgeCache && !options.skipEdge) {
    const edgeHit = await edgeCache.match(cacheReq).catch(() => null);
    if (edgeHit && edgeHit.ok) {
      const buf = await edgeHit.arrayBuffer();
      if (buf && buf.byteLength > 120) {
        return { ok: true, buf, cacheState: "HIT-EDGE", cached: true, voiceId: requestedVoice, dictWord, hash };
      }
    }
  }

  const r2 = getR2(env);
  if (r2) {
    const candidateKeys = [r2DictWordKey, r2PackPhraseKey, r2LegacyAudioKey].filter(Boolean);
    for (let ki = 0; ki < candidateKeys.length; ki++) {
      try {
        const hit = await r2.get(candidateKeys[ki]);
        if (hit && hit.body) {
          const buf = await new Response(hit.body).arrayBuffer();
          if (buf && buf.byteLength > 120) {
            if (r2DictWordKey && candidateKeys[ki] !== r2DictWordKey) {
              const copyWord = r2.put(r2DictWordKey, buf, { httpMetadata: { contentType: "audio/mpeg" } }).catch(() => {});
              if (ctx && ctx.waitUntil) ctx.waitUntil(copyWord);
            }
            const mTask = bumpKidsDeskHqMetrics(env, { cachedPlays: 1 });
            if (ctx && ctx.waitUntil) ctx.waitUntil(mTask);
            if (edgeCache && !options.skipEdge) {
              const cacheResp = new Response(buf.slice(0), {
                status: 200,
                headers: corsHeaders({ "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=31536000, immutable" })
              });
              const ep = edgeCache.put(cacheReq, cacheResp).catch(() => {});
              if (ctx && ctx.waitUntil) ctx.waitUntil(ep);
            }
            return { ok: true, buf, cacheState: "HIT-R2", cached: true, voiceId: requestedVoice, dictWord, hash };
          }
        }
      } catch (_) {}
    }
  }

  if (options.cacheOnly) {
    return { ok: false, status: 404, error: "Not yet pre-baked in R2.", voiceId: requestedVoice };
  }

  if (options.requestForRateCap) {
    const capLimit = Number(options.dailyUncachedCap || 360);
    const ttsCap = await checkAndIncrementRateCap(env, options.requestForRateCap, options.bodyForRateCap || {}, "uncached_tts_daily", capLimit, "daily");
    if (!ttsCap.allowed) {
      return { ok: false, status: 429, error: ttsCap.reason || "Daily voice synthesis limit reached." };
    }
  }

  const wgTripped = await isKidsDeskWalletGuardTripped(env);
  const elApiKey = getElevenLabsKey(env);
  if (elApiKey && !wgTripped) {
    const requestedModel = (options.modelId === ELEVENLABS_ENGLISH_TURBO_MODEL)
      ? ELEVENLABS_ENGLISH_TURBO_MODEL
      : ELEVENLABS_ENGLISH_FLASH_MODEL;
    const modelsToTry = [requestedModel];

    for (let mi = 0; mi < modelsToTry.length; mi++) {
      const modelId = modelsToTry[mi];
      for (let elTry = 0; elTry < 2; elTry++) {
        if (elTry > 0) await new Promise((r) => setTimeout(r, 260));
        const elCtrl = new AbortController();
        const elTid = setTimeout(() => elCtrl.abort(), 7200);
        try {
          const elResp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(requestedVoice)}?output_format=mp3_44100_64`, {
            method: "POST",
            headers: {
              "xi-api-key": elApiKey,
              "Content-Type": "application/json",
              "Accept": "audio/mpeg"
            },
            body: JSON.stringify({
              text,
              model_id: modelId,
              voice_settings: ELEVENLABS_TUNED_VOICE_SETTINGS
            }),
            signal: elCtrl.signal
          });
          clearTimeout(elTid);
          if (elResp.status === 401 || elResp.status === 403 || elResp.status === 404) {
            break;
          }
          if (elResp.status === 429 && elTry === 0) {
            continue;
          }
          if (elResp.ok) {
          const audioBuf = await elResp.arrayBuffer();
          if (audioBuf && audioBuf.byteLength > 120) {
            const wordsTs = buildDeterministicWordTimestamps(text, audioBuf.byteLength);
            if (r2) {
              const puts = [
                r2.put(r2PackPhraseKey, audioBuf, { httpMetadata: { contentType: "audio/mpeg" } }),
                r2.put(r2WordsKey, JSON.stringify({ text, voiceId: requestedVoice, modelId, words: wordsTs }), { httpMetadata: { contentType: "application/json" } })
              ];
              if (r2DictWordKey) {
                puts.push(r2.put(r2DictWordKey, audioBuf, { httpMetadata: { contentType: "audio/mpeg" } }));
              }
              const p = Promise.all(puts).catch(() => {});
              if (ctx && ctx.waitUntil) ctx.waitUntil(p);
              else await p;
            }
            const billTask = bumpKidsDeskHqMetrics(env, { elevenLabsChars: text.length, livePaidPlays: 1 });
            if (ctx && ctx.waitUntil) ctx.waitUntil(billTask);
            if (edgeCache && !options.skipEdge) {
              const cacheResp = new Response(audioBuf.slice(0), {
                status: 200,
                headers: corsHeaders({ "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=31536000, immutable" })
              });
              const ep = edgeCache.put(cacheReq, cacheResp).catch(() => {});
              if (ctx && ctx.waitUntil) ctx.waitUntil(ep);
            }
            return {
              ok: true,
              buf: audioBuf,
              cacheState: r2 ? "MISS-SAVED-R2" : "MISS-SAVED-EDGE",
              cached: false,
              voiceId: requestedVoice,
              modelId,
              dictWord,
              hash
            };
            }
          }
          break;
        } catch (_) {
          clearTimeout(elTid);
          break;
        }
      }
    }
  }

  // Fast parallel upstream ElevenLabs race (2.1s max total wait so Workers AI fallback never exceeds client timeout!)
  if (!wgTripped) {
    const originHost = (() => { try { return new URL(requestOriginUrl || "").hostname.toLowerCase(); } catch (_) { return ""; } })();
    const upstreams = [
      "https://alongwithyou.app/api/tts",
      "https://can-help-studio.pages.dev/api/tts"
    ].filter((u) => !originHost || u.indexOf(originHost) === -1);
    if (upstreams.length) {
      const tryUp = async (upUrl) => {
        const uCtrl = new AbortController();
        const uTid = setTimeout(() => uCtrl.abort(), 2100);
        try {
          const uResp = await fetch(upUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              text,
              voiceId: requestedVoice,
              modelId: options.modelId || ELEVENLABS_ENGLISH_FLASH_MODEL,
              cachePhrase: true,
              allowAuraFallback: false
            }),
            signal: uCtrl.signal
          });
          clearTimeout(uTid);
          if (uResp.ok && (uResp.headers.get("content-type") || "").toLowerCase().includes("audio")) {
            const ab = await uResp.arrayBuffer();
            if (ab && ab.byteLength > 120) return ab;
          }
        } catch (_) {
          clearTimeout(uTid);
        }
        throw new Error("miss");
      };
      try {
        const audioBuf = await Promise.any(upstreams.map(tryUp));
        if (audioBuf && audioBuf.byteLength > 120) {
          if (r2) {
            const puts = [r2.put(r2PackPhraseKey, audioBuf, { httpMetadata: { contentType: "audio/mpeg" } })];
            if (r2DictWordKey) puts.push(r2.put(r2DictWordKey, audioBuf, { httpMetadata: { contentType: "audio/mpeg" } }));
            const p = Promise.all(puts).catch(() => {});
            if (ctx && ctx.waitUntil) ctx.waitUntil(p); else await p;
          }
          if (edgeCache && !options.skipEdge) {
            const cacheResp = new Response(audioBuf.slice(0), {
              status: 200,
              headers: corsHeaders({ "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=31536000, immutable" })
            });
            const ep = edgeCache.put(cacheReq, cacheResp).catch(() => {});
            if (ctx && ctx.waitUntil) ctx.waitUntil(ep);
          }
          return {
            ok: true,
            buf: audioBuf,
            cacheState: "MISS-UPSTREAM-CACHED",
            cached: false,
            voiceId: requestedVoice,
            modelId: options.modelId || ELEVENLABS_ENGLISH_FLASH_MODEL,
            dictWord,
            hash
          };
        }
      } catch (_) {}
    }
  }

  if (requestedVoice !== ORBIE_ELEVENLABS_VOICE_ID) {
    return { ok: false, status: 503, error: "Custom family voice temporarily unavailable." };
  }
  return { ok: false, status: 503, error: "ElevenLabs Orbie TTS service unconfigured." };
}

async function handleElevenLabsOrCachedTTS(request, env, ctx) {
  const body = await request.json().catch(() => ({}));
  let text = cleanSpeechInput(body.text);
  if (!text) return jsonResponse({ error: "Missing text." }, 400);
  if (hasServerKidSafeViolation(text)) {
    text = "Oops! Let's keep our words kind and kid-safe. Try another word!";
  }

  const res = await getOrSynthesizeElevenLabsClip(env, ctx, request.url, text, body.voiceId, {
    modelId: body.modelId,
    requestForRateCap: request,
    bodyForRateCap: body,
    dailyUncachedCap: 2500
  });
  if (!res.ok || !res.buf) {
    // Live-playback safety net: if ElevenLabs is temporarily rate-limited/unconfigured and caller didn't disable fallback,
    // synthesize crisp Workers AI Aura neural voice immediately with `no-store` so recipient phones NEVER go silent!
    if (body.allowAuraFallback !== false) {
      try {
        const fallbackBuf = await synthesizeResilientLunaFallback(env, request.url, text, "luna");
        if (fallbackBuf && fallbackBuf.byteLength > 120) {
          return new Response(fallbackBuf, {
            status: 200,
            headers: corsHeaders({
              "Content-Type": "audio/mpeg",
              "Cache-Control": "no-store",
              "X-WithYou-Cache": "FALLBACK-AURA-LIVE",
              "X-WithYou-Temporary-Fallback": "aura",
              "X-WithYou-Minutes-Charged": "0"
            })
          });
        }
      } catch (_afErr) {}
    }
    return jsonResponse({ error: res.error || "TTS service unavailable.", fallback: true }, res.status || 503);
  }
  return new Response(res.buf, {
    status: 200,
    headers: corsHeaders({
      "Content-Type": "audio/mpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-WithYou-Cache": res.cacheState || "HIT-R2",
      "X-WithYou-Voice-Id": res.voiceId || ORBIE_ELEVENLABS_VOICE_ID,
      "X-WithYou-Model-Id": res.modelId || ELEVENLABS_ENGLISH_FLASH_MODEL,
      "X-WithYou-Minutes-Charged": res.cached ? "0" : "1"
    })
  });
}

// R2 Global Word Dictionary & Pack Audio Batch Harvester ("Pack My Desk" checkout & CLI pre-baker)
// Reuses R2 `orbie-offline-packs/words/{voiceId}/{word}.mp3` & `phrases/{voiceId}/{hash}.mp3` at $0.00 repeat cost!
async function handleBakePackBatch(request, env, ctx) {
  const body = await request.json().catch(() => ({}));
  const voiceId = resolveRequestedElevenLabsVoiceId(body.voiceId);
  const rawItems = Array.isArray(body.items) ? body.items : [];
  const words = Array.isArray(body.words) ? body.words : [];
  const phrases = Array.isArray(body.phrases) ? body.phrases : [];
  const merged = [];
  const seen = new Set();
  const pushClean = (txt) => {
    const c = cleanSpeechInput(txt);
    if (!c) return;
    const norm = c.toLowerCase().replace(/\s+/g, " ").trim();
    if (!norm || seen.has(norm)) return;
    seen.add(norm);
    merged.push({ text: c, norm });
  };
  rawItems.forEach((it) => pushClean(typeof it === "string" ? it : (it && it.text)));
  words.forEach(pushClean);
  phrases.forEach(pushClean);

  const batch = merged.slice(0, 36);
  if (!batch.length) {
    return jsonResponse({ ok: true, voiceId, clips: [], stats: { total: 0, hits: 0, baked: 0 } });
  }

  let hits = 0;
  let baked = 0;
  const clips = [];
  // Process in controlled concurrency groups of 6 so R2 hits resolve in milliseconds without bursts
  for (let i = 0; i < batch.length; i += 6) {
    const slice = batch.slice(i, i + 6);
    const results = await Promise.all(slice.map((item) =>
      getOrSynthesizeElevenLabsClip(env, ctx, request.url, item.text, voiceId, {
        cacheOnly: Boolean(body.cacheOnly),
        requestForRateCap: body.cacheOnly ? null : request,
        bodyForRateCap: body,
        dailyUncachedCap: 2400
      })
    ));
    for (let j = 0; j < slice.length; j++) {
      const r = results[j];
      if (r && r.ok && r.buf && r.buf.byteLength > 120) {
        if (r.cached) hits++;
        else baked++;
        clips.push({
          norm: slice[j].norm,
          text: slice[j].text,
          cached: Boolean(r.cached),
          bytes: r.buf.byteLength,
          b64: packBufToBase64(r.buf)
        });
      }
    }
  }
  return jsonResponse({
    ok: true,
    voiceId,
    modelId: ELEVENLABS_ENGLISH_FLASH_MODEL,
    clips,
    stats: { total: batch.length, returned: clips.length, hits, baked }
  });
}

async function handleOfflinePackManifest(request, env, ctx) {
  const r2 = getR2(env);
  const url = new URL(request.url);
  if (request.method === "GET") {
    const packId = String(url.searchParams.get("packId") || "").trim().replace(/[^a-zA-Z0-9._\-]/g, "");
    const voiceId = resolveRequestedElevenLabsVoiceId(url.searchParams.get("voiceId") || "");
    if (!packId) return jsonResponse({ ok: false, error: "Missing packId" }, 400);
    if (!r2) return jsonResponse({ ok: false, cached: false, error: "R2 not bound" }, 404);
    const key = `orbie-offline-packs/packs/${voiceId}/${packId}/manifest.json`;
    try {
      const hit = await r2.get(key);
      if (hit && hit.body) {
        const doc = await new Response(hit.body).json();
        return jsonResponse({ ok: true, cached: true, packId, voiceId, manifest: doc });
      }
    } catch (_) {}
    return jsonResponse({ ok: false, cached: false, packId, voiceId }, 404);
  }

  // POST: Admin or client contributes/bakes a versioned pack manifest onto R2 so future downloads serve in 1 GET at $0.00!
  const body = await request.json().catch(() => ({}));
  const packId = String(body.packId || "").trim().replace(/[^a-zA-Z0-9._\-]/g, "");
  const voiceId = resolveRequestedElevenLabsVoiceId(body.voiceId);
  if (!packId) return jsonResponse({ ok: false, error: "Missing packId" }, 400);

  const items = Array.isArray(body.items) ? body.items.slice(0, 120) : [];
  const bakedClips = [];
  let hits = 0;
  let baked = 0;
  for (let i = 0; i < items.length; i += 6) {
    const slice = items.slice(i, i + 6);
    const resList = await Promise.all(slice.map((txt) =>
      getOrSynthesizeElevenLabsClip(env, ctx, request.url, String(txt || ""), voiceId, {
        dailyUncachedCap: 5000
      })
    ));
    for (let j = 0; j < slice.length; j++) {
      const c = cleanSpeechInput(slice[j]);
      const r = resList[j];
      if (c && r && r.ok && r.buf) {
        if (r.cached) hits++;
        else baked++;
        bakedClips.push({
          norm: c.toLowerCase().replace(/\s+/g, " ").trim(),
          text: c,
          bytes: r.buf.byteLength,
          b64: packBufToBase64(r.buf)
        });
      }
    }
  }
  const manifestDoc = {
    version: "v67.1",
    packId,
    voiceId,
    modelId: ELEVENLABS_ENGLISH_FLASH_MODEL,
    bakedAt: Date.now(),
    meta: body.meta || {},
    clipCount: bakedClips.length,
    clips: bakedClips
  };
  if (r2 && bakedClips.length > 0) {
    const key = `orbie-offline-packs/packs/${voiceId}/${packId}/manifest.json`;
    await r2.put(key, JSON.stringify(manifestDoc), {
      httpMetadata: { contentType: "application/json" }
    }).catch(() => {});
  }
  return jsonResponse({
    ok: true,
    packId,
    voiceId,
    clipCount: bakedClips.length,
    stats: { hits, baked },
    manifest: body.includeClips ? manifestDoc : { version: "v67.1", packId, voiceId, clipCount: bakedClips.length }
  });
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
  const firstBracket = cleaned.indexOf("[");
  const lastBracket = cleaned.lastIndexOf("]");
  if (firstBracket !== -1 && lastBracket > firstBracket && (firstBrace === -1 || firstBracket < firstBrace)) {
    candidates.push(cleaned.slice(firstBracket, lastBracket + 1));
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      candidates.push(cleaned.slice(firstBrace, lastBrace + 1));
    }
  } else {
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      candidates.push(cleaned.slice(firstBrace, lastBrace + 1));
    }
    if (firstBracket !== -1 && lastBracket > firstBracket) {
      candidates.push(cleaned.slice(firstBracket, lastBracket + 1));
    }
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

let _geminiBillingCooldownUntil = 0;
let _lastGeminiTextDiag = { code: "unknown", status: 0, modelId: "", detail: "" };
let _cachedGoogleGateway = ""; // "aistudio" | "vertex"
let _cachedWorkingTextModel = "";
const _unavailableTextModels = new Set();
let _cachedWorkingImageModel = "";
const _unavailableImageModels = new Set();



function buildGoogleGenerateContentUrl(gateway, modelId, apiKey) {
  if (gateway === "vertex") {
    return `https://aiplatform.googleapis.com/v1beta1/publishers/google/models/${modelId}:generateContent?key=${encodeURIComponent(apiKey)}`;
  }
  return `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${encodeURIComponent(apiKey)}`;
}

function getOrderedGoogleGateways(apiKey) {
  if (_cachedGoogleGateway === "vertex") return ["vertex", "aistudio"];
  if (_cachedGoogleGateway === "aistudio") return ["aistudio", "vertex"];
  if (String(apiKey || "").startsWith("AQ.")) return ["vertex", "aistudio"];
  return ["aistudio", "vertex"];
}

async function fetchWithAbortTimeout(url, init, timeoutMs) {
  const ctrl = new AbortController();
  const tid = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetch(url, Object.assign({}, init, { signal: ctrl.signal }));
    clearTimeout(tid);
    return r;
  } catch (_e) {
    clearTimeout(tid);
    return null;
  }
}

function uint8ToBase64Fast(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function normalizeWorkersAiImageOutput(aiOut) {
  if (!aiOut) return null;
  if (typeof aiOut === "string" && aiOut.length > 100) {
    return { base64: aiOut.replace(/^data:[^;]+;base64,/, ""), mimeType: "image/jpeg" };
  }
  if (typeof aiOut === "object" && typeof aiOut.image === "string" && aiOut.image.length > 100) {
    return { base64: aiOut.image.replace(/^data:[^;]+;base64,/, ""), mimeType: "image/jpeg" };
  }
  if (aiOut instanceof Uint8Array && aiOut.byteLength > 200) {
    return { base64: uint8ToBase64Fast(aiOut), mimeType: "image/png" };
  }
  if (aiOut instanceof ArrayBuffer && aiOut.byteLength > 200) {
    return { base64: uint8ToBase64Fast(new Uint8Array(aiOut)), mimeType: "image/png" };
  }
  if (typeof ReadableStream !== "undefined" && aiOut instanceof ReadableStream) {
    const ab = await new Response(aiOut).arrayBuffer().catch(() => null);
    if (ab && ab.byteLength > 200) {
      return { base64: uint8ToBase64Fast(new Uint8Array(ab)), mimeType: "image/png" };
    }
  }
  return null;
}

async function callWorkersAiJsonFallback(env, systemInstruction, userParts, temperature = 0.4) {
  if (!env || !env.AI || typeof env.AI.run !== "function") return null;
  const hasInlineImages = Array.isArray(userParts) && userParts.some((p) => p && p.inlineData && p.inlineData.data);
  if (hasInlineImages) return null;
  const userText = (Array.isArray(userParts) ? userParts : [])
    .map((p) => (p && typeof p.text === "string" ? p.text : ""))
    .filter(Boolean)
    .join("\n\n")
    .trim();
  if (!userText) return null;

  const cfModels = [
    "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    "@cf/meta/llama-3.1-8b-instruct-fast"
  ];
  for (const cfModel of cfModels) {
    try {
      const out = await env.AI.run(cfModel, {
        messages: [
          {
            role: "system",
            content: String(systemInstruction || "") + "\nCRITICAL: Respond with ONLY a valid JSON object matching the requested fields. Do NOT wrap in markdown explanations."
          },
          { role: "user", content: userText }
        ],
        temperature: Math.max(0.1, Math.min(0.9, Number(temperature) || 0.4)),
        max_tokens: 3072
      });
      if (out && typeof out === "object" && out.response && typeof out.response === "object") {
        _lastGeminiTextDiag = { code: "ok_cf_ai", status: 200, modelId: cfModel, detail: "" };
        return out.response;
      }
      const rawTxt = typeof out === "string" ? out : String((out && (out.response || out.result || "")) || "");
      const parsed = parseLooseJsonObject(rawTxt);
      if (parsed) {
        _lastGeminiTextDiag = { code: "ok_cf_ai", status: 200, modelId: cfModel, detail: "" };
        return parsed;
      }
    } catch (_cfErr) {}
  }
  return null;
}

async function callGeminiJson(env, systemInstruction, userParts, temperature = 0.4, responseSchema = null, fastVoiceOpts = null) {
  const apiKey = getGeminiKey(env);
  if (await isKidsDeskWalletGuardTripped(env)) {
    _lastGeminiTextDiag = { code: "wallet_guard", status: 429, modelId: "", detail: "Daily Wallet Guard safety spend cap reached — reset or raise cap in HQ." };
    return null;
  }
  const isFast = Boolean(fastVoiceOpts && fastVoiceOpts.fast);
  const baseTextRoster = isFast
    ? ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.6-flash"]
    : ["gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.6-flash"];
  const orderedWithCache = (_cachedWorkingTextModel && !_unavailableTextModels.has(_cachedWorkingTextModel))
    ? [_cachedWorkingTextModel, ...baseTextRoster.filter((m) => m !== _cachedWorkingTextModel)]
    : baseTextRoster;
  const textModels = orderedWithCache.filter((m) => !_unavailableTextModels.has(m));
  if (!textModels.length) {
    _unavailableTextModels.clear();
    textModels.push(...baseTextRoster);
  }

  const customSafety = (fastVoiceOpts && Array.isArray(fastVoiceOpts.safetySettings)) ? fastVoiceOpts.safetySettings : null;
  const gemTimeoutMs = (fastVoiceOpts && Number(fastVoiceOpts.timeoutMs) > 0)
    ? Number(fastVoiceOpts.timeoutMs)
    : (isFast ? 6500 : 12000);

  if (apiKey && Date.now() >= _geminiBillingCooldownUntil) {
    bumpKidsDeskHqMetrics(env, { geminiCalls: 1, geminiTextCalls: 1 }).catch(() => {});
    const gateways = getOrderedGoogleGateways(apiKey);
    let deadGateways = new Set();

    for (const modelId of textModels) {
      const is25 = modelId.startsWith("gemini-2.5");
      const is3Plus = modelId.startsWith("gemini-3");
      const omitTemp = modelId.startsWith("gemini-3.6") || modelId.startsWith("gemini-3.7") || modelId.startsWith("gemini-3.8") || modelId.startsWith("gemini-4");
      const genCfg = {
        maxOutputTokens: (fastVoiceOpts && (fastVoiceOpts.maxTokens || fastVoiceOpts.maxOutputTokens)) ? (fastVoiceOpts.maxTokens || fastVoiceOpts.maxOutputTokens) : 4096,
        responseMimeType: "application/json"
      };
      if (!omitTemp && typeof temperature === "number") {
        genCfg.temperature = temperature;
      }
      if (responseSchema) genCfg.responseSchema = responseSchema;
      if (is3Plus) {
        genCfg.thinkingConfig = { thinkingLevel: "LOW" };
      } else if (is25) {
        genCfg.thinkingConfig = { thinkingBudget: 0 };
      }

      for (const gw of gateways) {
        if (deadGateways.has(gw)) continue;
        const isVertex = (gw === "vertex");
        const reqPayload = isVertex
          ? {
              systemInstruction: { role: "system", parts: [{ text: systemInstruction }] },
              contents: [{ role: "user", parts: userParts }],
              generationConfig: genCfg
            }
          : {
              systemInstruction: { parts: [{ text: systemInstruction }] },
              contents: [{ role: "user", parts: userParts }],
              generationConfig: genCfg
            };
        if (customSafety && !isVertex) reqPayload.safetySettings = customSafety;

        const endpoint = buildGoogleGenerateContentUrl(gw, modelId, apiKey);
        let resp = await fetchWithAbortTimeout(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(reqPayload)
        }, gemTimeoutMs);

        if (resp && resp.status === 400 && (genCfg.thinkingConfig || responseSchema || customSafety)) {
          const bareCfg = omitTemp
            ? { maxOutputTokens: 4096, responseMimeType: "application/json" }
            : { temperature, maxOutputTokens: 4096, responseMimeType: "application/json" };
          resp = await fetchWithAbortTimeout(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: isVertex ? { role: "system", parts: [{ text: systemInstruction }] } : { parts: [{ text: systemInstruction }] },
              contents: [{ role: "user", parts: userParts }],
              generationConfig: bareCfg
            })
          }, gemTimeoutMs);
        }

        if (!resp) {
          _lastGeminiTextDiag = { code: "network_timeout", status: 504, modelId, detail: `Timed out on ${gw}/${modelId}.` };
          continue;
        }

        if (!resp.ok) {
          const errJson = await resp.json().catch(() => null);
          const errMsg = String(errJson?.error?.message || `HTTP ${resp.status}`);
          _lastGeminiTextDiag = { code: "http_" + resp.status, status: resp.status, modelId, detail: errMsg.slice(0, 180) };
          if (resp.status === 401 || resp.status === 403 || /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|credentials|prepayment credits are depleted/i.test(errMsg)) {
            deadGateways.add(gw);
            continue;
          }
          if (resp.status === 404 || /no longer available|not found|retired|deprecated/i.test(errMsg)) {
            if (gw === (String(apiKey || "").startsWith("AQ.") ? "vertex" : "aistudio")) {
              _unavailableTextModels.add(modelId);
            }
          }
          continue;
        }

        const data = await resp.json().catch(() => null);
        const blockReason = data?.promptFeedback?.blockReason || "";
        const finishReason = data?.candidates?.[0]?.finishReason || "";
        if (blockReason || /^(?:SAFETY|PROHIBITED_CONTENT|IMAGE_SAFETY|BLOCKLIST)$/i.test(String(finishReason))) {
          _lastGeminiTextDiag = {
            code: "safety_declined",
            status: 422,
            modelId,
            detail: `Photo filter declined (${blockReason || finishReason}) — try cropping closer to the face/shoulders or a brighter photo.`
          };
          break;
        }

        const allParts = data?.candidates?.[0]?.content?.parts || [];
        const nonThoughtText = allParts
          .filter((p) => p && !p.thought && typeof p.text === "string")
          .map((p) => p.text)
          .join("\n")
          .trim();

        const parsedPrimary = parseLooseJsonObject(nonThoughtText);
        if (parsedPrimary) {
          _cachedGoogleGateway = gw;
          _cachedWorkingTextModel = modelId;
          _lastGeminiTextDiag = { code: "ok", status: 200, modelId, detail: gw };
          return parsedPrimary;
        }

        for (let i = allParts.length - 1; i >= 0; i--) {
          const pTxt = allParts[i] && typeof allParts[i].text === "string" ? allParts[i].text : "";
          const parsedPart = parseLooseJsonObject(pTxt);
          if (parsedPart) {
            _cachedGoogleGateway = gw;
            _cachedWorkingTextModel = modelId;
            _lastGeminiTextDiag = { code: "ok", status: 200, modelId, detail: gw };
            return parsedPart;
          }
        }
      }
      if (deadGateways.size >= gateways.length) {
        _geminiBillingCooldownUntil = Date.now() + 12000;
        break;
      }
    }
  }

  // Seamless Cloudflare Workers AI Llama-3.3 JSON Author/Director Fallback when Gemini key is mismatched or throttled!
  const cfFallback = await callWorkersAiJsonFallback(env, systemInstruction, userParts, temperature);
  if (cfFallback) return cfFallback;

  if (!apiKey) {
    _lastGeminiTextDiag = { code: "missing_key", status: 503, modelId: "", detail: "AI author key is not configured on this Worker." };
  }
  return null;
}

async function callOpenAiImageFallback(env, promptText, aspectRatio = "") {
  const oaKey = getOpenAiKey(env);
  if (!oaKey) return null;
  const size = aspectRatio === "3:4" ? "1024x1536" : (aspectRatio === "16:9" ? "1536x1024" : "1024x1024");
  for (const oaModel of ["gpt-image-1", "dall-e-3"]) {
    const body = oaModel === "gpt-image-1"
      ? { model: oaModel, prompt: String(promptText || "").slice(0, 3800), n: 1, size, quality: "medium" }
      : { model: oaModel, prompt: String(promptText || "").slice(0, 3800), n: 1, size: size === "1024x1536" ? "1024x1792" : "1024x1024", response_format: "b64_json" };
    const resp = await fetchWithAbortTimeout("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${oaKey}`
      },
      body: JSON.stringify(body)
    }, 18000);
    if (!resp || !resp.ok) continue;
    const d = await resp.json().catch(() => null);
    const b64 = d?.data?.[0]?.b64_json;
    if (b64 && b64.length > 200) {
      _lastGeminiImageDiag = { code: "ok_openai", status: 200, detail: oaModel };
      return { base64: b64, mimeType: "image/png" };
    }
  }
  return null;
}

async function callWorkersAiFluxImageFallback(env, promptText) {
  if (!env || !env.AI || typeof env.AI.run !== "function") return null;
  // Clean reference-index wording so pure text-to-image FLUX.1 Schnell paints the full character & scene crisply!
  const cleanedFluxPrompt = String(promptText || "")
    .replace(/matching Reference Image \d+\s*\([^)]*\)\s*(?:100%\s*faithfully)?/gi, "")
    .replace(/Reference Image \d+/gi, "the character")
    .replace(/Update the attached children's picture-book character portrait while keeping the exact same child's core identity/gi, "Full-body children's picture-book character portrait of ONE single standing child figure")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1950);
  if (!cleanedFluxPrompt) return null;

  try {
    const fluxOut = await env.AI.run("@cf/black-forest-labs/flux-1-schnell", {
      prompt: cleanedFluxPrompt,
      steps: 6
    });
    const norm = await normalizeWorkersAiImageOutput(fluxOut);
    if (norm && norm.base64) {
      _lastGeminiImageDiag = { code: "ok_cf_flux", status: 200, detail: "flux-1-schnell" };
      return norm;
    }
  } catch (fluxErr) {
    _lastGeminiImageDiag = {
      code: "flux_err",
      status: 503,
      detail: String((fluxErr && fluxErr.message) || "Edge painter error").slice(0, 140)
    };
  }
  return null;
}

async function callGeminiMultimodalImage(env, promptText, referenceImages = [], aspectRatio = "") {
  if (await isKidsDeskWalletGuardTripped(env)) {
    _lastGeminiImageDiag = { code: "wallet_guard", status: 429, detail: "Daily AI safety spend cap reached — try again tomorrow." };
    return null;
  }
  const apiKey = getGeminiKey(env);
  let lastErrSnippet = "";

  if (apiKey) {
    bumpKidsDeskHqMetrics(env, { geminiCalls: 1, geminiImageCalls: 1 }).catch(() => {});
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

    // Full active December 2026 Gemini Image roster (Nano Banana 2 Lite gemini-3.1-flash-lite-image + Pro + 2.5 fallback)!
    const baseImageRoster = [
      "gemini-3.1-flash-lite-image",
      "gemini-3-pro-image"
    ];
    const orderedImgWithCache = (_cachedWorkingImageModel && !_unavailableImageModels.has(_cachedWorkingImageModel))
      ? [_cachedWorkingImageModel, ...baseImageRoster.filter((m) => m !== _cachedWorkingImageModel)]
      : baseImageRoster;
    const imageModels = orderedImgWithCache.filter((m) => !_unavailableImageModels.has(m));
    if (!imageModels.length) {
      _unavailableImageModels.clear();
      imageModels.push(...baseImageRoster);
    }
    const gateways = getOrderedGoogleGateways(apiKey);
    const deadGateways = new Set();

    for (const modelId of imageModels) {
      for (const gw of gateways) {
        if (deadGateways.has(gw)) continue;
        const endpoint = buildGoogleGenerateContentUrl(gw, modelId, apiKey);
        const cfg = aspectRatio
          ? { responseModalities: ["TEXT", "IMAGE"], imageConfig: { aspectRatio } }
          : { responseModalities: ["TEXT", "IMAGE"] };

        let resp = await fetchWithAbortTimeout(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts }],
            generationConfig: cfg
          })
        }, 14000);

        if (!resp) continue;
        if (!resp.ok) {
          const errJson = await resp.json().catch(() => null);
          const errMsg = String(errJson?.error?.message || "");
          lastErrSnippet = `${gw}/${modelId} (${resp.status}): ${errMsg.slice(0, 120)}`;
          if (resp.status === 401 || resp.status === 403 || /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|credentials|prepayment credits are depleted/i.test(errMsg)) {
            deadGateways.add(gw);
            continue;
          }
          if (resp.status === 404 || /no longer available|not found|retired|deprecated/i.test(errMsg)) {
            if (gw === (String(apiKey || "").startsWith("AQ.") ? "vertex" : "aistudio")) {
              _unavailableImageModels.add(modelId);
            }
          }
          if (resp.status === 400 && aspectRatio) {
            const resp2 = await fetchWithAbortTimeout(endpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                contents: [{ role: "user", parts }],
                generationConfig: { responseModalities: ["TEXT", "IMAGE"] }
              })
            }, 14000);
            if (resp2 && resp2.ok) {
              const d2 = await resp2.json().catch(() => null);
              for (const p of (d2?.candidates?.[0]?.content?.parts || [])) {
                if (p.inlineData && p.inlineData.data) {
                  _cachedGoogleGateway = gw;
                  _cachedWorkingImageModel = modelId;
                  _lastGeminiImageDiag = { code: "ok", status: 200, detail: `${gw}/${modelId}` };
                  return { base64: p.inlineData.data, mimeType: p.inlineData.mimeType || "image/png" };
                }
              }
            }
          }
          // Try next active model instead of aborting!
          continue;
        }

        const data = await resp.json().catch(() => null);
        const cParts = data?.candidates?.[0]?.content?.parts || [];
        for (const p of cParts) {
          if (p.inlineData && p.inlineData.data) {
            _cachedGoogleGateway = gw;
            _cachedWorkingImageModel = modelId;
            _lastGeminiImageDiag = { code: "ok", status: 200, detail: `${gw}/${modelId}` };
            return {
              base64: p.inlineData.data,
              mimeType: p.inlineData.mimeType || "image/png"
            };
          }
        }
      }
      if (deadGateways.size >= gateways.length) break;
    }
  }

  // Fallback 2: OpenAI Image Painter (when OPENAI_API_KEY is configured)
  const oaImg = await callOpenAiImageFallback(env, promptText, aspectRatio);
  if (oaImg) return oaImg;

  // Fallback 3: Cloudflare Workers AI FLUX.1 Schnell Neural Storybook Painter (hasAI: true on production!)
  const fluxImg = await callWorkersAiFluxImageFallback(env, promptText);
  if (fluxImg) return fluxImg;

  _lastGeminiImageDiag = {
    code: "image_unavailable",
    status: 503,
    detail: lastErrSnippet || "Our AI painter is momentarily busy — tap Retry Painting ($0) to paint now."
  };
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

  const edgeCache = getEdgeCacheObj();
  const edgeReq = new Request("https://edge-r2.kidsdesk.internal/orbie_isolated_clean_v1", { method: "GET" });
  if (edgeCache) {
    try {
      const hit = await edgeCache.match(edgeReq);
      if (hit && hit.ok) {
        const j = await hit.json();
        if (j && j.base64) {
          _memOrbieAnchorRef = j;
          return j;
        }
      }
    } catch (_) {}
  }

  const orbiePrompt =
    "Isolated clean character cutout on a plain solid cream-ivory backdrop (#F5F2EB) with zero scenery, zero wooden walls, and zero text: " +
    "Orbie is a smooth round glossy sky-blue floating sphere with a soft pale-gold outer glow halo, rosy pink cheeks, a tiny cute nose dot, and a happy open black-ink smile and cheerful eyes. " +
    "STRICT SHAPE LOCK: Smooth round sphere ONLY — strictly NO arms, NO legs, NO hands, and strictly NO detached planetary or Saturn rings.";
  const gen = await callGeminiMultimodalImage(env, orbiePrompt, [], "1:1");
  if (gen) {
    _memOrbieAnchorRef = gen;
    await storeImageInR2OrDataUrl(env, r2Key, gen);
    if (edgeCache) {
      await edgeCache.put(edgeReq, new Response(JSON.stringify(gen), {
        status: 200,
        headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=2592000" }
      })).catch(() => {});
    }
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

  const track = body.track === "interactive" || body.track === "linear" ? body.track : "all";
  let pool = [];
  if (Array.isArray(body.catalogPool) && body.catalogPool.length >= 10 && body.catalogPool.length <= 300) {
    pool = body.catalogPool
      .filter(s => s && typeof s.id === "string" && typeof s.title === "string")
      .map(s => ({
        id: String(s.id).trim().slice(0, 48),
        title: String(s.title).trim().slice(0, 140),
        whyLesson: String(s.whyLesson || "").trim().slice(0, 120)
      }));
  } else {
    if (!env || !env.ASSETS) return jsonResponse({ ok: false, fallbackLocal: true }, 503);
    const catUrl = new URL("/books/catalog-index.json", request.url);
    const catRes = await env.ASSETS.fetch(new Request(catUrl.toString()));
    if (!catRes.ok) return jsonResponse({ ok: false, fallbackLocal: true }, 503);
    const catalog = await catRes.json();
    pool = (catalog.stories || []).filter(s => track === "all" || s.track === track);
  }
  const allowedIds = new Set(pool.map(s => s.id));

  const compactCatalog = pool.map(s => `${s.id} | ${s.title} | ${s.whyLesson}`).join("\n");
  const kidName = safeChildDisplayName(body.kidName, "friend");
  const orbName = safeCompanionOrbName(body.orbName);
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
  const acc = await resolveVerifiedAccount(request, body, env);
  if (!acc.isCreator) {
    const sp = await verifySpendPassToken(env, body.spendPassToken, ["book_session", "sibling_create", "char_change"]);
    if (!sp.valid) {
      body.photos = [];
      body = null;
      return jsonResponse({ ok: false, error: sp.error || "Please unlock your Custom Book or Custom Sibling session first." }, 402);
    }
  }
  const cap = await checkAndIncrementRateCap(env, request, body, "photo_to_dna_scan", 18, "daily");
  if (!cap.allowed) {
    body.photos = [];
    body = null;
    return jsonResponse({ ok: false, error: "Maximum photo scans used today. Try the Character Walkthrough anytime!" }, 429);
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

    const dnaSchema = {
      type: "OBJECT",
      properties: {
        hasLongHairLock: { type: "BOOLEAN" },
        isBoyPresentation: { type: "BOOLEAN" },
        anatomicalPrompt: { type: "STRING" }
      },
      required: ["hasLongHairLock", "isBoyPresentation", "anatomicalPrompt"]
    };

    const blindRobotSafety = [
      { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_HATE_SPEECH", threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_SEXUALLY_EXPLICIT", threshold: "BLOCK_ONLY_HIGH" },
      { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_ONLY_HIGH" }
    ];

    // BLIND ROBOT STORYBOOK ILLUSTRATOR METHOD:
    // Translates visual art landmarks into instructions for a blind robot artist who never sees the photo!
    const sys =
      "You are a visual feature translator writing precise cartoon-character instructions for a BLIND ROBOT STORYBOOK ARTIST. " +
      "The blind robot cannot see the reference image(s) at all—it can ONLY draw an original illustrated storybook hero from the exact colors, shapes, proportions, and clothing/hair landmarks you write down, and the raw image buffers are deleted from memory immediately after your text blueprint is created. " +
      "Never identify real people or infer private identity; describe strictly observable visual illustration traits for a wholesome children's book character.\n" +
      "MANDATORY BLIND-ROBOT LANDMARK RULES:\n" +
      "1. MULTI-PHOTO ANTI-AVERAGING: Never average hair length across windblown, tucked, or angled shots. Measure MAXIMUM resting hair drop and exact wave/curl texture (Type 1A pin-straight through Type 4C tight coils, parting, bangs/fringe, and root-to-tip sun highlights) from the clearest front or head-and-shoulders view.\n" +
      "2. LONG-HAIR COLLAR & CHEST ANTI-BIAS LOCK: If hair reaches or passes the shirt collar or shoulders (especially on a boy-presenting character, where a blind robot would mistakenly default to a short haircut), set hasLongHairLock=true and include verbatim in anatomicalPrompt: " +
      "'long hair extending 2–3 inches past the shoulders onto the upper chest well below the shirt collar — strictly NOT short, NOT chin-length, NOT ear-length, NOT cropped.'\n" +
      "3. FACE, EYES & SMILE DETAILS FOR THE BLIND ROBOT: Describe face contour, warm skin tone plus rosy cheek/nose glow, freckles, or dimples, eye shape, exact iris color (explicitly naming true hazel when the iris blends a golden-amber/light-brown center with olive-green or honey-hazel outer flecks, or exact blue, green, amber, or deep brown) with dark outer limbal rings, eyebrow shape/color, nose tip shape, exact open-smile tooth landmarks (such as a central front-tooth gap with smaller side teeth, a missing front tooth, or an even grin), and glasses if worn.\n" +
      "4. STORYBOOK PROPORTIONS, OUTFIT & LONG-HAIR BOY ANTI-BIAS: Specify cartoon head-to-height stature ratio (5.0 to 7.0 heads tall, calibrated to an illustrated ~" + heroAge + "-year-old storybook protagonist), natural kid skin texture/freckles, build, and outfit colors/garments with zero brand logos or printed words. CRITICAL ANTI-BIAS RULE: NEVER assume a young child (~4–10 years old) wearing a casual t-shirt is a girl solely because they have long wavy or blonde hair past the shoulders—many boys wear long surfer/skater hair! Check facial bone structure, brow, jaw, clothing cut, and any role hint carefully, and never add unrequested feminine eyelashes or sassy poses.\n" +
      "Return JSON with hasLongHairLock (boolean), isBoyPresentation (boolean), and anatomicalPrompt (a rich 180–230 word visual blueprint written so the blind robot draws an unmistakable storybook match).";

    const roleHint = body.siblingRole === "brother" ? " (Character role: brother / boy)" : (body.siblingRole === "sister" ? " (Character role: sister / girl)" : "");
    parts.push({ text: `Character first name label: ${heroName}${roleHint}. Write the 180–230 word Blind-Robot Storybook Character JSON blueprint from the visual traits shown in the attached reference image(s).` });

    const extracted = await callGeminiJson(env, sys, parts, 0.2, dnaSchema, {
      safetySettings: blindRobotSafety,
      timeoutMs: 26000
    });

    // IMMEDIATE RAM DISPOSAL OF ALL IMAGE PARTS!
    for (let i = 0; i < parts.length; i++) parts[i] = null;
    parts.length = 0;

    if (!extracted || !extracted.anatomicalPrompt) {
      const rawDiag = String((_lastGeminiTextDiag && _lastGeminiTextDiag.detail) || "");
      const friendlyDiag = (!rawDiag || /models\/|update your code|HTTP \d+|API_KEY|googleapis/i.test(rawDiag))
        ? "Could not match photo features right now — please tap Match Features & Preview to try again!"
        : rawDiag;
      return jsonResponse({ ok: false, errorCode: (_lastGeminiTextDiag && _lastGeminiTextDiag.code) || "vision_failed", error: friendlyDiag }, 503);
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
const ILLUSTRATION_STYLE_SPECS = {
  watercolor: {
    id: "watercolor",
    label: "Soft Watercolor",
    anchorStyleClause: "Warm hand-inked pen-and-ink linework with soft layered translucent watercolor and gouache washes on textured cold-press cotton rag paper.",
    directorCraftNote: "warm hand-inked pen-and-ink linework with layered soft watercolor washes on cold-press rag paper",
    pageStyleLock:
      "Heirloom children's hardcover picture-book illustration in warm hand-inked pen-and-ink linework with layered soft watercolor and gouache washes on textured cold-press cotton rag paper, rich foreground/midground/background environmental depth, warm atmospheric lighting, expressive natural faces, clean five-fingered hands, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks."
  },
  storybook: {
    id: "storybook",
    label: "Classic Storybook",
    anchorStyleClause: "Classic Golden-Age hardcover picture-book painterly gouache and rich warm brushstroke illustration style with luminous storybook warmth.",
    directorCraftNote: "classic Golden-Age hardcover picture-book painterly gouache with rich warm brushstrokes and luminous lighting",
    pageStyleLock:
      "Classic Golden-Age children's hardcover picture-book illustration in rich opaque painterly gouache and warm velvety brushwork, lush cinematic foreground/midground/background depth, golden storybook lighting, expressive natural faces, clean five-fingered hands, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks."
  },
  colored_pencil: {
    id: "colored_pencil",
    label: "Colored Pencil & Pastel",
    anchorStyleClause: "Hand-drawn textured colored-pencil and soft chalk-pastel children's book illustration on warm toothy cream paper with visible artistic pencil grain.",
    directorCraftNote: "hand-drawn textured colored-pencil and soft chalk-pastel strokes on toothy cream paper",
    pageStyleLock:
      "Artisanal children's picture-book illustration hand-drawn in richly layered colored pencil and soft chalk pastel on toothy cream paper, visible fine pencil grain, gentle cozy lighting, rich foreground/midground/background depth, expressive natural faces, clean five-fingered hands, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks."
  },
  comic_ink: {
    id: "comic_ink",
    label: "Bold Comic Ink",
    anchorStyleClause: "Crisp expressive black-ink cartoon linework with vibrant cel-shaded Sunday comic adventure colors and clean highlights.",
    directorCraftNote: "crisp expressive black-ink adventure cartoon linework with vibrant cel-shaded comic book colors",
    pageStyleLock:
      "Vibrant children's graphic-novel and Sunday adventure illustration with crisp expressive black-ink linework, bold cel-shaded color palettes, lively foreground/midground/background depth, dynamic lighting, expressive natural faces, clean five-fingered hands, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks."
  },
  clay_3d: {
    id: "clay_3d",
    label: "3D Clay & Felt",
    anchorStyleClause: "Handcrafted stop-motion sculpted polymer clay and cozy felted-wool storybook character style with tactile miniature studio lighting.",
    directorCraftNote: "handcrafted stop-motion sculpted polymer clay and cozy felted-wool miniature diorama textures",
    pageStyleLock:
      "Charming handcrafted stop-motion children's storybook diorama made of sculpted matte polymer clay and cozy stitched wool-felt textures, warm tilt-shift miniature studio lighting, rich foreground/midground/background depth, expressive natural faces, clean five-fingered hands, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks."
  },
  anime_storybook: {
    id: "anime_storybook",
    label: "Storybook Gouache Anime",
    anchorStyleClause: "Wholesome all-ages Japanese storybook animation character design with fine organic warm-sepia ink lineart, soft gouache and watercolor shading, authentic skull-and-socket anime eye construction (natural 4.5-to-5.5-heads-tall child proportions), and modest everyday children's adventure attire (if wearing traditional kimono/yukata, strictly wrap left collar over right forming a lowercase y).",
    directorCraftNote: "wholesome all-ages Japanese pastoral storybook animation with lush hand-painted gouache and watercolor bijutsu backgrounds, warm sepia ink linework, and dappled natural light",
    pageStyleLock:
      "Wholesome all-ages Japanese pastoral storybook animation key visual with lush hand-painted gouache and watercolor background art (sunlit clouds, timber, botanical depth), fine organic warm-sepia ink linework, authentic natural child proportions and grounded expressive anime eyes with brow-and-socket depth, modest everyday kid clothing (if kimono/yukata appears, strictly wrap wearer's left over right forming a lowercase y; strictly NO adult/fanservice styling), clean five-fingered hands, ZERO text, ZERO letters, ZERO kanji, ZERO signage text, ZERO speech bubbles, ZERO watermarks."
  },
  anime_cel: {
    id: "anime_cel",
    label: "Shōnen Action Cel Anime",
    anchorStyleClause: "Authentic 1990s Japanese Shonen action TV cel-animation youth hero design (classic Akira Toriyama / 90s Shonen cel aesthetic): bold crisp black G-pen ink outlines, sculpted spiky/layered anime hair with sharp cel highlight wedges (honoring the child's exact hair color and length), expressive angular Shonen anime eyes and determined brows, quantized 3-tone hard-edged cel shadows (strictly ZERO watercolor wash or plastic 3D airbrushing), and modest practical adventure gear.",
    directorCraftNote: "classic 1990s Japanese Shonen action cel-animation key visual with bold black G-pen ink outlines, quantized 3-tone hard cel shadows, bright golden rim lighting, dynamic foreshortened action poses, and white anime speed lines",
    pageStyleLock:
      "Authentic all-ages 1990s Japanese Shonen action cel-animation key visual: bold black G-pen ink outlines, sculpted anime hair with crisp cel highlight wedges, expressive classic angular Shonen anime eyes, quantized 3-tone hard-edged cel shading (zero watercolor wash, zero muddy airbrushing), bright golden aura rim lighting, dynamic low-angle and foreshortened action camera framing with crisp anime speed lines on peak beats, wholesome youth hero in modest adventure attire (strictly NO fanservice or gore), clean five-fingered hands, ZERO text, ZERO letters, ZERO kanji, ZERO signage text, ZERO speech bubbles, ZERO watermarks."
  },
  anime_kodomo: {
    id: "anime_kodomo",
    label: "Cozy Kodomo Chibi",
    anchorStyleClause: "Wholesome Japanese kodomo children's picture-book anime character design using authentic 2.5-heads-tall rounded chibi child proportions, soft thick rounded warm-brown outlines, cheerful flat readable colors, and cozy modest kid clothes.",
    directorCraftNote: "wholesome Japanese kodomo picture-book chibi illustration (2.5 heads tall) with soft rounded warm outlines, bright flat colors, and cozy uncluttered rooms/gardens",
    pageStyleLock:
      "Wholesome Japanese kodomo children's picture-book anime illustration with authentic 2.5-heads-tall rounded chibi child proportions, soft slightly thick rounded warm-brown ink outlines, bright flat high-readability colors, simple cozy uncluttered storybook background, joyful friendly expressions, modest kid outfit, ZERO text, ZERO letters, ZERO kanji, ZERO signage text, ZERO speech bubbles, ZERO watermarks."
  },
  manga_bw: {
    id: "manga_bw",
    label: "Classic B&W Ink Manga",
    anchorStyleClause: "Authentic all-ages black-and-white Japanese manga character illustration in pure crisp #000000 black G-pen ink with 60-line halftone screentone dot shading on pure #FFFFFF white paper, clean child proportions, and modest everyday outfit (strictly monochrome ink, zero color, zero kanji/text).",
    directorCraftNote: "authentic all-ages black-and-white Japanese manga manuscript craft with expressive G-pen thick-to-thin black ink lines, crisp 60-line halftone screentone dots, solid black beta contrast, and pure #FFFFFF white paper",
    pageStyleLock:
      "Authentic all-ages black-and-white Japanese manga panel illustration on pure crisp #FFFFFF white paper: expressive traditional G-pen black ink line-weight variation, fine Maru-pen environmental detail, crisp 60-line black halftone screentone dot shading, clean solid black fills, subtle radial focus lines on peak discoveries, wholesome child proportions in modest clothing (kimono strictly left-over-right y-wrap if worn; strictly NO horror gore and NO fanservice), clean five-fingered hands, pure monochrome black ink on white, ZERO grey watercolor smudge, ZERO text, ZERO letters, ZERO kanji, ZERO sound-effect letters, ZERO speech bubbles, ZERO watermarks."
  },
  manga_color: {
    id: "manga_color",
    label: "Full-Color Manga",
    anchorStyleClause: "Wholesome all-ages full-color Japanese manga character illustration with crisp expressive G-pen dark ink linework, vibrant two-tone cel color fills, natural child proportions, and modest everyday adventure clothes.",
    directorCraftNote: "wholesome all-ages full-color Japanese manga panel art with crisp G-pen ink linework, vibrant cel color blocks, and dynamic manga framing",
    pageStyleLock:
      "Wholesome all-ages full-color Japanese manga panel illustration with expressive G-pen dark ink linework, vibrant clean two-tone cel color fills, lively manga camera perspective, modest everyday kid attire (strictly NO fanservice), clean five-fingered hands, ZERO text, ZERO letters, ZERO kanji, ZERO sound-effect letters, ZERO speech bubbles, ZERO watermarks."
  }
};

// ============================================================================
// v171: ALL 34 LOCKED STYLES (7 SECTIONS), MATCHED WRITING VOICES & HARD GUARDRAILS
// ============================================================================
const KD_ALL_34_MEDIUM_BAN_LIST =
  "origami, folded paper, paper sculpture, quilled paper, paper theater, paper cutout, cardboard, corrugated, masking tape, clay, claymation, polymer clay, felt, wool felt, yarn, plush, watercolor, watercolour, gouache, wax crayon, crayon, chalk, chalkboard, slate, pencil sketch, graphite, ballpoint, scribble, blueprint, prussian blue, reticle, die-cut, sticker, stained glass, lead came, mosaic, tesserae, snap-brick, plastic brick, LEGO, blocky, voxel, pixel, halftone, Ben-Day, screentone, sakuga, cel-shaded, hard-cel, rubber-hose, sepia cel, impasto, oil paint, oil canvas, serigraph, screenprint, color-block, teardrop-eyed, keepsake figurine, or blacklight";

function kdScrubAll34ArtMediums(raw) {
  let s = String(raw || "");
  if (!s) return s;
  s = s.replace(/\b(?:origami|claymation|watercolor|watercolour|stained-glass|stained\s+glass|screentone|halftone|ben-day|impasto|papercraft|cut-paper|paper-cutout|quilled-paper|paper-sculpture|snap-brick|wax-crayon|pixel-art|cel-shaded|hard-cel|sakuga|rubber-hose|oil-painted|oil-canvas|acrylic-painted|mosaic-tile|blacklight-glow|blacklight|uv-reactive|die-cut|serigraph|screenprinted|color-block|prussian-blue|corrugated-cardboard)\s+(?=[a-zA-Z])/gi, "");
  s = s.replace(/\b(?:folded\s+paper|layered\s+paper|sculpted\s+paper|polymer\s+clay|modeling\s+clay|wool\s+felt|wax\s+crayon|plastic\s+brick|corrugated\s+cardboard|chalkboard\s+slate|dusty\s+chalk|colored\s+chalk|ballpoint\s+ink|graphite\s+pencil|die-cut\s+sticker|stained\s+glass|stone\s+mosaic|oil\s+canvas)\s+(?=(?:apple|banana|berry|fruit|snack|cake|cookie|bread|pie|sandwich|juice|water|river|creek|brook|lake|pond|ocean|wave|tree|pine|oak|flower|leaf|fern|moss|grass|sun|moon|star|cloud|sky|bird|dog|puppy|cat|kitten|dragon|unicorn|bunny|rabbit|fox|robot|bridge|stone|rock|boulder|road|path|trail|chest|box|key|compass|lantern|bell|house|cottage|home|friend|buddy|pal|smile|hand|eye|wing|tail)s?\b)/gi, "");
  return s.replace(/[ \t]{2,}/g, " ").replace(/ +\n/g, "\n").trim();
}

function kdEnsurePage1CompanionIntro(page1Text, heroName, orbName, compRef, isBoyHero) {
  let txt = String(page1Text || "").trim();
  if (!txt) return txt;
  const poss = typeof isBoyHero === "boolean" ? (isBoyHero ? "his" : "her") : "their";
  if (compRef && compRef.hasCompanion && !compRef.hasProperName && compRef.bareSpecies) {
    const spLow = String(compRef.bareSpecies || "").toLowerCase().trim();
    if (spLow) {
      const spEsc = spLow.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const bareTheRe = new RegExp("\\b(the)\\s+((?:little|baby|green|golden|fluffy|clever|friendly|playful|tiny|sweet|loyal)\\s+)*(" + spEsc + ")\\b", "i");
      const introBeforeRe = new RegExp("\\b(?:his|her|their|a|an|one|pet|companion|sidekick|friend|buddy|pal)\\s+(?:[a-z-]+\\s+){0,3}" + spEsc + "\\b", "i");
      const mBare = bareTheRe.exec(txt);
      const mIntro = introBeforeRe.exec(txt);
      if (mBare && (!mIntro || mBare.index < mIntro.index)) {
        const adj = mBare[2] ? mBare[2] : "little ";
        const rep = `${poss} loyal pet ${adj}${mBare[3].toLowerCase()}`;
        txt = txt.slice(0, mBare.index) + rep + txt.slice(mBare.index + mBare[0].length);
      } else if (!mBare && !mIntro) {
        // Companion was omitted completely on Page 1 — weave in cleanly right after heroName if present
        const heroEsc = String(heroName || "Hero").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const hMatch = new RegExp("\\b" + heroEsc + "\\b").exec(txt);
        if (hMatch) {
          const afterIdx = hMatch.index + hMatch[0].length;
          const rest = txt.slice(afterIdx);
          if (!/^\s*(?:'s|’s)\b/.test(rest)) {
            txt = txt.slice(0, afterIdx) + ` (with ${poss} pet ${spLow})` + rest;
          }
        }
      }
    }
  }
  return txt;
}

function kdExtractLineEndWord(line) {
  const clean = String(line || "").replace(/[^A-Za-z'\s-]/g, " ").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  return parts.length ? parts[parts.length - 1].toLowerCase() : "";
}

function kdCheckVerseQuality(pages, heroName, orbName, properCompName) {
  if (!Array.isArray(pages) || pages.length < 5) return { ok: false, reason: "fewer than 5 pages" };
  const bannedEndWords = new Set(
    [heroName, orbName, properCompName]
      .map(x => String(x || "").trim().toLowerCase())
      .filter(x => x.length >= 2)
  );
  for (let i = 0; i < pages.length; i++) {
    const lines = String(pages[i] || "").split(/\n+/).map(l => l.trim()).filter(Boolean);
    if (lines.length < 4) return { ok: false, reason: `Page ${i + 1} has ${lines.length} lines instead of 4 AABB lines` };
    const ends = lines.slice(0, 4).map(kdExtractLineEndWord);
    for (let li = 0; li < 4; li++) {
      if (bannedEndWords.has(ends[li])) {
        return { ok: false, reason: `Page ${i + 1} line ${li + 1} puts character name "${ends[li]}" at the rhyme end` };
      }
    }
    if ((ends[0] && ends[0] === ends[1]) || (ends[2] && ends[2] === ends[3])) {
      return { ok: false, reason: `Page ${i + 1} repeats the identical word at the end of a rhyming pair` };
    }
  }
  return { ok: true, reason: "" };
}

Object.assign(ILLUSTRATION_STYLE_SPECS, {
  // ---------------- SECTION 1: CLASSIC & KEEPSAKE STORYBOOKS (#1 - #5) ----------------
  style_01: {
    id: "style_01", displayNum: 1, sectionId: "sec_classic", label: "Classic Storybook",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: false,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — CLASSIC PICTURE-BOOK PROSE (#1): Write warm, timeless hardcover read-aloud narrative prose with natural dialogue, rich sensory verbs, and heartfelt camaraderie.",
    anchorStyleClause: ILLUSTRATION_STYLE_SPECS.watercolor.anchorStyleClause,
    directorCraftNote: ILLUSTRATION_STYLE_SPECS.watercolor.directorCraftNote,
    pageStyleLock: ILLUSTRATION_STYLE_SPECS.watercolor.pageStyleLock
  },
  style_whimsical_rhyme: {
    id: "style_whimsical_rhyme", displayNum: 2, sectionId: "sec_classic", label: "Whimsical Rhyme Ink",
    allowColoring: true, nativeBwColorable: false, isVerseStyle: true, skipVectorOrbieRef: true,
    writingMode: "aabb_verse",
    authorVoicePrompt: "VOICE — BOUNCY 4-LINE AABB RHYMING VERSE (#2, Dr. Seuss Craft Standard): Write ONE musical 4-line AABB stanza per page (4 full lines separated by newlines) in bouncy 4-beat anapestic picture-book meter. Use 100% natural spoken American English sentences with all articles ('a', 'an', 'the') intact (ZERO dropped-article telegraph lines, ZERO Yoda word-order inversions, ZERO archaic filler like 'twas/o'er/doth, ZERO same-word or slant rhymes, and keep all character names mid-line, NEVER at the end of a line!).",
    orbieClause: "a whimsical hand-inked cross-hatched sky-blue floating sphere with lively dip-pen tick marks, cheerful black-ink cartoon eyes, and a wide playful grin",
    anchorStyleClause: "Whimsical classic 1960s rhyming picture-book dip-pen India-ink cross-hatching and exuberant curvy linework washed with bright primary spot-color watercolor accents (cerulean blue, poppy red, sunshine yellow, spring green) on warm cream paper.",
    directorCraftNote: "whimsical classic 1960s rhyming picture-book dip-pen black-ink cross-hatching with leaning crooked bridges, curvy Seussian hills, and bright spot-color watercolor washes",
    pageStyleLock: "100% classic whimsical 1960s rhyming picture-book illustration in expressive black dip-pen ink linework, playful cross-hatching, gently curving whimsical architecture and trees, and vibrant spot-color watercolor washes on warm cream storybook paper, expressive faces, clean five-fingered hands, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks."
  },
  style_02: {
    id: "style_02", displayNum: 3, sectionId: "sec_classic", label: "Pocket Doodle",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — GENTLE EARLY-READER COZY PROSE (#3): Write crystal-clear, cozy, gentle everyday sentences with playful gentle sound words (like 'splash, splash' or 'tip-tap') built for young listeners.",
    orbieClause: "a minimalist flat pastel-blue vector doodle circle with thick dark-brown rounded outline, tiny solid dark oval dot eyes, pink oval cheek blushes, and tiny smile",
    anchorStyleClause: "100% minimalist flat pastel vector doodle character design: thick uniform dark-brown rounded outlines, flat candy-pastel color fills with ZERO shading gradients, 2-heads-tall rounded cute proportions, tiny solid dark-brown oval button eyes set wide apart, pink oval cheek blushes.",
    directorCraftNote: "minimalist flat pastel vector doodle world with thick uniform dark-brown rounded outlines, flat candy-pastel fills, scalloped lollipop trees, and zero gradients",
    pageStyleLock: "100% minimalist flat pastel vector doodle illustration: EVERY single object—sky, trees, props, sidekick, orb, and child—drawn purely in flat candy-pastel vector shapes with thick uniform dark-brown rounded outlines and ZERO shading gradients or realistic textures, tiny solid dark oval dot eyes, pink oval cheek blushes, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks."
  },
  style_teardrop_color: {
    id: "style_teardrop_color", displayNum: 4, sectionId: "sec_classic", label: "Teardrop Keepsake — Soft Pastel",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — TENDER HEARTFELT KEEPSAKE PROSE (#4): Write gentle, tender, kindhearted storybook prose centered on caring for small things, thoughtfulness, quiet warmth, and sweet friendship.",
    orbieClause: "a soft pastel baby-blue keepsake floating sphere with expressive glossy teardrop-shaped eyes, rosy pastel blushes, and a sweet gentle smile",
    anchorStyleClause: "Vintage 1980s tender pastel keepsake illustration (Precious Moments pastel watercolor & fine pencil-ink aesthetic): sweet rounded child proportions (4.2 heads tall), iconic soulful glossy teardrop-shaped eyes preserving the child's iris color, rosy pastel cheeks, delicate fine brown-pencil outlines, and soft buttercream, sky-blue, mint, and rose watercolor washes.",
    directorCraftNote: "vintage 1980s tender pastel keepsake picture-book world with fine brown-pencil linework, soft pastel watercolor washes, tiny meadow blossoms, and soulful teardrop-shaped eyes",
    pageStyleLock: "100% vintage 1980s tender pastel keepsake storybook illustration: fine warm-brown pencil-ink outlines, soft buttercream/blush/meadow-pastel watercolor washes on warm cream paper, sweet keepsake child proportions with soulful expressive teardrop-shaped eyes, matching teardrop-eyed sidekick and soft pastel-blue floating orb, ZERO text, ZERO signatures, ZERO letters, ZERO watermarks."
  },
  style_teardrop_bw: {
    id: "style_teardrop_bw", displayNum: 5, sectionId: "sec_classic", label: "Teardrop Keepsake — Shaded Pencil",
    allowColoring: false, nativeBwColorable: true, isVerseStyle: true, skipVectorOrbieRef: true,
    writingMode: "aabb_verse",
    authorVoicePrompt: "VOICE — SWEET KEEPSAKE LULLABY VERSE (#5): Write ONE gentle, soothing 4-line AABB rhyming lullaby stanza per page (4 full lines separated by newlines) in natural spoken American English with all articles intact, soft peaceful imagery, exact phonetic rhymes, ZERO same-word rhymes, and all character names kept mid-line.",
    anchorBackdropClause: "PLAIN CLEAN PURE WHITE DRAWING PAPER (#FFFFFF)",
    orbieClause: "a finely shaded monochrome graphite-pencil floating sphere with sweet teardrop-shaped eyes, soft pencil-blush cheeks, and a gentle smile",
    anchorStyleClause: "Monochrome hand-shaded graphite-pencil keepsake character drawing on pure #FFFFFF white paper (Precious Moments B&W shaded pencil sketch aesthetic, zero color): crisp dark graphite outlines with soft velvety pencil shading, sweet rounded keepsake proportions, and soulful glossy teardrop-shaped eyes.",
    directorCraftNote: "monochrome hand-shaded graphite-pencil keepsake storybook drawing on clean white paper with crisp outlines, delicate pencil tonal shading, and soulful teardrop-shaped eyes ready for reading or coloring",
    pageStyleLock: "100% monochrome hand-drawn shaded graphite-pencil keepsake illustration on clean pure #FFFFFF white paper (STRICTLY black-and-white graphite pencil only — ZERO color): crisp dark pencil contours paired with soft tonal graphite shading, soulful teardrop-shaped eyes on the child, sidekick, and floating orb, open white paper highlights suitable for coloring, ZERO text, ZERO artist signatures, ZERO letters, ZERO watermarks."
  },

  // ---------------- SECTION 2: ANIME & MANGA (#6 - #8) ----------------
  style_sakuga_multi: {
    id: "style_sakuga_multi", displayNum: 6, sectionId: "sec_anime", label: "Full-Color Multi-Panel Sakuga Anime",
    allowColoring: true, nativeBwColorable: false, isMultiPanelSpread: true, skipVectorOrbieRef: false,
    writingMode: "multi_panel_anime",
    authorVoicePrompt: "VOICE — AUTHENTIC JAPANESE ANIME STRIP COMPACT CORNER BALLOONS (#6): Write crisp, ultra-concise anime strip dialogue (3–8 words per balloon!) so corner balloons stay small and never crowd the art. Keep 'caption' blank on pages 2–4 (only a short 5–8 word setup caption on Page 1). Natural English anime dialogue (ZERO romaji).",
    anchorStyleClause: "Vibrant modern full-color theatrical sakuga anime character design: razor-crisp dark anime ink linework, dynamic multi-highlight jewel anime eyes, vivid two-tone + rim-light cel shading, expressive anime hair locks.",
    directorCraftNote: "authentic Japanese multi-panel anime strip page divided by crisp white manga gutters and thin black ink panel frames into 3-to-4 clean panels withcharacters framed in the lower two-thirds of each panel leaving open sky/wall upper corners",
    pageStyleLock: "Authentic Japanese full-color anime comic strip page on pure white bristol margins (3:4 vertical manga strip divided by clean white gutters and crisp thin black ink panel borders into dynamic strip panels: top wide panel, middle reaction/action panel, lower forward-motion panel): vivid sakuga cel shading, luminous painted anime scenery, characters positioned in the lower 70% of each panel with open plain sky or plain background negative space in the upper corners (STRICTLY NEVER draw empty boxes, blank rectangles, speech bubbles, text, letters, or sound-effect characters inside the artwork)."
  },
  style_13: {
    id: "style_13", displayNum: 7, sectionId: "sec_anime", label: "Straight-Line B&W Multi-Panel Manga",
    allowColoring: false, nativeBwColorable: true, isMultiPanelSpread: true, skipVectorOrbieRef: true,
    writingMode: "multi_panel_manga",
    authorVoicePrompt: "VOICE — AUTHENTIC KISHOTENKETSU MANGA STRIP COMPACT BALLOONS (#7): Write crisp, ultra-concise Japanese manga strip dialogue (3–8 words per balloon!) following Kishotenketsu pacing so corner balloons stay compact and leave the manga art wide open. Keep 'caption' blank on pages 2–4 (only a short 5–8 word intro caption on Page 1). Natural English manga dialogue (ZERO romaji).",
    anchorBackdropClause: "PLAIN PURE WHITE MANGA BRISTOL PAPER (#FFFFFF)",
    orbieClause: "a crisp black-ink G-pen manga floating sphere on pure white paper with clean radial ink speed-ticks and a cheerful inked face (zero color, zero gray fill)",
    anchorStyleClause: "100% pure crisp straight-line black-and-white Japanese G-pen manga character art (#000000 India ink lines on pure #FFFFFF white paper, ZERO color, ZERO muddy gray halftone screentone fills so kids can color inside clean white spaces): razor-sharp tapered ink lines, expressive manga eyes, clean cross-hatched ink accents.",
    directorCraftNote: "authentic Japanese straight-line black-and-white manga strip page divided by clean white gutters and thin black ink panel borders into 3-to-4 crisp panels with characters framed in the lower 70% of each panel and open white upper corners",
    pageStyleLock: "Authentic Japanese straight-line monochrome black-and-white tankobon manga strip page (#000000 India ink on pure #FFFFFF white paper — ZERO color, ZERO muddy gray washes, ZERO heavy dark fills so open areas stay bright white and colorable): 3:4 manga strip divided by clean white gutters and crisp thin black ink panel borders into clean manga panels with characters framed in the lower 70% and open plain white sky/wall space in the upper corners (STRICTLY NEVER draw empty boxes, blank rectangles, speech bubbles, text, letters, or kanji/kana inside the artwork)."
  },
  style_12: {
    id: "style_12", displayNum: 8, sectionId: "sec_anime", label: "Clean-Line Hard-Cel Anime",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: false,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — CINEMATIC TV-ANIME ADVENTURE PROSE (#8): Write brisk, cinematic TV-anime episode adventure prose with clear 5-page cause-and-effect momentum and snappy team banter (strictly NO rhyming and ZERO romaji).",
    anchorStyleClause: "Razor-clean hard-cel TV anime character illustration: ultra-crisp uniform fine dark lineart, hard-edged 2-tone cel shadow blocks (zero airbrush blur), glossy expressive animated eyes, vibrant anime color palette.",
    directorCraftNote: "crisp clean-line hard-cel TV anime adventure frame with sharp 2-tone cel-shaded characters over rich hand-painted gouache sky-and-nature backgrounds",
    pageStyleLock: "Razor-sharp clean-line hard-cel TV anime key visual: ultra-clean dark cel outlines, crisp hard-edged two-tone cel character shading (zero muddy gradients) set against luminous painted anime backgrounds with sunlit clouds and crisp foliage, modest everyday kid attire, clean five-fingered hands, ZERO text, ZERO kanji, ZERO speech bubbles, ZERO watermarks."
  },

  // ---------------- SECTION 3: CARTOONS & FUNNIES (#9 - #12) ----------------
  style_90s_toon: {
    id: "style_90s_toon", displayNum: 9, sectionId: "sec_cartoons", label: "90s Wacky Toon",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — ZANY 90s SLAPSTICK COMEDY PROSE (#9): Write punchy, hilarious Saturday-morning cartoon comedy prose packed with bug-eyed double-takes, crooked comic timing, and goofy physical chain reactions.",
    orbieClause: "a wacky 1990s hand-inked sky-blue cartoon orb with asymmetrical big expressive cartoon eyes, crooked grin, and motion wiggle ticks",
    anchorStyleClause: "1990s creator-driven Saturday-morning wacky TV cartoon cel aesthetic (Rocko's Modern Life / 90s Nicktoons style): wonky hand-inked thick-and-thin black outlines, slightly asymmetrical expressive big eyes, playful off-kilter cartoon proportions, and vibrant hand-painted watercolor-gouache cel colors.",
    directorCraftNote: "zany 1990s hand-inked wacky TV animation cel with crooked tilted perspectives, wonky arches, expressive bug-eyed cartoon reactions, and punchy 90s cel colors",
    pageStyleLock: "100% authentic 1990s wacky Saturday-morning cartoon animation cel illustration: lively hand-inked thick-and-thin black outlines, crooked off-kilter background angles (tilted stones, curving trees), hilariously expressive cartoon faces and double-take poses, vibrant 90s cel-painted colors, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks."
  },
  style_14: {
    id: "style_14", displayNum: 10, sectionId: "sec_cartoons", label: "Classic 1930s Ink",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — BOUNCY OLD-TIMEY CARTOON MISCHIEF PROSE (#10): Write jaunty, whistle-and-skip vintage cartoon prose full of lively motion verbs, playful sound pops ('plink!', 'boing!'), and merry trio teamwork.",
    orbieClause: "a vintage 1930s sepia-ink rubber-hose floating ball with classic black pie-slice eyes and a bouncy vintage cartoon grin",
    anchorStyleClause: "Authentic 1932 vintage sepia-and-cream rubber-hose cartoon character cel: black ink on warm sepia-cream wash, classic black pie-slice eyes, curved rubber-hose noodle limbs, white 4-finger cartoon gloves, and oversized vintage cartoon shoes.",
    directorCraftNote: "1932 vintage sepia-and-cream monochrome rubber-hose animation cel on aged film stock with pie-cut eyes, swaying vintage cartoon scenery, and subtle film grain",
    pageStyleLock: "100% authentic 1932 vintage sepia-and-cream rubber-hose animation cel on aged film stock with subtle film grain and vignette (strictly warm sepia, cream, and black ink monochrome—ZERO modern full color): bouncy rubber-hose limbs, classic black pie-slice eyes, white cartoon gloves, pie-eyed rubber-hose sidekick and orb, swaying 1930s ink-and-wash background, ZERO text, ZERO letters, ZERO watermarks."
  },
  style_scribble_wild: {
    id: "style_scribble_wild", displayNum: 11, sectionId: "sec_cartoons", label: "Wild Scribble-Tangle Toon",
    allowColoring: false, nativeBwColorable: true, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — FRAZZLED HIGH-ENERGY BONKERS COMEDY PROSE (#11): Write breathless, high-energy, wildly funny comic pandemonium prose where small surprises spark hilarious over-the-top reactions before clever teamwork wins.",
    anchorBackdropClause: "PLAIN CLEAN PURE WHITE PAPER (#FFFFFF)",
    orbieClause: "a chaotic swirling black-ink scribble-tangle floating ball with wide pop-out white cartoon eyes, tiny pinpoint pupils, and a hilarious grin",
    anchorStyleClause: "Chaotic high-energy black-ink scribble-tangle cartoon drawing on pure #FFFFFF white paper (3B wild chaotic doodle creature & kid style, zero color): energetic tangled black pen loops building the hair, outfit, and limbs paired with hilarious big round white pop-eyes and tiny pinpoint pupils.",
    directorCraftNote: "chaotic black-ink scribble-tangle comedy illustration on pure white paper with energetic frantic pen loops, wide pop-eyes, and open white paper spaces ready for coloring",
    pageStyleLock: "100% monochrome chaotic black-ink scribble-tangle cartoon comedy drawing on pure #FFFFFF white paper (STRICTLY black ink on white paper — ZERO color): hilarious wide white pop-eyes with tiny pupils, energetic swirling chaotic pen-scribble textures forming the child, wacky scribble sidekick, scribble orb, and scenery with clean white paper background ready for reading or coloring, ZERO text, ZERO letters, ZERO watermarks."
  },
  style_15: {
    id: "style_15", displayNum: 12, sectionId: "sec_cartoons", label: "Sunday Funnies",
    allowColoring: true, nativeBwColorable: false, isComic: true, skipVectorOrbieRef: true,
    writingMode: "comic_strip",
    authorVoicePrompt: "VOICE — CLASSIC 1950s–60s COLOR SUNDAY NEWSPAPER FUNNIES (#12): Write warm, lively, classic American Sunday-newspaper adventure & family-humor strip dialogue (like classic Dondi, Dennis the Menace, and Gasoline Alley Sunday pages) with brisk setup-to-payoff panel momentum and natural back-and-forth exchanges.",
    anchorBackdropClause: "WARM AGED CREAM SUNDAY NEWSPRINT PAPER (#F4EAD5)",
    orbieClause: "a classic brush-inked vintage newsprint sky-blue floating sphere with warm ink crosshatching and a cheerful expressive comic-strip face",
    anchorStyleClause: "Authentic vintage 1950s–1960s American Sunday newspaper color comic-section character illustration on warm aged cream newsprint (#F4EAD5): expressive brush-and-nib black India ink outlines with classic feather crosshatching, flat 4-color vintage newspaper engraving inks (muted brick-red, warm ochre-yellow, dusty cadet-blue, plaid flannel tones, soft warm rose skin tint), subtle vintage newsprint paper grain.",
    directorCraftNote: "authentic 1950s–1960s American Sunday newspaper color comic strip panel on warm aged newsprint with brush-and-nib black India ink crosshatching and flat 4-color vintage newsprint red, ochre, olive, and cadet-blue engraving inks",
    pageStyleLock: "Authentic vintage 1950s–1960s American Sunday newspaper color comic strip panel on warm aged cream newsprint (#F4EAD5): classic brush-and-nib black India ink outlines and expressive ink crosshatching, flat 4-color vintage newspaper engraving palette (warm brick-red, golden ochre, dusty cadet-blue, muted sage-olive, plaid shirt details, and soft rose flesh tones — NOT neon modern pop-art), subtle aged newsprint grain, characters framed in the lower 72% with open sky/wall headroom above, clean five-fingered hands, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks."
  },
  style_peanuts_strip: {
    id: "style_peanuts_strip", displayNum: 35, sectionId: "sec_cartoons", label: "Good Ol' Neighborhood Strip",
    allowColoring: true, nativeBwColorable: false, isComic: true, isPeanutsStrip: true, skipVectorOrbieRef: true,
    writingMode: "comic_peanuts",
    authorVoicePrompt: "VOICE — 1960s DEADPAN KID-PHILOSOPHY & RUNNING-IRONY NEIGHBORHOOD STRIP (#35): Write pint-sized kids speaking with earnest, deadpan, slightly over-serious grown-up vocabulary about an everyday kid predicament ('Actually, on principle, I shouldn\'t even be here..', 'Always my motto...', 'Good grief..'), using conversational double-dot pauses ('..' and '...'), polite full-name direct address, a quietly ticking background countdown or detail across the middle panels, a stunned 2–5 word penultimate twist, and an affectionate melodramatic final sigh ('I can\'t stand it... I just can\'t stand it....')!",
    anchorBackdropClause: "FLAT PASTEL BUTTERCUP-YELLOW VINTAGE 1960s NEWSPRINT WASH (#F6E79D) ON AGED CREAM NEWSPRINT",
    orbieClause: "a minimalist wobbly dip-pen black-ink circle filled with a flat pastel robin's-egg blue newsprint wash and two tiny expressive ink dot eyes and simple curved smile",
    anchorStyleClause: "Authentic 1960s mid-century minimalist American newspaper comic-strip pen-and-ink character art (flexible Esterbrook steel dip-nib on aged newsprint): slightly tremulous, organic variable-weight black India-ink linework, endearing round head (~1:2.5 head-to-body ratio) with simple expressive black dot eyes, tiny curved nose, expressive eyebrows, classic horizontal-striped or zig-zag sweater and simple shoes, colored with flat unshaded vintage 1960s Sunday-supplement pastel watercolor/newsprint washes.",
    directorCraftNote: "minimalist 1960s flexible dip-pen black India-ink newspaper comic strip panel with simple round-headed comic characters beside a spare minimalist ink ground line, low brick wall, or wooden booth against a single flat unshaded vintage pastel newsprint sky wash (rotating buttercup yellow, dusty rose-pink, robin's-egg mint-teal, and soft periwinkle across panels)",
    pageStyleLock: "Authentic 1960s mid-century minimalist American Sunday newspaper comic-strip panel on aged newsprint: slightly tremulous expressive flexible dip-pen black India-ink linework, endearing round-headed comic-strip proportions with simple dot eyes, tiny curved nose, and striped/zig-zag sweater, spare minimalist staging (a single ink horizon grass line, simple low brick wall, wooden stand, or sidewalk — STRICTLY ZERO busy/realistic background clutter), backed by ONE flat unshaded vintage 1960s Sunday-newsprint pastel color wash filling the sky (buttercup yellow #F6E79D, dusty rose-pink #E8B8C0, robin's-egg mint-teal #8FC5C1, or soft periwinkle #B7CCE2), characters positioned in the lower 66% leaving generous flat pastel sky headroom at the top, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks."
  },

  // ---------------- SECTION 4: SKETCHBOOK, CHALK, STICKERS & BLUEPRINTS (#13 - #18) ----------------
  style_sticker: {
    id: "style_sticker", displayNum: 13, sectionId: "sec_sketch", label: "Sticker Page",
    allowColoring: false, nativeBwColorable: false, isStickerPage: true, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — UPBEAT SCRAPBOOK ADVENTURE PROSE (#13): Write punchy, upbeat best-crew adventure prose full of enthusiasm, quick teamwork calls, and collectible discovery moments.",
    anchorBackdropClause: "SOLID FLAT PALE-AQUA KEY SHEET (#D8F3FA) SURROUNDING A THICK CRISP PURE-WHITE (#FFFFFF) DIE-CUT VINYL STICKER OUTLINE",
    orbieClause: "a glossy die-cut sky-blue vinyl sticker orb surrounded by its own thick crisp #FFFFFF white die-cut sticker border and subtle contact drop shadow",
    anchorStyleClause: "Vibrant glossy die-cut vinyl sticker character illustration surrounded by a thick, continuous, closed pure-white (#FFFFFF) die-cut vinyl sticker border and subtle sticker edge shadow against a flat solid uniform pale-aqua key sheet (#D8F3FA).",
    directorCraftNote: "playful die-cut vinyl sticker-sheet scene composed of 4 to 6 separate full-color glossy die-cut vinyl stickers (hero sticker, sidekick sticker, Orbie sticker, and key landmark/treasure prop stickers) each wrapped in a thick closed pure-white (#FFFFFF) die-cut sticker rim arranged cleanly with open space between stickers over a flat solid uniform key background (#D8F3FA)",
    pageStyleLock: "100% authentic die-cut vinyl sticker-pack collage arranged cleanly on a COMPLETELY FLAT, SOLID, UNIFORM PALE-AQUA KEY SHEET (#D8F3FA — zero gradients or textures on the background sheet so the stickers cut out cleanly!): render the child hero, floating blue orb, sidekick, and 2–3 key scene landmarks/props as distinct vibrant glossy vinyl stickers, EVERY sticker completely enclosed by a thick, crisp, continuous pure-white (#FFFFFF) die-cut vinyl sticker border with a tiny crisp edge shadow and generous clean flat background space between stickers, ZERO text, ZERO letters, ZERO watermarks."
  },
  style_chalkboard: {
    id: "style_chalkboard", displayNum: 14, sectionId: "sec_sketch", label: "Classroom Chalkboard",
    allowColoring: false, nativeBwColorable: false, isChalkboardPage: true, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — CLEVER CLUE-SPOTTING & CURIOSITY PROSE (#14): Write observant, clever outdoor-detective curiosity prose where noticing a smart physical detail (shapes, ripples, tracks, shadows) cracks the mystery.",
    anchorBackdropClause: "DARK FOREST-GREEN CLASSROOM SLATE CHALKBOARD (#18392B)",
    orbieClause: "a hand-drawn dusty sky-blue chalk circle on dark green slate with white chalk eyes and a cheerful chalk grin",
    anchorStyleClause: "Sparse, charming multi-color dusty classroom chalk character drawing on a dark green slate chalkboard (#18392B): crisp powdery pastel-chalk strokes (white, sky-blue, sunshine-yellow, coral, mint-green chalk) with authentic chalk dust grain and dark slate showing cleanly between lines.",
    directorCraftNote: "sparse multi-color hand-drawn dusty chalk illustration on a dark green classroom chalkboard slate (#18392B) with powdery chalk lines, clean open dark-green slate breathing room so kids can add their own chalk drawings, and zero chalk text/words",
    pageStyleLock: "100% authentic hand-drawn multi-color dusty chalk illustration on a dark forest-green classroom slate chalkboard (#18392B): sparse, clean, expressive powdery chalk strokes in white, sky blue, warm yellow, soft coral, and mint green leaving plenty of authentic dark-green slate visible inside and around forms (NEVER dense heavy oil-pastel full coverage), ZERO written chalk words, ZERO equations, ZERO letters, ZERO numbers, ZERO watermarks."
  },
  style_10: {
    id: "style_10", displayNum: 15, sectionId: "sec_sketch", label: "Wax Crayon Doodle",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — PLAYFUL KID-VOICE IMAGINATION PROSE (#15): Write warm, spontaneous, joyful kid-level storytelling brimming with excitement and best-friend enthusiasm.",
    orbieClause: "a cheerful hand-scribbled sky-blue wax-crayon circle with blue crayon eyes and a happy crayon smile",
    anchorStyleClause: "Authentic charming child's hand-drawn crumbly wax-crayon character drawing on textured white sketchbook paper with visible waxy strokes and natural white paper gaps.",
    directorCraftNote: "charming child's hand-drawn crumbly wax-crayon drawing on textured white sketchbook paper with visible waxy strokes and white paper gaps",
    pageStyleLock: "100% authentic hand-drawn crumbly wax-crayon drawing on textured white sketchbook paper: EVERY tree, sky cloud, prop, sidekick, orb, and child is drawn entirely with thick, energetic, textured wax-crayon strokes leaving natural white paper tooth gaps and waxy pigment build-up, ZERO smooth digital gradients, ZERO text, ZERO letters, ZERO watermarks."
  },
  style_sketchpad: {
    id: "style_sketchpad", displayNum: 16, sectionId: "sec_sketch", label: "Pencil Sketchpad",
    allowColoring: false, nativeBwColorable: true, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — EXPLORER FIELD-JOURNAL PROSE (#16): Write observant, vivid outdoor-explorer field-adventure prose noticing trail landmarks, light, distances, and clever hands-on teamwork.",
    anchorBackdropClause: "PLAIN CLEAN WHITE SKETCHPAD PAPER (#FFFFFF)",
    orbieClause: "a finely sketched graphite-pencil floating sphere with gentle cross-hatched shading and a friendly sketched smile",
    anchorStyleClause: "Artisanal monochrome #2 graphite-pencil character sketch on clean white toothy sketchpad paper (#FFFFFF, zero color): confident expressive pencil linework, light directional hatch shading, and clean white paper areas suitable for coloring.",
    directorCraftNote: "naturalist explorer's monochrome graphite-pencil sketchpad illustration on crisp white toothy paper with expressive pencil contours, light hatching, and open white areas ready for coloring",
    pageStyleLock: "100% monochrome hand-drawn #2 graphite-pencil sketchpad illustration on clean white toothy drawing paper (#FFFFFF — STRICTLY graphite pencil only, ZERO color): expressive dark pencil contours, light natural cross-hatch shading, detailed nature/explorer scenery with clean open white paper highlights ready for reading or coloring, ZERO text, ZERO handwritten notes, ZERO letters, ZERO watermarks."
  },
  style_scribble_loop: {
    id: "style_scribble_loop", displayNum: 17, sectionId: "sec_sketch", label: "Ballpoint Scribble Portrait",
    allowColoring: false, nativeBwColorable: true, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — SPONTANEOUS DAYDREAM SPARK PROSE (#17): Write kinetic, lively daydream-spark adventure prose capturing sudden flashes of curiosity that pull the whole trio into quick motion.",
    anchorBackdropClause: "PLAIN CLEAN PURE WHITE PAPER (#FFFFFF)",
    orbieClause: "a lifelike continuous-line looping black-ballpoint-pen scribble sphere with clear expressive eyes and smile",
    anchorStyleClause: "Artistic lifelike continuous-loop black fine-liner/ballpoint scribble illustration on pure #FFFFFF white paper (3A lifelike continuous-contour scribble portrait style, zero color): layered rhythmic looping ink lines building lifelike volume, warm readable child facial features and eyes, and airy white paper spaces.",
    directorCraftNote: "lifelike continuous-loop black ballpoint/fine-liner scribble art on crisp white paper where rhythmic looping contour lines build natural 3D volume while leaving airy white spaces ready for coloring",
    pageStyleLock: "100% monochrome lifelike continuous-loop black ballpoint-pen scribble illustration on pure #FFFFFF white paper (STRICTLY black ink loops on white paper — ZERO color, ZERO goofy cartoon bug-eyes): rhythmic overlapping continuous ink loops sculpting lifelike proportions, warm expressive child face, looping-ink sidekick, looping-ink orb, and scenery with airy white paper spaces suitable for coloring, ZERO text, ZERO signatures, ZERO letters, ZERO watermarks."
  },
  style_blueprint: {
    id: "style_blueprint", displayNum: 18, sectionId: "sec_sketch", label: "Inventor's Blueprint",
    allowColoring: false, nativeBwColorable: false, isBlueprintTargetLocked: true, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — DETECTIVE & SECRET-INVENTION MYSTERY PROSE (#18): Write sharp junior-inventor & detective mystery prose noticing angles, depths, hidden mechanisms, and clever rigged rescue tools.",
    anchorBackdropClause: "DEEP PRUSSIAN-BLUE ARCHITECTURAL BLUEPRINT SHEET (#0D3B66) WITH FAINT TECHNICAL DRAFTING GRID",
    orbieClause: "a crisp white-cyan technical-ink drafted sphere on Prussian blue (strictly ZERO outer rings, ZERO crosshairs, and ZERO target circles around Orbie!)",
    anchorStyleClause: "Crisp white (#FFFFFF) and ice-cyan (#A8E6FF) technical drafting-pen character illustration drawn directly on a rich Prussian-blue cyanotype inventor's blueprint sheet (#0D3B66) with fine architectural grid lines and clean white cross-hatched shading.",
    directorCraftNote: "white-and-cyan technical drafting-ink illustration on a deep Prussian-blue (#0D3B66) inventor's blueprint sheet featuring an architectural/underwater X-ray cutaway view and ONE single white target-lock crosshair reticle + dotted sightline locked strictly onto the hidden target object in the scene (NEVER circling Orbie or the characters)",
    pageStyleLock: "100% authentic Prussian-blue (#0D3B66) cyanotype inventor's blueprint illustration drawn entirely in crisp white (#FFFFFF) and ice-cyan (#A8E6FF) technical drafting ink over a subtle blueprint grid with an X-ray cutaway view into water/walls/ground: include ONE single crisp white target-lock crosshair reticle + dotted sightline extending from the hero's eyes straight onto ONLY the scene's target clue/object (STRICTLY ZERO target circles, rings, or reticles around the floating orb, the child, or the pet sidekick!), ZERO text, ZERO numbers, ZERO letters, ZERO watermarks."
  },

  // ---------------- SECTION 5: PAPER & CARDBOARD ART (#19 - #22) ----------------
  style_08: {
    id: "style_08", displayNum: 19, sectionId: "sec_paper", label: "Paper Theater",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — ONCE-UPON-A-STAGE FAIRY-TALE PROSE (#19): Write enchanting 'Once upon a morning...' fairy-tale storybook prose full of wonder, secret keys, and warm stage-lit magic.",
    orbieClause: "a concentric layered sky-blue cut-cardstock paper circle with tiny cut-paper eyes and smile casting a crisp paper drop shadow",
    anchorStyleClause: "3D multi-layered matte colored construction-paper cutout collage figure crafted purely from overlapping razor-cut cardstock paper shapes with distinct 3D drop shadows between paper layers (zero painted brushstrokes).",
    directorCraftNote: "overhead studio photograph of a multi-layered 3D cut-cardstock paper shadowbox lightbox diorama with crisp paper edges and deep drop shadows between every paper plane",
    pageStyleLock: "Overhead studio photograph of a 100% 3D multi-layered matte colored construction-paper cutout shadowbox diorama (ZERO painted gradients or drawn ink lines): EVERY tree, wave, prop, geometric cut-paper sidekick, paper orb, and cut-paper child is built solely from stacked razor-cut overlapping cardstock paper layers casting real 3D drop shadows, ZERO text, ZERO letters, ZERO watermarks."
  },
  style_09: {
    id: "style_09", displayNum: 20, sectionId: "sec_paper", label: "Origami Theater",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — CALM, CLEVER FOLKTALE PROSE (#20): Write poised, clear, clever folktale prose where calm observation and smart teamwork solve what haste cannot.",
    orbieClause: "a crisp faceted polyhedral folded blue origami paper sphere",
    anchorStyleClause: "Studio macro photograph of an angular 100% folded origami paper sculpture figure built entirely from crisp geometric paper folds, sharp creases, and patterned washi paper clothing (zero smooth curved organic surfaces).",
    directorCraftNote: "studio macro photograph of a 100% folded geometric origami paper diorama with accordion-pleated paper water, angular folded paper trees, and sharp paper creases everywhere",
    pageStyleLock: "Studio macro photograph of a 100% folded geometric origami paper sculpture diorama (ZERO smooth organic or painted surfaces): EVERY single object—pleated paper terrain, angular folded origami trees, props, folded origami sidekick, polyhedral origami orb, and angular creased origami child—is constructed purely from crisp folded paper facets and creases, ZERO text, ZERO letters, ZERO watermarks."
  },
  style_paper_3d: {
    id: "style_paper_3d", displayNum: 21, sectionId: "sec_paper", label: "3D Paper Sculpture",
    allowColoring: false, nativeBwColorable: false, isPaperSculpture3D: true, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — ENCHANTED MINIATURE-WORLD WONDER PROSE (#21): Write vivid, immersive sensory discovery prose exploring tiny hidden beacons, eddies, and miniature wonders.",
    orbieClause: "a 3D sculpted concentric curled-ribbon sky-blue paper sphere with layered dark-paper pupils, white paper eye catchlights, and a curved cut-paper smile",
    anchorStyleClause: "Macro studio photograph of an intricate 3D sculpted & quilled layered-paper figurine crafted from curved matte archival paper forms, rolled paper locks of hair, sculpted paper clothing folds, and expressive eyes made with layered colored-paper irises, dark pupils, and white paper catchlights (strictly NEVER blank hollow eyes!).",
    directorCraftNote: "100% full-bleed immersive macro photograph INSIDE a lush 3D sculpted & quilled paper world (strictly NEVER sitting on an open book, pop-up page, or tabletop!) with curled paper waves, layered paper foliage, warm studio backlighting, and layered colored-paper irises",
    pageStyleLock: "100% full-bleed immersive macro studio photograph INSIDE an intricate 3D sculpted and quilled layered-paper world filling the entire frame edge-to-edge (STRICTLY NEVER show an open book, pop-up book spine, page edges, desk, or tabletop!): sculpted curved matte paper child, sculpted 3D paper sidekick, sculpted paper orb, curled paper water ribbons, and layered paper trees with warm cinematic depth of field, and EVERY character's eyes crafted with distinct layered colored-paper irises, dark paper pupils, and tiny white paper catchlights (NEVER blank hollow white eyes!), ZERO text, ZERO letters, ZERO watermarks."
  },
  style_cardboard: {
    id: "style_cardboard", displayNum: 22, sectionId: "sec_paper", label: "Cardboard Box-Fort Craft",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — EPIC BACKYARD MAKE-BELIEVE & BUILDER PROSE (#22): Write spirited backyard-expedition builder prose with imaginative crew teamwork and clever kid-rigged contraptions.",
    orbieClause: "a layered corrugated-cardboard disc sphere painted sky-blue with tempera brush dabs, drawn marker eyes, and a masking-tape tab",
    anchorStyleClause: "Macro craft photograph of an imaginative handmade corrugated-cardboard character sculpture built from stacked brown corrugated cardboard layers showing fluted edges, beige masking-tape joints, and bright kid-friendly tempera-paint accents.",
    directorCraftNote: "immersive macro photograph of a handmade corrugated-cardboard box-fort world with visible fluted cardboard edges, masking-tape seams, and bright painted cardboard scenery",
    pageStyleLock: "100% immersive macro photograph of an imaginative handmade corrugated-cardboard craft diorama: EVERY bridge, tree, wave, prop, cardboard sidekick, painted cardboard orb, and cardboard child figure is built from real brown corrugated cardboard with visible wavy fluted edges, masking-tape joins, and cheerful painted tempera color accents under warm afternoon light, ZERO text, ZERO shipping labels, ZERO letters, ZERO watermarks."
  },

  // ---------------- SECTION 6: 3D TOYS & HANDCRAFTED WORLDS (#23 - #27) ----------------
  style_04: {
    id: "style_04", displayNum: 23, sectionId: "sec_toys3d", label: "Blocktopia",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — QUEST & OBSTACLE-RUN ADVENTURE PROSE (#23): Write lively cooperative quest & obstacle-jumping adventure prose with timing, teamwork, and exciting trail discoveries.",
    orbieClause: "a smooth 3D blocky-game sky-blue plastic sphere with a flat 2D black smiley decal",
    anchorStyleClause: "Authentic 3D blocky smooth-plastic game avatar: cylindrical smooth rounded head, 3D blocky hairpiece, flat 2D face decal preserving exact eye color and smile, rectangular blocky torso, rectangular blocky arms and rectangular blocky legs (no claw hands).",
    directorCraftNote: "100% in-engine 3D blocky voxel and smooth-plastic rectangular-part game world with geometric cube-canopy trees and blocky terrain",
    pageStyleLock: "100% authentic in-engine 3D blocky smooth-plastic game world screenshot (ZERO 2D painted elements): EVERY tree, rock, building, prop, sidekick, and avatar is built strictly out of smooth-plastic geometric 3D rectangular blocks and voxel parts, starring the classic blocky avatar with cylindrical head, flat 2D face decal, and rectangular blocky torso and limbs, ZERO text, ZERO letters, ZERO UI HUD, ZERO watermarks."
  },
  style_05: {
    id: "style_05", displayNum: 24, sectionId: "sec_toys3d", label: "Snap Brick Studio",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — HANDS-ON BUILDER & FIX-IT TEAMWORK PROSE (#24): Write clever hands-on builder and fix-it teamwork prose where assembling or rigging a smart tool together saves the day.",
    orbieClause: "a translucent sky-blue plastic snap-brick dome sphere mounted on a clear plastic stand rod with a pad-printed happy face",
    anchorStyleClause: "Macro studio photograph of a real physical glossy ABS plastic snap-brick toy figure: cylindrical plastic head, molded plastic hairpiece matching the child's hair color and length, pad-printed eyes and smile, trapezoid printed plastic torso, classic C-grip plastic hands, and hinged plastic brick-figure legs.",
    directorCraftNote: "macro studio photograph of a 100% physical interlocking ABS plastic snap-brick set with visible round plastic studs on every tree, wall, water tile, and ground baseplate",
    pageStyleLock: "Macro studio photograph of a 100% real physical interlocking glossy ABS plastic snap-brick set and toy figure diorama (ZERO non-brick painted surfaces): EVERY single millimeter of ground, water, trees, props, brick-built sidekick, and printed plastic toy figure with C-grip hands is constructed from real interlocking plastic bricks, plates, slopes, translucent 1x1 water studs, and visible round studs with shallow macro depth of field, ZERO text, ZERO logos, ZERO watermarks."
  },
  style_06: {
    id: "style_06", displayNum: 25, sectionId: "sec_toys3d", label: "Clay Studio",
    allowColoring: false, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — QUIRKY STOP-MOTION COMEDY PROSE (#25): Write charming, witty British-style stop-motion comedy prose (Wallace-and-Gromit warmth) with dry humorous reactions and clever contraptions.",
    orbieClause: "a hand-rolled matte sky-blue polymer clay ball with visible clay thumbprints, two tiny pressed bead eyes, and a sculpted clay smile",
    anchorStyleClause: "Macro studio photograph of a hand-sculpted 3D stop-motion matte polymer clay figure with thick rolled-clay hair, round glossy bead eyes pressed into soft clay, visible artisan clay fingerprints, and chunky sculpted clay clothing (zero 2D drawn lines).",
    directorCraftNote: "macro studio photograph of a 100% hand-sculpted 3D stop-motion polymer clay miniature set with visible clay fingerprints, rolled-clay coils, and tabletop studio lighting",
    pageStyleLock: "Macro studio photograph of a 100% physical 3D stop-motion matte polymer clay miniature set (ZERO 2D drawing or ink outlines): EVERY single object—ground, coiled-clay water, rolled-clay trees, props, plump clay sidekick, clay orb, and clay child—is hand-sculpted from thick matte modeling clay with visible artisan fingerprints and soft miniature studio lighting, ZERO text, ZERO letters, ZERO watermarks."
  },
  style_07: {
    id: "style_07", displayNum: 26, sectionId: "sec_toys3d", label: "Felt and Yarn",
    allowColoring: false, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — COZY BEDTIME & FRIENDSHIP COMFORT PROSE (#26): Write soothing, gentle, comforting bedtime-cadence prose full of calm breezes, soft hush-and-bubble sounds, and warm friendship.",
    orbieClause: "a round quilted sky-blue wool-felt ball with diagonal quilting stitches, two tiny black bead eyes, and dark-brown embroidery-thread smile",
    anchorStyleClause: "Macro craft photograph of a hand-sewn stuffed wool-felt plush doll: chunky yarn strands for hair matching the child's hair color and length, two glossy 4-hole sewing buttons for eyes, pink felt circle cheeks, embroidered thread smile, and blanket-stitched felt clothing (zero painted surfaces).",
    directorCraftNote: "macro craft photograph of a 100% hand-sewn fuzzy wool felt, knitted yarn, satin-ribbon, and sewing-button textile diorama with visible blanket stitches everywhere",
    pageStyleLock: "Macro craft photograph of a 100% hand-sewn fuzzy wool felt, knitted yarn, quilted fabric, satin-ribbon, and sewing-button plush textile diorama (ZERO painted or drawn surfaces): EVERY sky band, cloud, tree, prop, stuffed felt sidekick, quilted felt orb, and yarn-haired button-eyed felt child is cut and sewn from real textured felt and fabric with visible embroidery stitching, ZERO text, ZERO letters, ZERO watermarks."
  },
  style_03: {
    id: "style_03", displayNum: 27, sectionId: "sec_toys3d", label: "Toybox Cinema",
    allowColoring: false, nativeBwColorable: false, skipVectorOrbieRef: false,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — ANIMATED FEATURE-FILM ADVENTURE PROSE (#27): Write cinematic animated buddy-movie adventure prose pairing warm, funny banter with big-hearted momentum.",
    anchorStyleClause: "Photorealistic 3D CGI animated feature-film character render with subsurface skin scattering, individual 3D groom-simulated hair strands, 3D fabric weave, and cinematic ray-traced studio lighting.",
    directorCraftNote: "photorealistic 3D CGI animated feature-film scene with ray-traced global illumination, 3D hair strands, volumetric sunbeams, and shallow cinema lens bokeh",
    pageStyleLock: "Photorealistic 3D CGI animated feature-film frame: ray-traced global illumination, subsurface skin scattering, individual 3D groom-simulated hair strands, tactile 3D fabric weave, rich 3D environmental depth and cinema lens bokeh, expressive 3D character faces, clean five-fingered hands, ZERO text, ZERO letters, ZERO speech bubbles, ZERO watermarks."
  },

  // ---------------- SECTION 7: FINE ART, MODERN PRINTS & GLOW (#28 - #34) ----------------
  style_16: {
    id: "style_16", displayNum: 28, sectionId: "sec_fineart", label: "1.618",
    allowColoring: false, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — DREAMLIKE RIDDLE & WONDER PROSE (#28): Write whimsical, curious Phantom-Tollbooth dream-riddle prose where odd reflections or curious clues lead to a logical, wondrous discovery.",
    orbieClause: "a surrealist 1950s classical oil-painted sapphire-blue sphere softly melting and draping like a limp pocket watch over a levitating twig while disintegrating around its halo into suspended non-touching blue atomic spheres, keeping two friendly dark pearl eyes and a gentle smile",
    anchorStyleClause: "Authentic 1950s classical surrealist oil painting on canvas (golden-ratio Renaissance trompe-l'oeil realism): clean, smooth classical oil-glazed child portrait face with weightlessly floating hair tendrils, wearing their outfit with a clean rectangular architectural sky-window cutout passing through the torso and a small half-open wooden drawer below it.",
    directorCraftNote: "authentic 1950s classical surrealist oil painting opening onto a vast luminous Mediterranean bay and craggy ochre cliffs with razor-sharp elongated late-afternoon shadows, forked wooden crutches, softly melting props, and intra-atomic levitating stones",
    pageStyleLock: "Authentic 1950s classical surrealist oil-on-canvas painting (Renaissance trompe-l'oeil oil glazes, golden-ratio composition, razor-sharp elongated late-afternoon shadows, vast luminous ochre-and-cerulean coastal cliff horizon): keep the child's face clean, warm, and recognizable in smooth classical oil paint with weightlessly floating hair filaments and a rectangular architectural horizon-window cutout + small wooden drawer in their torso, accompanied by slender surreal sidekick, melting corpuscular sapphire orb on a floating twig, forked wooden crutches, and softly melting/levitating environmental forms, ZERO text, ZERO signatures, ZERO watermarks."
  },
  style_big_eyes: {
    id: "style_big_eyes", displayNum: 29, sectionId: "sec_fineart", label: "1960s Big-Eyes Oil Canvas",
    allowColoring: false, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — SOULFUL EMPATHY & QUIET COURAGE PROSE (#29): Write poignant, soulful Velveteen-Rabbit empathy prose where noticing small overlooked things and acting with quiet bravery makes a lasting difference.",
    orbieClause: "a luminous 1960s oil-painted sky-blue floating sphere with big soulful glossy eyes and a gentle heartfelt smile",
    anchorStyleClause: "Authentic 1960s mid-century Big-Eyes oil-on-canvas portrait painting (Margaret Keane classical big-eyes oil aesthetic): huge, deeply soulful, luminous oversized eyes (2.4x normal scale) preserving exact iris color with rich oil-glaze reflections, delicate painterly oil brushwork on fine linen canvas, warm muted mid-century palette.",
    directorCraftNote: "1960s mid-century Big-Eyes oil painting on canvas with visible linen weave, soulful oversized luminous eyes on the child and sidekick, soft atmospheric oil glazes, and warm vintage tones",
    pageStyleLock: "100% authentic 1960s mid-century Big-Eyes oil-on-canvas painting: richly glazed painterly oil brushwork on textured canvas, deeply soulful oversized luminous eyes with liquid highlights on the child, big-eyed sidekick, and oil-painted blue orb, atmospheric mid-century storybook scenery, clean five-fingered hands, ZERO text, ZERO artist signatures, ZERO letters, ZERO watermarks."
  },
  style_color_block: {
    id: "style_color_block", displayNum: 30, sectionId: "sec_fineart", label: "Modern Color-Block Print",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — CRISP BIG-SKY MID-CENTURY EXPLORER PROSE (#30): Write clean, confident, sun-drenched mid-century outdoor expedition prose with clear landmarks and brisk forward stride.",
    orbieClause: "a crisp flat-screenprinted geometric cerulean-blue circle with two clean geometric dot eyes and a simple arc smile (zero black outline)",
    anchorStyleClause: "Mid-century modern geometric color-block serigraph / screenprint illustration (Charley Harper / mid-century national-park poster aesthetic, STRICTLY ZERO black ink outlines): crisp interlocking flat geometric color shapes in terracotta, ochre, forest pine, teal, and warm cream with subtle fine paper-print grain.",
    directorCraftNote: "mid-century modern geometric color-block serigraph print built entirely from crisp interlocking flat geometric shapes and warm earth-and-teal color planes with ZERO black outlines",
    pageStyleLock: "100% mid-century modern geometric color-block serigraph screenprint on matte archival paper (STRICTLY ZERO black ink outlines): bold interlocking geometric color planes and crisp silhouettes in warm terracotta, burnt orange, mustard gold, deep pine green, and slate teal forming the landscape, geometric child, geometric sidekick, and geometric blue orb with subtle screenprint ink grain, ZERO text, ZERO letters, ZERO watermarks."
  },
  style_17: {
    id: "style_17", displayNum: 31, sectionId: "sec_fineart", label: "Starry Impasto Oil",
    allowColoring: false, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — LYRICAL SKY & NATURE-WONDER PROSE (#31): Write lush, musical nature-wonder prose filled with swirling wind, singing water, starlight shimmer, and wide-eyed awe.",
    orbieClause: "a radiant sky-blue smiling sphere painted entirely in concentric swirling impasto oil-paint dashes like a glowing night star",
    anchorStyleClause: "Authentic 1889 post-impressionist heavy impasto oil portrait painted entirely in thick, raised, directional bristle and palette-knife strokes of cobalt, ochre, chrome yellow, emerald, and rose on coarse canvas (zero smooth cartoon lines).",
    directorCraftNote: "authentic 1889 post-impressionist heavy impasto oil painting built 100% from thick, rhythmic, swirling ribbons of oil paint across sky vortexes, trees, water, and figures",
    pageStyleLock: "100% authentic 1889 post-impressionist heavy impasto oil painting on coarse canvas (ZERO smooth digital lines—every square millimeter built from thick, raised, sculptural palette-knife and bristle brushstrokes): turbulent swirling cobalt-and-gold sky vortexes, flame-like swirling trees, churning oil-stroke terrain, and thick directional impasto oil strokes forming the child, sidekick, and glowing swirling blue orb, ZERO text, ZERO signatures, ZERO watermarks."
  },
  style_18: {
    id: "style_18", displayNum: 32, sectionId: "sec_fineart", label: "Stained Glass",
    allowColoring: true, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — TIMELESS HEROIC LEGEND & QUEST PROSE (#32): Write noble, warm storybook-legend quest prose celebrating true companions, quiet courage, and keeping a promise.",
    orbieClause: "a radiant concentric sapphire-and-aqua stained-glass medallion sphere with leaded black outlines and smiling glass segments",
    anchorStyleClause: "Radiant backlit cathedral stained-glass character figure composed 100% of geometric translucent colored glass shards joined by bold dark-charcoal metal lead came outlines.",
    directorCraftNote: "radiant backlit Gothic cathedral stained-glass window composed 100% of thousands of jewel-toned translucent colored glass shards soldered with thick black metal lead came lines",
    pageStyleLock: "100% radiant backlit Gothic cathedral stained-glass window (ZERO non-glass painted surfaces): EVERY single form—sky rays, trees, ground, props, faceted stained-glass sidekick, sapphire-glass orb, and stained-glass child—is built entirely from geometric translucent jewel-toned marbled glass shards soldered together with thick black metal lead came outlines with sunlight blazing from behind, ZERO text, ZERO letters, ZERO watermarks."
  },
  style_19: {
    id: "style_19", displayNum: 33, sectionId: "sec_fineart", label: "Stone Mosaic",
    allowColoring: false, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — CLASSIC AESOP-STYLE FABLE PROSE (#33): Write crisp, timeless Aesop-style fable prose showing clearly how cooperation and wisdom achieve what none could lift alone.",
    orbieClause: "a round concentric cobalt-and-turquoise glass-tesserae mosaic medallion sphere with tiled eyes and smile set in mortar",
    anchorStyleClause: "Ancient Roman / Byzantine architectural mosaic figure crafted 100% from distinct chunky square hand-cut natural stone and glazed ceramic tesserae tiles set in visible cream-gray mortar grout joints.",
    directorCraftNote: "ancient Roman architectural wall mosaic crafted 100% from chunky irregular square hand-cut stone and smalti ceramic tesserae tiles set in wide mortar joints along flowing opus vermiculatum curves",
    pageStyleLock: "100% authentic Ancient Roman / Byzantine architectural wall mosaic (ZERO smooth un-tiled paint anywhere): EVERY single square inch—concentric rings of sky tiles, curving rows of stone tree and ground tiles, props, tiled sidekick, tiled blue orb, and tiled child—is built strictly from distinct chunky hand-cut stone and ceramic tesserae tiles separated by clear mortar grout seams, ZERO text, ZERO letters, ZERO watermarks."
  },
  style_20: {
    id: "style_20", displayNum: 34, sectionId: "sec_fineart", label: "Black Light",
    allowColoring: false, nativeBwColorable: false, skipVectorOrbieRef: true,
    writingMode: "prose",
    authorVoicePrompt: "VOICE — MAGICAL MIDNIGHT GLOW-WORLD DISCOVERY PROSE (#34): Write magical twilight-and-midnight glow-world discovery prose full of friendly nocturnal wonder and hidden trails waking up at dusk.",
    anchorBackdropClause: "PLAIN SOLID DEEP BLACK-VELVET INDIGO BACKDROP (#0B061E)",
    orbieClause: "a dazzling UV-reactive fluorescent electric-cyan (#00F5FF) glowing plasma-orb sprite with bright white glowing eyes and smile casting neon cyan and laser-lime blacklight glow",
    anchorStyleClause: "Mystical UV-reactive blacklight velvet-poster fantasy illustration on deep matte black-velvet indigo (#0B061E), painted with intense glowing fluorescent blacklight pigments (highlighter yellow #F7FF00, laser lime #39FF14, electric cyan #00F5FF, hot neon magenta #FF1493, and luminous white cores) with natural textured readable facial features lit by vibrant UV neon rim-lighting.",
    directorCraftNote: "mystical dark black-velvet (#0B061E) fantasy world glowing with UV-reactive fluorescent blacklight colors (highlighter yellow, laser lime, electric cyan, hot magenta, ultraviolet flora, and glowing white cores)",
    pageStyleLock: "Mystical UV-reactive blacklight dark-velvet fantasy illustration: deep matte black-velvet indigo (#0B061E) shadows and night sky making intense UV-fluorescent blacklight colors pop and thrive as if lit by an ultraviolet blacklight lamp — glowing laser-lime (#39FF14) moss and ferns, fluorescent highlighter-yellow (#F7FF00) sparkles and crystal runes, electric-cyan (#00F5FF) glowing water and vines, hot neon-magenta (#FF1493) glowing mushrooms and blossoms, radiant UV-glowing pearlescent sidekick, glowing electric-cyan plasma smiling orb, and vibrant UV blacklight rim-glow on the child's hair and outfit while keeping the child's face warm, bright, naturally textured, and clearly readable, clean five-fingered hands, ZERO text, ZERO letters, ZERO watermarks."
  }
});
// Semantic aliases so legacy & new style IDs resolve 1-to-1 in Cloud Vault & endpoints
ILLUSTRATION_STYLE_SPECS.style_manga_straight = ILLUSTRATION_STYLE_SPECS.style_13;

function resolveIllustrationStyleSpec(rawStyle) {
  const key = String(rawStyle || "style_01").trim().toLowerCase();
  const aliasMap = {
    watercolor: "style_01",
    storybook: "style_01",
    style_11: "style_01",
    anime_kodomo: "style_02",
    colored_pencil: "style_10",
    clay_3d: "style_06",
    anime_cel: "style_12",
    anime_storybook: "style_12",
    manga_bw: "style_13",
    style_manga_straight: "style_13",
    manga_color: "style_sakuga_multi",
    comic_ink: "style_15",
    peanuts: "style_peanuts_strip",
    peanuts_strip: "style_peanuts_strip",
    neighborhood_strip: "style_peanuts_strip"
  };
  const resolved = aliasMap[key] || key;
  return ILLUSTRATION_STYLE_SPECS[resolved] || ILLUSTRATION_STYLE_SPECS.style_01 || ILLUSTRATION_STYLE_SPECS.watercolor;
}

const HEIRLOOM_STORYBOOK_STYLE_LOCK = ILLUSTRATION_STYLE_SPECS.watercolor.pageStyleLock;

const KD_HARD_BW_MONOCHROME_MANDATE =
  " ABSOLUTE ZERO-COLOR MONOCHROME MANDATE: Render 100% pure grayscale / black-and-white ink or graphite on pure #FFFFFF white paper with 0% chromatic color saturation anywhere in the entire frame — the child hero, the pet/dragon/companion, the floating helper sphere, and every single background detail MUST be pure black-and-white linework with STRICTLY ZERO green, ZERO blue, ZERO yellow, ZERO red, and ZERO warm cream tint!";

function kdScrubColorWordsForBwPrompt(rawStr) {
  if (!rawStr) return "";
  return String(rawStr)
    .replace(/\b(?:emerald[-\s]*green|lime[-\s]*green|forest[-\s]*green|mint[-\s]*green|olive[-\s]*green|sky[-\s]*blue|electric[-\s]*cyan|navy[-\s]*blue|royal[-\s]*blue|baby[-\s]*blue|ice[-\s]*blue|cobalt[-\s]*blue|golden[-\s]*yellow|sunflower[-\s]*yellow|canary[-\s]*yellow|bright[-\s]*orange|fiery[-\s]*red|cherry[-\s]*red|hot[-\s]*pink|pastel[-\s]*pink|rose[-\s]*pink|warm[-\s]*amber|turquoise|magenta|crimson|scarlet|violet|purple|lavender|indigo|cyan|teal|aqua|coral|peach|amber|emerald|sapphire|ruby|golden|yellow|green|blue|red|orange|pink|brown|tan|beige|ochre|sepia|rosy|pastel|rainbow|multicolor(?:ed)?|colorful|full[-\s]*color)\b/gi, "monochrome ink")
    .replace(/(?:monochrome ink\s+){2,}/gi, "monochrome ink ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

async function handleGenerateHeroAnchor(request, env) {
  const body = await request.json().catch(() => ({}));
  const isReroll = Boolean(body.isReroll);
  const styleSpec = resolveIllustrationStyleSpec(body.artStyle);
  const acc = await resolveVerifiedAccount(request, body, env);
  const kv = getEdgeKV(env);
  let activeJti = "";
  let activeClaimKind = "book_session";
  if (!acc.isCreator) {
    const allowedKinds = isReroll ? ["char_change"] : ["book_session", "char_change", "sibling_create", "sibling_reuse"];
    const sp = await verifySpendPassToken(env, body.spendPassToken, allowedKinds);
    if (!sp.valid || !sp.claims) {
      return jsonResponse({
        ok: false,
        error: isReroll
          ? "Character repaints require an authorized 35-Credit ($0.49) Character Change pass."
          : (sp.error || "Please unlock your Custom Book session first.")
      }, 402);
    }
    activeJti = sp.claims.jti;
    activeClaimKind = String(sp.claims.kind || "book_session");
    if (activeClaimKind === "char_change") {
      const done = await kv.get(`kd_sp_completed:${activeJti}`).catch(() => null);
      if (done) return jsonResponse({ ok: false, error: "This character change pass was already used." }, 402);
    } else {
      const initBucketKey = (activeClaimKind === "sibling_create" || activeClaimKind === "sibling_reuse")
        ? `kd_sp_sib_anchor:${activeJti}`
        : `kd_sp_init_anchor:${activeJti}`;
      const usedInit = Number((await kv.get(initBucketKey)) || "0");
      if (usedInit >= 1) {
        return jsonResponse({ ok: false, error: "Included initial character portrait already generated — use Apply Changes (35 Voice Credits / $0.49) to repaint." }, 402);
      }
    }
  }
  const cap = await checkAndIncrementRateCap(env, request, body, isReroll ? "hero_anchor_reroll" : "hero_anchor_init", isReroll ? 16 : 16, "daily");
  if (!cap.allowed) {
    return jsonResponse({ ok: false, error: cap.reason || "Character preview limit reached for today." }, 429);
  }

  const dna = Object.assign({}, body.characterDNA || {});
  const rawAnchorHeroNm = String(body.heroName || dna.heroName || "").trim().slice(0, 40);
  if (rawAnchorHeroNm && hasServerKidSafeViolation(rawAnchorHeroNm)) {
    return jsonResponse({ ok: false, error: "Let's choose a friendly, kid-safe character name!" }, 400);
  }
  const characterPrompt = String(body.characterPrompt || dna.customCharacterPrompt || "").replace(/\s+/g, " ").trim().slice(0, 600);
  if (characterPrompt && hasServerKidSafeViolation(characterPrompt)) {
    return jsonResponse({ ok: false, error: "Let's use friendly, kid-safe storybook words in your character prompt!" }, 400);
  }
  if (characterPrompt && (!dna.sourceMethod || dna.sourceMethod === "custom_prompt" || body.characterPrompt)) {
    const heroNm = String(dna.heroName || "Hero").trim().slice(0, 28) || "Hero";
    let compiledBlueprint = `CHARACTER BLUEPRINT (${heroNm}): Expressive, appealing children's picture-book hero named ${heroNm}. EXACT USER-PROMPTED CHARACTER APPEARANCE, OUTFIT, FEATURES & DETAILS (HONOR 100%): ${characterPrompt}. Consistent proportions, expressive face and eyes, natural posture, zero text or letters anywhere.`;
    let promptBadges = ["Prompted Character"];
    const enriched = await callGeminiJson(
      env,
      "You are a master children's picture-book character designer. Expand the user's character prompt into a vivid, visually consistent 55-90 word full-body character illustration description (`expandedBlueprint`) that preserves 100% of every hair, eye, skin, age, clothing, accessory, pet/creature, or style detail the user asked for without contradicting anything, plus 4 short 2-3 word visual trait tags (`traitChips`). Return JSON: { \"expandedBlueprint\": \"...\", \"traitChips\": [\"...\", \"...\", \"...\", \"...\"] }",
      [{ text: `Character Name: ${heroNm}\nChosen Art Style: ${styleSpec.label}\nUser Character Prompt: ${characterPrompt}` }],
      0.35,
      null,
      { fast: true, timeoutMs: 6200, maxTokens: 512 }
    );
    if (enriched && typeof enriched.expandedBlueprint === "string" && enriched.expandedBlueprint.trim().length > 24) {
      compiledBlueprint = `CHARACTER BLUEPRINT (${heroNm}): ${enriched.expandedBlueprint.trim()} (Exact user prompt locked: ${characterPrompt}).`;
    }
    if (enriched && Array.isArray(enriched.traitChips) && enriched.traitChips.length) {
      promptBadges = enriched.traitChips.map((c) => String(c || "").trim().slice(0, 28)).filter(Boolean).slice(0, 6);
    }
    dna.sourceMethod = "custom_prompt";
    dna.customCharacterPrompt = characterPrompt;
    dna.selectedLabels = promptBadges;
    dna.anatomicalPrompt = compiledBlueprint;
    dna.promptBlock = compiledBlueprint;
    if (/\b(long hair|longer hair|past shoulders|below shoulders|waist-length|braids|ponytail)\b/i.test(characterPrompt)) {
      dna.hasLongHairLock = true;
    }
  }
  let dnaPrompt = String(dna.anatomicalPrompt || dna.promptBlock || "").trim();
  if (!dnaPrompt) return jsonResponse({ ok: false, error: "Please describe your character or pick traits first." }, 400);
  // Strip any legacy watercolor-only craftsmanship tail so the chosen artStyle leads cleanly
  dnaPrompt = dnaPrompt.replace(/7\.\s*Art Craftsmanship Lock:[\s\S]*$/i, "").trim();

  const adjustmentNotes = String(body.adjustmentNotes || "").replace(/\s+/g, " ").trim().slice(0, 320);
  if (adjustmentNotes && hasServerKidSafeViolation(adjustmentNotes)) {
    return jsonResponse({ ok: false, error: "Let's use friendly, kid-safe storybook words for character details!" }, 400);
  }
  const previousAnchorUrl = String(body.previousAnchorUrl || "").trim();

  let visualEditLead = "";
  if (adjustmentNotes) {
    let baseCleanDna = dnaPrompt.replace(/\s*USER CHARACTER ADJUSTMENTS[\s\S]*$/i, "").trim();
    // Deterministic immediate conflict cleanup before & in case fast LLM merge times out:
    const hasMalePronoun = /\b(he|him|his|boy|son|brother)\b/i.test(adjustmentNotes) && !/\b(she|her|hers|girl|daughter|sister)\b/i.test(adjustmentNotes);
    const hasFemalePronoun = /\b(she|her|hers|girl|daughter|sister)\b/i.test(adjustmentNotes) && !/\b(he|him|his|boy|son|brother)\b/i.test(adjustmentNotes);
    if (hasMalePronoun) {
      dna.isBoyPresentation = true;
      baseCleanDna = baseCleanDna
        .replace(/\byoung girl hero\b/gi, "Young boy hero")
        .replace(/\bgirl hero\b/gi, "boy hero")
        .replace(/\byoung girl\b/gi, "young boy");
    } else if (hasFemalePronoun) {
      dna.isBoyPresentation = false;
      baseCleanDna = baseCleanDna
        .replace(/\byoung boy hero\b/gi, "Young girl hero")
        .replace(/\bboy hero\b/gi, "girl hero")
        .replace(/\byoung boy\b/gi, "young girl");
    }
    if (/\b(not\s+so\s+smooth|isn['’]?t\s+so\s+smooth|less\s+smooth|textured\s+skin|rougher\s+skin|freckles)\b/i.test(adjustmentNotes)) {
      baseCleanDna = baseCleanDna.replace(/\b(smooth|porcelain|flawless)\b/gi, "natural textured");
    }

    const mergedDnaJson = await callGeminiJson(
      env,
      "You are a precision character-blueprint editor for a children's book illustrator. Given `previousBlueprint` and `userAdjustments`, REWRITE `previousBlueprint` in place (`rewrittenBlueprint`, 110-190 words) so EVERY change requested in `userAdjustments` completely REPLACES any older conflicting wording (zero leftover contradictory words!). CRITICAL RULES: (1) If `userAdjustments` uses male pronouns ('his', 'him', 'he', 'boy') while `previousBlueprint` said 'girl', change the character to a boy with natural relaxed standing arms at his sides (unlocking any hand-on-hip pose) and set `isBoyPresentation`: true (and vice-versa for 'her'/'she'/'girl'). (2) If the user says hair length is right or asks only for messier/curlier hair, preserve the exact hair length while changing texture. (3) Replace any changed clothing length (e.g., longer knee-length shorts), shoulder/body build, or skin texture (e.g., natural textured kid skin with freckles and real skin grain, not smooth/airbrushed) directly inside `rewrittenBlueprint`. (4) Also write `visualEditLead` (2 concise imperative sentences starting with 'Modify the attached character portrait...' stating ONLY the exact visual edits to apply to the attached portrait, explicitly unlocking hand-on-hip pose to relaxed arms at sides if build/gender/pose changed, while keeping face identity, eye color, tooth gap, shirt pattern, and unchanged traits locked). Return JSON: { \"visualEditLead\": \"...\", \"rewrittenBlueprint\": \"...\", \"isBoyPresentation\": true, \"hasLongHairLock\": true }",
      [{ text: `previousBlueprint:\n${baseCleanDna}\n\nuserAdjustments:\n${adjustmentNotes}` }],
      0.2,
      null,
      { fast: true, timeoutMs: 6500, maxTokens: 700 }
    );

    if (mergedDnaJson && typeof mergedDnaJson.rewrittenBlueprint === "string" && mergedDnaJson.rewrittenBlueprint.trim().length > 45) {
      dnaPrompt = mergedDnaJson.rewrittenBlueprint.trim();
      visualEditLead = String(mergedDnaJson.visualEditLead || "").trim();
      if (typeof mergedDnaJson.isBoyPresentation === "boolean") dna.isBoyPresentation = mergedDnaJson.isBoyPresentation;
      if (typeof mergedDnaJson.hasLongHairLock === "boolean") dna.hasLongHairLock = mergedDnaJson.hasLongHairLock;
    } else {
      dnaPrompt = `${baseCleanDna} UPDATED TRAITS (OVERRIDE OLDER TRAITS): ${adjustmentNotes}.`;
    }

    if (!visualEditLead) {
      const poseUnlock = hasMalePronoun ? " (reading clearly as a boy with natural relaxed standing posture and arms relaxed at his sides instead of hand on hip)" : "";
      visualEditLead = `Modify the attached character portrait to apply these exact changes clearly${poseUnlock} while keeping the same child's face, eyes, smile/teeth, and unchanged clothing details: ${adjustmentNotes}.`;
    }

    if (/\b(exact right length|same length|long hair|longer hair|past shoulders|below shoulders|waist-length)\b/i.test(adjustmentNotes) && !/\b(short hair|shorter hair|buzz cut|crew cut|cropped)\b/i.test(adjustmentNotes)) {
      if (dna.hasLongHairLock) dna.hasLongHairLock = true;
    }
    if (/\b(long hair|longer hair|past shoulders|below shoulders|waist-length)\b/i.test(adjustmentNotes)) {
      dna.hasLongHairLock = true;
    } else if (/\b(short hair|shorter hair|buzz cut|crew cut|cropped|bob|chin-length)\b/i.test(adjustmentNotes)) {
      dna.hasLongHairLock = false;
    }

    dna.anatomicalPrompt = dnaPrompt;
    dna.promptBlock = dnaPrompt;
    dna.lastAdjustmentNotes = adjustmentNotes;
  }

  const prevRef = (adjustmentNotes && previousAnchorUrl)
    ? (await loadR2ImageAsBase64Ref(env, previousAnchorUrl))
    : null;

  const anchorBackdrop = styleSpec.anchorBackdropClause || "PLAIN SOLID CREAM-IVORY BACKDROP (#F5F2EB)";
  const anchorPrompt = prevRef
    ? (visualEditLead +
       " Keep ONE single full-body standing child figure on a " + anchorBackdrop + " with ZERO scenery, ZERO props, and ZERO text/letters. " +
       "Visual Art Medium: " + styleSpec.anchorStyleClause + " " +
       "Rewritten character blueprint (authoritative — replaces any older conflicting trait): " + dnaPrompt)
    : ("Full-body children's picture-book character anchor illustration of ONE single standing child figure (strictly NOT a multi-angle turnaround sheet, strictly ONE single figure) " +
       "on a " + anchorBackdrop + " with ZERO scenery, ZERO background props, ZERO furniture, and ZERO text/letters anywhere. " +
       "Visual Art Medium: " + styleSpec.anchorStyleClause + " " + dnaPrompt);

  const finalAnchorPrompt = styleSpec.nativeBwColorable
    ? (kdScrubColorWordsForBwPrompt(anchorPrompt) + KD_HARD_BW_MONOCHROME_MANDATE)
    : anchorPrompt;
  const img = await callGeminiMultimodalImage(env, finalAnchorPrompt, prevRef ? [prevRef] : [], "1:1");
  if (!img) {
    const hasKey = Boolean(getGeminiKey(env) || getOpenAiKey(env) || (env && env.AI));
    const code = hasKey ? (_lastGeminiImageDiag.code || "image_unavailable") : "missing_key";
    const msg = "Our AI painter took too long on that pass — tap Paint Now (0 Credits) to paint your character!";
    return jsonResponse({
      ok: false,
      hasGeminiKey: hasKey,
      errorCode: code,
      error: msg,
      artStyle: styleSpec.id,
      updatedCharacterDNA: dna
    }, code === "quota_or_billing" ? 429 : 503);
  }

  if (activeJti) {
    if (isReroll || activeClaimKind === "char_change") {
      await kv.put(`kd_sp_completed:${activeJti}`, "1", { expirationTtl: 86400 * 2 }).catch(() => {});
    } else {
      const initBucketKey = (activeClaimKind === "sibling_create" || activeClaimKind === "sibling_reuse")
        ? `kd_sp_sib_anchor:${activeJti}`
        : `kd_sp_init_anchor:${activeJti}`;
      const prevInit = Number((await kv.get(initBucketKey)) || "0");
      await kv.put(initBucketKey, String(prevInit + 1), { expirationTtl: 86400 * 2 }).catch(() => {});
    }
  }
  const h = await sha256Hex(`${styleSpec.id}|${dnaPrompt}|${Date.now()}`);
  const prefix = body.isSibling ? "sibling" : "hero";
  const r2Url = await storeImageInR2OrDataUrl(env, `anchors/${prefix}_${styleSpec.id}_${h.slice(0, 18)}.png`, img);
  return jsonResponse({ ok: true, heroAnchorUrl: r2Url, artStyle: styleSpec.id, updatedCharacterDNA: dna });
}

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
    storyFormatLabel, storyVibe, storySetting, storyCompanion, storyProp, storyAbout, fullStoryIdea, customStoryPrompt,
    artStyle, customSibling, writingStyle, readingLevel
  } = planOpts;
  const styleSpec = resolveIllustrationStyleSpec(artStyle);
  const isMultiPanelSpread = Boolean(!isComic && !anthSrc && styleSpec.isMultiPanelSpread);
  const isMangaStyle = (styleSpec.id === "manga_bw" || styleSpec.id === "manga_color" || styleSpec.id === "style_13" || styleSpec.id === "style_manga_straight");
  const isAnimeStyle = (styleSpec.id === "anime_storybook" || styleSpec.id === "anime_cel" || styleSpec.id === "anime_kodomo" || styleSpec.id === "style_12" || styleSpec.id === "style_sakuga_multi");
  const useRhyming = !isComic && !isMultiPanelSpread && !isAnimeStyle && (
    Boolean(styleSpec.isVerseStyle) ||
    (styleSpec.id === "storybook") ||
    (writingStyle === "rhyming") ||
    (/\b(rhym(?:e|es|ing))\b/i.test(String(storyAbout || "")) && !/\b(no|not|without|non)[\s-]+rhym/i.test(String(storyAbout || "")))
  );
  const paidReadingLvl = (readingLevel === "young_learners" || readingLevel === "ready_readers") ? readingLevel : "young_readers";
  const paidReadingLevelDirective = useRhyming
    ? "4. RHYMING STANZA LENGTH & METER (ALL AGES): Write EVERY single page as ONE complete 4-line AABB rhyming stanza (4 lines separated by newline '\n', 28–44 natural spoken words per page, 3–4 musical beats per line) with 100% of articles ('a', 'an', 'the') and prepositions intact — NEVER truncate to a 2-line couplet and NEVER drop articles to save characters!\n"
    : (paidReadingLvl === "young_learners"
        ? "4. READING LEVEL & LENGTH — YOUNG LEARNERS (Ages 3-5): Keep every page short, warm, and easy to follow (16–26 simple everyday words per page in 2 short natural sentences with all articles 'a/an/the' intact; under 190 characters per page). Zero fancy adult vocabulary!\n"
        : (paidReadingLvl === "ready_readers"
            ? "4. READING LEVEL & LENGTH — READY READERS (Ages 7-9): Write 36–54 vivid, engaging, kid-friendly words per page (2 short paragraphs with natural dialogue; under 340 characters per page).\n"
            : "4. READING LEVEL & LENGTH — YOUNG READERS (Ages 5-7): Write 24–40 crisp, natural read-aloud words per page (2–3 full natural sentences with all articles 'a/an/the' intact; under 300 characters per page so pages fit cleanly on mobile without dropping grammar!).\n"));

  // Strip any accidental art-style / medium metadata from client story strings BEFORE the story author ever sees them!
  function stripStyleMetadataFromAuthorInput(raw) {
    let s = String(raw || "");
    if (!s) return "";
    s = s.replace(/Book\s*&\s*Art\s*Style\s*:[^.]*\.\s*/gi, "");
    s = s.replace(/Locked\s*Writing\s*Mode\s*:[^.]*\.\s*/gi, "");
    s = s.replace(/5-Spread\s+[A-Za-z0-9 &'’-]+(?=\))/gi, "5-Page Illustrated Picture Book");
    s = s.replace(/^5-Spread\s+.+$/gim, "5-Page Illustrated Picture Book");
    return s.trim();
  }
  function scrubProhibitedArtMediumFromStoryProse(raw) {
    return kdScrubAll34ArtMediums(raw);
  }
  const safeStoryFormatLbl = stripStyleMetadataFromAuthorInput(storyFormatLabel) || (isComic ? `${panelCount}-Panel Comic Book` : "5-Page Illustrated Picture Book");
  const safeFullStoryIdea = stripStyleMetadataFromAuthorInput(fullStoryIdea);
  const cleanCustomPrompt = stripStyleMetadataFromAuthorInput(customStoryPrompt);
  // Keep art-medium labels (origami, clay, felt, paper cutout, watercolor, etc.) 100% OUT of the story-author brief!
  const authorCreativeBrief = cleanCustomPrompt
    ? [
        `PRIMARY USER STORY IDEA (HONOR THIS EXACT PLOT, WORLD, ACTION & TONE 100%): ${cleanCustomPrompt}`,
        `Story Format: ${safeStoryFormatLbl}`,
        `Main Child Character: ${heroName} (age ${heroAge}, grade ${heroGrade})`,
        `Floating Friend: ${orbName} (playful, expressive floating sky-blue orb friend with real personality)`,
        (customSibling && customSibling.name) ? `Second Child Character Joining ${heroName}: ${storyCompanion}` : (storyCompanion && !/^just\s+/i.test(storyCompanion) ? `Sidekick Joining ${heroName}: ${storyCompanion}` : `Characters in Story: Only ${heroName} and ${orbName} (plus any local character they meet naturally)`),
        storyProp ? `Item Carried by ${heroName}: ${storyProp}` : "",
        safeFullStoryIdea ? `Supporting Context: ${safeFullStoryIdea}` : ""
      ].filter(Boolean).join("\n")
    : [
        `Story Format & Mood: ${safeStoryFormatLbl} (${storyVibe})`,
        `Main Child Character: ${heroName} (age ${heroAge}, grade ${heroGrade})`,
        `Floating Friend: ${orbName} (playful, expressive floating sky-blue orb friend with real personality)`,
        `Setting & Sky Atmosphere: ${storySetting}`,
        `Who Joins ${heroName} & ${orbName}: ${storyCompanion}`,
        storyProp ? `Chosen Item / Gear Carried by ${heroName}: ${storyProp}` : "",
        `Story Spark & Topic: ${storyAbout}`,
        safeFullStoryIdea ? `Additional Details: ${safeFullStoryIdea}` : ""
      ].filter(Boolean).join("\n");

  function isGenericSpeciesOnlyLabel(val) {
    const norm = String(val || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .replace(/\b(the|a|an|my|our|little|baby|friendly|fluffy|golden|calico|clever|wise|cute|magic|magical|sparkly|pink|purple|blue|green|red|mini|pet|sidekick|companion|buddy|friend)\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!norm) return true;
    return /^(unicorn|dragon|puppy|dog|hound|poodle|beagle|retriever|kitten|cat|kitty|robot|bot|bunny|rabbit|fox|pony|horse|monkey|turtle|tortoise|owl|bird|t-rex|trex|dino|dinosaur|frog|toad|koala|otter|raccoon|bear|panda|hamster|guinea pig|hedgehog|squirrel|deer|dolphin|seal|penguin|creature|animal|critter)s?$/.test(norm);
  }

  function normalizeUnnamedSpeciesMention(rawSpecies) {
    let base = String(rawSpecies || "")
      .replace(/\([^)]*\)/g, " ")
      .replace(/^(?:magical\s+sidekick|pet\s+sidekick|sidekick|companion)\s*[:\-—]?\s*/i, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!base) return "the friendly critter";
    const low = base.toLowerCase().replace(/^(?:the|a|an)\s+/i, "").trim();
    const map = {
      "pet dog": "the puppy",
      "pet puppy / dog": "the puppy",
      "puppy / dog": "the puppy",
      "dog": "the dog",
      "puppy": "the puppy",
      "golden puppy": "the golden puppy",
      "pet cat": "the kitten",
      "pet kitten / cat": "the kitten",
      "kitten / cat": "the kitten",
      "cat": "the cat",
      "kitten": "the kitten",
      "calico kitten": "the fluffy kitten",
      "unicorn": "the unicorn",
      "friendly dragon": "the dragon",
      "baby dragon": "the baby dragon",
      "dragon": "the dragon",
      "dragon, robot or bunny": "the dragon",
      "friendly robot": "the little robot",
      "robot": "the little robot",
      "fluffy bunny": "the fluffy bunny",
      "bunny": "the bunny",
      "clever fox": "the clever fox",
      "red fox": "the little fox",
      "fox": "the fox"
    };
    if (map[low]) return map[low];
    if (/^the\s+/i.test(base)) return "the " + base.slice(4).toLowerCase();
    return "the " + low;
  }

  function formatNaturalPlacePhrase(rawPlace) {
    const cleaned = String(rawPlace || "the sunny shore").replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim() || "the sunny shore";
    if (/^(?:the|a|an|my|our)\s+/i.test(cleaned)) {
      return "the " + cleaned.replace(/^(?:the|a|an|my|our)\s+/i, "").toLowerCase();
    }
    // Keep true proper-named destinations capitalized (e.g. Knott's Berry Farm, Disneyland, Adventure Bay, Mars, Hawaii)
    if (/['’]|berry\s+farm|land\b|world\b|park\b.*(?:national|state)|bay\b|island\b|mountain\b|city\b|mars\b|jupiter\b|saturn\b|hawai/i.test(cleaned) && !/\b(?:beach|treehouse|forest|jungle|carnival|lighthouse|castle|garden|meadow|aquarium|museum|campground|backyard|playground|library|kitchen|cave|reef|volcano)\b/i.test(cleaned)) {
      return cleaned;
    }
    const commonSpotRe = /^(?:sunny\s+|bright\s+|secret\s+|magic\s+|magical\s+|enchanted\s+|cozy\s+|deep\s+|old\s+|crystal\s+|coral\s+|jungle\s+|forest\s+|ocean\s+|moon\s+|space\s+|rainbow\s+|snowy\s+|starry\s+)*(?:beach|shore|cove|treehouse|jungle|forest|woods|carnival|fair|lighthouse|castle|kingdom|garden|meadow|cave|waterfall|reef|ocean|sea|aquarium|zoo|museum|park|playground|camp|campground|cabin|farm|barn|kitchen|bakery|library|train|station|rocket|moon\s+base|space\s+station|volcano|ridge|trail|island|pond|lake|river)s?$/i;
    if (commonSpotRe.test(cleaned)) {
      return "the " + cleaned.toLowerCase();
    }
    return cleaned;
  }

  function formatTitlePlaceLabel(rawPlace) {
    const cleaned = String(rawPlace || "Sunny Shore").replace(/\s*\([^)]*\)/g, "").replace(/^(?:the|a|an)\s+/i, "").replace(/\s+/g, " ").trim() || "Sunny Shore";
    return cleaned.split(" ").map((w) => w ? (w.charAt(0).toUpperCase() + w.slice(1)) : "").join(" ");
  }

  function resolveCompanionReference(rawComp, sibObj) {
    if (sibObj && String(sibObj.name || "").trim()) {
      const sNm = String(sibObj.name).trim();
      const sRole = sibObj.role === "sister" ? "sister" : "brother";
      return {
        hasCompanion: true,
        hasProperName: true,
        properName: sNm,
        speciesMention: `their ${sRole}`,
        introMention: `${sNm}`,
        storyMention: sNm,
        bareSpecies: sRole,
        dialogueVocative: sNm
      };
    }
    const s = String(rawComp || "").trim();
    if (!s || /^just\s+/i.test(s)) {
      return { hasCompanion: false, hasProperName: false, properName: "", speciesMention: "", introMention: "", storyMention: "", bareSpecies: "", dialogueVocative: "" };
    }
    let candidateName = "";
    let outerSpecies = s;
    const namedMatch = s.match(/\b(?:named|called)\s+([A-Za-z][A-Za-z0-9'\s-]{0,20})/i);
    const parenNamed = s.match(/\(\s*(?:named\s+|called\s+)?(?:[^)]*[—\-:]\s*)?([A-Za-z][A-Za-z0-9'\s-]{0,20})\s*\)/);
    if (parenNamed && parenNamed[1]) {
      candidateName = parenNamed[1].replace(/^(?:named|called)\s+/i, "").trim();
      outerSpecies = s.replace(/\([^)]*\)/g, "").trim();
    } else if (namedMatch && namedMatch[1]) {
      candidateName = namedMatch[1].trim();
      outerSpecies = s.replace(namedMatch[0], "").trim();
    }
    if (candidateName && !isGenericSpeciesOnlyLabel(candidateName)) {
      const spMention = outerSpecies && !isGenericSpeciesOnlyLabel(outerSpecies)
        ? ""
        : (outerSpecies ? normalizeUnnamedSpeciesMention(outerSpecies) : "");
      return {
        hasCompanion: true,
        hasProperName: true,
        properName: candidateName,
        speciesMention: spMention,
        introMention: spMention ? `${candidateName} (${spMention})` : candidateName,
        storyMention: candidateName,
        bareSpecies: outerSpecies || "",
        dialogueVocative: candidateName
      };
    }
    if (!/[()]/.test(s) && !/^(?:the|a|an)\s+/i.test(s) && !isGenericSpeciesOnlyLabel(s) && s.split(/\s+/).length <= 2) {
      return {
        hasCompanion: true,
        hasProperName: true,
        properName: s,
        speciesMention: "",
        introMention: s,
        storyMention: s,
        bareSpecies: "",
        dialogueVocative: s
      };
    }
    const unnamedMention = normalizeUnnamedSpeciesMention(parenNamed && parenNamed[1] && isGenericSpeciesOnlyLabel(parenNamed[1]) ? parenNamed[1] : s);
    const bareSp = unnamedMention.replace(/^the\s+(?:little\s+|baby\s+|fluffy\s+|golden\s+|clever\s+|friendly\s+)?/i, "").trim() || "unicorn";
    const bareCap = bareSp.charAt(0).toUpperCase() + bareSp.slice(1);
    return {
      hasCompanion: true,
      hasProperName: false,
      properName: "",
      speciesMention: unnamedMention,
      introMention: unnamedMention,
      storyMention: unnamedMention,
      bareSpecies: bareCap,
      dialogueVocative: "buddy"
    };
  }

  const compRef = resolveCompanionReference(storyCompanion, customSibling);
  const cleanFriendShort = compRef.storyMention;
  const companionAuthorRule = !compRef.hasCompanion
    ? `MANDATORY PAGE-1 / PANEL-1 CAST INTRODUCTION RULE: Only ${heroName} and their cheerful floating orb friend ${orbName} are traveling together — right in Sentence 1 of Page 1 (or Panel 1), clearly introduce ${orbName} as ${heroName}'s floating friend (e.g. "${heroName} set out with their cheerful floating friend, ${orbName}") before any action or dialogue refers to ${orbName}, and NEVER duplicate ${orbName}'s name twice in the same clause! `
    : (compRef.hasProperName
        ? `MANDATORY PAGE-1 / PANEL-1 CAST INTRODUCTION RULE: Right in Sentence 1 of Page 1 (or Panel 1), clearly introduce BOTH ${compRef.properName}${compRef.speciesMention ? ` (as ${heroName}'s ${compRef.speciesMention.replace(/^the\s+/i, "")} named ${compRef.properName})` : ` (as ${heroName}'s ${customSibling && customSibling.role ? customSibling.role : "companion"} ${compRef.properName})`} AND ${orbName} (as ${heroName}'s floating friend ${orbName}) BEFORE referring to them in action or dialogue (never include parenthetical labels in prose). `
        : `MANDATORY PAGE-1 / PANEL-1 COMPANION INTRODUCTION RULE: NEVER write "${compRef.storyMention}" on Page 1 before introducing who they are! Right in Sentence 1 of Page 1 (or Panel 1), introduce BOTH companions with their relationship to ${heroName} — e.g. "${heroName} set out with their loyal pet ${compRef.bareSpecies.toLowerCase()} and their cheerful floating friend, ${orbName}." ONLY AFTER that opening introduction may later sentences refer to the pet in lowercase as "his/her/their little ${compRef.bareSpecies.toLowerCase()}" or "${compRef.storyMention}" (and NEVER capitalize "${compRef.bareSpecies}" without an article as if it were a proper name!). `);

  const titlePlaceLbl = formatTitlePlaceLabel(storySetting);
  let bookTitle = `${heroName}'s ${titlePlaceLbl} Story`;
  let pages = [];
  let rawPanels = [];

  function parseCleanAuthorPages(authorObj) {
    const rawArr = (authorObj && (authorObj.pages || authorObj.storyPages || authorObj.spreads || authorObj.chapters)) || [];
    if (!Array.isArray(rawArr)) return [];
    return rawArr.map((p) => {
      if (typeof p === "string") return p.trim();
      if (!p || typeof p !== "object") return "";
      if (Array.isArray(p.stanzas)) return p.stanzas.map((s) => String(s || "").trim()).filter(Boolean).join("\n\n");
      if (Array.isArray(p.lines)) return p.lines.map((s) => String(s || "").trim()).filter(Boolean).join("\n");
      return String(p.text || p.content || p.poem || p.verse || "").trim();
    }).filter(Boolean).slice(0, 5);
  }

  // PASS 1: DEDICATED MASTER STORYBOOK / COMIC AUTHOR (Pure real-book storytelling — zero art-medium leaks or rigid Mad-Libs checklists!)
  if (anthSrc && Array.isArray(anthSrc.pages) && anthSrc.pages.length) {
    bookTitle = `${heroName} in ${anthSrc.title}`;
    pages = anthSrc.pages.slice(0, 6);
  } else if (isComic) {
    const isPeanutsComic = Boolean(styleSpec.isPeanutsStrip || styleSpec.id === "style_peanuts_strip");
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
              replySpeakerRole: { type: "STRING" },
              replyDialogue: { type: "STRING" },
              isBigTwistText: { type: "BOOLEAN" },
              storyBeat: { type: "STRING" },
              manpu: { type: "STRING" }
            },
            required: ["speakerRole", "dialogue", "storyBeat"]
          }
        }
      },
      required: ["title", "panels"]
    };
    const mangaAuthorNote = isPeanutsComic
      ? `AUTHENTIC 1960s DEADPAN KID-PHILOSOPHY SUNDAY STRIP CRAFT (HONOR EVERY BEAT!):
         - VOICE & VOCABULARY: Write ${heroName} and ${orbName} as earnest pint-sized kids speaking with deadpan, slightly over-serious grown-up reasoning about an everyday kid dilemma ("Actually, I should not even be here.. I have reading to do...", "Always my motto..", "Boy, what a...", "On principle, ${heroName}, one has to wonder.."), using signature double-dot pauses (".." and "...") and earnest direct-name address!
         - TWO-BALLOON CONVERSATIONAL TIMING & RUNNING COUNTDOWN: On 3 to ${Math.max(3, panelCount - 2)} middle panels, populate BOTH 'dialogue' (Left Balloon: chatty philosophical rationalizing or polite question, 7–15 words) AND 'replyDialogue' (Right Balloon from 'replySpeakerRole': a deadpan 2–7 word comeback OR a steadily ticking countdown/background observation!). Set 'replyDialogue' to "" on solo panels.
         - PENULTIMATE DEADPAN TWIST & FINAL MELODRAMATIC SIGH: In Panel ${panelCount - 1}, deliver the ironic comic twist with a short 2–5 word stunned question/exclamation in 'dialogue' (e.g., "SOLD OUT?!" or "FIFTEEN HUNDRED?!") with 'isBigTwistText': true and a brief deadpan 'replyDialogue' ("Sorry, kid.. that's the way it goes..."). In Panel ${panelCount} (final panel), end on an affectionate, classic melodramatic kid reaction ("I can't stand it... I just can't stand it...." or "Good grief.. nobody understands the pressures of being this age...") with 'replyDialogue': "".
         - NEVER mention any trademarked external character names (use ONLY ${heroName}, ${orbName}, and the story's own companion)! Set 'manpu' to "none". `
      : (isMangaStyle
          ? `AUTHENTIC ALL-AGES JAPANESE MANGA PACING: Structure the ${panelCount} panels using classic 4-beat Kishotenketsu flow. Write natural English dialogue (ZERO romaji). Set 'manpu' to "none" on most panels. `
          : `CLASSIC 1950s–60s SUNDAY NEWSPAPER FUNNIES PACING: Choose a warm, clever, genuinely funny Sunday-newspaper comic strip plot (a humorous mix-up, backyard invention snag, park adventure, or helping an animal) where every panel directly causes the next! On 2–3 conversational panels you may optionally include a snappy 3–8 word comeback in 'replyDialogue' (from 'replySpeakerRole'), setting 'replyDialogue' to "" on solo panels. Set 'manpu' to "none". `);
    const comicSysPrompt =
      `You are a beloved children's ${isPeanutsComic ? "1960s mid-century philosophical Sunday newspaper comic strip" : (isMangaStyle ? "manga" : "Sunday newspaper comic strip")} author writing an original, clever ${panelCount}-panel strip for ${heroName} (age ${heroAge}). ` +
      companionAuthorRule +
      (storyProp ? `Make ${heroName}'s item (${storyProp}) play a funny, physically logical role in the strip! ` : "") +
      `Give ${orbName} real wit, personality, and deadpan charm! ` +
      `STRICTLY PROHIBITED — ZERO ART-STYLE OR MEDIUM WORDS: NEVER mention or hint at ${KD_ALL_34_MEDIUM_BAN_LIST} anywhere in the title, dialogue, or story beats! ` +
      mangaAuthorNote +
      `Write natural spoken dialogue (6–16 words in 'dialogue', optional 2–8 words in 'replyDialogue', NEVER include 'Speaker:' prefixes). ` +
      `Assign speakerRole and replySpeakerRole strictly from "hero" | "friend" | "orbie". ` +
      `Return JSON matching schema.`;
    let comicAuthorJson = await callGeminiJson(env, comicSysPrompt, [{ text: authorCreativeBrief }], 0.68, comicSchema);
    let candPanels = (comicAuthorJson && (comicAuthorJson.panels || comicAuthorJson.scenes || comicAuthorJson.items)) || [];
    if (!Array.isArray(candPanels) || candPanels.length < panelCount) {
      comicAuthorJson = await callGeminiJson(env, comicSysPrompt, [{ text: authorCreativeBrief }], 0.72, comicSchema, { timeoutMs: 16000 });
      candPanels = (comicAuthorJson && (comicAuthorJson.panels || comicAuthorJson.scenes || comicAuthorJson.items)) || [];
    }
    bookTitle = String((comicAuthorJson && (comicAuthorJson.title || comicAuthorJson.bookTitle)) || `${heroName} & the ${titlePlaceLbl} Mix-Up`).trim();
    rawPanels = Array.isArray(candPanels) ? candPanels.slice(0, panelCount) : [];
  } else if (isMultiPanelSpread) {
    // v171: 5-Page Full-Bleed Diagonal Multi-Panel Spreads (#6 Full-Color Sakuga Anime & #7 Straight-Line B&W Manga)
    const mpSchema = {
      type: "OBJECT",
      properties: {
        title: { type: "STRING" },
        multiPanelPages: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              caption: { type: "STRING" },
              panel1Speaker: { type: "STRING" },
              panel1Bubble: { type: "STRING" },
              cutInSpeaker: { type: "STRING" },
              cutInBubble: { type: "STRING" },
              panel3Speaker: { type: "STRING" },
              panel3Bubble: { type: "STRING" },
              visualActionSummary: { type: "STRING" }
            },
            required: ["caption", "panel1Speaker", "panel1Bubble", "cutInSpeaker", "cutInBubble", "panel3Speaker", "panel3Bubble", "visualActionSummary"]
          }
        }
      },
      required: ["title", "multiPanelPages"]
    };
    const mpSysPrompt =
      `You are a master all-ages ${isMangaStyle ? "Japanese Kishotenketsu manga" : "theatrical sakuga anime"} episode writer creating a 5-page diagonal multi-panel story for ${heroName} (age ${heroAge}). ` +
      companionAuthorRule +
      (styleSpec.authorVoicePrompt ? (styleSpec.authorVoicePrompt + " ") : "") +
      (storyProp ? `Make ${heroName}'s item (${storyProp}) play a smart, physically logical role in solving the problem! ` : "") +
      `STRICTLY PROHIBITED — ZERO ART-STYLE OR MEDIUM WORDS: NEVER mention or hint at ${KD_ALL_34_MEDIUM_BAN_LIST} anywhere in the title, captions, or speech bubbles! ` +
      `Each of the 5 pages is a clean Japanese anime/manga strip page with 3 panels and ULTRA-COMPACT corner speech balloons so the artwork stays wide open: Panel 1 (top setup: 'caption' [6-9 words on Page 1 ONLY to introduce the full cast; set 'caption' to "" on Pages 2, 3, and 4, and optional 4-7 words on Page 5!] + 'panel1Bubble' [3-8 crisp words]), Panel 2 (reaction/turn panel: 'cutInBubble' [2-5 punchy words — NEVER include speaker names]), and Panel 3 (bottom forward move: 'panel3Bubble' [3-8 crisp words]). ` +
      `Speakers must be "${heroName}", "${orbName}"${compRef.hasProperName ? `, or "${compRef.properName}"` : ""}. Keep every page connected with real cause-and-effect!`;
    let mpJson = await callGeminiJson(env, mpSysPrompt, [{ text: authorCreativeBrief }], 0.65, mpSchema);
    let mpArr = (mpJson && Array.isArray(mpJson.multiPanelPages)) ? mpJson.multiPanelPages : [];
    if (mpArr.length < 5) {
      mpJson = await callGeminiJson(env, mpSysPrompt, [{ text: authorCreativeBrief }], 0.7, mpSchema, { timeoutMs: 16000 });
      mpArr = (mpJson && Array.isArray(mpJson.multiPanelPages)) ? mpJson.multiPanelPages : [];
    }
    bookTitle = String((mpJson && mpJson.title) || `${heroName}'s ${titlePlaceLbl} Episode`).trim();
    if (mpArr.length >= 5) {
      planOpts._multiPanelBubblesByPage = mpArr.slice(0, 5).map((pgObj, idx) => {
        const capClean = kdScrubAll34ArtMediums(pgObj.caption || "");
        const finalCap = idx === 0 ? kdEnsurePage1CompanionIntro(capClean, heroName, orbName, compRef, planOpts.isBoyHero) : capClean;
        const cleanMpLine = (txt) => kdScrubAll34ArtMediums(String(txt || ""))
          .replace(/^[A-Za-z0-9 _'-]{1,20}:\s*/, "")
          .replace(/^["'\u201C]+|["'\u201D]+$/g, "")
          .replace(/^\.{2,}\s+(?=[A-Za-z])/g, "")
          .trim();
        return {
          caption: finalCap,
          bubbles: [
            { slot: "top", speaker: String(pgObj.panel1Speaker || heroName).trim(), text: cleanMpLine(pgObj.panel1Bubble) },
            { slot: "cutin", speaker: String(pgObj.cutInSpeaker || heroName).trim(), text: cleanMpLine(pgObj.cutInBubble) },
            { slot: "bottom", speaker: String(pgObj.panel3Speaker || orbName).trim(), text: cleanMpLine(pgObj.panel3Bubble) }
          ],
          visualActionSummary: kdScrubAll34ArtMediums(pgObj.visualActionSummary || "")
        };
      });
      pages = planOpts._multiPanelBubblesByPage.map((mp) => {
        const parts = [];
        if (mp.caption) parts.push(mp.caption);
        mp.bubbles.forEach((b) => {
          if (b.text) parts.push(`${b.speaker}: "${b.text}"`);
        });
        return parts.join("\n\n");
      });
    }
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
    let arcRule =
      `1. PICK A REAL, DISTINCT CHILDREN'S BOOK PLOT (NO COOKIE-CUTTER FORMULA!): Write exactly 5 pages, choosing the ONE classic storybook plot shape that best fits the child's idea instead of using a generic template:\n` +
      `   - Funny Mix-Up or Silly Mistake (a playful misunderstanding or goofy slip creates trouble that takes a clever realization to untangle)\n` +
      `   - Trail-of-Clues Mystery (spotting something odd and following concrete clues where each clue logically leads to the real surprise)\n` +
      `   - Helping a Stuck or Shy Creature (meeting an animal or local character with a specific relatable problem and figuring out a gentle way to help)\n` +
      `   - Lost-and-Found Chase (one specific object gets lost or carried off early, and EVERY remaining page stays focused on getting THAT exact object back)\n` +
      `   - Friendly Contest, Game, or Dare (trying an imaginative trick or challenge where patience or a funny twist wins)\n` +
      `   - Making or Fixing Something Real (the first try fails for an obvious physical reason, and noticing one real detail makes the second try work)\n` +
      `   - Quiet Wonder & Secret Discovery (wandering into an overlooked corner and uncovering a surprising hidden world or moment)\n`;
    const lockedVoicePrompt = styleSpec.authorVoicePrompt ? (`   - LOCKED BOOK VOICE: ${styleSpec.authorVoicePrompt}\n`) : "";
    let storyStyleCraftRule = "";
    if (useRhyming) {
      storyStyleCraftRule =
        `2. MASTER RHYMING PICTURE-BOOK VERSE MODE:\n` +
        lockedVoicePrompt +
        `   - Write EVERY page as ONE 4-line AABB rhyming stanza (4 lines separated by '\\n') in smooth, musical 3–4 beat picture-book meter.\n` +
        `   - Use 100% natural spoken American English grammar with all articles ('a', 'an', 'the') intact — ZERO dropped-article telegraph lines, ZERO awkward word-order inversions, ZERO archaic filler ('twas, o'er, doth, alas).\n` +
        `   - True phonetic rhymes only — ZERO same-word rhymes, ZERO homophone rhymes, and keep ALL character names (${heroName}, ${orbName}${compRef.hasProperName ? ", " + compRef.properName : ""}) inside the middle of lines, NEVER at the end of a line!\n`;
    } else if (styleSpec.id === "style_12") {
      arcRule = `1. AUTHENTIC 5-SCENE TV-ANIME ADVENTURE EPISODE (5 PAGES): Pick a concrete, logical episode goal where every page directly causes the next page — if a problem starts on Page 1-2, Pages 3-4 must solve THAT exact problem with real cause-and-effect, closing on Page 5 with a warm earned payoff.\n`;
      storyStyleCraftRule = `2. MATCHED WRITING VOICE (STRICTLY NO RHYMING):\n` + lockedVoicePrompt;
    } else {
      storyStyleCraftRule =
        `2. MATCHED PICTURE-BOOK WRITING VOICE (STRICTLY NO RHYMING COUPLETS):\n` +
        lockedVoicePrompt +
        `   - Write natural, expressive picture-book sentences with occasional short spoken dialogue matching this exact voice and Rule 4's word count.\n`;
    }

    const propLogicRule = storyProp
      ? `   - PROP MUST ACTUALLY MAKE SENSE: ${heroName} brought "${storyProp}". Do NOT have ${heroName} randomly pull "${storyProp}" out of a pocket and then ignore it! Either use "${storyProp}" in a physically believable way to cause a funny moment, attract/calm a creature, or solve the actual problem, OR weave it naturally into what they are doing.\n`
      : "";

    const storySysPrompt =
      `You are a beloved, award-winning children's picture-book author writing a 5-page storybook for ${heroName} (age ${heroAge}, grade ${heroGrade}). ` +
      companionAuthorRule +
      `Honor the child's setting, sky mood, companions, item, and story spark while making the story read like a REAL published children's book that makes complete common sense!\n` +
      `MANDATORY STORYTELLING & LOGIC RULES:\n` +
      arcRule +
      storyStyleCraftRule +
      `3. STRICT CAUSE-AND-EFFECT & REAL-BOOK COMMON SENSE:\n` +
      `   - EVERY PAGE MUST CAUSE THE NEXT ("Because of that..." / "But when..."): Never drop a plot thread! If a hat blows away on Page 2, Page 3 MUST deal with getting that hat back. Never suddenly mention unintroduced characters or objects.\n` +
      propLogicRule +
      `   - GIVE ${orbName.toUpperCase()} REAL PERSONALITY (NO FLASHLIGHT CLICHE!): ${orbName} is a lively, expressive floating friend who jokes, notices little clues, bounces, hums, or suggests playful ideas. Do NOT just make ${orbName} shine like a flashlight/lantern unless the scene is genuinely pitch-dark!\n` +
      `   - REAL LIVING WORLD (DISCUSSING ART STYLE IS STRICTLY PROHIBITED!): Characters live inside a real world — NEVER mention or hint at the illustration style, craft material, or art medium anywhere in the title, narration, or dialogue! NEVER write any of these medium words: ${KD_ALL_34_MEDIUM_BAN_LIST}. Inside the story, an apple is JUST an apple!\n` +
      `   - Grammar check: Always use natural articles for places (write "at the beach" or "in the jungle treehouse", never raw labels like "Out at Beach"). Never lecture or sound preachy.\n` +
      paidReadingLevelDirective +
      `Return JSON: { "title": "Specific, Natural Picture-Book Title", "pages": ["Page 1...", "Page 2...", "Page 3...", "Page 4...", "Page 5..."] }`;

    let storyAuthorJson = await callGeminiJson(env, storySysPrompt, [{ text: authorCreativeBrief }], 0.68, storySchema);
    pages = parseCleanAuthorPages(storyAuthorJson);
    if (pages.length < 5) {
      storyAuthorJson = await callGeminiJson(env, storySysPrompt, [{ text: authorCreativeBrief }], 0.72, storySchema, { timeoutMs: 16000 });
      pages = parseCleanAuthorPages(storyAuthorJson);
    }
    bookTitle = String((storyAuthorJson && (storyAuthorJson.title || storyAuthorJson.bookTitle)) || `${heroName} and the ${titlePlaceLbl} Mystery`).trim();

    // v171 Server-Side Verse Validator & 1-Shot Repair for #2 Whimsical Rhyme Ink, #5 Teardrop Shaded Pencil & Rhyming books
    if (useRhyming && pages.length >= 5) {
      const vCheck = kdCheckVerseQuality(pages, heroName, orbName, compRef.properName || "");
      if (!vCheck.ok) {
        const repairSys =
          `You are a master rhyming picture-book verse editor. Fix the 5 stanzas below to resolve this exact issue (${vCheck.reason}) while keeping 100% of the plot, Page-1 companion introduction, and zero art-medium words. ` +
          `Every page MUST be ONE 4-line AABB stanza (4 lines separated by '\\n') in natural spoken English with all articles ('a', 'an', 'the') intact, true phonetic AABB rhymes, ZERO same-word rhymes, and ALL character names (${heroName}, ${orbName}${compRef.hasProperName ? ", " + compRef.properName : ""}) placed mid-line (NEVER as the final word of any line). Return JSON: { "title": "...", "pages": ["...", "...", "...", "...", "..."] }`;
        const repaired = await callGeminiJson(env, repairSys, [{ text: JSON.stringify({ title: bookTitle, pages }) }], 0.45, storySchema, { fast: true, timeoutMs: 9500 });
        const repPages = parseCleanAuthorPages(repaired);
        if (repPages.length >= 5 && kdCheckVerseQuality(repPages, heroName, orbName, compRef.properName || "").ok) {
          pages = repPages;
          if (repaired && repaired.title) bookTitle = String(repaired.title).trim() || bookTitle;
        }
      }
    }
  }
  // Zero-failure bespoke Story/Comic Author fallback ONLY if both live AI attempts and Workers AI are completely unreachable!
  if (!isComic && pages.length < 5) {
    const hasPal = Boolean(compRef.hasCompanion && cleanFriendShort);
    const placePhrase = formatNaturalPlacePhrase(storySetting);
    const rawPropClean = String(storyProp || "").replace(/\s*\([^)]*\)/g, "").replace(/^(?:a|an|the|my|his|her|their)\s+/i, "").trim();
    const propNoun = rawPropClean || "magnifying glass";
    const plotLow = String(storyAbout || "a curious trail of footprints")
      .replace(/\s*[\u2014\u2013\-]+\s*(?:tone|mood|style|vibe)\s*:.*$/i, "")
      .replace(/\s*\([^)]*\)/g, "")
      .trim()
      .replace(/[.!?]+$/, "");

    if (useRhyming) {
      bookTitle = `${heroName} at ${titlePlaceLbl}`;
      pages = [
        `Down at ${placePhrase} in the warm morning light,\n${heroName} spotted a mystery tucked out of sight.\n${hasPal ? `Right beside them walked ${cleanFriendShort}, eager to see,` : `Curious ${orbName} bounced low by their knee,`}\nWhat kind of surprise this new puzzle could be!`,
        `A trail of tiny tracks led right past a stone,\nToward a shy little critter sitting all alone.\n"Wait a second!" whispered ${heroName}, stopping to peek,\nAs ${orbName} hummed softly with a rosy-cheeked squeak.`,
        `The critter's favorite treasure was stuck on a ledge,\nBalanced too high near the windy top edge.\nSo ${heroName} used the ${propNoun} with a careful little nudge,\nUntil that stuck treasure started to budge!`,
        `${hasPal ? `With ${cleanFriendShort} steadying the spot right below,` : `With ${orbName} bobbing close to cheer every throw,`}\nDown tumbled the prize in one gentle loop-de-loop,\nCaught safe in the hands of their clever little group!`,
        `The happy little critter did a wiggly dance,\nGiving ${heroName} and ${orbName} a grateful bright glance.\nWalking home from ${placePhrase} beneath the gold sky,\nThey waved their new buddy a cheerful goodbye!`
      ];
    } else if (/lost|hat|wind|chase|prize|find|rescue/i.test(plotLow + " " + propNoun)) {
      bookTitle = `${heroName} and the Runaway Surprise`;
      pages = [
        `At ${placePhrase}, ${heroName}${hasPal ? ` and ${cleanFriendShort}` : ""} set out to enjoy ${plotLow.toLowerCase()}, with ${orbName} bobbing cheerfully beside them.`,
        `Suddenly, a playful gust of wind swooped past and blew a shiny ribbon map right into a tangle of branches! "Follow that map!" ${orbName} chirped, zipping ahead to keep it in sight.`,
        `The ribbon snagged just out of reach, and jumping couldn't quite hook it down. ${heroName} looked at the ${propNoun} they had brought along and smiled with a clever idea.`,
        `Using the ${propNoun} gently${hasPal ? ` while ${cleanFriendShort} steadied the branch` : ` while ${orbName} cheered right by their shoulder`}, ${heroName} freed the ribbon map without a single tear.`,
        `Unrolling the map revealed a cozy hidden lookout across ${placePhrase}. ${heroName}${hasPal ? `, ${cleanFriendShort},` : ""} and ${orbName} shared a big laugh over the best detour ever!`
      ];
    } else {
      bookTitle = `${heroName}'s ${titlePlaceLbl} Discovery`;
      pages = [
        `${heroName}${hasPal ? ` and ${cleanFriendShort}` : ""} arrived at ${placePhrase} excited for ${plotLow.toLowerCase()}, while ${orbName} floated alongside humming a happy tune.`,
        `Near a quiet corner, they noticed a trail of tiny footprints leading behind a mossy rock. "Somebody small went this way," ${heroName} whispered, peeking closer.`,
        `A shy little creature was trying to tug a stuck wooden latch open, but it wouldn't budge. ${heroName} pulled out their ${propNoun} and tested a gentle, clever way to help.`,
        `${hasPal ? `${cleanFriendShort} held the corner steady` : `${orbName} bobbed close with an encouraging chime`} as ${heroName} eased the latch free, opening a hidden shortcut for their new little friend!`,
        `The grateful creature gave a happy bounce before scampering home. As warm afternoon light glowed across ${placePhrase}, ${heroName}${hasPal ? `, ${cleanFriendShort},` : ""} and ${orbName} grinned all the way back.`
      ];
    }
  }
  if (isComic && !rawPanels.length) {
    const hasPal = Boolean(compRef.hasCompanion && cleanFriendShort);
    const pal = hasPal ? cleanFriendShort : "our new friend";
    const vocPal = compRef.hasProperName ? compRef.properName : orbName;
    const placePhrase = formatNaturalPlacePhrase(storySetting);
    const propNoun = String(storyProp || "gadget").replace(/\s*\([^)]*\)/g, "").replace(/^(?:a|an|the|my)\s+/i, "").trim() || "gadget";
    bookTitle = `${heroName}'s ${titlePlaceLbl} Mix-Up!`;
    const baseComic = [
      { speakerRole: "hero", dialogue: `Come on ${vocPal}, ${placePhrase} looks awesome today—and I brought my ${propNoun}!`, storyBeat: `${heroName}${hasPal ? `, ${cleanFriendShort},` : ""} and ${orbName} arrive happily at ${placePhrase}.` },
      { speakerRole: "orbie", dialogue: `Whoa, look over there! Something tiny just zipped behind that sign with a shiny key!`, storyBeat: `${orbName} bounces excitedly and points toward a curious clue nearby.` },
      { speakerRole: hasPal && compRef.hasProperName ? "friend" : "hero", dialogue: `Uh-oh, it dropped the key right into that narrow gap where hands can't reach!`, storyBeat: `${heroName}${hasPal ? ` and ${cleanFriendShort}` : ""} peer down at the stuck key.` },
      { speakerRole: "hero", dialogue: `Wait—my ${propNoun} is the exact right shape to scoop it up gently!`, storyBeat: `${heroName} uses the ${propNoun} carefully while ${orbName} watches up close.` },
      { speakerRole: "orbie", dialogue: `Got it! That was the smoothest rescue move all week, ${heroName}!`, storyBeat: `${heroName} lifts the shiny key cleanly out of the gap as ${orbName} spins happily.` },
      { speakerRole: "hero", dialogue: `Look, the little key unlocks this secret miniature garden gate!`, storyBeat: `${heroName}${hasPal ? `, ${cleanFriendShort},` : ""} and ${orbName} open a charming hidden gate at ${placePhrase}.` },
      { speakerRole: hasPal && compRef.hasProperName ? "friend" : "orbie", dialogue: `No wonder it was in such a hurry—this cozy hideout is amazing!`, storyBeat: `Everyone admires the sunny secret spot together at ${placePhrase}.` },
      { speakerRole: "hero", dialogue: `Good thing I packed my ${propNoun}—what should we explore next, ${vocPal}?`, storyBeat: `${heroName}${hasPal ? `, ${cleanFriendShort},` : ""} and ${orbName} smile together under golden skies.` }
    ];
    rawPanels = baseComic.slice(0, panelCount);
  }

  const isBoyHeroFlag = /\b(young boy|boy hero|\bhe\b|\bhis\b)\b/i.test(String(dnaPrompt || "")) ? true : (/\b(young girl|girl hero|\bshe\b|\bher\b)\b/i.test(String(dnaPrompt || "")) ? false : undefined);
  bookTitle = scrubProhibitedArtMediumFromStoryProse(bookTitle) || bookTitle;
  if (Array.isArray(pages) && pages.length) {
    pages = pages.map((pg) => scrubProhibitedArtMediumFromStoryProse(pg));
    pages[0] = kdEnsurePage1CompanionIntro(pages[0], heroName, orbName, compRef, isBoyHeroFlag);
  }
  if (Array.isArray(rawPanels) && rawPanels.length) {
    rawPanels = rawPanels.map((pan) => Object.assign({}, pan, {
      dialogue: kdScrubAll34ArtMediums(String(pan.dialogue || "").replace(/^[A-Za-z0-9 _'-]{1,18}:\s*/, "").trim()),
      replyDialogue: kdScrubAll34ArtMediums(String(pan.replyDialogue || "").replace(/^[A-Za-z0-9 _'-]{1,18}:\s*/, "").trim()),
      isBigTwistText: Boolean(pan.isBigTwistText),
      storyBeat: kdScrubAll34ArtMediums(pan.storyBeat || "")
    }));
    rawPanels[0].storyBeat = kdEnsurePage1CompanionIntro(rawPanels[0].storyBeat || "", heroName, orbName, compRef, isBoyHeroFlag);
  }

  // PASS 2: DEDICATED MASTER PICTURE-BOOK ART DIRECTOR & SCENE COMPOSER
  //         Locks companionVisualBlueprint + worldVisualPalette once across the entire book,
  //         and stages distinct camera angles, active poses, foreground/midground/background props, and lighting!
  const unitsForDirector = isComic
    ? rawPanels.map((p, idx) => `Panel ${idx + 1} (${p.speakerRole} speaks: "${p.dialogue}"): ${p.storyBeat || ""}`).join("\n\n")
    : pages.map((p, idx) => `Page ${idx + 1}:\n${p}`).join("\n\n");

  let effectiveCompanion = String(storyCompanion || "").trim();
  if (!(customSibling && customSibling.name) && (!effectiveCompanion || /^just\s+/i.test(effectiveCompanion))) {
    const storyCreatureMatch = [storyAbout, customStoryPrompt, fullStoryIdea].join(" ").match(/\b(unicorn|pegasus|dragon|puppy|dog|kitten|cat|bunny|rabbit|fox|pony|robot|owl|dolphin|dinosaur|dino|turtle|panda|koala|otter)\b/i);
    if (storyCreatureMatch && storyCreatureMatch[1]) {
      effectiveCompanion = "the " + storyCreatureMatch[1].toLowerCase();
    }
  }
  const hasCompanion = Boolean((customSibling && customSibling.name) || (effectiveCompanion && !/^just\s+/i.test(effectiveCompanion)));
  const customSibDesc = (customSibling && customSibling.name)
    ? `${heroName}'s custom ${customSibling.role || "sibling"} named "${customSibling.name}" (DISTINCT child character with their own dedicated Reference Image 2 blueprint: ${String(customSibling.dnaPrompt || "").slice(0, 260)})`
    : "";
  const directorSys =
    `You are a master children's picture-book Art Director staging cohesive ${styleSpec.label} illustrations (${styleSpec.directorCraftNote}) across ${isComic ? panelCount + " square comic panels" : pages.length + " hardcover spreads"}.\n` +
    `MANDATORY ART-DIRECTION RULES:\n` +
    `1. COMPANION CONSISTENCY LOCK: ${customSibDesc ? `The second child in the story is ${customSibDesc}; summarize their distinct appearance & outfit in 'companionVisualBlueprint' (25–40 words) so they NEVER get confused with or drawn identical to ${heroName}.` : (hasCompanion ? `Create ONE specific 25–40 word 'companionVisualBlueprint' describing the exact non-human pet/creature species, breed, ${styleSpec.nativeBwColorable ? "pure black-and-white ink linework shapes, and white colorable spaces (STRICTLY ZERO color words like green, blue, golden, yellow, red, or pink!)" : "colors, and features"} of "${effectiveCompanion}" so they look 100% identical and CLEARLY VISIBLE beside ${heroName} and ${orbName} in EVERY scene (always set companionPresent: true and orbiePresent: true on every spread!).` : `No extra companion besides ${heroName} and ${orbName}; set companionVisualBlueprint to "".`)}\n` +
    `2. WORLD PALETTE LOCK: Create ONE 20–35 word 'worldVisualPalette' locking the architectural/botanical look and ${styleSpec.nativeBwColorable ? "monochrome black-ink/graphite linework texture on pure white paper (STRICTLY ZERO color words!)" : "color harmony"} of "${storySetting}".\n` +
    `3. DISTINCT CAMERA & ACTIVE POSES: Give every single ${isComic ? "panel" : "page"} a DIFFERENT cameraAngle (rotate wide establishing vista, low-angle wonder shot, dynamic medium action shot, cozy close-up discovery, golden celebration view) and an active heroActionPose (crouching, climbing, pointing, peering, balancing, cheering — NEVER repeat poses back-to-back, move to a DIFFERENT sub-location and background vantage point on every single page so no two spreads ever look repeated, and NEVER use the phrase 'character sheet').\n` +
    `4. RICH ENVIRONMENTAL & SIGNATURE PROP STAGING: In 'sceneStaging', describe concrete foreground, midground, and background story props matching that beat` + (storyProp ? `, keeping ${heroName}'s signature item (${storyProp}) visually consistent whenever held or visible` : ``) + `.` + (isAnimeStyle || isMangaStyle ? ` On quiet Ma beats, frame wide atmospheric negative space (rain, clouds, lantern light, calm horizon). Never wrap any kimono right-over-left (always left-over-right y-shape).` : ``) + `\n` +
    (isComic ? `5. COMIC HEADROOM & MOUTH ANCHOR: Keep characters in the lower 72% of each 1:1 square frame so the top 25% has clean open sky/ceiling headroom for vector speech bubbles, and output mouthAnchor {"x": 0.25..0.75, "y": 0.52..0.78} for the speaking character.\n` : "") +
    `6. STRICT WORDLESS SIGNAGE & PACKAGING LOCK (ZERO WRITTEN SIGNS): NEVER include written words, store names, aisle signs, banners, labels, or readable text in 'worldVisualPalette' or 'sceneStaging'. Any shop signs, hanging boards, storefronts, or food/cereal boxes MUST be described strictly as WORDLESS picture-icon plaques or blank colorful geometric packages.\n` +
    (styleSpec.isBlueprintTargetLocked
      ? `7. INVENTOR'S BLUEPRINT TARGET-LOCK OBJECT ('blueprintTargetObject'): For EVERY scene, output a concrete inanimate target object/clue/mechanism in the environment (e.g., "the sunken ironbound chest under the creek arch", "the hidden brass latch inside the hollow root") that ${heroName} is focusing on. STRICTLY FORBIDDEN: 'blueprintTargetObject' must NEVER be ${heroName}, ${orbName}, or any pet/companion!\n`
      : "") +
    `Return JSON: { "companionVisualBlueprint": "...", "worldVisualPalette": "...", "scenes": [ { "cameraAngle": "...", "heroActionPose": "...", "companionPresent": boolean, "companionActionPose": "...", "expression": "...", "sceneStaging": "...", "settingLighting": "...", "orbiePresent": boolean${styleSpec.isBlueprintTargetLocked ? ', "blueprintTargetObject": "the sunken brass lockbox on the streambed"' : ""}${isComic ? ', "mouthAnchor": {"x": 0.38, "y": 0.64}' : ""} } ] }`;

  const dirJson = await callGeminiJson(
    env,
    directorSys,
    [{ text: `Book Title: ${bookTitle}\nHero Summary: ${(styleSpec.nativeBwColorable ? kdScrubColorWordsForBwPrompt(dnaPrompt) : dnaPrompt).slice(0, 320)}\nCompanions: ${effectiveCompanion || storyCompanion} (plus floating ${styleSpec.nativeBwColorable ? "black-and-white inked" : "blue"} helper orb ${orbName} on every spread)\nSetting: ${storySetting}\n\nStory Text:\n${unitsForDirector}` }],
    0.35
  );

  const companionVisualBlueprint = hasCompanion
    ? String((dirJson && dirJson.companionVisualBlueprint) || `Friendly storybook sidekick (${effectiveCompanion}) with consistent colors, expressive face, and unmistakable features on every page`).trim()
    : "";
  const worldVisualPalette = String((dirJson && dirJson.worldVisualPalette) || `Cohesive ${styleSpec.directorCraftNote} world of ${storySetting}`).trim();
  const FALLBACK_CAMERAS = [
    "Wide establishing elevated long shot showing the broader landscape",
    "Dynamic low-angle medium action shot looking up at the characters",
    "Intimate over-the-shoulder close-up discovery framing",
    "Lively diagonal eye-level side-tracking teamwork shot",
    "Warm panoramic celebration vista from a brand-new vantage point"
  ];
  const FALLBACK_POSES = [
    "arriving along a winding path and pointing ahead excitedly",
    "crouching low to inspect a glowing clue up close",
    "reaching out carefully with both hands in active teamwork",
    "leaping forward in a dynamic breakthrough motion",
    "cheering joyfully together in a triumphant celebration pose"
  ];
  const FALLBACK_COMP_POSES = [
    "trotting cheerfully right beside the hero",
    "leaning in curiously with bright eyes to help inspect the clue",
    "stepping right up alongside the hero to help out",
    "bounding forward energetically in sync with the hero",
    "prancing and celebrating happily beside the hero"
  ];
  const rawDirScenes = (dirJson && Array.isArray(dirJson.scenes)) ? dirJson.scenes : [];
  const dirScenes = Array.from({ length: Math.max(rawDirScenes.length, isComic ? panelCount : pages.length) }, (_, si) => {
    const baseSc = rawDirScenes[si] || {};
    return Object.assign({}, baseSc, {
      orbiePresent: true,
      companionPresent: Boolean(hasCompanion),
      cameraAngle: baseSc.cameraAngle || FALLBACK_CAMERAS[si % FALLBACK_CAMERAS.length],
      heroActionPose: baseSc.heroActionPose || FALLBACK_POSES[si % FALLBACK_POSES.length],
      companionActionPose: hasCompanion ? (baseSc.companionActionPose || FALLBACK_COMP_POSES[si % FALLBACK_COMP_POSES.length]) : ""
    });
  });

  const sceneCards = isComic
    ? rawPanels.map((pan, i) => Object.assign({}, dirScenes[i] || {}, {
        orbiePresent: true,
        companionPresent: Boolean(hasCompanion),
        dialogue: pan.dialogue || "",
        speakerRole: pan.speakerRole || "hero",
        replyDialogue: pan.replyDialogue || "",
        replySpeakerRole: pan.replySpeakerRole || "",
        isBigTwistText: Boolean(pan.isBigTwistText),
        storyBeat: pan.storyBeat || "",
        manpu: pan.manpu || "none",
        mouthAnchor: (dirScenes[i] && dirScenes[i].mouthAnchor) || { x: pan.speakerRole === "orbie" ? 0.50 : (pan.speakerRole === "friend" ? 0.66 : 0.36), y: pan.speakerRole === "orbie" ? 0.42 : 0.64 }
      }))
    : pages.map((pg, i) => {
        const dSc = dirScenes[i] || {};
        let bpTarget = String(dSc.blueprintTargetObject || "").trim();
        if (styleSpec.isBlueprintTargetLocked) {
          const badTargetRe = new RegExp(`\\b(${heroName}|${orbName}|dragon|puppy|dog|kitten|cat|unicorn|bunny|fox|sidekick|orb)\\b`, "i");
          if (!bpTarget || badTargetRe.test(bpTarget)) {
            bpTarget = storyProp ? `the hidden clue mechanism near the ${storyProp}` : "the hidden sunken treasure mechanism in the scene";
          }
        }
        return Object.assign({}, dSc, {
          orbiePresent: true,
          companionPresent: Boolean(hasCompanion),
          blueprintTargetObject: bpTarget,
          multiPanelBubbles: (planOpts._multiPanelBubblesByPage && planOpts._multiPanelBubblesByPage[i]) || null,
          text: pg
        });
      });

  return { bookTitle, pages, sceneCards, companionVisualBlueprint, worldVisualPalette, writingStyle: useRhyming ? "rhyming" : "prose" };
}

const KD_NO_GIBBERISH_SIGNAGE_LOCK =
  " CRITICAL NO-TEXT & WORDLESS-SIGNAGE LOCK: Paint ZERO text, ZERO written words, ZERO letters, ZERO numbers, ZERO brand names, and ZERO page numbers anywhere inside the illustration. Every store sign, hanging aisle board, storefront, window sign, banner, cereal or food box, crate, jar, label, book cover, and shirt MUST have strictly NO lettering or pseudo-words whatsoever — show ONLY blank wood/paper surfaces or pure wordless picture icons (such as a simple fruit, star, or leaf icon).";

function scrubPromptSignageTriggers(rawText) {
  let s = String(rawText || "");
  if (!s) return s;
  // 1a) Strip explicit quoted sign or package text phrases (e.g. sign saying "GROCERY STORE")
  s = s.replace(/\b(?:(?:overhead|hanging|wooden|glowing|neon|rear|front)\s+)*(?:(?:grocery|store|shop|aisle|market|bakery)\s+)*(?:sign|signs|signage|signboard|banner|banners|placard|board|box|boxes|label|labels|window|windows)\s+(?:reading|saying|that\s+says|labeled|marked|printed\s+with|with\s+the\s+words?)\s*(?:"[^"\n]{1,70}"|“[^”\n]{1,70}”|'[^'\n]{1,70}')/gi, "wordless painted picture-icon plaque (zero letters)");
  // 1b) Strip unquoted sign phrases (1-3 label words only, stopping before scene prepositions/conjunctions so surrounding scene details stay intact!)
  s = s.replace(/\b(?:(?:overhead|hanging|wooden|glowing|neon|rear|front)\s+)*(?:(?:grocery|store|shop|aisle|market|bakery)\s+)*(?:sign|signs|signage|signboard|banner|banners|placard|board|box|boxes|label|labels|window|windows)\s+(?:reading|saying|that\s+says|labeled|marked|printed\s+with|with\s+the\s+words?)\s+(?:(?!\b(?:beside|near|under|over|above|below|behind|with|and|while|where|in|on|by|next|across|around|inside|outside|floating|glowing|shining|casting|showing)\b)[A-Za-z0-9'-]+(?:\s+(?!\b(?:beside|near|under|over|above|below|behind|with|and|while|where|in|on|by|next|across|around|inside|outside|floating|glowing|shining|casting|showing)\b)[A-Za-z0-9'-]+){0,2})/gi, "wordless painted picture-icon plaque (zero letters)");
  // 2) Scrub bare signage nouns saved in older v159/v160 scene prompts (without touching figurative "signs of...")
  s = s.replace(/\b(?:grocery|store|shop|aisle|market|bakery|wooden|hanging|overhead|neon|glowing)?\s*(?:aisle\s+boards?|signboards?|signage|placards?|banners?|signs|sign)(?!\s+of\b)\b/gi, " wordless picture-icon plaque");
  // 3) Scrub cereal/grocery/food boxes that tempt image models into printing garbled brand words like "CERCEAL"
  s = s.replace(/\b(cereal|cracker|oatmeal|grocery|food|snack)\s+box(es)?\b/gi, "blank colorful geometric box$2 decorated only with a simple fruit icon and zero letters");
  return s.replace(/\s{2,}/g, " ").trim();
}

function buildRichPageIllustrationPrompt(opts) {
  const {
    isComic, sc, pageText, heroName, orbName, dna, dnaPrompt,
    companionVisualBlueprint, worldVisualPalette, artStyle, customSibling,
    heroRefIdx, siblingRefIdx, orbieRefIdx
  } = opts;

  const styleSpec = resolveIllustrationStyleSpec(artStyle);

  const conciseHeroReminder = String(dnaPrompt || "")
    .replace(/CHARACTER DNA ANATOMICAL BLUEPRINT[^:]*:/i, "")
    .replace(/7\.\s*Art Craftsmanship Lock:[\s\S]*$/i, "")
    .replace(/character sheet/gi, "storybook hero")
    .trim()
    .slice(0, 1400);

  const longHairReminder = dna && dna.hasLongHairLock
    ? ` MANDATORY LONG-HAIR LOCK FOR ${heroName.toUpperCase()}: Keep ${heroName}'s hair consistently LONG, extending 2–3 inches past the shoulders onto the upper chest well below the shirt collar — strictly NOT short, NOT chin-length, NOT cropped.`
    : "";

  const heroRefPhrase = heroRefIdx
    ? `matching Reference Image ${heroRefIdx} (${heroName}'s character portrait) 100% faithfully`
    : `matching ${heroName}'s character blueprint 100% faithfully`;

  let companionClause = "";
  if (customSibling && customSibling.name && sc.companionPresent !== false) {
    const sibName = String(customSibling.name).trim();
    const sibRole = String(customSibling.role || "sibling").trim();
    const sibDnaObj = customSibling.dna || {};
    const conciseSibReminder = String(customSibling.dnaPrompt || (sibDnaObj && sibDnaObj.anatomicalPrompt) || companionVisualBlueprint || "")
      .replace(/CHARACTER DNA ANATOMICAL BLUEPRINT[^:]*:/i, "")
      .replace(/7\.\s*Art Craftsmanship Lock:[\s\S]*$/i, "")
      .replace(/character sheet/gi, "storybook sibling")
      .trim()
      .slice(0, 1200);
    const sibLongHair = sibDnaObj && sibDnaObj.hasLongHairLock
      ? ` Keep ${sibName}'s hair consistently LONG past the shoulders onto the upper chest.`
      : "";
    const sibRefPhrase = siblingRefIdx
      ? `matching Reference Image ${siblingRefIdx} (${sibName}'s separate character portrait) 100% faithfully`
      : `matching ${sibName}'s distinct character blueprint 100% faithfully`;
    companionClause =
      ` Second Child in Scene — ${heroName}'s custom ${sibRole} ${sibName}, ${sibRefPhrase} (${conciseSibReminder})${sc.companionActionPose ? `, ${sc.companionActionPose}` : ""}.` +
      sibLongHair +
      ` CRITICAL TWO-CHILD ANTI-CLONE LOCK: ${heroName}${heroRefIdx ? ` (Reference Image ${heroRefIdx})` : ""} and ${sibName}${siblingRefIdx ? ` (Reference Image ${siblingRefIdx})` : ""} are TWO DISTINCT INDIVIDUAL CHILDREN with DIFFERENT faces, hairstyles, outfits, and features — strictly NEVER draw twins or duplicate clones of ${heroName}; keep ${heroName}'s look locked to Reference Image ${heroRefIdx || 1} and ${sibName}'s look locked to Reference Image ${siblingRefIdx || 2}!`;
  } else if (companionVisualBlueprint && sc.companionPresent !== false) {
    companionClause = ` Non-human Pet/Creature Sidekick in scene (keep 100% consistent, strictly NO extra human children): ${companionVisualBlueprint}${sc.companionActionPose ? `, ${sc.companionActionPose}` : ""}.`;
  }

  const isBwStyle = Boolean(styleSpec.nativeBwColorable);
  const effCompBlueprint = isBwStyle ? kdScrubColorWordsForBwPrompt(companionVisualBlueprint) : companionVisualBlueprint;
  if (isBwStyle && companionClause) {
    companionClause = kdScrubColorWordsForBwPrompt(companionClause);
  }
  const orbieRefLabel = orbieRefIdx ? `matching Reference Image ${orbieRefIdx}` : (isBwStyle ? "monochrome black-ink floating sphere" : "sky-blue helper orb");
  const orbieVisualDesc = styleSpec.orbieClause
    ? `${styleSpec.orbieClause} (strictly NO planetary/Saturn rings, ZERO color fill)`
    : (isBwStyle
        ? `a crisp black-ink floating sphere on pure white paper with a happy inked smile and clean white interior (strictly NO blue, NO color, NO arms, NO legs, NO planetary/Saturn rings)`
        : `(${orbieRefLabel}) a smooth round glossy sky-blue floating sphere with a soft pale-gold outer glow halo, rosy cheeks, tiny nose dot, and happy black-ink smile (strictly NO arms, NO legs, and strictly NO planetary/Saturn rings)`);
  const orbieShapeLock = ` MANDATORY FLOATING ORB COMPANION IN FRAME — ${orbName} MUST BE CLEARLY VISIBLE floating in the air near ${heroName}: ${orbieVisualDesc}.`;
  const hasActiveSidekick = Boolean((customSibling && customSibling.name) || effCompBlueprint);
  const castLockLead = `MANDATORY FULL CAST IN FRAME (DO NOT OMIT ANY CHARACTER: 1. Child Hero ${heroName}; 2. Floating ${isBwStyle ? "Monochrome Ink Sphere" : "Blue Orb"} ${orbName} [${orbieVisualDesc}]${hasActiveSidekick ? `; 3. Sidekick Companion [${customSibling && customSibling.name ? customSibling.name : effCompBlueprint}]` : ""}): `;

  const storyBeatExcerpt = String(pageText || sc.storyBeat || sc.dialogue || "").replace(/\s+/g, " ").trim().slice(0, 260);
  const distinctPageLead = castLockLead + `UNIQUE SCENE & CAMERA LOCK (Spread ${(opts.pageIdx || 0) + 1} — DO NOT REPEAT ANY PRIOR PAGE BACKGROUND OR POSE${opts.prevSceneSummary ? `; strictly different setting spot & framing from previous spread [${opts.prevSceneSummary}]` : ""}): Camera Shot: ${sc.cameraAngle || "dynamic storybook framing"}. ${heroName}'s Active Pose & Expression: ${sc.heroActionPose || "actively exploring"} (${sc.expression || "expressive wonder"}). Distinct Scene Staging: ${sc.sceneStaging || storyBeatExcerpt}. `;

  if (isComic) {
    const PEANUTS_PANEL_PASTELS = [
      "flat unshaded vintage 1960s Sunday-newsprint buttercup-yellow sky wash (#F6E79D)",
      "flat unshaded vintage 1960s Sunday-newsprint dusty rose-pink sky wash (#E8B8C0)",
      "flat unshaded vintage 1960s Sunday-newsprint robin's-egg mint-teal sky wash (#8FC5C1)",
      "flat unshaded vintage 1960s Sunday-newsprint soft periwinkle-blue sky wash (#B7CCE2)",
      "flat unshaded vintage 1960s Sunday-newsprint warm peach-apricot sky wash (#EBC1A8)"
    ];
    const peanutsWashClause = styleSpec.isPeanutsStrip
      ? ` PANEL SKY WASH COLOR FOR THIS PANEL: Fill the plain minimalist sky background of this panel with a ${PEANUTS_PANEL_PASTELS[(opts.pageIdx || 0) % PEANUTS_PANEL_PASTELS.length]} on aged newsprint, with only a simple dip-pen ink ground line or low brick wall/stand and ZERO cluttered scenery! `
      : "";
    return (
      distinctPageLead + `${styleSpec.pageStyleLock} ` + peanutsWashClause +
      `1:1 square comic panel illustration starring ${heroName}, ${heroRefPhrase} (${conciseHeroReminder}).` +
      longHairReminder +
      companionClause +
      orbieShapeLock +
      ` World & Palette: ${scrubPromptSignageTriggers(worldVisualPalette)}.` +
      ` Scene Staging: ${scrubPromptSignageTriggers(sc.sceneStaging || storyBeatExcerpt)}.` +
      ` Camera Angle: ${sc.cameraAngle || "dynamic medium storybook angle"}.` +
      ` ${heroName}'s Action Pose & Expression: ${sc.heroActionPose || "exploring actively"} with ${sc.expression || "bright expressive wonder"}.` +
      ` Lighting: ${sc.settingLighting || "warm golden storybook light"}.` +
      ` CRITICAL COMIC PANEL FRAMING LOCK: Use a medium-wide anime/manga camera shot showing full faces, expressive eyes, hair, and upper-to-full bodies clearly centered in the middle-to-lower 80% of the 1:1 frame with generous sky/environment margin above the top of their hair (NEVER crop off foreheads or chins), and paint ZERO text, ZERO letters, and ZERO speech bubbles inside the artwork.` + KD_NO_GIBBERISH_SIGNAGE_LOCK
    );
  }

  let extraHardStyleLock = "";
  if (styleSpec.isBlueprintTargetLocked) {
    const lockedObj = sc.blueprintTargetObject || "the hidden target mechanism in the water/environment";
    extraHardStyleLock =
      ` MANDATORY BLUEPRINT TARGET-LOCK GUARDRAIL: Include a crisp architectural/underwater X-ray cutaway and draw ONE single white technical target-lock crosshair reticle + dotted sightline from ${heroName}'s eyes locked strictly onto ONLY [${lockedObj}] — STRICTLY ZERO target rings, circles, crosshairs, or reticles on or around ${orbName}, ${heroName}, or the companion!`;
  } else if (styleSpec.isPaperSculpture3D) {
    extraHardStyleLock =
      ` MANDATORY 3D PAPER SCULPTURE GUARDRAIL: Compose 100% full-bleed edge-to-edge INSIDE the 3D paper world (STRICTLY NO open book, NO pop-up page borders, NO tabletop/desk!) and craft every character's eyes with layered colored-paper irises, dark paper pupils, and tiny white paper catchlights (STRICTLY NO blank hollow white eyes!).`;
  } else if (styleSpec.isMultiPanelSpread) {
    const mpSummary = (sc.multiPanelBubbles && sc.multiPanelBubbles.visualActionSummary) || storyBeatExcerpt;
    extraHardStyleLock =
      ` MANDATORY ANIME/MANGA STRIP PANEL LAYOUT: Divide this 3:4 page with clean white gutters and crisp thin black ink panel borders into 3 dynamic manga-strip panels (Panel 1 top establishing beat with characters in the lower 70% and open plain sky/wall space in the upper corners; Panel 2 expressive reaction inset of ${heroName} with wide clean white gutters; Panel 3 lower forward move showing: ${scrubPromptSignageTriggers(isBwStyle ? kdScrubColorWordsForBwPrompt(mpSummary) : mpSummary)}), painting STRICTLY ZERO empty boxes, ZERO blank rectangles, ZERO speech bubbles, and ZERO text/letters inside the artwork!`;
  } else if (styleSpec.isStickerPage) {
    extraHardStyleLock =
      ` MANDATORY DIE-CUT STICKER SHEET GUARDRAIL: Keep the exterior background sheet 100% flat, solid, uniform pale-aqua (#D8F3FA) all the way to all 4 image corners, and enclose ${heroName}, ${orbName}, any sidekick, and 2–3 key scene landmarks as separate glossy stickers each ringed by a thick, closed, continuous #FFFFFF white die-cut vinyl border!`;
  }

  const finalHeroRem = isBwStyle ? kdScrubColorWordsForBwPrompt(conciseHeroReminder) : conciseHeroReminder;
  const finalWorldPal = isBwStyle ? kdScrubColorWordsForBwPrompt(worldVisualPalette) : worldVisualPalette;
  const finalStaging = isBwStyle ? kdScrubColorWordsForBwPrompt(sc.sceneStaging || storyBeatExcerpt) : (sc.sceneStaging || storyBeatExcerpt);
  const finalBeat = isBwStyle ? kdScrubColorWordsForBwPrompt(storyBeatExcerpt) : storyBeatExcerpt;
  const finalLight = isBwStyle ? "crisp high-contrast black ink on pure #FFFFFF white paper (zero color)" : (sc.settingLighting || "warm storybook light");
  return (
    (isBwStyle ? kdScrubColorWordsForBwPrompt(distinctPageLead) : distinctPageLead) +
    `${styleSpec.pageStyleLock} ` +
    `Full-bleed 3:4 vertical storybook page illustration starring ${heroName}, ${heroRefPhrase} (${finalHeroRem}).` +
    longHairReminder +
    companionClause +
    orbieShapeLock +
    ` World & Palette: ${scrubPromptSignageTriggers(finalWorldPal)}.` +
    ` Scene Staging: ${scrubPromptSignageTriggers(finalStaging)}.` +
    ` Story Moment: "${finalBeat}".` +
    ` Camera Angle: ${sc.cameraAngle || "warm wide picture-book composition"}.` +
    ` ${heroName}'s Action Pose & Expression: ${sc.heroActionPose || "interacting naturally with the scene"} with ${sc.expression || "warm expressive emotion"}.` +
    ` Lighting & Atmosphere: ${finalLight}.` +
    extraHardStyleLock +
    (isBwStyle ? KD_HARD_BW_MONOCHROME_MANDATE : "") +
    KD_NO_GIBBERISH_SIGNAGE_LOCK
  );
}

async function paintSingleWaveItem(env, jobId, idx, stateObj) {
  const {
    isComic, includeColoring, heroName, orbName, dna, dnaPrompt,
    heroAnchorUrl, companionVisualBlueprint, worldVisualPalette, pages, sceneCards,
    artStyle, customSibling
  } = stateObj;

  const sc = sceneCards[idx] || {};
  const styleSpecForWave = resolveIllustrationStyleSpec(artStyle);
  const prevSc = idx > 0 ? (sceneCards[idx - 1] || {}) : null;
  const prevSceneSummary = prevSc ? `${prevSc.cameraAngle || ""} / ${prevSc.heroActionPose || ""} / ${String(prevSc.sceneStaging || "").slice(0, 70)}`.trim() : "";
  const heroRef = await loadR2ImageAsBase64Ref(env, heroAnchorUrl);
  const siblingRef = (customSibling && customSibling.siblingAnchorUrl && sc.companionPresent !== false)
    ? await loadR2ImageAsBase64Ref(env, customSibling.siblingAnchorUrl)
    : null;
  const orbieRef = (!styleSpecForWave.skipVectorOrbieRef && sc.orbiePresent !== false) ? await ensureIsolatedOrbieAnchorRef(env) : null;

  const refs = [];
  let heroRefIdx = 0;
  let siblingRefIdx = 0;
  let orbieRefIdx = 0;
  if (heroRef) { refs.push(heroRef); heroRefIdx = refs.length; }
  if (siblingRef) { refs.push(siblingRef); siblingRefIdx = refs.length; }
  if (orbieRef) { refs.push(orbieRef); orbieRefIdx = refs.length; }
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
    worldVisualPalette,
    artStyle,
    customSibling,
    heroRefIdx,
    siblingRefIdx,
    orbieRefIdx,
    pageIdx: idx,
    prevSceneSummary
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
        manpu: sc.manpu || "none",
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
  if (includeColoring && styleSpecForWave.allowColoring !== false && !styleSpecForWave.nativeBwColorable && colorImg) {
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
      replyDialogue: sc.replyDialogue || "",
      replySpeakerRole: sc.replySpeakerRole || "",
      isBigTwistText: Boolean(sc.isBigTwistText),
      manpu: sc.manpu || "none",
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
    artStyle: styleSpecForWave.id,
    nativeBwColorable: Boolean(styleSpecForWave.nativeBwColorable),
    isStickerPage: Boolean(styleSpecForWave.isStickerPage),
    stickerBackdrop: styleSpecForWave.isStickerPage ? "kraft" : undefined,
    isChalkboardPage: Boolean(styleSpecForWave.isChalkboardPage),
    isMultiPanelSpread: Boolean(styleSpecForWave.isMultiPanelSpread),
    multiPanelBubbles: sc.multiPanelBubbles || null,
    blueprintTargetObject: sc.blueprintTargetObject || "",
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
  const finalPages = isComic
    ? builtItems.map(p => [p && p.dialogue, p && p.replyDialogue].filter(Boolean).join(" "))
    : pages;
  const pageArtSpecs = isComic ? [{ kind: "comic", artStyle: resolveIllustrationStyleSpec(stateObj.artStyle).id, panels: builtItems }] : builtItems;

  return {
    id: bookId,
    title: bookTitle,
    author: heroName,
    desc: (function () {
      const sp = resolveIllustrationStyleSpec(stateObj.artStyle);
      if (sp.isMultiPanelSpread && sp.nativeBwColorable) return "Black & White Colorable Manga";
      if (sp.isMultiPanelSpread) return includeColoring ? "Full-Color Anime + Coloring Edition" : "Full-Color Multi-Panel Anime";
      if (sp.nativeBwColorable) return "Black & White Colorable Storybook";
      return includeColoring ? "Full-Color + Matching Coloring Edition" : "Full-Color Illustrated Book";
    })(),
    category: "mybooks",
    shelf: "mybooks",
    isCreatedByKid: true,
    isComicBook: isComic,
    isVerse: Boolean(anthSrc ? (anthSrc.isVerse !== false) : (!isComic && stateObj.writingStyle === "rhyming")),
    writingStyle: stateObj.writingStyle || "prose",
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
    artStyle: resolveIllustrationStyleSpec(stateObj.artStyle).id,
    artStyleLabel: resolveIllustrationStyleSpec(stateObj.artStyle).label,
    heroAnchorUrl,
    characterDNA: dna,
    customSibling: stateObj.customSibling ? {
      id: stateObj.customSibling.id || "",
      name: stateObj.customSibling.name || "",
      role: stateObj.customSibling.role || "sibling",
      siblingAnchorUrl: stateObj.customSibling.siblingAnchorUrl || ""
    } : null,
    redrawsUsed: 0,
    coverImageUrl: isComic
      ? ((pageArtSpecs[0]?.panels?.[0]?.colorUrl) || heroAnchorUrl)
      : ((pageArtSpecs[0]?.colorUrl) || heroAnchorUrl),
    icon: isComic ? "\uD83D\uDDDE\uFE0F" : "\uD83C\uDF1F",
    spineColor: resolveIllustrationStyleSpec(stateObj.artStyle).id === "style_20" ? "#0b061e" : (isComic ? "#8f2d1e" : "#174936"),
    spineTrim: resolveIllustrationStyleSpec(stateObj.artStyle).id === "style_20" ? "#00f5ff" : "#f5cb5c",
    pages: finalPages,
    pageArtSpecs
  };
}

async function promoteSingleDataUrlToR2(env, r2Key, maybeUrl) {
  const s = String(maybeUrl || "");
  if (!s || !s.startsWith("data:image/")) return s;
  const m = s.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  if (!m) return s;
  const ext = m[1].includes("jpeg") || m[1].includes("jpg") ? ".jpg" : (m[1].includes("webp") ? ".webp" : ".png");
  const cleanKey = r2Key.replace(/\.(png|jpg|jpeg|webp)$/i, "") + ext;
  return await storeImageInR2OrDataUrl(env, cleanKey, { mimeType: m[1], base64: m[2] });
}

async function promoteBookImagesToR2AndPersistVault(env, db, kv, jobId, finishedBook, ownerEmail) {
  if (!finishedBook || !finishedBook.id) return finishedBook;
  const cleanJobId = String(jobId || String(finishedBook.id).replace(/^kd-paid-/, "")).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64) || ("bjob_" + Date.now().toString(36));
  const ts = Number(finishedBook.updatedAt) || Date.now();
  finishedBook.createdAt = Number(finishedBook.createdAt) || ts;
  finishedBook.updatedAt = ts;

  const promotedStyleId = resolveIllustrationStyleSpec(finishedBook.artStyle).id;
  if (finishedBook.heroAnchorUrl && String(finishedBook.heroAnchorUrl).startsWith("data:image/")) {
    finishedBook.heroAnchorUrl = await promoteSingleDataUrlToR2(env, `books/${cleanJobId}/hero_anchor_${promotedStyleId}.png`, finishedBook.heroAnchorUrl);
  }
  if (finishedBook.customSibling && finishedBook.customSibling.siblingAnchorUrl && String(finishedBook.customSibling.siblingAnchorUrl).startsWith("data:image/")) {
    finishedBook.customSibling.siblingAnchorUrl = await promoteSingleDataUrlToR2(env, `books/${cleanJobId}/sibling_anchor_${promotedStyleId}.png`, finishedBook.customSibling.siblingAnchorUrl);
  }
  if (Array.isArray(finishedBook.pageArtSpecs)) {
    for (let si = 0; si < finishedBook.pageArtSpecs.length; si++) {
      const sp = finishedBook.pageArtSpecs[si];
      if (!sp || typeof sp !== "object") continue;
      if (Array.isArray(sp.panels)) {
        for (let pi = 0; pi < sp.panels.length; pi++) {
          const pn = sp.panels[pi];
          if (!pn || typeof pn !== "object") continue;
          const pCol = pn.colorUrl || pn.imageUrl || "";
          if (pCol && String(pCol).startsWith("data:image/")) {
            const r2u = await promoteSingleDataUrlToR2(env, `books/${cleanJobId}/panel_${pi + 1}_color.png`, pCol);
            pn.colorUrl = r2u;
            pn.imageUrl = r2u;
          }
          if (pn.lineArtUrl && String(pn.lineArtUrl).startsWith("data:image/")) {
            pn.lineArtUrl = await promoteSingleDataUrlToR2(env, `books/${cleanJobId}/panel_${pi + 1}_line.png`, pn.lineArtUrl);
          }
          if (pn.kidPaintedUrl && String(pn.kidPaintedUrl).startsWith("data:image/")) {
            pn.kidPaintedUrl = await promoteSingleDataUrlToR2(env, `books/${cleanJobId}/panel_${pi + 1}_painted.png`, pn.kidPaintedUrl);
          }
        }
      } else {
        const sCol = sp.colorUrl || sp.paidImageUrl || "";
        if (sCol && String(sCol).startsWith("data:image/")) {
          const r2u = await promoteSingleDataUrlToR2(env, `books/${cleanJobId}/page_${si + 1}_color.png`, sCol);
          sp.colorUrl = r2u;
          sp.paidImageUrl = r2u;
        } else if (sCol) {
          if (!sp.colorUrl) sp.colorUrl = sCol;
          if (!sp.paidImageUrl) sp.paidImageUrl = sCol;
        }
        const sLine = sp.lineArtUrl || sp.lineOverlayUrl || "";
        if (sLine && String(sLine).startsWith("data:image/")) {
          const r2l = await promoteSingleDataUrlToR2(env, `books/${cleanJobId}/page_${si + 1}_line.png`, sLine);
          sp.lineArtUrl = r2l;
          sp.lineOverlayUrl = r2l;
        }
        if (sp.kidPaintedUrl && String(sp.kidPaintedUrl).startsWith("data:image/")) {
          sp.kidPaintedUrl = await promoteSingleDataUrlToR2(env, `books/${cleanJobId}/page_${si + 1}_painted.png`, sp.kidPaintedUrl);
        }
      }
    }
  }
  const sp0 = Array.isArray(finishedBook.pageArtSpecs) && finishedBook.pageArtSpecs[0];
  const firstColor = sp0
    ? (Array.isArray(sp0.panels) ? (sp0.panels[0] && (sp0.panels[0].colorUrl || sp0.panels[0].imageUrl)) : (sp0.colorUrl || sp0.paidImageUrl))
    : "";
  if (finishedBook.coverImageUrl && String(finishedBook.coverImageUrl).startsWith("data:image/")) {
    finishedBook.coverImageUrl = firstColor && !String(firstColor).startsWith("data:image/")
      ? firstColor
      : await promoteSingleDataUrlToR2(env, `books/${cleanJobId}/cover_color.png`, finishedBook.coverImageUrl);
  } else if (!finishedBook.coverImageUrl && firstColor) {
    finishedBook.coverImageUrl = firstColor;
  }

  const bookJson = JSON.stringify(finishedBook);
  const r2 = getR2(env);
  if (r2) {
    try {
      await r2.put(`books/${cleanJobId}/manifest.json`, bookJson, { httpMetadata: { contentType: "application/json" } });
    } catch (_) {}
  }
  if (kv) {
    await kv.put(`kd_paid_book_vault:${finishedBook.id}`, bookJson, { expirationTtl: 86400 * 365 }).catch(() => {});
  }
  if (db) {
    let resolvedOwner = String(ownerEmail || "").trim().toLowerCase();
    let resolvedCreatedAt = finishedBook.createdAt;
    if (!resolvedOwner || resolvedOwner === "guest") {
      const prevRow = await db.prepare(
        `SELECT owner_email, created_at FROM kidsdesk_books WHERE book_id = ? LIMIT 1`
      ).bind(finishedBook.id).first().catch(() => null);
      if (prevRow && prevRow.owner_email && String(prevRow.owner_email).trim().toLowerCase() !== "guest") {
        resolvedOwner = String(prevRow.owner_email).trim().toLowerCase();
      }
      if (prevRow && Number(prevRow.created_at) > 0 && Number(prevRow.created_at) < resolvedCreatedAt) {
        resolvedCreatedAt = Number(prevRow.created_at);
      }
    }
    if (!resolvedOwner) resolvedOwner = "guest";
    await db.prepare(
      `INSERT OR REPLACE INTO kidsdesk_books (book_id, owner_email, hero_name, title, paid_tier, manifest_json, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      finishedBook.id,
      resolvedOwner,
      String(finishedBook.author || "Hero"),
      String(finishedBook.title || "Custom Book"),
      String(finishedBook.paidTier || "tier1_499"),
      bookJson,
      resolvedCreatedAt,
      ts
    ).run().catch(() => {});
  }
  return finishedBook;
}

async function persistCompletedPaidBookAndReceipt(env, db, kv, jobId, stateObj, finishedBook) {
  const ts = Date.now();
  const ownerEmail = (stateObj && stateObj.ownerEmail) || "guest";
  const includeColoring = Boolean(stateObj && stateObj.includeColoring);
  const payM = String((stateObj && stateObj.paymentMethod) || "approved");
  const isFreeComp = /^(promo_|creator_bypass|hq_admin_comp)/.test(payM);
  const amt = isFreeComp ? 0.00 : (includeColoring ? 6.99 : 4.99);
  const net = isFreeComp ? 0.00 : (includeColoring ? 5.60 : 3.97);

  await promoteBookImagesToR2AndPersistVault(env, db, kv, jobId, finishedBook, ownerEmail);
  const bookJson = JSON.stringify(finishedBook);

  if (db) {
    await db.batch([
      db.prepare(
        `UPDATE kidsdesk_book_jobs SET status = 'completed', progress_pct = 100, step_label = 'Complete!', book_id = ?, result_json = ?, updated_at = ? WHERE job_id = ?`
      ).bind(finishedBook.id, bookJson, ts, jobId),
      db.prepare(
        `INSERT OR REPLACE INTO kidsdesk_receipts (receipt_id, owner_email, item_type, item_id, amount_usd, net_profit_usd, payment_method, created_at)
         VALUES (?, ?, 'paid_custom_book', ?, ?, ?, ?, ?)`
      ).bind(`rcpt_${jobId}`, ownerEmail, finishedBook.id, amt, net, payM, ts)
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
    }), { expirationTtl: 86400 * 30 }).catch(() => {});
    if (stateObj && stateObj.spendPassJti) {
      await kv.put(`kd_sp_completed:${stateObj.spendPassJti}`, "1", { expirationTtl: 86400 * 7 }).catch(() => {});
    }
  }
}

function bookRecordHasAllIllustrations(bk) {
  if (!bk || !Array.isArray(bk.pageArtSpecs) || !bk.pageArtSpecs.length) return false;
  const sp0 = bk.pageArtSpecs[0];
  if (sp0 && sp0.kind === "comic" && Array.isArray(sp0.panels)) {
    return sp0.panels.length > 0 && sp0.panels.every(pn => Boolean(pn && (pn.colorUrl || pn.imageUrl)));
  }
  return bk.pageArtSpecs.every(sp => Boolean(sp && (sp.colorUrl || sp.paidImageUrl)));
}

async function r2KeyExistsFast(r2, key) {
  if (!r2 || !key) return false;
  try {
    if (typeof r2.head === "function") {
      const h = await r2.head(key);
      if (h) return true;
    }
    const g = await r2.get(key);
    return Boolean(g && (g.body || g.size > 0 || typeof g.arrayBuffer === "function"));
  } catch (_) {
    return false;
  }
}

async function handleRecoverBookArt(request, env) {
  const body = await request.json().catch(() => ({}));
  const bookId = String(body.bookId || "").trim().slice(0, 80);
  if (!bookId || !/^(?:kd-paid-|optc-|paid-book-)/.test(bookId)) {
    return jsonResponse({ ok: false, error: "Not a recoverable custom book ID." }, 400);
  }
  const jobId = bookId.replace(/^kd-paid-/, "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
  const db = await ensureD1Schema(env);
  const kv = getEdgeKV(env);
  const r2 = getR2(env);
  const action = String(body.action || "probe");

  if (action === "probe") {
    // 1. Check R2 permanent manifest.json
    if (r2 && jobId) {
      try {
        const mObj = await r2.get(`books/${jobId}/manifest.json`);
        if (mObj) {
          const mTxt = typeof mObj.text === "function" ? await mObj.text() : await new Response(mObj.body).text();
          const parsed = JSON.parse(mTxt);
          if (parsed && Array.isArray(parsed.pageArtSpecs) && parsed.pageArtSpecs.length) {
            return jsonResponse({ ok: true, recovered: true, source: "r2_manifest", book: parsed });
          }
        }
      } catch (_) {}
    }
    // 2. Check KV permanent vault & 30-day job state
    if (kv) {
      for (const kName of [`kd_paid_book_vault:${bookId}`, `kd_book_job:${jobId}`]) {
        const rawKv = await kv.get(kName).catch(() => null);
        if (rawKv) {
          try {
            const j = JSON.parse(rawKv);
            const cand = (j && j.id) ? j : (j && j.result_json ? JSON.parse(j.result_json) : null);
            const bk = (cand && cand.id) ? cand : (cand && cand.finishedBook) || null;
            if (bk && Array.isArray(bk.pageArtSpecs) && bk.pageArtSpecs.some(s => (s && (s.colorUrl || s.paidImageUrl || (Array.isArray(s.panels) && s.panels.some(p => p && (p.colorUrl || p.imageUrl))))))) {
              return jsonResponse({ ok: true, recovered: true, source: "kv_vault", book: bk });
            }
          } catch (_) {}
        }
      }
    }
    // 3. Check D1 kidsdesk_books & kidsdesk_book_jobs
    if (db) {
      try {
        const dRow = await db.prepare(`SELECT manifest_json FROM kidsdesk_books WHERE book_id = ? LIMIT 1`).bind(bookId).first();
        if (dRow && dRow.manifest_json) {
          const bk = JSON.parse(dRow.manifest_json);
          if (bk && Array.isArray(bk.pageArtSpecs)) {
            return jsonResponse({ ok: true, recovered: true, source: "d1_books", book: bk });
          }
        }
      } catch (_) {}
      try {
        const jRow = await db.prepare(`SELECT result_json FROM kidsdesk_book_jobs WHERE job_id = ? LIMIT 1`).bind(jobId).first();
        if (jRow && jRow.result_json) {
          const parsed = JSON.parse(jRow.result_json);
          const bk = (parsed && parsed.id) ? parsed : (parsed && parsed.finishedBook) || null;
          if (bk && Array.isArray(bk.pageArtSpecs)) {
            return jsonResponse({ ok: true, recovered: true, source: "d1_jobs", book: bk });
          }
        }
      } catch (_) {}
    }
    // 4. Direct R2 Image File Probe (`books/<jobId>/page_1_color.png`..`page_N_color.png` or `panel_1_color.png`..`panel_N_color.png`)!
    // Recovers books created via `paint_single_unit` before manifest persistence was added!
    if (r2 && jobId) {
      const isComic = Boolean(body.isComicBook);
      const expectedCount = Math.max(1, Math.min(12, Number(body.unitCount) || (isComic ? 8 : 5)));
      const foundColors = [];
      const foundLines = [];
      let anyHit = false;
      for (let i = 0; i < expectedCount; i++) {
        const basePref = isComic ? `books/${jobId}/panel_${i + 1}` : `books/${jobId}/page_${i + 1}`;
        let colUrl = "";
        for (const ext of [".png", ".jpg", ".webp"]) {
          if (await r2KeyExistsFast(r2, `${basePref}_color${ext}`)) {
            colUrl = `/api/kids/r2-media/${basePref}_color${ext}`;
            anyHit = true;
            break;
          }
        }
        let lnUrl = "";
        for (const ext of [".png", ".jpg", ".webp"]) {
          if (await r2KeyExistsFast(r2, `${basePref}_line${ext}`)) {
            lnUrl = `/api/kids/r2-media/${basePref}_line${ext}`;
            break;
          }
        }
        foundColors.push(colUrl);
        foundLines.push(lnUrl);
      }
      if (anyHit) {
        return jsonResponse({
          ok: true,
          recovered: true,
          source: "r2_direct_files",
          isComicBook: isComic,
          coverImageUrl: foundColors.find(Boolean) || "",
          colorUrls: foundColors,
          lineArtUrls: foundLines
        });
      }
    }
    return jsonResponse({ ok: true, recovered: false });
  }

  if (action === "repaint_unit") {
    // $0 Self-Healing Customer Protection: re-illustrate a missing page/panel for an existing paid book without charging again!
    const cap = await checkAndIncrementRateCap(env, request, body, "recover_lost_book_art", 40, "daily");
    if (!cap.allowed) return jsonResponse({ ok: false, error: cap.reason }, 429);
    const meta = (body.bookMeta && typeof body.bookMeta === "object") ? body.bookMeta : {};
    const pages = Array.isArray(meta.pages) ? meta.pages.map(p => String(p || "")) : [];
    const isComic = Boolean(meta.isComicBook);
    const totalUnits = Math.max(1, Math.min(12, pages.length || Number(meta.unitCount) || 5));
    const uIdx = Number(body.unitIdx || 0);
    if (uIdx < 0 || uIdx >= totalUnits) return jsonResponse({ ok: false, error: "Invalid unitIdx" }, 400);

    const heroName = String(meta.author || meta.heroName || "Hero").slice(0, 24);
    const orbName = String(meta.orbName || "Orbie").slice(0, 24);
    const dna = (meta.characterDNA && typeof meta.characterDNA === "object") ? meta.characterDNA : {};
    const dnaPrompt = String(dna.anatomicalPrompt || `${heroName}, expressive children's storybook hero`);
    const titleStr = String(meta.title || "Storybook Adventure").slice(0, 90);
    const savedPrompt = String(body.scenePromptUsed || "").trim();
    const pageTxt = String(pages[uIdx] || titleStr);

    const recStyleSpec = resolveIllustrationStyleSpec(meta.artStyle);
    const isUrlMatchingRecStyle = (u) => {
      const s = String(u || "").trim();
      if (!s) return false;
      const m = s.match(/(?:anchors\/(?:hero|sibling)_|\/(?:hero|sibling)_anchor_)([a-z0-9_]+?)(?:_[0-9a-f]{10,}|\.png)/i);
      if (m && m[1]) return resolveIllustrationStyleSpec(m[1]).id === recStyleSpec.id;
      if (/\/(?:hero|sibling)_anchor\.png(?:\?|$)/i.test(s)) return recStyleSpec.id === "style_01";
      return true;
    };
    const recCreatureMatch = pages.join(" ").match(/\b(unicorn|pegasus|dragon|puppy|dog|kitten|cat|bunny|rabbit|fox|pony|robot|owl|dolphin|dinosaur|dino|turtle|panda|koala|otter)\b/i);
    const recCompBlueprint = (!meta.customSibling && recCreatureMatch && recCreatureMatch[1])
      ? `Friendly storybook sidekick (the ${recCreatureMatch[1].toLowerCase()}) with consistent colors and unmistakable features`
      : "";
    const synthState = {
      isComic,
      includeColoring: Boolean((meta.hasColoringEdition || meta.paidTier === "tier2_699") && recStyleSpec.allowColoring !== false),
      heroName,
      orbName,
      dna,
      dnaPrompt,
      heroAnchorUrl: isUrlMatchingRecStyle(meta.heroAnchorUrl) ? String(meta.heroAnchorUrl || "") : "",
      companionVisualBlueprint: recCompBlueprint,
      worldVisualPalette: `Cohesive ${recStyleSpec.directorCraftNote} world matching "${titleStr}"`,
      pages,
      artStyle: recStyleSpec.id,
      customSibling: meta.customSibling || null,
      sceneCards: Array.from({ length: totalUnits }, (_, idx) => ({
        storyBeat: idx === uIdx && savedPrompt ? savedPrompt.slice(0, 280) : String(pages[idx] || titleStr).slice(0, 260),
        sceneStaging: String(pages[idx] || titleStr).slice(0, 260),
        dialogue: isComic ? String(pages[idx] || "") : "",
        orbiePresent: true,
        companionPresent: Boolean(meta.customSibling || recCompBlueprint)
      }))
    };

    const paintedItem = await paintSingleWaveItem(env, jobId, uIdx, synthState);
    return jsonResponse({ ok: true, unitIdx: uIdx, item: paintedItem });
  }

  return jsonResponse({ ok: false, error: "Unknown recovery action." }, 400);
}

async function handlePaidBookJob(request, env, ctx) {
  const db = await ensureD1Schema(env);
  const kv = getEdgeKV(env);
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
      await persistCompletedPaidBookAndReceipt(env, db, kv, jobId, stateObj, finishedBook);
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

  // POST: Start Paid Book Job, Finalize Assembled Book Vault, OR Paint a Single Unit
  const body = await request.json().catch(() => ({}));
  const acc = await resolveVerifiedAccount(request, body, env);
  if (body && body.action === "finalize_paid_book" && body.book && body.book.id) {
    const finJobId = String(body.jobId || String(body.book.id).replace(/^kd-paid-/, "")).slice(0, 64);
    const savedBk = await promoteBookImagesToR2AndPersistVault(env, db, kv, finJobId, body.book, acc.email || "guest");
    return jsonResponse({ ok: true, jobId: finJobId, book: savedBk });
  }
  let verifiedBookClaims = null;
  if (!acc.isCreator) {
    const sp = await verifySpendPassToken(env, body.spendPassToken, ["book_session"]);
    if (!sp.valid || !sp.claims) {
      return jsonResponse({ ok: false, error: sp.error || "Payment authorization required for Custom Illustrated Books." }, 402);
    }
    verifiedBookClaims = sp.claims;
  }

  if (body && body.action === "paint_single_unit" && body.jobId && body.wavePlan && Array.isArray(body.wavePlan.sceneCards)) {
    const uJobId = String(body.jobId).slice(0, 48);
    const uIdx = Number(body.unitIdx || 0);
    const planObj = body.wavePlan;
    if (uIdx < 0 || uIdx >= planObj.sceneCards.length || planObj.sceneCards.length > 12) {
      return jsonResponse({ ok: false, error: "Invalid unitIdx" }, 400);
    }
    if (!acc.isCreator && verifiedBookClaims) {
      const lockedJobForUnit = await kv.get(`kd_sp_job:${verifiedBookClaims.jti}`).catch(() => null);
      if (lockedJobForUnit && lockedJobForUnit !== uJobId) {
        return jsonResponse({ ok: false, error: "This Book Pass was already used for another book — unlock a new Book Pass for your next story." }, 402);
      }
      if (!lockedJobForUnit) {
        await kv.put(`kd_sp_job:${verifiedBookClaims.jti}`, uJobId, { expirationTtl: 86400 * 7 });
      }
      if (verifiedBookClaims.tier !== "tier2_699" && planObj.includeColoring) {
        planObj.includeColoring = false;
      }
      const unitCapKey = `kd_sp_units:${verifiedBookClaims.jti}`;
      const paintedSoFar = Number((await kv.get(unitCapKey)) || "0");
      const maxUnitsForBook = Math.min(24, Math.max(5, planObj.sceneCards.length * 2));
      if (paintedSoFar >= maxUnitsForBook) {
        return jsonResponse({ ok: false, error: "Maximum illustrations reached for this book pass." }, 429);
      }
      await kv.put(unitCapKey, String(paintedSoFar + 1), { expirationTtl: 86400 * 2 });
    }
    const unitRate = await checkAndIncrementRateCap(env, request, body, "paid_book_paint_unit", 96, "daily");
    if (!unitRate.allowed) {
      return jsonResponse({ ok: false, error: unitRate.reason }, 429);
    }
    try {
      const paintedItem = await paintSingleWaveItem(env, uJobId, uIdx, planObj);
      if (!acc.isCreator && verifiedBookClaims && uIdx >= planObj.sceneCards.length - 1) {
        await kv.put(`kd_sp_completed:${verifiedBookClaims.jti}`, "1", { expirationTtl: 86400 * 7 }).catch(() => {});
      }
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
  const cap = await checkAndIncrementRateCap(env, request, body, "paid_book_script_draft", 12, "daily");
  if (!cap.allowed) return jsonResponse({ ok: false, error: cap.reason }, 429);

  if (!getGeminiKey(env) && !getOpenAiKey(env) && !(env && env.AI)) {
    return jsonResponse({ ok: false, error: "Our custom storybook illustrator is temporarily offline — no extra credits were charged.", fallbackPreview: true }, 503);
  }

  const jobId = String(body.jobId || ("bjob_" + Date.now().toString(36))).slice(0, 48);
  if (!acc.isCreator && verifiedBookClaims) {
    const alreadyFinishedBook = await kv.get(`kd_sp_completed:${verifiedBookClaims.jti}`).catch(() => null);
    const lockedJobId = await kv.get(`kd_sp_job:${verifiedBookClaims.jti}`).catch(() => null);
    if (alreadyFinishedBook || (lockedJobId && lockedJobId !== jobId)) {
      return jsonResponse({ ok: false, error: "This Book Pass was already used to create a book — please unlock a fresh Book Pass for your next story!" }, 402);
    }
    await kv.put(`kd_sp_job:${verifiedBookClaims.jti}`, jobId, { expirationTtl: 86400 * 7 });
  }
  const ownerEmail = cap.email || "guest";
  const heroName = String(body.heroName || "Leo").slice(0, 24);
  const friendName = String(body.friendName || "").slice(0, 40);
  const customStoryPrompt = String(body.customStoryPrompt || "").replace(/\s+/g, " ").trim().slice(0, 1000);
  const combinedBookInputs = [heroName, friendName, body.orbName, body.storySetting, body.storyCompanion, body.storyProp, body.storyVibe, body.storyAbout, body.storyIdea, customStoryPrompt].map(x => String(x || "")).join(" ");
  if (hasServerKidSafeViolation(combinedBookInputs)) {
    return jsonResponse({ ok: false, error: "Let's keep all character names and story ideas friendly and kid-safe!" }, 400);
  }
  const orbName = String(body.orbName || "Orbie").trim().slice(0, 24) || "Orbie";
  const heroAge = String(body.heroAge || "8").slice(0, 4);
  const heroGrade = String(body.heroGrade || "3").slice(0, 4);
  const tierVal = String(body.tier || body.paidTier || "");
  const fmtVal = String(body.formatKind || body.bookFormat || "storybook");
  const rawStyleEarly = resolveIllustrationStyleSpec(body.artStyle);
  const includeColoring = Boolean((body.includeColoringTrace || tierVal === "tier2_699") && rawStyleEarly.allowColoring !== false);
  const isComic = fmtVal.startsWith("comic");
  const panelCount = fmtVal === "comic6" ? 6 : 8;
  const anthSrc = body.anthologySource || null;
  const rawBodyDna = body.characterDNA || (typeof body.characterDna === "string" ? { anatomicalPrompt: body.characterDna } : body.characterDna) || {};
  const dna = (anthSrc && anthSrc.storyScopedCharacterDNA) || rawBodyDna;
  const dnaPrompt = String(dna.anatomicalPrompt || `Expressive ${heroAge}-year-old storybook hero ${heroName}`).replace(/character sheet/gi, "storybook protagonist");

  // Full un-truncated 4-question Orbie Story Interview inputs (ZERO 220-char cutoff!)
  const styleSpec = resolveIllustrationStyleSpec(body.artStyle);
  const artStyle = styleSpec.id;
  const storyFormatLabel = String(body.storyFormatLabel || (isComic ? `${panelCount}-Panel Comic Book` : "5-Spread Illustrated Storybook")).slice(0, 80);
  const storyVibe = String(body.storyVibe || "warm imaginative adventure").slice(0, 100);
  const storySetting = String(body.storySetting || "Jungle Treehouse").slice(0, 240);
  const storyCompanion = String(body.storyCompanion || friendName || `Just ${heroName} & ${orbName}`).slice(0, 240);
  const storyProp = String(body.storyProp || "").slice(0, 160);
  const storyAbout = String(body.storyAbout || "").slice(0, 420);
  const fullStoryIdea = String(body.storyIdea || "").slice(0, 1200);

  // Verify Custom Paid Brother / Sister add-on OR enforce Zero-Non-Custom-Person rule!
  let customSibling = null;
  if (body.customSibling && typeof body.customSibling === "object" && String(body.customSibling.name || "").trim()) {
    const sibNameClean = String(body.customSibling.name || "").trim().slice(0, 24);
    const sibRoleClean = String(body.customSibling.role || "brother").toLowerCase() === "sister" ? "sister" : "brother";
    if (hasServerKidSafeViolation(sibNameClean)) {
      return jsonResponse({ ok: false, error: "Let's choose a friendly, kid-safe sibling name!" }, 400);
    }
    if (!acc.isCreator) {
      const sibSp = await verifySpendPassToken(env, body.siblingSpendPassToken, ["sibling_create", "sibling_reuse"]);
      if (!sibSp.valid || !sibSp.claims) {
        return jsonResponse({ ok: false, error: "Parent PIN payment authorization is required to include a Custom Brother or Sister." }, 402);
      }
    }
    const rawSibDna = body.customSibling.characterDNA || body.customSibling.dna || {};
    const sibDnaPrompt = String(rawSibDna.anatomicalPrompt || body.customSibling.dnaPrompt || `Expressive storybook ${sibRoleClean} named ${sibNameClean}`)
      .replace(/7\.\s*Art Craftsmanship Lock:[\s\S]*$/i, "")
      .replace(/character sheet/gi, "storybook sibling")
      .trim();
    customSibling = {
      id: String(body.customSibling.id || "").slice(0, 64),
      name: sibNameClean,
      role: sibRoleClean,
      dna: rawSibDna,
      dnaPrompt: sibDnaPrompt,
      siblingAnchorUrl: String(body.customSibling.siblingAnchorUrl || body.customSibling.anchorUrl || "")
    };
  } else if (!anthSrc) {
    const compRoleLow = String(body.companionRoleId || "").trim().toLowerCase();
    const unauthorizedHumanRole = ["boy_friend", "girl_friend", "brother", "sister", "family", "human", "person"].includes(compRoleLow);
    const nonSoloComp = !/^just\s+/i.test(storyCompanion.trim());
    const unauthorizedHumanText = nonSoloComp && /\b(brother|sister|boy\s*friend|girl\s*friend|mom|mother|dad|father|grandpa|grandma|cousin)\b/i.test(storyCompanion);
    if (unauthorizedHumanRole || unauthorizedHumanText) {
      return jsonResponse({
        ok: false,
        error: "Adding a brother, sister, or person is a paid custom service — unlock Custom Brother or Custom Sister with your Parent PIN, or choose a pet or creature!"
      }, 402);
    }
  }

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
    // Ensure clean style-matched HeroAnchor.png (never reusing an anchor from a different artStyle!) + optional SiblingAnchor.png
    const isUrlMatchingChosenStyle = (u) => {
      const s = String(u || "").trim();
      if (!s) return false;
      const m = s.match(/(?:anchors\/(?:hero|sibling)_|\/(?:hero|sibling)_anchor_)([a-z0-9_]+?)(?:_[0-9a-f]{10,}|\.png)/i);
      if (m && m[1]) {
        return resolveIllustrationStyleSpec(m[1]).id === styleSpec.id;
      }
      if (/\/(?:hero|sibling)_anchor\.png(?:\?|$)/i.test(s)) {
        return styleSpec.id === "style_01";
      }
      return true;
    };
    const jobAnchorBackdrop = styleSpec.anchorBackdropClause || "PLAIN SOLID CREAM-IVORY BACKDROP (#F5F2EB)";
    const cleanHeroDnaPrompt = dnaPrompt.replace(/7\.\s*Art Craftsmanship Lock:[\s\S]*$/i, "").trim();
    let heroAnchorUrl = isUrlMatchingChosenStyle(body.heroAnchorUrl) ? String(body.heroAnchorUrl || "") : "";
    let heroRef = heroAnchorUrl ? (await loadR2ImageAsBase64Ref(env, heroAnchorUrl)) : null;
    if (!heroRef) {
      const ancGen = await callGeminiMultimodalImage(
        env,
        "Full-body children's picture-book character anchor illustration of ONE single standing child figure (strictly NOT a multi-angle turnaround sheet, strictly ONE single figure) on a " + jobAnchorBackdrop + " with zero scenery, zero props, and zero text. Visual Art Medium: " + styleSpec.anchorStyleClause + " " + cleanHeroDnaPrompt,
        [],
        "1:1"
      );
      if (ancGen) {
        heroRef = ancGen;
        heroAnchorUrl = await storeImageInR2OrDataUrl(env, `books/${jobId}/hero_anchor_${artStyle}.png`, ancGen);
      }
    }
    if (customSibling) {
      if (!isUrlMatchingChosenStyle(customSibling.siblingAnchorUrl)) {
        customSibling.siblingAnchorUrl = "";
      }
      let sibRef = customSibling.siblingAnchorUrl ? (await loadR2ImageAsBase64Ref(env, customSibling.siblingAnchorUrl)) : null;
      if (!sibRef) {
        const sibGen = await callGeminiMultimodalImage(
          env,
          "Full-body children's picture-book character anchor illustration of ONE single standing child figure (strictly NOT a multi-angle turnaround sheet, strictly ONE single figure) on a " + jobAnchorBackdrop + " with zero scenery, zero props, and zero text. Visual Art Medium: " + styleSpec.anchorStyleClause + " " + customSibling.dnaPrompt,
          [],
          "1:1"
        );
        if (sibGen) {
          sibRef = sibGen;
          customSibling.siblingAnchorUrl = await storeImageInR2OrDataUrl(env, `books/${jobId}/sibling_anchor_${artStyle}.png`, sibGen);
        }
      }
    }
    if (getR2(env)) await ensureIsolatedOrbieAnchorRef(env);

    // Run Pass 1 (Master Storybook/Comic Author) + Pass 2 (Dedicated Art Director & Companion Lock)
    const effectiveCompanionLabel = customSibling
      ? `${heroName}'s ${customSibling.role} (${customSibling.name})`
      : storyCompanion;
    const plan = await authorAndDirectPaidBookPlan(env, {
      heroName, heroAge, heroGrade, orbName, friendLabel: customSibling ? customSibling.name : friendName,
      isComic, panelCount, dnaPrompt: cleanHeroDnaPrompt, anthSrc,
      storyFormatLabel, storyVibe, storySetting, storyCompanion: effectiveCompanionLabel, storyProp, storyAbout, fullStoryIdea, customStoryPrompt,
      artStyle, customSibling,
      writingStyle: String(body.writingStyle || "prose").slice(0, 36),
      readingLevel: String(body.readingLevel || "young_readers").slice(0, 28)
    });

    const waveState = {
      __waveState: true,
      ownerEmail,
      spendPassJti: (verifiedBookClaims && verifiedBookClaims.jti) ? String(verifiedBookClaims.jti) : "",
      paymentMethod: String((body.approvalMeta && body.approvalMeta.method) || "approved"),
      artStyle,
      heroName,
      orbName,
      includeColoring,
      isComic,
      writingStyle: plan.writingStyle || "prose",
      anthSrc,
      dna,
      dnaPrompt: cleanHeroDnaPrompt,
      heroAnchorUrl,
      customSibling,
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
    const firstStepLabel = `Wrote "${plan.bookTitle}" (${styleSpec.label}) — painting ${unitWord} 1 of ${plan.sceneCards.length}...`;
    await savePaidJobState(db, kv, jobId, ownerEmail, {
      status: "processing",
      progressPct: 32,
      stepLabel: firstStepLabel,
      resultObj: waveState
    });
    const slimWavePlan = {
      artStyle,
      heroName,
      orbName,
      includeColoring,
      isComic,
      writingStyle: plan.writingStyle || "prose",
      anthSrc,
      dna,
      dnaPrompt: cleanHeroDnaPrompt,
      heroAnchorUrl,
      customSibling,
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
      artStyle,
      heroAnchorUrl,
      siblingAnchorUrl: (customSibling && customSibling.siblingAnchorUrl) || "",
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
async function loadSavedBookManifestFromAnyVault(env, db, bookId) {
  const cleanId = String(bookId || "").trim();
  if (!cleanId) return null;
  if (db) {
    const row = await db.prepare("SELECT manifest_json FROM kidsdesk_books WHERE book_id = ?").bind(cleanId).first().catch(() => null);
    if (row && row.manifest_json) {
      try { return JSON.parse(row.manifest_json); } catch (_) {}
    }
  }
  const cleanJobId = cleanId.replace(/^kd-paid-/, "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
  const r2 = getR2(env);
  if (r2 && cleanJobId) {
    try {
      const mObj = await r2.get(`books/${cleanJobId}/manifest.json`);
      if (mObj) {
        const mTxt = typeof mObj.text === "function" ? await mObj.text() : await new Response(mObj.body).text();
        return JSON.parse(mTxt);
      }
    } catch (_) {}
  }
  const kv = getEdgeKV(env);
  if (kv) {
    const rawKv = await kv.get(`kd_paid_book_vault:${cleanId}`).catch(() => null);
    if (rawKv) {
      try { return JSON.parse(rawKv); } catch (_) {}
    }
  }
  return null;
}

async function mirrorUpdatedBookToR2AndKvVault(env, bookId, bk) {
  if (!bookId || !bk || typeof bk !== "object") return;
  const cleanId = String(bookId).trim();
  const cleanJobId = cleanId.replace(/^kd-paid-/, "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
  const serialized = JSON.stringify(bk);
  const r2 = getR2(env);
  if (r2 && cleanJobId) {
    try {
      await r2.put(`books/${cleanJobId}/manifest.json`, serialized, { httpMetadata: { contentType: "application/json" } });
    } catch (_) {}
  }
  const kv = getEdgeKV(env);
  if (kv) {
    try {
      await kv.put(`kd_paid_book_vault:${cleanId}`, serialized, { expirationTtl: 86400 * 365 });
    } catch (_) {}
  }
}

async function handleUpdateArtView(request, env) {
  const body = await request.json().catch(() => ({}));
  const bookId = String(body.bookId || "").trim();
  if (!bookId) return jsonResponse({ ok: true, localOnly: true });
  const db = await ensureD1Schema(env);
  const bk = await loadSavedBookManifestFromAnyVault(env, db, bookId);
  if (bk) {
    let mutated = false;
    const pIdx = Math.max(0, Number(body.pageIndex || 0));
    const panIdx = typeof body.panelIndex === "number" ? body.panelIndex : null;
    if (typeof body.stickerBackdrop === "string" && body.stickerBackdrop && Array.isArray(bk.pageArtSpecs) && bk.pageArtSpecs[pIdx]) {
      bk.pageArtSpecs[pIdx].stickerBackdrop = String(body.stickerBackdrop).slice(0, 24);
      mutated = true;
    }
    if (typeof body.activeArtView === "string" && body.activeArtView && Array.isArray(bk.pageArtSpecs) && bk.pageArtSpecs[pIdx]) {
      if (panIdx !== null && Array.isArray(bk.pageArtSpecs[pIdx].panels) && bk.pageArtSpecs[pIdx].panels[panIdx]) {
        bk.pageArtSpecs[pIdx].panels[panIdx].activeArtView = String(body.activeArtView || "color");
      } else {
        bk.pageArtSpecs[pIdx].activeArtView = String(body.activeArtView || "color");
      }
      mutated = true;
    }
    if (typeof body.newTitle === "string") {
      const cleanT = body.newTitle.replace(/\s+/g, " ").trim().slice(0, 120);
      if (cleanT) {
        bk.title = cleanT;
        mutated = true;
      }
    }
    if (typeof body.newPageText === "string") {
      const cleanP = body.newPageText.replace(/\r\n/g, "\n").trim().slice(0, 1600);
      if (panIdx !== null && Array.isArray(bk.pageArtSpecs) && bk.pageArtSpecs[pIdx] && Array.isArray(bk.pageArtSpecs[pIdx].panels) && bk.pageArtSpecs[pIdx].panels[panIdx]) {
        bk.pageArtSpecs[pIdx].panels[panIdx].dialogue = cleanP;
        bk.pageArtSpecs[pIdx].panels[panIdx].text = cleanP;
        mutated = true;
      } else if (Array.isArray(bk.pages) && pIdx < bk.pages.length) {
        bk.pages[pIdx] = cleanP;
        if (Array.isArray(bk.pageArtSpecs) && bk.pageArtSpecs[pIdx] && typeof bk.pageArtSpecs[pIdx] === "object") {
          bk.pageArtSpecs[pIdx].proseText = cleanP;
        }
        mutated = true;
      }
    }
    if (mutated) {
      const nowTs = Date.now();
      bk.updatedAt = nowTs;
      if (db) {
        await db.prepare("UPDATE kidsdesk_books SET manifest_json = ?, updated_at = ? WHERE book_id = ?")
          .bind(JSON.stringify(bk), nowTs, bookId).run().catch(() => {});
      }
      await mirrorUpdatedBookToR2AndKvVault(env, bookId, bk);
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

  const cleanJobFolder = bookId.replace(/^kd-paid-/, "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64) || bookId;
  const m = dataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
  let savedUrl = dataUrl;
  if (m) {
    const slotTag = panIdx !== null ? `panel_${panIdx + 1}_painted.png` : `page_${pIdx + 1}_painted.png`;
    savedUrl = await storeImageInR2OrDataUrl(env, `books/${cleanJobFolder}/${slotTag}`, { mimeType: m[1], base64: m[2] });
  }

  const db = await ensureD1Schema(env);
  const bk = await loadSavedBookManifestFromAnyVault(env, db, bookId);
  if (bk && Array.isArray(bk.pageArtSpecs) && bk.pageArtSpecs[pIdx]) {
    if (panIdx !== null && Array.isArray(bk.pageArtSpecs[pIdx].panels) && bk.pageArtSpecs[pIdx].panels[panIdx]) {
      bk.pageArtSpecs[pIdx].panels[panIdx].kidPaintedUrl = savedUrl;
      bk.pageArtSpecs[pIdx].panels[panIdx].activeArtView = "painted";
    } else {
      bk.pageArtSpecs[pIdx].kidPaintedUrl = savedUrl;
      bk.pageArtSpecs[pIdx].activeArtView = "painted";
    }
    const nowTs = Date.now();
    bk.updatedAt = nowTs;
    if (db) {
      await db.prepare("UPDATE kidsdesk_books SET manifest_json = ?, updated_at = ? WHERE book_id = ?")
        .bind(JSON.stringify(bk), nowTs, bookId).run().catch(() => {});
    }
    await mirrorUpdatedBookToR2AndKvVault(env, bookId, bk);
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

function escapeHtmlServer(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function maskParentEmailForCouch(em) {
  const s = String(em || "").trim();
  const at = s.indexOf("@");
  if (at <= 1) return s;
  return s.slice(0, 2) + "***" + s.slice(at);
}

function renderParentMobileCouchPageHtml(kvRow, originUrl, linkedAccountInfo) {
  const reqId = String(kvRow.request_id || "");
  const code = String(kvRow.approval_code || reqId.slice(-6));
  const kidName = String(kvRow.kid_name || "Your Child");
  const title = String(kvRow.title || "kidsDesk Unlock");
  const priceSummary = String(kvRow.price_summary || "$0.99");
  const cardDisp = String(kvRow.card_price_display || "$0.99");
  const cardAmt = Number(kvRow.card_amount_usd || 0.99);
  const vcCost = Math.max(0, Number(kvRow.voice_credit_cost || 0));
  const itemType = String(kvRow.item_type || "book");
  const itemId = String(kvRow.item_id || "");
  const passTier = String(kvRow.pass_tier || "");
  const st = String(kvRow.status || "pending");

  if (st === "approved") {
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"/><title>kidsDesk Approved</title></head>
<body style="margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#4a3520;color:#1b4332;padding:18px;display:flex;justify-content:center;align-items:center;min-height:92vh;">
  <div style="background:#fbf5e6;border:3px solid #d4a13e;border-radius:20px;max-width:430px;width:100%;padding:26px 22px;text-align:center;box-shadow:0 16px 40px rgba(0,0,0,0.4);">
    <div style="font-size:48px;line-height:1;">&#9989;</div>
    <h1 style="margin:10px 0 8px;font-size:1.35rem;color:#173a26;">Unlocked on ${escapeHtmlServer(kidName)}&rsquo;s Screen!</h1>
    <p style="margin:0 0 12px;color:#4a3520;font-size:0.96rem;line-height:1.45;"><strong>${escapeHtmlServer(title)}</strong> is approved and opening automatically on ${escapeHtmlServer(kidName)}&rsquo;s kidsDesk right now.</p>
    <div style="background:#e9f7ee;border:1.5px solid #277947;border-radius:12px;padding:10px 14px;font-size:0.86rem;color:#153d24;font-weight:700;">Approval #${escapeHtmlServer(code)} Complete &bull; You can close this tab</div>
  </div>
</body></html>`;
  }

  if (st === "declined") {
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"/><title>kidsDesk Declined</title></head>
<body style="margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:#4a3520;color:#1b4332;padding:18px;display:flex;justify-content:center;align-items:center;min-height:92vh;">
  <div style="background:#fbf5e6;border:3px solid #b08968;border-radius:20px;max-width:430px;width:100%;padding:26px 22px;text-align:center;box-shadow:0 16px 40px rgba(0,0,0,0.4);">
    <h1 style="margin:0 0 8px;font-size:1.28rem;color:#5a3e28;">Not Right Now</h1>
    <p style="margin:0;color:#4a3520;font-size:0.95rem;">We let ${escapeHtmlServer(kidName)}&rsquo;s screen know &mdash; nothing was charged.</p>
  </div>
</body></html>`;
  }

  const acct = linkedAccountInfo || null;
  const canOneTapLinked = Boolean(acct && acct.canApproveNow);
  const oneTapLabel = acct ? acct.buttonLabel : "";
  const linkedNote = acct
    ? `Linked account <strong>${escapeHtmlServer(maskParentEmailForCouch(acct.email))}</strong> (${acct.credits} Voice Credits${acct.passesLabel ? " &bull; " + escapeHtmlServer(acct.passesLabel) : ""})`
    : "";

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"/>
<title>kidsDesk Parent Approval #${escapeHtmlServer(code)}</title>
<style>
  *{box-sizing:border-box;}
  body{margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;background:linear-gradient(180deg,#3d2916 0%,#26180c 100%);color:#2a1b0e;padding:14px;min-height:100vh;display:flex;justify-content:center;align-items:flex-start;}
  .card{background:#fbf5e6;border:3px solid #d4a13e;border-radius:20px;max-width:440px;width:100%;padding:18px 16px 20px;box-shadow:0 18px 44px rgba(0,0,0,0.48);margin-top:6px;}
  .hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;}
  .brand{font-weight:900;color:#173a26;font-size:1.05rem;}
  .code{background:#173a26;color:#fde68a;font-weight:800;font-size:0.78rem;padding:4px 10px;border-radius:999px;}
  .ask-box{background:#efe4ca;border:1.5px solid #c5a87a;border-radius:14px;padding:12px 13px;margin-bottom:13px;}
  .ask-kid{font-size:0.84rem;font-weight:800;color:#6b4423;text-transform:uppercase;letter-spacing:0.03em;}
  .ask-title{font-size:1.12rem;font-weight:900;color:#173a26;margin:3px 0 4px;}
  .ask-price{font-size:0.88rem;font-weight:800;color:#3e2a14;}
  .btn{width:100%;border:none;border-radius:13px;padding:13px 15px;font-size:0.98rem;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:9px;transition:opacity 0.15s;}
  .btn:disabled{opacity:0.6;cursor:default;}
  .btn-green{background:linear-gradient(180deg,#235d3a 0%,#173f27 100%);color:#fff9eb;box-shadow:0 4px 12px rgba(23,63,39,0.3);}
  .btn-gold{background:linear-gradient(180deg,#f59e0b 0%,#d97706 100%);color:#1f1305;box-shadow:0 4px 12px rgba(217,119,6,0.28);}
  .btn-wood{background:#e7d7b8;color:#3e2a14;border:1.5px solid #bfa57a;font-size:0.88rem;padding:10px 14px;}
  .sec{background:rgba(120,83,41,0.08);border:1.5px solid #d5c19d;border-radius:13px;padding:11px 12px;margin-top:10px;}
  .sec-title{font-size:0.84rem;font-weight:900;color:#1e3f2b;margin-bottom:7px;}
  .inp{width:100%;padding:10px 11px;border-radius:9px;border:1.5px solid #bfa57a;background:#fffdf8;font-size:0.94rem;margin-bottom:7px;font-weight:600;}
  .row{display:flex;gap:7px;}
  .msg{font-size:0.84rem;font-weight:800;margin:6px 0 8px;min-height:18px;color:#166534;}
  .msg.err{color:#b91c1c;}
</style></head><body>
<div class="card">
  <div class="hdr">
    <span class="brand">&#127793; kidsDesk Parent Approval</span>
    <span class="code">Code #${escapeHtmlServer(code)}</span>
  </div>
  <div class="ask-box">
    <div class="ask-kid">${escapeHtmlServer(kidName)} asked to unlock:</div>
    <div class="ask-title">${escapeHtmlServer(title)}</div>
    <div class="ask-price">${escapeHtmlServer(priceSummary)}</div>
  </div>
  <div id="stMsg" class="msg"></div>

  ${canOneTapLinked ? `
  <div style="font-size:0.81rem;color:#3e2a14;margin-bottom:6px;">${linkedNote}</div>
  <button type="button" id="oneTapApproveBtn" class="btn btn-green">&#9989; ${escapeHtmlServer(oneTapLabel)}</button>
  ` : (acct ? `<div style="font-size:0.81rem;color:#78350f;margin-bottom:8px;">${linkedNote} &mdash; pay directly by Card below or top up Voice Credits.</div>` : ``)}

  <button type="button" id="payCardPhoneBtn" class="btn ${canOneTapLinked ? 'btn-gold' : 'btn-green'}">&#128179; Pay ${escapeHtmlServer(cardDisp)} on This Phone (Card / Apple Pay)</button>

  <div class="sec">
    <div class="sec-title">&#128273; Have a withYou Account? Use Voice Credits or Book Pass</div>
    <div style="font-size:0.77rem;color:#5a4024;margin-bottom:7px;">Sign in right on your own phone (your password is never entered on ${escapeHtmlServer(kidName)}&rsquo;s device):</div>
    <input type="email" id="wyEmInp" class="inp" autocomplete="username" placeholder="Parent email address" value="${acct ? escapeHtmlServer(acct.email) : ''}" />
    <input type="password" id="wyPwInp" class="inp" autocomplete="current-password" placeholder="withYou password" />
    <button type="button" id="signInApproveBtn" class="btn btn-wood" style="margin-bottom:0;">&#127897;&#65039; Sign In &amp; Approve (${vcCost ? (vcCost + ' Voice Credits / Pass') : 'Book Pass'})</button>
  </div>

  <div class="sec">
    <div class="sec-title">&#127873; Have a Gift Pass Code? (KID- / CLR- / FAM-)</div>
    <div class="row">
      <input type="text" id="giftInp" class="inp" placeholder="KID-XXXXXX" style="margin-bottom:0;text-transform:uppercase;flex:1;" />
      <button type="button" id="giftBtn" class="btn btn-wood" style="width:auto;margin-bottom:0;white-space:nowrap;">Redeem</button>
    </div>
  </div>

  <button type="button" id="declineBtn" class="btn btn-wood" style="margin-top:12px;margin-bottom:0;background:transparent;">Not Right Now (Decline)</button>
</div>
<script>
(function(){
  var reqId = ${JSON.stringify(reqId)};
  var itemType = ${JSON.stringify(itemType)};
  var itemId = ${JSON.stringify(itemId)};
  var title = ${JSON.stringify(title)};
  var cardAmt = ${JSON.stringify(cardAmt)};
  var passTier = ${JSON.stringify(passTier)};
  var stEl = document.getElementById("stMsg");
  function setMsg(t, isErr){ stEl.textContent = t || ""; stEl.className = isErr ? "msg err" : "msg"; }

  var oneTap = document.getElementById("oneTapApproveBtn");
  if (oneTap) {
    oneTap.onclick = function(){
      oneTap.disabled = true; setMsg("Approving on " + ${JSON.stringify(kidName)} + "'s screen...", false);
      fetch("/api/kids/parent-unlock-request?requestId=" + encodeURIComponent(reqId) + "&approve=1&format=json")
        .then(function(r){ return r.json(); })
        .then(function(d){
          if (d && d.ok && d.status === "approved") { window.location.reload(); return; }
          oneTap.disabled = false; setMsg((d && (d.message || d.error)) || "Could not approve with current balance.", true);
        }).catch(function(){ oneTap.disabled = false; setMsg("Network hiccup — try again.", true); });
    };
  }

  var cardBtn = document.getElementById("payCardPhoneBtn");
  if (cardBtn) {
    cardBtn.onclick = function(){
      cardBtn.disabled = true; setMsg("Opening secure Square checkout...", false);
      fetch("/api/kids/checkout-book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ parentRequestId: reqId, itemType: itemType, itemId: itemId, title: title, amountUsd: cardAmt })
      }).then(function(r){ return r.json(); }).then(function(d){
        if (d && d.ok && d.checkoutUrl) { window.location.href = d.checkoutUrl; return; }
        cardBtn.disabled = false; setMsg((d && d.error) || "Card checkout unavailable right now.", true);
      }).catch(function(){ cardBtn.disabled = false; setMsg("Could not reach Square checkout.", true); });
    };
  }

  var siBtn = document.getElementById("signInApproveBtn");
  if (siBtn) {
    siBtn.onclick = function(){
      var em = (document.getElementById("wyEmInp").value || "").trim();
      var pw = document.getElementById("wyPwInp").value || "";
      if (!em || !pw) { setMsg("Enter your withYou email and password first.", true); return; }
      siBtn.disabled = true; setMsg("Signing in & checking Voice Credits / Passes...", false);
      fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: em, password: pw })
      }).then(function(r){ return r.json(); }).then(function(au){
        if (!au || !au.ok || !au.token) {
          siBtn.disabled = false; setMsg((au && au.error) || "Incorrect email or password.", true); return;
        }
        return fetch("/api/kids/parent-unlock-request?requestId=" + encodeURIComponent(reqId) + "&approve=1&format=json", {
          headers: { "Authorization": "Bearer " + au.token }
        }).then(function(r2){ return r2.json(); }).then(function(ap){
          if (ap && ap.ok && ap.status === "approved") { window.location.reload(); return; }
          siBtn.disabled = false; setMsg((ap && (ap.message || ap.error)) || "Not enough Voice Credits on this account — pay with Card above or top up!", true);
        });
      }).catch(function(){ siBtn.disabled = false; setMsg("Sign-in network error — try again.", true); });
    };
  }

  var gBtn = document.getElementById("giftBtn");
  if (gBtn) {
    gBtn.onclick = function(){
      var code = (document.getElementById("giftInp").value || "").trim().toUpperCase();
      if (!code) { setMsg("Enter your KID-, CLR-, or FAM- gift code first.", true); return; }
      gBtn.disabled = true; setMsg("Checking Gift Pass...", false);
      fetch("/api/kids/parent-unlock-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "approve_with_gift", requestId: reqId, code: code })
      }).then(function(r){ return r.json(); }).then(function(d){
        if (d && d.ok && d.status === "approved") { window.location.reload(); return; }
        gBtn.disabled = false; setMsg((d && d.error) || "Gift code not recognized or doesn't match this item.", true);
      }).catch(function(){ gBtn.disabled = false; setMsg("Could not check gift code.", true); });
    };
  }

  var decBtn = document.getElementById("declineBtn");
  if (decBtn) {
    decBtn.onclick = function(){
      decBtn.disabled = true;
      window.location.href = "/api/kids/parent-unlock-request?requestId=" + encodeURIComponent(reqId) + "&decline=1&mobile=1";
    };
  }
})();
<\/script></body></html>`.replace("<\\/script>", "</script>");
}


async function handleParentOrbieRemote(request, env) {
  const url = new URL(request.url);
  const kv = getEdgeKV(env);
  const r2 = getR2(env);
  const TTL_90D = 60 * 60 * 24 * 365; // 365-day rolling KV TTL + permanent R2 global backup!

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseParentAnchorCookie(req) {
    try {
      const rawCookie = String(req.headers.get("Cookie") || "");
      const m = rawCookie.match(/(?:^|;\s*)kd_parent_first_desk_v1=([^;]+)/);
      if (!m || !m[1]) return null;
      const decoded = decodeURIComponent(m[1]);
      const parts = decoded.split("|");
      if (parts.length >= 2 && /^rmt_[A-Za-z0-9_-]{6,48}$/.test(parts[0]) && /^rk_[A-Za-z0-9_-]{6,48}$/.test(parts[1])) {
        return { pairId: parts[0], remoteKey: parts[1], kidName: parts[2] || "", companionName: parts[3] || "" };
      }
    } catch (_) {}
    return null;
  }

  async function loadRemotePairRecord(pid) {
    if (!pid) return null;
    let rec = await kv.get(`kd_parent_remote:${pid}`, "json").catch(() => null);
    if (!rec && r2) {
      try {
        const r2Obj = await r2.get(`parent-remote/v1/${pid}.json`);
        if (r2Obj && r2Obj.body) {
          rec = await new Response(r2Obj.body).json().catch(() => null);
          if (rec && rec.pairId) {
            await kv.put(`kd_parent_remote:${pid}`, JSON.stringify(rec), { expirationTtl: TTL_90D }).catch(() => {});
          }
        }
      } catch (_) {}
    }
    return rec;
  }

  async function saveRemotePairRecord(pid, recObj) {
    if (!pid || !recObj) return;
    await kv.put(`kd_parent_remote:${pid}`, JSON.stringify(recObj), { expirationTtl: TTL_90D });
    if (r2) {
      await r2.put(`parent-remote/v1/${pid}.json`, JSON.stringify(recObj), {
        httpMetadata: { contentType: "application/json" }
      }).catch(() => {});
    }
  }

  if (request.method === "GET") {
    const cookieAnchor = parseParentAnchorCookie(request);
    const forceSwitch = url.searchParams.get("switch") === "1";
    let pairId = String(url.searchParams.get("pairId") || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
    let keyParam = String(url.searchParams.get("k") || "").replace(/[^A-Za-z0-9_-]/g, "").trim();
    const wantManifest = url.searchParams.get("manifest") === "1";
    const wantUi = url.searchParams.get("ui") === "1";

    // Always remember & lock onto the first desk this parent device connected to (unless explicitly switching desks via ?switch=1)
    if ((wantUi || wantManifest) && cookieAnchor && !forceSwitch && (!pairId || !keyParam)) {
      pairId = cookieAnchor.pairId;
      keyParam = cookieAnchor.remoteKey;
    }

    if (wantManifest) {
      const mRec = pairId ? (await loadRemotePairRecord(pairId)) : null;
      const rawKid = String((mRec && mRec.kidName) || url.searchParams.get("kid") || (cookieAnchor && cookieAnchor.kidName) || "kidsDesk").trim().slice(0, 28) || "kidsDesk";
      const rawOrb = String((mRec && mRec.companionName) || url.searchParams.get("orb") || (cookieAnchor && cookieAnchor.companionName) || "Orbie").trim().slice(0, 20) || "Orbie";
      const startPath = (pairId && keyParam)
        ? `/r/${encodeURIComponent(pairId)}/${encodeURIComponent(keyParam)}`
        : (pairId ? `/r/${encodeURIComponent(pairId)}` : "/r");
      const mfJson = JSON.stringify({
        id: pairId ? `/r/${pairId}` : "/r",
        name: `${rawKid}'s Desk Remote — Speak Through ${rawOrb}`,
        short_name: `${rawKid} Remote`,
        description: `Speak through ${rawOrb}, send coloring pages, and manage bedtime on ${rawKid}'s kidsDesk.`,
        start_url: startPath,
        scope: "/r",
        display: "standalone",
        orientation: "portrait",
        background_color: "#091426",
        theme_color: "#091426",
        icons: [
          { src: "/parent-icon-192.png?v=135", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "/parent-icon-512.png?v=135", sizes: "512x512", type: "image/png", purpose: "any maskable" }
        ]
      });
      return new Response(mfJson, {
        status: 200,
        headers: corsHeaders({
          "Content-Type": "application/manifest+json; charset=utf-8",
          "Cache-Control": "no-store"
        })
      });
    }

    // If opened bare at `/r` or `/parent-remote` on iOS Home Screen without cookie (isolated container), recover from localStorage / IndexedDB!
    if (wantUi && (!pairId || !keyParam)) {
      const bootHtml = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>Parent Desk Remote</title><link rel="apple-touch-icon" sizes="180x180" href="/parent-icon-180.png?v=135"/><link rel="icon" type="image/png" sizes="192x192" href="/parent-icon-192.png?v=135"/><meta name="apple-mobile-web-app-capable" content="yes"/><meta name="theme-color" content="#091426"/></head><body style="margin:0;font-family:system-ui,-apple-system,sans-serif;background:#091426;color:#fff9eb;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;"><div id="msg" style="max-width:380px;"><img src="/parent-icon-192.png?v=135" alt="Parent Remote" style="width:84px;height:84px;border-radius:20px;box-shadow:0 10px 28px rgba(0,0,0,0.45);margin-bottom:14px;"/><h2 style="margin:0 0 8px;font-size:20px;">Connecting to Your Desk...</h2><p style="margin:0;font-size:14px;color:#cbd5e1;line-height:1.45;">Finding the kidsDesk your phone first paired with...</p></div><script>(function(){function go(rec){if(rec&&rec.pairId&&rec.remoteKey){window.location.replace("/r/"+encodeURIComponent(rec.pairId)+"/"+encodeURIComponent(rec.remoteKey));return true;}return false;}try{var s=JSON.parse(localStorage.getItem("kd_parent_first_desk_v1")||"null");if(go(s))return;}catch(_e){}try{var rq=indexedDB.open("kd_parent_remote_anchor_db",1);rq.onsuccess=function(){try{var db=rq.result;var g=db.transaction("anchor","readonly").objectStore("anchor").get("first_desk");g.onsuccess=function(){if(!go(g.result)){document.getElementById("msg").innerHTML='<img src="/parent-icon-192.png?v=135" style="width:84px;height:84px;border-radius:20px;margin-bottom:14px;"/><h2>Scan Your Desk QR Once</h2><p style="color:#cbd5e1;line-height:1.45;">Open <strong>Parent Controls</strong> on your child&rsquo;s kidsDesk, tap <strong>Pair My Phone (QR)</strong>, and scan once to lock this remote to their desk.</p>';}};}catch(_e2){}};}catch(_e3){}})();<\/script></body></html>`.replace("<\/script>", "</script>");
      return new Response(bootHtml, { status: 200, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
    }

    if (!pairId) return jsonResponse({ ok: false, error: "Missing pairId." }, 400);

    let rec = await loadRemotePairRecord(pairId);
    // Self-healing reconnect: if a valid paired Home Screen remote (`rmt_*` + `rk_*`) opens after a cold cache flush,
    // auto-restore the waiting pair slot instead of 404ing so the child's desk reconnects seamlessly on its next heartbeat!
    if (!rec && /^rmt_[A-Za-z0-9_-]{6,48}$/.test(pairId) && /^rk_[A-Za-z0-9_-]{6,48}$/.test(keyParam)) {
      rec = {
        pairId,
        remoteKey: keyParam,
        deviceToken: "",
        kidName: String((cookieAnchor && cookieAnchor.pairId === pairId && cookieAnchor.kidName) || url.searchParams.get("kid") || "Your Child").trim().slice(0, 40) || "Your Child",
        companionName: String((cookieAnchor && cookieAnchor.pairId === pairId && cookieAnchor.companionName) || url.searchParams.get("orb") || "Orbie").trim().slice(0, 24) || "Orbie",
        schedule: { enabled: false, bedtimeHHMM: "20:00", wakeHHMM: "06:30", offerBedtimeStory: true, fiveMinWarning: true },
        activeCommand: null,
        deskStatus: { state: "waiting", detail: "🟡 Waiting for desk to open — reconnects automatically!", updatedAt: Date.now() },
        sleepLockedUntil: 0,
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      await saveRemotePairRecord(pairId, rec);
    }
    if (!rec) {
      if (wantUi) {
        return new Response(
          `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Orbie Parent Remote</title><link rel="apple-touch-icon" sizes="180x180" href="/parent-icon-180.png?v=135"/></head><body style="font-family:system-ui,-apple-system,sans-serif;background:#091426;color:#fff9eb;padding:32px;text-align:center;"><h2>Waiting for Desk Pairing</h2><p>Open <strong>Parent Desk Controls</strong> on your child's kidsDesk and scan the Parent Remote QR code once.</p></body></html>`,
          { status: 404, headers: { "Content-Type": "text/html; charset=utf-8" } }
        );
      }
      return jsonResponse({ ok: false, needsRebind: true, error: "Remote pair not found." }, 404);
    }

    // Kid's desk polling uses deviceToken; parent's phone uses remoteKey `k`!
    // If `rec.deviceToken` is empty (auto-healed slot from parent Home Screen), bind the child desk's deviceToken automatically on poll!
    const devTok = String(url.searchParams.get("d") || "").trim();
    if (!rec.deviceToken && devTok && /^dt_[A-Za-z0-9_-]{6,48}$/.test(devTok)) {
      rec.deviceToken = devTok;
      rec.deskStatus = { state: "awake", detail: "🟢 Connected & ready on desk", updatedAt: Date.now() };
      rec.updatedAt = Date.now();
      await saveRemotePairRecord(pairId, rec);
    }
    const isParentAuth = Boolean(keyParam && rec.remoteKey && keyParam === rec.remoteKey);
    const isDeviceAuth = Boolean(devTok && rec.deviceToken && devTok === rec.deviceToken);
    if (!isParentAuth && !isDeviceAuth) {
      if (wantUi) {
        return new Response(
          `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unauthorized</title></head><body style="font-family:system-ui,sans-serif;background:#091426;color:#fff9eb;padding:32px;text-align:center;"><h2>Invalid Parent Remote Key</h2><p>Please scan the full Parent Remote QR code inside Parent Desk Controls (4-digit PIN required).</p></body></html>`,
          { status: 403, headers: { "Content-Type": "text/html; charset=utf-8" } }
        );
      }
      return jsonResponse({ ok: false, error: "Unauthorized remote key." }, 403);
    }

    if (isDeviceAuth && rec.deskStatus && rec.deskStatus.state === "waiting") {
      rec.deskStatus = { state: "awake", detail: "🟢 Connected & ready on desk", updatedAt: Date.now() };
      rec.updatedAt = Date.now();
      await saveRemotePairRecord(pairId, rec);
    }

    if (!wantUi) {
      return jsonResponse({
        ok: true,
        pairId: rec.pairId,
        kidName: rec.kidName || "Your Child",
        companionName: rec.companionName || "Orbie",
        activeCommand: rec.activeCommand || null,
        schedule: rec.schedule || { enabled: false, bedtimeHHMM: "20:00", wakeHHMM: "06:30", offerBedtimeStory: true, fiveMinWarning: true },
        deskStatus: rec.deskStatus || { state: "awake", detail: "Desk ready", updatedAt: rec.updatedAt || Date.now() },
        sleepLockedUntil: rec.sleepLockedUntil || 0,
        telemetry: rec.telemetry || { rewardPoints: 0, pendingTickets: [], sessionTimerEndAt: 0, sessionTimerLocked: false },
        artInboxSeq: Number(rec.artInboxSeq || 0),
        artInboxCount: Number(rec.artInboxCount || 0)
      });
    }

    const rawKidStr = String(rec.kidName || "Your Child").trim();
    const rawOrbStr = String(rec.companionName || "Orbie").trim();
    const kidName = escHtml(rawKidStr);
    const orbName = escHtml(rawOrbStr);
    const sch = rec.schedule || { enabled: false, bedtimeHHMM: "20:00", wakeHHMM: "06:30", offerBedtimeStory: true, fiveMinWarning: true };
    const manifestHref = `/r/${encodeURIComponent(pairId)}/${encodeURIComponent(keyParam)}/manifest.json?kid=${encodeURIComponent(rawKidStr)}&orb=${encodeURIComponent(rawOrbStr)}&v=135`;

    const mobileHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover"/>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"/>
<meta name="apple-mobile-web-app-title" content="${kidName} Remote"/>
<meta name="application-name" content="${kidName} Remote"/>
<meta name="theme-color" content="#091426"/>
<link rel="apple-touch-icon" sizes="180x180" href="/parent-icon-180.png?v=135"/>
<link rel="apple-touch-icon" sizes="192x192" href="/parent-icon-192.png?v=135"/>
<link rel="icon" type="image/png" sizes="192x192" href="/parent-icon-192.png?v=135"/>
<link rel="icon" type="image/png" sizes="512x512" href="/parent-icon-512.png?v=135"/>
<link rel="manifest" href="${manifestHref}"/>
<title>${kidName} Remote — Speak Through ${orbName}</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;background:linear-gradient(180deg,#0f2419 0%,#1d3557 100%);color:#1e293b;min-height:100vh;padding:14px}
  .wrap{max-width:460px;margin:0 auto;background:#fbf5e6;border:3px solid #d4a13e;border-radius:20px;padding:16px;box-shadow:0 18px 44px rgba(0,0,0,0.45)}
  .hdr{display:flex;align-items:center;gap:12px;border-bottom:2px solid #e5d5b5;padding-bottom:12px;margin-bottom:12px}
  .orb-dot{width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 35% 32%,#9be7ff,#219ebc 62%,#023047 100%);box-shadow:0 0 14px rgba(56,189,248,0.65);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0}
  .hdr h1{margin:0;font-size:18px;color:#153d24;line-height:1.2}
  .hdr p{margin:3px 0 0;font-size:12.5px;color:#6b4423;font-weight:700}
  .status-pill{background:#fffdf8;border:2px solid #277947;border-radius:12px;padding:10px 12px;font-size:13px;color:#153d24;font-weight:800;margin-bottom:14px;line-height:1.35}
  .sec{background:#f3ead3;border:1.5px solid #d5c19d;border-radius:14px;padding:13px;margin-bottom:13px}
  .sec h2{margin:0 0 8px;font-size:14.5px;color:#173a26;display:flex;align-items:center;gap:6px}
  textarea,input[type="text"],input[type="time"]{width:100%;border:1.5px solid #bfa57a;border-radius:10px;padding:10px;font-size:15px;background:#fffdf9;color:#1f2937;font-family:inherit}
  textarea{resize:vertical;min-height:68px}
  .btn{width:100%;border:none;border-radius:12px;padding:12px 14px;font-size:15px;font-weight:900;cursor:pointer;margin-top:8px;display:inline-flex;align-items:center;justify-content:center;gap:8px}
  .btn-green{background:#1b5e3a;color:#fff9eb;box-shadow:0 4px 10px rgba(27,94,58,0.28)}
  .btn-night{background:linear-gradient(135deg,#1d2d50,#133b5c);color:#fef08a;border:1.5px solid #fbbf24}
  .btn-amber{background:#f59e0b;color:#1f1305}
  .btn-soft{background:#e7d7b8;color:#3e2a14;border:1.5px solid #bfa57a;font-size:13.5px;padding:9px 12px}
  .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  .chip{border:1.5px solid #bfa57a;background:#fffdf7;color:#3e2a14;border-radius:999px;padding:6px 11px;font-size:12.5px;font-weight:800;cursor:pointer}
  .chk-row{display:flex;align-items:flex-start;gap:9px;margin-top:9px;font-size:13.5px;color:#2c1e0f;font-weight:700;line-height:1.35}
  .chk-row input{width:19px;height:19px;margin-top:1px;flex-shrink:0;accent-color:#1b5e3a}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
  .note{font-size:11.8px;color:#6b4e2e;margin-top:6px;line-height:1.35}
  .art-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}
  .art-tab{border:1.5px solid #bfa57a;background:#fffdf7;color:#3e2a14;border-radius:10px;padding:8px 6px;font-size:12.5px;font-weight:900;cursor:pointer;text-align:center}
  .art-tab.active{background:#1b5e3a;color:#fff9eb;border-color:#153d24}
  .art-pane{display:none;margin-top:8px}
  .art-pane.active{display:block}
  .art-prev-box{margin-top:9px;background:#ffffff;border:2px solid #bfa57a;border-radius:12px;overflow:hidden;position:relative;aspect-ratio:16/9;box-shadow:inset 0 2px 6px rgba(0,0,0,0.06)}
  .art-prev-box canvas{width:100%;height:100%;display:block;touch-action:none}
  .art-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px}
  .hidden-el{display:none !important}
</style>
</head>
<body>
  <div class="wrap">
    <div class="hdr">
      <img src="/parent-icon-192.png?v=135" alt="Parent Remote" style="width:50px;height:50px;border-radius:14px;box-shadow:0 4px 14px rgba(9,20,38,0.35);flex-shrink:0;border:1.5px solid #d4a13e;" />
      <div>
        <h1>Speak Through ${orbName}</h1>
        <p>${kidName}&rsquo;s Desk Remote &bull; $0 Free Voice (0 Voice Credits)</p>
      </div>
    </div>

    <div id="liveStatusBox" class="status-pill">&#128994; Connected to ${kidName}&rsquo;s Desk. Ready to speak!</div>

    <div id="rmtTicketsSec" class="sec hidden-el" style="background:linear-gradient(180deg,#fef9c3 0%,#fde68a 100%);border:2px solid #d97706;">
      <h2 style="color:#78350f;">&#127881; Reward Ticket Waiting for Your Stamp!</h2>
      <div id="rmtTicketsList"></div>
    </div>

    <div class="sec" style="background:#ecfdf5;border-color:#6ee7b7;">
      <h2 style="color:#065f46;">&#9201;&#65039; Quick Daytime Session Timer <span id="rmtTimerBadge" style="margin-left:auto;font-size:12px;background:#d1fae5;padding:3px 9px;border-radius:999px;color:#065f46;">Off</span></h2>
      <div class="note" style="margin-top:0;color:#065f46;font-weight:700;">Set a play/study limit from your phone. ${orbName} gives a friendly 5-minute heads-up before wrapping up!</div>
      <div class="chips">
        <button type="button" class="chip" data-rmt-timer="15">15 min</button>
        <button type="button" class="chip" data-rmt-timer="20">20 min</button>
        <button type="button" class="chip" data-rmt-timer="30">30 min</button>
        <button type="button" class="chip" data-rmt-timer="45">45 min</button>
        <button type="button" class="chip" data-rmt-timer-add="10" style="background:#fef3c7;border-color:#d97706;color:#78350f;">+10 min</button>
        <button type="button" class="chip" id="rmtTimerOffBtn" style="background:#fee2e2;border-color:#f87171;color:#991b1b;">Turn Off / Unlock</button>
      </div>
    </div>

    <div class="sec">
      <h2>&#128483;&#65039; Custom Instruction in ${orbName}&rsquo;s Voice</h2>
      <textarea id="customMsgInp" maxlength="240" placeholder="Type anything for ${orbName} to say out loud... (e.g. &ldquo;${kidName}, put your blocks away and wash your hands for dinner!&rdquo;)"></textarea>
      <div class="chips">
        <button type="button" class="chip" data-preset="Time to pause for a moment and go brush your teeth nice and clean!">&#129463; Brush Teeth</button>
        <button type="button" class="chip" data-preset="Pause right there—wash your hands and come to the table, dinner is ready!">&#127869;&#65039; Dinner Ready</button>
        <button type="button" class="chip" data-preset="Let's pause your desk and clean up your toys and room!">&#129528; Clean Up</button>
        <button type="button" class="chip" data-preset="Time to put your shoes on and get ready by the door!">&#128095; Shoes On</button>
        <button type="button" class="chip" data-preset="Heads up! Five more minutes left, so start wrapping up what you're working on.">&#9203; 5-Min Heads-Up</button>
      </div>
      <button type="button" class="btn btn-green" id="sendSpeakBtn">&#128266; Have ${orbName} Say This Now</button>
    </div>

    <div class="sec" style="background:#fffbeb;border-color:#f59e0b;">
      <h2 style="color:#78350f;">&#128397;&#65039; Send Coloring Page to ${kidName}&rsquo;s Paint Folder</h2>
      <div class="note" style="margin-top:0;color:#78350f;font-weight:700;">Make a coloring page right here on your phone and drop it straight into ${kidName}&rsquo;s Paint folder!</div>
      <div class="art-tabs">
        <button type="button" class="art-tab active" data-art-tab="photo">&#128247; Photo</button>
        <button type="button" class="art-tab" data-art-tab="idea">&#10024; Idea</button>
        <button type="button" class="art-tab" data-art-tab="draw">&#9999;&#65039; Draw</button>
      </div>

      <div id="rmtPanePhoto" class="art-pane active">
        <input type="file" id="rmtPhotoInput" accept="image/*" style="display:none" />
        <button type="button" class="btn btn-amber" id="rmtPickPhotoBtn" style="margin-top:2px;">&#128247; Pick Photo or Coloring Sheet</button>
        <div id="rmtPhotoControls" class="hidden-el">
          <div class="art-row" style="justify-content:space-between;">
            <button type="button" class="chip" id="rmtModeTraceBtn" style="background:#1b5e3a;color:#fff9eb;border-color:#153d24;">&#10024; Trace Photo Outlines</button>
            <button type="button" class="chip" id="rmtModeExactBtn">&#128196; Exact B&amp;W Sheet</button>
          </div>
          <div id="rmtThinRow" class="art-row">
            <span style="font-size:12.5px;font-weight:800;color:#3e2a14;">Line Detail:</span>
            <input type="range" id="rmtThinSlider" min="15" max="95" value="66" style="flex:1;accent-color:#1b5e3a;" />
          </div>
        </div>
      </div>

      <div id="rmtPaneIdea" class="art-pane">
        <div style="display:flex;gap:6px;">
          <input type="text" id="rmtIdeaInput" maxlength="75" placeholder="Type idea (e.g. baby dragon, monster truck)..." />
          <button type="button" class="btn btn-green" id="rmtSketchIdeaBtn" style="width:auto;margin-top:0;padding:10px 14px;white-space:nowrap;">&#10024; Make</button>
        </div>
        <div class="chips">
          <button type="button" class="chip" data-art-idea="friendly T-Rex dinosaur">&#129430; T-Rex</button>
          <button type="button" class="chip" data-art-idea="magical unicorn with stars">&#129412; Unicorn</button>
          <button type="button" class="chip" data-art-idea="big monster truck">&#128666; Truck</button>
          <button type="button" class="chip" data-art-idea="fairy tale castle">&#127984; Castle</button>
          <button type="button" class="chip" data-art-idea="cute puppy dog">&#128054; Puppy</button>
        </div>
      </div>

      <div id="rmtPaneDraw" class="art-pane">
        <div class="art-row" style="justify-content:space-between;">
          <div style="display:flex;gap:6px;">
            <button type="button" class="chip" id="rmtPenMedBtn" style="background:#1b5e3a;color:#fff9eb;">&#9999;&#65039; Marker</button>
            <button type="button" class="chip" id="rmtPenThickBtn">&#128396;&#65039; Bold</button>
            <button type="button" class="chip" id="rmtEraserBtn">&#129533; Eraser</button>
          </div>
          <button type="button" class="chip" id="rmtClearCanvasBtn">&#128465;&#65039; Clear</button>
        </div>
        <div class="note">Draw lines, shapes, mazes, or practice words with your finger below!</div>
      </div>

      <div class="art-prev-box">
        <canvas id="rmtColoringCanvas" width="960" height="540"></canvas>
      </div>
      <input type="text" id="rmtArtTitleInp" maxlength="50" placeholder="Optional label (e.g. Puppy Coloring Page)" style="margin-top:8px;font-size:13.5px;padding:8px 10px;" />
      <label class="chk-row">
        <input type="checkbox" id="rmtAnnounceArtChk" checked />
        <span>Have ${orbName} tell ${kidName} a new coloring page arrived</span>
      </label>
      <button type="button" class="btn btn-green" id="rmtSendColoringBtn">&#128228; Send to ${kidName}&rsquo;s Paint Folder</button>
    </div>

    <div class="sec" style="background:#eef2ff;border-color:#93c5fd;">
      <h2 style="color:#1e3a8a;">&#127769; Bedtime Mode &amp; Closing Story</h2>
      <input type="text" id="bedtimeNoteInp" maxlength="200" placeholder="Optional bedtime instruction (e.g. Brush teeth &amp; pajamas on!)" />
      <label class="chk-row">
        <input type="checkbox" id="offerBedtimeStoryChk" ${sch.offerBedtimeStory !== false ? "checked" : ""} />
        <span>Ask if ${kidName} wants <strong>1 cozy Bedtime Story</strong> to close the night <em>(reading comprehension turned off)</em></span>
      </label>
      <button type="button" class="btn btn-night" id="bedtimeNowBtn">&#127769; Tell ${kidName} Time for Bed Now</button>
      <button type="button" class="btn btn-amber" id="bedtimeFiveMinBtn">&#9203; Give 5-Minute Warning &rarr; Then Bedtime</button>
      <button type="button" class="btn btn-soft" id="wakeDeskBtn">&#9728;&#65039; Unlock / Wake Up Sleeping Desk</button>
    </div>

    <div class="sec">
      <h2>&#9200; Nightly Bedtime Clock (Automatic)</h2>
      <label class="chk-row" style="margin-top:2px;">
        <input type="checkbox" id="autoSchedChk" ${sch.enabled ? "checked" : ""} />
        <span>Turn on automatic nightly bedtime on ${kidName}&rsquo;s desk</span>
      </label>
      <div class="grid2">
        <div>
          <div class="note" style="font-weight:800;">Bedtime</div>
          <input type="time" id="bedTimeInp" value="${escHtml(sch.bedtimeHHMM || "20:00")}" />
        </div>
        <div>
          <div class="note" style="font-weight:800;">Morning Wake-Up</div>
          <input type="time" id="wakeTimeInp" value="${escHtml(sch.wakeHHMM || "06:30")}" />
        </div>
      </div>
      <label class="chk-row">
        <input type="checkbox" id="schedWarnChk" ${sch.fiveMinWarning !== false ? "checked" : ""} />
        <span>Give a gentle 5-minute wrap-up warning first</span>
      </label>
      <button type="button" class="btn btn-soft" id="saveSchedBtn">&#128190; Save Bedtime Schedule</button>
      <div class="note">Tip: Tap Share &rarr; <strong>Add to Home Screen</strong> on your phone so ${orbName}&rsquo;s Parent Remote is always 1 tap away!</div>
    </div>
  </div>

<script>
(function(){
  var pairId = ${JSON.stringify(pairId)};
  var rKey = ${JSON.stringify(keyParam)};
  var initialKidName = ${JSON.stringify(rawKidStr)};
  var initialOrbName = ${JSON.stringify(rawOrbStr)};
  var forceSwitch = /[?&]switch=1\b/.test(window.location.search || "");

  // Lock onto the FIRST desk this parent device connected to so Home Screen & bookmarks ALWAYS find that desk!
  try {
    var existingAnchor = JSON.parse(localStorage.getItem("kd_parent_first_desk_v1") || "null");
    if (!forceSwitch && existingAnchor && existingAnchor.pairId && existingAnchor.remoteKey &&
        (existingAnchor.pairId !== pairId || existingAnchor.remoteKey !== rKey)) {
      window.location.replace("/r/" + encodeURIComponent(existingAnchor.pairId) + "/" + encodeURIComponent(existingAnchor.remoteKey));
      return;
    }
    var anchorObj = (!forceSwitch && existingAnchor && existingAnchor.pairId && existingAnchor.remoteKey)
      ? existingAnchor
      : { pairId: pairId, remoteKey: rKey, kidName: initialKidName, companionName: initialOrbName, savedAt: Date.now() };
    localStorage.setItem("kd_parent_first_desk_v1", JSON.stringify(anchorObj));
    document.cookie = "kd_parent_first_desk_v1=" + encodeURIComponent(anchorObj.pairId + "|" + anchorObj.remoteKey + "|" + (anchorObj.kidName || "") + "|" + (anchorObj.companionName || "")) + "; Path=/; Max-Age=315360000; SameSite=Lax";
    try {
      var idbReq = indexedDB.open("kd_parent_remote_anchor_db", 1);
      idbReq.onupgradeneeded = function(e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains("anchor")) db.createObjectStore("anchor");
      };
      idbReq.onsuccess = function() {
        try {
          idbReq.result.transaction("anchor", "readwrite").objectStore("anchor").put(anchorObj, "first_desk");
        } catch (_ie) {}
      };
    } catch (_idbErr) {}
  } catch (_lsErr) {}

  // Bake pairId + remoteKey directly into pathname (/r/PAIR_ID/REMOTE_KEY) BEFORE user taps Add to Home Screen
  // so iOS Safari bookmarks the full path and NEVER loses query parameters!
  try {
    var cleanPath = "/r/" + encodeURIComponent(pairId) + "/" + encodeURIComponent(rKey);
    if (window.location.pathname !== cleanPath && window.history && typeof window.history.replaceState === "function") {
      window.history.replaceState(null, "", cleanPath);
    }
  } catch (_hErr) {}

  var stBox = document.getElementById("liveStatusBox");
  var msgInp = document.getElementById("customMsgInp");

  Array.from(document.querySelectorAll("[data-preset]")).forEach(function(b){
    b.addEventListener("click", function(){
      msgInp.value = b.getAttribute("data-preset") || "";
      msgInp.focus();
    });
  });

  function postRemote(payload, pendingText) {
    if (pendingText) stBox.textContent = pendingText;
    return fetch("/api/kids/parent-remote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.assign({ pairId: pairId, remoteKey: rKey }, payload))
    }).then(function(r){ return r.json(); }).then(function(d){
      if (!d || !d.ok) {
        stBox.textContent = "⚠️ " + ((d && d.error) || "Could not send command.");
        return d;
      }
      refreshStatus();
      return d;
    }).catch(function(){
      stBox.textContent = "⚠️ Network hiccup — check connection and try again.";
    });
  }

  document.getElementById("sendSpeakBtn").addEventListener("click", function(){
    var txt = String(msgInp.value || "").trim();
    if (!txt) { msgInp.focus(); return; }
    postRemote({ action: "send_instruction", message: txt }, "🔊 Sending message to Orbie...");
  });

  document.getElementById("bedtimeNowBtn").addEventListener("click", function(){
    postRemote({
      action: "trigger_bedtime",
      delayMinutes: 0,
      message: String(document.getElementById("bedtimeNoteInp").value || "").trim(),
      offerBedtimeStory: document.getElementById("offerBedtimeStoryChk").checked
    }, "🌙 Starting Bedtime Mode on desk...");
  });

  document.getElementById("bedtimeFiveMinBtn").addEventListener("click", function(){
    postRemote({
      action: "trigger_bedtime",
      delayMinutes: 5,
      message: String(document.getElementById("bedtimeNoteInp").value || "").trim(),
      offerBedtimeStory: document.getElementById("offerBedtimeStoryChk").checked
    }, "⏳ Sending 5-minute bedtime heads-up through Orbie...");
  });

  document.getElementById("wakeDeskBtn").addEventListener("click", function(){
    postRemote({ action: "wake_desk" }, "☀️ Waking up desk...");
  });

  document.getElementById("saveSchedBtn").addEventListener("click", function(){
    postRemote({
      action: "update_schedule",
      enabled: document.getElementById("autoSchedChk").checked,
      bedtimeHHMM: document.getElementById("bedTimeInp").value || "20:00",
      wakeHHMM: document.getElementById("wakeTimeInp").value || "06:30",
      fiveMinWarning: document.getElementById("schedWarnChk").checked,
      offerBedtimeStory: document.getElementById("offerBedtimeStoryChk").checked
    }, "💾 Saving nightly bedtime schedule...");
  });

  Array.from(document.querySelectorAll("[data-rmt-timer]")).forEach(function(b){
    b.addEventListener("click", function(){
      var mins = Number(b.getAttribute("data-rmt-timer")) || 20;
      postRemote({ action: "set_session_timer", timerOp: "set", minutes: mins }, "⏱️ Setting " + mins + "-minute timer on desk...");
    });
  });
  Array.from(document.querySelectorAll("[data-rmt-timer-add]")).forEach(function(b){
    b.addEventListener("click", function(){
      var mins = Number(b.getAttribute("data-rmt-timer-add")) || 10;
      postRemote({ action: "set_session_timer", timerOp: "add", minutes: mins }, "⏱️ Adding +" + mins + " minutes on desk...");
    });
  });
  document.getElementById("rmtTimerOffBtn").addEventListener("click", function(){
    postRemote({ action: "set_session_timer", timerOp: "off", minutes: 0 }, "☀️ Turning off timer & unlocking desk...");
  });

  function escClient(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function renderRemoteTelemetry(tel) {
    var t = tel || {};
    var badge = document.getElementById("rmtTimerBadge");
    if (badge) {
      var endAt = Number(t.sessionTimerEndAt || 0);
      if (t.sessionTimerLocked) {
        badge.textContent = "🔒 Time Up (Locked)";
      } else if (endAt > Date.now()) {
        var sec = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
        var mm = Math.floor(sec / 60), ss = sec % 60;
        badge.textContent = "⏱️ " + mm + ":" + (ss < 10 ? "0" : "") + ss + " left";
      } else {
        badge.textContent = "Off";
      }
    }
    var tSec = document.getElementById("rmtTicketsSec");
    var tList = document.getElementById("rmtTicketsList");
    var list = Array.isArray(t.pendingTickets) ? t.pendingTickets : [];
    if (tSec && tList) {
      if (!list.length) {
        tSec.classList.add("hidden-el");
        tList.innerHTML = "";
      } else {
        tSec.classList.remove("hidden-el");
        tList.innerHTML = list.map(function(tk){
          return '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:7px 0;border-top:1px dashed rgba(180,83,9,0.28);">' +
            '<span style="font-size:14px;color:#451a03;">' + escClient(tk.icon || "🎁") + ' <strong>' + escClient(tk.title || "Reward") + '</strong> (' + Number(tk.cost || 0) + ' pts)</span>' +
            '<div style="display:flex;gap:6px;">' +
              '<button type="button" class="chip" style="background:#1b5e3a;color:#fff9eb;border-color:#153d24;" data-rmt-stamp="' + escClient(tk.id) + '" data-rmt-title="' + escClient(tk.title || "Reward") + '">✔ Stamp Now</button>' +
              '<button type="button" class="chip" data-rmt-hold="' + escClient(tk.id) + '" data-rmt-title="' + escClient(tk.title || "Reward") + '">Hold Off</button>' +
            '</div>' +
          '</div>';
        }).join("");
        Array.from(tList.querySelectorAll("[data-rmt-stamp]")).forEach(function(sb){
          sb.addEventListener("click", function(){
            postRemote({ action: "stamp_ticket", ticketId: sb.getAttribute("data-rmt-stamp"), ticketTitle: sb.getAttribute("data-rmt-title"), holdOff: false }, "🎉 Stamping reward ticket on desk...");
          });
        });
        Array.from(tList.querySelectorAll("[data-rmt-hold]")).forEach(function(hb){
          hb.addEventListener("click", function(){
            postRemote({ action: "stamp_ticket", ticketId: hb.getAttribute("data-rmt-hold"), ticketTitle: hb.getAttribute("data-rmt-title"), holdOff: true }, "Holding off on ticket...");
          });
        });
      }
    }
  }

  function refreshStatus() {
    fetch("/api/kids/parent-remote?pairId=" + encodeURIComponent(pairId) + "&k=" + encodeURIComponent(rKey))
      .then(function(r){ return r.json(); })
      .then(function(d){
        if (!d || !d.ok) return;
        renderRemoteTelemetry(d.telemetry);
        var cmd = d.activeCommand;
        var ds = d.deskStatus || {};
        if (cmd && cmd.status === "acknowledged") {
          stBox.textContent = "✅ " + (d.kidName || "Child") + " (" + (cmd.ackLabel || "Confirmed") + ")";
        } else if (cmd && cmd.status === "pending") {
          stBox.textContent = "🔊 Sending to desk: '" + String(cmd.message || cmd.kind || "").slice(0, 68) + "'...";
        } else if (ds.detail) {
          stBox.textContent = ds.detail;
        }
      }).catch(function(){});
  }
  refreshStatus();
  setInterval(refreshStatus, 2600);

  // === Parent Phone Coloring Page Maker & Sender ===
  var artCv = document.getElementById("rmtColoringCanvas");
  var artCtx = artCv.getContext("2d");
  var activeArtTab = "photo";
  var loadedPhotoImg = null;
  var photoMode = "trace";
  var hasPreviewContent = false;
  var drawTool = "med";
  var isFingerDrawing = false;
  var lastPt = null;

  function clearArtCanvasWhite() {
    artCtx.fillStyle = "#ffffff";
    artCtx.fillRect(0, 0, artCv.width, artCv.height);
    hasPreviewContent = false;
  }
  function drawPlaceholderHint() {
    clearArtCanvasWhite();
    artCtx.save();
    artCtx.strokeStyle = "#cbd5e1";
    artCtx.lineWidth = 3;
    artCtx.setLineDash([10, 8]);
    artCtx.strokeRect(26, 26, artCv.width - 52, artCv.height - 52);
    artCtx.fillStyle = "#64748b";
    artCtx.font = "700 24px system-ui, -apple-system, sans-serif";
    artCtx.textAlign = "center";
    artCtx.fillText("Coloring Page Preview (Pick a Photo, Idea, or Draw!)", artCv.width * 0.5, artCv.height * 0.5 + 8);
    artCtx.restore();
    hasPreviewContent = false;
  }
  drawPlaceholderHint();

  Array.from(document.querySelectorAll("[data-art-tab]")).forEach(function(btn){
    btn.addEventListener("click", function(){
      activeArtTab = btn.getAttribute("data-art-tab") || "photo";
      Array.from(document.querySelectorAll("[data-art-tab]")).forEach(function(b){
        b.classList.toggle("active", b === btn);
      });
      document.getElementById("rmtPanePhoto").classList.toggle("active", activeArtTab === "photo");
      document.getElementById("rmtPaneIdea").classList.toggle("active", activeArtTab === "idea");
      document.getElementById("rmtPaneDraw").classList.toggle("active", activeArtTab === "draw");
      if (activeArtTab === "draw" && !hasPreviewContent) {
        clearArtCanvasWhite();
      }
    });
  });

  function renderPhotoToColoringCanvas() {
    if (!loadedPhotoImg) return;
    var W = artCv.width, H = artCv.height;
    var work = document.createElement("canvas");
    work.width = W; work.height = H;
    var wctx = work.getContext("2d");
    wctx.fillStyle = "#ffffff";
    wctx.fillRect(0, 0, W, H);
    var sw = Math.max(1, loadedPhotoImg.naturalWidth || loadedPhotoImg.width || W);
    var sh = Math.max(1, loadedPhotoImg.naturalHeight || loadedPhotoImg.height || H);
    var scale = Math.min((W * 0.94) / sw, (H * 0.94) / sh);
    var dw = Math.round(sw * scale), dh = Math.round(sh * scale);
    wctx.drawImage(loadedPhotoImg, Math.round((W - dw) * 0.5), Math.round((H - dh) * 0.5), dw, dh);
    var src = wctx.getImageData(0, 0, W, H).data;
    var outImg = artCtx.createImageData(W, H);
    var dst = outImg.data;
    var total = W * H;

    if (photoMode === "exact") {
      for (var i = 0, p = 0; i < total; i++, p += 4) {
        var a = src[p + 3] / 255;
        var lum = (0.299 * src[p] + 0.587 * src[p + 1] + 0.114 * src[p + 2]) * a + 255 * (1 - a);
        var v = lum < 195 ? 20 : 255;
        dst[p] = v; dst[p + 1] = v; dst[p + 2] = v; dst[p + 3] = 255;
      }
      artCtx.putImageData(outImg, 0, 0);
      hasPreviewContent = true;
      return;
    }

    var thin = Number(document.getElementById("rmtThinSlider").value || 66);
    var lumArr = new Float32Array(total);
    for (var j = 0, q = 0; j < total; j++, q += 4) {
      var al = src[q + 3] / 255;
      lumArr[j] = (0.299 * src[q] + 0.587 * src[q + 1] + 0.114 * src[q + 2]) * al + 255 * (1 - al);
    }
    var sm = new Float32Array(total);
    for (var y = 1; y < H - 1; y++) {
      var row = y * W;
      for (var x = 1; x < W - 1; x++) {
        var idx = row + x;
        sm[idx] = (
          lumArr[idx - W - 1] + 2 * lumArr[idx - W] + lumArr[idx - W + 1] +
          2 * lumArr[idx - 1] + 4 * lumArr[idx] + 2 * lumArr[idx + 1] +
          lumArr[idx + W - 1] + 2 * lumArr[idx + W] + lumArr[idx + W + 1]
        ) * 0.0625;
      }
    }
    var edgeThresh = 18 + (thin * 0.62);
    for (var k = 0; k < total; k++) {
      var kp = k * 4;
      dst[kp] = 255; dst[kp + 1] = 255; dst[kp + 2] = 255; dst[kp + 3] = 255;
    }
    for (var yy = 1; yy < H - 1; yy++) {
      var rw = yy * W;
      for (var xx = 1; xx < W - 1; xx++) {
        var ii = rw + xx;
        var gx = -sm[ii - W - 1] + sm[ii - W + 1] - 2 * sm[ii - 1] + 2 * sm[ii + 1] - sm[ii + W - 1] + sm[ii + W + 1];
        var gy = -sm[ii - W - 1] - 2 * sm[ii - W] - sm[ii - W + 1] + sm[ii + W - 1] + 2 * sm[ii + W] + sm[ii + W + 1];
        var mag = Math.sqrt(gx * gx + gy * gy);
        var isInk = mag > edgeThresh || (sm[ii] < 48 && mag > edgeThresh * 0.45);
        if (isInk) {
          var pp = ii * 4;
          dst[pp] = 18; dst[pp + 1] = 18; dst[pp + 2] = 18; dst[pp + 3] = 255;
        }
      }
    }
    artCtx.putImageData(outImg, 0, 0);
    hasPreviewContent = true;
  }

  document.getElementById("rmtPickPhotoBtn").addEventListener("click", function(){
    document.getElementById("rmtPhotoInput").click();
  });
  function rmtSniffMime(u8, fallbackType) {
    if (u8 && u8.length >= 12) {
      if (u8[0] === 0xFF && u8[1] === 0xD8 && u8[2] === 0xFF) return "image/jpeg";
      if (u8[0] === 0x89 && u8[1] === 0x50 && u8[2] === 0x4E && u8[3] === 0x47) return "image/png";
      if (u8[0] === 0x52 && u8[1] === 0x49 && u8[2] === 0x46 && u8[3] === 0x46 && u8[8] === 0x57 && u8[9] === 0x45 && u8[10] === 0x42 && u8[11] === 0x50) return "image/webp";
      if (u8[0] === 0x47 && u8[1] === 0x49 && u8[2] === 0x46 && u8[3] === 0x38) return "image/gif";
      if (u8[4] === 0x66 && u8[5] === 0x74 && u8[6] === 0x79 && u8[7] === 0x70) {
        var brand = String.fromCharCode(u8[8], u8[9], u8[10], u8[11]).toLowerCase();
        if (brand === "avif" || brand === "avis") return "image/avif";
        return "image/heic";
      }
    }
    var ft = String(fallbackType || "").trim().toLowerCase();
    return (ft.indexOf("image/") === 0) ? ft : "image/jpeg";
  }

  function rmtExtractEmbeddedJpeg(u8) {
    if (!u8 || u8.length < 4096) return null;
    var bestStart = -1, bestLen = 0, i = 0, lim = u8.length - 3;
    while (i < lim) {
      if (u8[i] === 0xFF && u8[i + 1] === 0xD8 && u8[i + 2] === 0xFF) {
        var j = u8.length - 2;
        var foundEnd = -1;
        for (var k = i + 2048; k <= j; k++) {
          if (u8[k] === 0xFF && u8[k + 1] === 0xD9) foundEnd = k + 2;
        }
        if (foundEnd > i && (foundEnd - i) > bestLen) {
          bestStart = i;
          bestLen = foundEnd - i;
          i = foundEnd;
          continue;
        }
      }
      i++;
    }
    return (bestStart >= 0 && bestLen >= 4096) ? u8.slice(bestStart, bestStart + bestLen) : null;
  }

  function rmtDecodePhotoToImg(file, cb) {
    var readBuf = (typeof file.arrayBuffer === "function")
      ? file.arrayBuffer()
      : new Promise(function(res, rej){
          var fr = new FileReader();
          fr.onload = function(){ res(fr.result); };
          fr.onerror = rej;
          fr.readAsArrayBuffer(file);
        });
    readBuf.then(function(buf){
      if (!buf || !buf.byteLength) { cb(null); return; }
      var u8 = new Uint8Array(buf);
      var mime = rmtSniffMime(u8, file.type);
      function tryBlob(blob, allowHeicExtract) {
        var objUrl = URL.createObjectURL(blob);
        var im = new Image();
        var done = false;
        var tid = setTimeout(function(){ if (!done) { done = true; URL.revokeObjectURL(objUrl); cb(null); } }, 8500);
        im.onload = function(){
          if (done) return;
          done = true;
          clearTimeout(tid);
          try {
            var iw = Math.max(1, im.naturalWidth || im.width || 1);
            var ih = Math.max(1, im.naturalHeight || im.height || 1);
            var sc = Math.min(1, 1200 / Math.max(iw, ih));
            var cv = document.createElement("canvas");
            cv.width = Math.max(1, Math.round(iw * sc));
            cv.height = Math.max(1, Math.round(ih * sc));
            cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
            URL.revokeObjectURL(objUrl);
            var cleanImg = new Image();
            cleanImg.onload = function(){ cb(cleanImg); };
            cleanImg.onerror = function(){ cb(im); };
            cleanImg.src = cv.toDataURL("image/jpeg", 0.86);
          } catch (_ce) {
            URL.revokeObjectURL(objUrl);
            cb(im);
          }
        };
        im.onerror = function(){
          if (done) return;
          done = true;
          clearTimeout(tid);
          URL.revokeObjectURL(objUrl);
          if (allowHeicExtract) {
            var emb = rmtExtractEmbeddedJpeg(u8);
            if (emb) { tryBlob(new Blob([emb], { type: "image/jpeg" }), false); return; }
          }
          cb(null);
        };
        im.src = objUrl;
      }
      tryBlob(new Blob([u8], { type: mime }), true);
    }).catch(function(){ cb(null); });
  }

  document.getElementById("rmtPhotoInput").addEventListener("change", function(ev){
    var inpEl = ev.target;
    var file = inpEl && inpEl.files && inpEl.files[0];
    if (!file) return;
    var fname = String(file.name || "Coloring Page");
    stBox.textContent = "📷 Opening photo...";
    rmtDecodePhotoToImg(file, function(img){
      try { inpEl.value = ""; } catch (_clr) {}
      if (!img) {
        stBox.textContent = "Couldn't read that photo — open it once in Photos to download from iCloud, or try another picture.";
        return;
      }
      loadedPhotoImg = img;
      document.getElementById("rmtPhotoControls").classList.remove("hidden-el");
      var tInp = document.getElementById("rmtArtTitleInp");
      if (tInp && !tInp.value) {
        tInp.value = fname.replace(/\\.[a-z0-9]+$/i, "").slice(0, 42);
      }
      stBox.textContent = "✅ Photo ready! Adjust lines or tap Send to Paint Folder.";
      renderPhotoToColoringCanvas();
    });
  });

  document.getElementById("rmtModeTraceBtn").addEventListener("click", function(){
    photoMode = "trace";
    document.getElementById("rmtModeTraceBtn").style.background = "#1b5e3a";
    document.getElementById("rmtModeTraceBtn").style.color = "#fff9eb";
    document.getElementById("rmtModeExactBtn").style.background = "#fffdf7";
    document.getElementById("rmtModeExactBtn").style.color = "#3e2a14";
    document.getElementById("rmtThinRow").classList.remove("hidden-el");
    renderPhotoToColoringCanvas();
  });
  document.getElementById("rmtModeExactBtn").addEventListener("click", function(){
    photoMode = "exact";
    document.getElementById("rmtModeExactBtn").style.background = "#1b5e3a";
    document.getElementById("rmtModeExactBtn").style.color = "#fff9eb";
    document.getElementById("rmtModeTraceBtn").style.background = "#fffdf7";
    document.getElementById("rmtModeTraceBtn").style.color = "#3e2a14";
    document.getElementById("rmtThinRow").classList.add("hidden-el");
    renderPhotoToColoringCanvas();
  });
  document.getElementById("rmtThinSlider").addEventListener("input", renderPhotoToColoringCanvas);

  function sketchIdeaOnRemote(subjectText) {
    var subj = String(subjectText || "").trim();
    if (!subj) return;
    stBox.textContent = "✨ Sketching '" + subj + "' coloring page...";
    fetch("/api/kids/orbie-sketch-strokes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ subject: subj })
    }).then(function(r){ return r.json(); }).then(function(d){
      if (!d || !d.ok || !Array.isArray(d.strokes) || !d.strokes.length) {
        stBox.textContent = "⚠️ Could not sketch that idea right now — try another phrase or Photo/Draw!";
        return;
      }
      clearArtCanvasWhite();
      var W = artCv.width, H = artCv.height;
      var box = Math.min(W, H) * 0.84;
      var ox = (W - box) * 0.5, oy = (H - box) * 0.5;
      artCtx.save();
      artCtx.strokeStyle = "#141414";
      artCtx.lineWidth = 5.4;
      artCtx.lineCap = "round";
      artCtx.lineJoin = "round";
      d.strokes.forEach(function(st){
        var rawPts = Array.isArray(st) ? st : (st && Array.isArray(st.pts) ? st.pts : []);
        if (rawPts.length < 2) return;
        artCtx.beginPath();
        rawPts.forEach(function(p, idx){
          var nx = Math.max(0, Math.min(200, Number(Array.isArray(p) ? p[0] : p.x) || 0));
          var ny = Math.max(0, Math.min(200, Number(Array.isArray(p) ? p[1] : p.y) || 0));
          var px = ox + (nx / 200) * box;
          var py = oy + (ny / 200) * box;
          if (idx === 0) artCtx.moveTo(px, py);
          else artCtx.lineTo(px, py);
        });
        if (st && st.closed && rawPts.length > 2) artCtx.closePath();
        artCtx.stroke();
      });
      artCtx.restore();
      hasPreviewContent = true;
      var tInp = document.getElementById("rmtArtTitleInp");
      if (tInp) tInp.value = (d.label || subj).slice(0, 46);
      stBox.textContent = "✅ Coloring page ready! Tap 'Send to Paint Folder' below.";
    }).catch(function(){
      stBox.textContent = "⚠️ Network hiccup while sketching — please try again.";
    });
  }

  document.getElementById("rmtSketchIdeaBtn").addEventListener("click", function(){
    sketchIdeaOnRemote(document.getElementById("rmtIdeaInput").value);
  });
  Array.from(document.querySelectorAll("[data-art-idea]")).forEach(function(b){
    b.addEventListener("click", function(){
      var idea = b.getAttribute("data-art-idea") || "";
      document.getElementById("rmtIdeaInput").value = idea;
      sketchIdeaOnRemote(idea);
    });
  });

  function setDrawToolButton(mode) {
    drawTool = mode;
    ["rmtPenMedBtn", "rmtPenThickBtn", "rmtEraserBtn"].forEach(function(id){
      var el = document.getElementById(id);
      var on = (id === "rmtPenMedBtn" && mode === "med") || (id === "rmtPenThickBtn" && mode === "thick") || (id === "rmtEraserBtn" && mode === "erase");
      el.style.background = on ? "#1b5e3a" : "#fffdf7";
      el.style.color = on ? "#fff9eb" : "#3e2a14";
    });
  }
  document.getElementById("rmtPenMedBtn").addEventListener("click", function(){ setDrawToolButton("med"); });
  document.getElementById("rmtPenThickBtn").addEventListener("click", function(){ setDrawToolButton("thick"); });
  document.getElementById("rmtEraserBtn").addEventListener("click", function(){ setDrawToolButton("erase"); });
  document.getElementById("rmtClearCanvasBtn").addEventListener("click", function(){ clearArtCanvasWhite(); });

  function getCvPoint(e) {
    var r = artCv.getBoundingClientRect();
    var touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
    return {
      x: ((touch.clientX - r.left) / Math.max(1, r.width)) * artCv.width,
      y: ((touch.clientY - r.top) / Math.max(1, r.height)) * artCv.height
    };
  }
  artCv.addEventListener("pointerdown", function(e){
    if (activeArtTab !== "draw") return;
    e.preventDefault();
    if (!hasPreviewContent) clearArtCanvasWhite();
    isFingerDrawing = true;
    hasPreviewContent = true;
    lastPt = getCvPoint(e);
    try { artCv.setPointerCapture(e.pointerId); } catch(_e){}
  });
  artCv.addEventListener("pointermove", function(e){
    if (!isFingerDrawing || activeArtTab !== "draw") return;
    e.preventDefault();
    var pt = getCvPoint(e);
    artCtx.save();
    artCtx.lineCap = "round";
    artCtx.lineJoin = "round";
    artCtx.strokeStyle = drawTool === "erase" ? "#ffffff" : "#141414";
    artCtx.lineWidth = drawTool === "erase" ? 28 : (drawTool === "thick" ? 10 : 5.5);
    artCtx.beginPath();
    artCtx.moveTo(lastPt.x, lastPt.y);
    artCtx.lineTo(pt.x, pt.y);
    artCtx.stroke();
    artCtx.restore();
    lastPt = pt;
  });
  function stopFingerDraw() { isFingerDrawing = false; lastPt = null; }
  artCv.addEventListener("pointerup", stopFingerDraw);
  artCv.addEventListener("pointercancel", stopFingerDraw);

  function exportCleanBwColoringPng() {
    var out = document.createElement("canvas");
    out.width = artCv.width; out.height = artCv.height;
    var octx = out.getContext("2d");
    octx.drawImage(artCv, 0, 0);
    var imgD = octx.getImageData(0, 0, out.width, out.height);
    var d = imgD.data;
    for (var i = 0; i < d.length; i += 4) {
      var lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      var v = lum < 200 ? 0 : 255;
      d[i] = v; d[i + 1] = v; d[i + 2] = v; d[i + 3] = 255;
    }
    octx.putImageData(imgD, 0, 0);
    return out.toDataURL("image/png");
  }

  document.getElementById("rmtSendColoringBtn").addEventListener("click", function(){
    if (!hasPreviewContent) {
      stBox.textContent = "🖍️ Pick a Photo, sketch an Idea, or Draw a picture first!";
      return;
    }
    var pngUrl = exportCleanBwColoringPng();
    var titleVal = String(document.getElementById("rmtArtTitleInp").value || "From Parent").trim().slice(0, 50) || "From Parent";
    var announceVal = document.getElementById("rmtAnnounceArtChk").checked;
    var btn = document.getElementById("rmtSendColoringBtn");
    btn.disabled = true;
    postRemote({
      action: "push_coloring_page",
      title: titleVal,
      imageDataUrl: pngUrl,
      announce: announceVal
    }, "📤 Sending coloring page to Paint folder...").then(function(res){
      btn.disabled = false;
      if (res && res.ok) {
        stBox.textContent = "✅ Sent '" + titleVal + "' straight into Paint's Coloring Pages folder!";
      }
    });
  });
})();
</script>
</body>
</html>`;
    const respHdrs = new Headers({
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store"
    });
    if (!cookieAnchor || forceSwitch) {
      respHdrs.append(
        "Set-Cookie",
        `kd_parent_first_desk_v1=${encodeURIComponent(`${pairId}|${keyParam}|${rawKidStr}|${rawOrbStr}`)}; Path=/; Max-Age=315360000; SameSite=Lax`
      );
    }
    return new Response(mobileHtml, { status: 200, headers: respHdrs });
  }

  // POST actions
  const body = await request.json().catch(() => ({}));
  const action = String(body.action || "").trim();

  if (action === "pair") {
    const existingPair = String(body.pairId || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
    const reqRemoteKey = String(body.remoteKey || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
    const reqDevTok = String(body.deviceToken || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
    let rec = existingPair ? (await loadRemotePairRecord(existingPair)) : null;

    if (rec && !rec.deviceToken && reqDevTok) {
      rec.deviceToken = reqDevTok;
    }

    if (!rec && /^rmt_[A-Za-z0-9_-]{6,48}$/.test(existingPair) && /^rk_[A-Za-z0-9_-]{6,48}$/.test(reqRemoteKey) && /^dt_[A-Za-z0-9_-]{6,48}$/.test(reqDevTok)) {
      // Auto-heal the desk's exact original pairId + remoteKey + deviceToken so existing Parent Home Screen icons NEVER lose this desk!
      rec = {
        pairId: existingPair,
        remoteKey: reqRemoteKey,
        deviceToken: reqDevTok,
        kidName: String(body.kidName || "Leo").trim().slice(0, 40) || "Leo",
        companionName: String(body.companionName || "Orbie").trim().slice(0, 24) || "Orbie",
        schedule: body.schedule || { enabled: false, bedtimeHHMM: "20:00", wakeHHMM: "06:30", offerBedtimeStory: true, fiveMinWarning: true },
        activeCommand: null,
        deskStatus: { state: "awake", detail: "🟢 Connected & ready on desk", updatedAt: Date.now() },
        sleepLockedUntil: 0,
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
    } else if (!rec || (rec.deviceToken && reqDevTok !== rec.deviceToken && (!reqRemoteKey || reqRemoteKey !== rec.remoteKey))) {
      const randBytes = new Uint8Array(12);
      crypto.getRandomValues(randBytes);
      const hex = Array.from(randBytes).map((b) => b.toString(16).padStart(2, "0")).join("");
      const pairId = "rmt_" + hex.slice(0, 12);
      const remoteKey = "rk_" + hex.slice(12, 24) + Date.now().toString(36).slice(-4);
      const deviceToken = "dt_" + Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
      rec = {
        pairId,
        remoteKey,
        deviceToken,
        kidName: String(body.kidName || "Leo").trim().slice(0, 40) || "Leo",
        companionName: String(body.companionName || "Orbie").trim().slice(0, 24) || "Orbie",
        schedule: body.schedule || { enabled: false, bedtimeHHMM: "20:00", wakeHHMM: "06:30", offerBedtimeStory: true, fiveMinWarning: true },
        activeCommand: null,
        deskStatus: { state: "awake", detail: "🟢 Connected & ready on desk", updatedAt: Date.now() },
        sleepLockedUntil: 0,
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
    } else {
      if (reqDevTok && (!rec.deviceToken || reqRemoteKey === rec.remoteKey)) rec.deviceToken = reqDevTok;
      rec.kidName = String(body.kidName || rec.kidName || "Leo").trim().slice(0, 40) || "Leo";
      rec.companionName = String(body.companionName || rec.companionName || "Orbie").trim().slice(0, 24) || "Orbie";
      if (body.schedule && typeof body.schedule === "object") {
        rec.schedule = Object.assign({}, rec.schedule || {}, body.schedule);
      }
      rec.deskStatus = { state: "awake", detail: "🟢 Connected & ready on desk", updatedAt: Date.now() };
      rec.updatedAt = Date.now();
    }
    await saveRemotePairRecord(rec.pairId, rec);
    const remoteUrl = `${url.origin}/r/${encodeURIComponent(rec.pairId)}/${encodeURIComponent(rec.remoteKey)}`;
    return jsonResponse({
      ok: true,
      pairId: rec.pairId,
      remoteKey: rec.remoteKey,
      deviceToken: rec.deviceToken,
      remoteUrl,
      schedule: rec.schedule
    });
  }

  const pairId = String(body.pairId || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
  if (!pairId) return jsonResponse({ ok: false, error: "Missing pairId." }, 400);
  const rec = await loadRemotePairRecord(pairId);
  if (!rec) return jsonResponse({ ok: false, needsRebind: true, error: "Parent Remote session not found." }, 404);

  const isParent = Boolean(body.remoteKey && rec.remoteKey && String(body.remoteKey) === rec.remoteKey);
  const isDevice = Boolean(body.deviceToken && rec.deviceToken && String(body.deviceToken) === rec.deviceToken);
  if (!isParent && !isDevice) {
    return jsonResponse({ ok: false, error: "Unauthorized Parent Remote key." }, 403);
  }

  if (action === "send_instruction") {
    if (!isParent && !isDevice) return jsonResponse({ ok: false, error: "Unauthorized." }, 403);
    const msg = String(body.message || "").replace(/\s+/g, " ").trim().slice(0, 240);
    if (!msg) return jsonResponse({ ok: false, error: "Please enter a message for Orbie to say." }, 400);
    if (hasServerKidSafeViolation(msg) || /\b(gore|murder|suicide)\b/i.test(msg)) {
      return jsonResponse({ ok: false, error: "Please keep instructions kid-friendly so Orbie can speak them." }, 400);
    }
    const cmdId = "cmd_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
    rec.activeCommand = {
      cmdId,
      kind: "custom_instruction",
      message: msg,
      createdAt: Date.now(),
      status: "pending"
    };
    rec.deskStatus = { state: "speaking", detail: `🔊 Sent to Orbie: "${msg.slice(0, 64)}"`, updatedAt: Date.now() };
    rec.updatedAt = Date.now();
    await saveRemotePairRecord(pairId, rec);
    return jsonResponse({ ok: true, command: rec.activeCommand });
  }

  if (action === "trigger_bedtime") {
    const note = String(body.message || "").replace(/\s+/g, " ").trim().slice(0, 200);
    if (note && (hasServerKidSafeViolation(note) || /\b(gore|murder|suicide)\b/i.test(note))) {
      return jsonResponse({ ok: false, error: "Please keep bedtime instructions kid-friendly." }, 400);
    }
    const delayMin = Math.max(0, Math.min(30, Number(body.delayMinutes || 0) || 0));
    const offerStory = body.offerBedtimeStory !== false;
    const cmdId = "cmd_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
    rec.activeCommand = {
      cmdId,
      kind: delayMin > 0 ? "bedtime_warning" : "bedtime_now",
      delayMinutes: delayMin,
      message: note,
      offerBedtimeStory: offerStory,
      createdAt: Date.now(),
      status: "pending"
    };
    rec.deskStatus = {
      state: delayMin > 0 ? "bedtime_warning" : "bedtime",
      detail: delayMin > 0
        ? `⏳ Orbie is giving a ${delayMin}-minute bedtime heads-up...`
        : (offerStory ? "🌙 Orbie is starting Bedtime & offering 1 quiet Bedtime Story (no quiz)..." : "🌙 Orbie is tucking the desk into Bedtime Mode..."),
      updatedAt: Date.now()
    };
    rec.updatedAt = Date.now();
    await saveRemotePairRecord(pairId, rec);
    return jsonResponse({ ok: true, command: rec.activeCommand });
  }

  if (action === "update_schedule") {
    rec.schedule = {
      enabled: Boolean(body.enabled),
      bedtimeHHMM: /^\d{2}:\d{2}$/.test(String(body.bedtimeHHMM || "")) ? String(body.bedtimeHHMM) : "20:00",
      wakeHHMM: /^\d{2}:\d{2}$/.test(String(body.wakeHHMM || "")) ? String(body.wakeHHMM) : "06:30",
      fiveMinWarning: body.fiveMinWarning !== false,
      offerBedtimeStory: body.offerBedtimeStory !== false,
      updatedAt: Date.now()
    };
    rec.deskStatus = {
      state: rec.deskStatus ? rec.deskStatus.state : "awake",
      detail: rec.schedule.enabled
        ? `⏰ Nightly Bedtime saved (${rec.schedule.bedtimeHHMM} – ${rec.schedule.wakeHHMM}${rec.schedule.offerBedtimeStory ? ", with 1 Bedtime Story option" : ""})`
        : "⏰ Nightly automatic bedtime turned off",
      updatedAt: Date.now()
    };
    rec.updatedAt = Date.now();
    await saveRemotePairRecord(pairId, rec);
    return jsonResponse({ ok: true, schedule: rec.schedule });
  }

  if (action === "wake_desk") {
    const cmdId = "cmd_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
    rec.sleepLockedUntil = 0;
    if (rec.telemetry && typeof rec.telemetry === "object") {
      rec.telemetry.sessionTimerEndAt = 0;
      rec.telemetry.sessionTimerLocked = false;
    }
    rec.activeCommand = {
      cmdId,
      kind: "wake_desk",
      createdAt: Date.now(),
      status: "pending"
    };
    rec.deskStatus = { state: "awake", detail: "☀️ Desk unlocked & woken up by parent!", updatedAt: Date.now() };
    rec.updatedAt = Date.now();
    await saveRemotePairRecord(pairId, rec);
    return jsonResponse({ ok: true, command: rec.activeCommand });
  }

  if (action === "set_session_timer") {
    const timerOp = ["set", "add", "off"].includes(String(body.timerOp || "")) ? String(body.timerOp) : "set";
    const mins = Math.max(0, Math.min(180, Math.round(Number(body.minutes || 0))));
    const cmdId = "cmd_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
    rec.activeCommand = {
      cmdId,
      kind: "session_timer",
      timerOp,
      minutes: mins,
      createdAt: Date.now(),
      status: "pending"
    };
    rec.deskStatus = {
      state: "awake",
      detail: timerOp === "off"
        ? "☀️ Turning off session timer & unlocking desk..."
        : (timerOp === "add" ? `⏱️ Adding +${mins} minutes to session timer...` : `⏱️ Starting ${mins}-minute session timer on desk...`),
      updatedAt: Date.now()
    };
    rec.updatedAt = Date.now();
    await saveRemotePairRecord(pairId, rec);
    return jsonResponse({ ok: true, command: rec.activeCommand });
  }

  if (action === "stamp_ticket") {
    const ticketId = String(body.ticketId || "").trim().slice(0, 80);
    const ticketTitle = String(body.ticketTitle || "Reward Ticket").trim().slice(0, 60);
    const holdOff = Boolean(body.holdOff);
    if (!ticketId) return jsonResponse({ ok: false, error: "Missing ticketId." }, 400);
    const cmdId = "cmd_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
    rec.activeCommand = {
      cmdId,
      kind: "stamp_reward_ticket",
      ticketId,
      ticketTitle,
      holdOff,
      createdAt: Date.now(),
      status: "pending"
    };
    rec.deskStatus = {
      state: "awake",
      detail: holdOff ? `⏸️ Holding off on "${ticketTitle}"...` : `🎉 Stamping "${ticketTitle}" on desk...`,
      updatedAt: Date.now()
    };
    rec.updatedAt = Date.now();
    await saveRemotePairRecord(pairId, rec);
    return jsonResponse({ ok: true, command: rec.activeCommand });
  }

  if (action === "sync_telemetry") {
    const incomingTel = (body.telemetry && typeof body.telemetry === "object") ? body.telemetry : {};
    const rawTickets = Array.isArray(incomingTel.pendingTickets) ? incomingTel.pendingTickets : [];
    rec.telemetry = {
      rewardPoints: Math.max(0, Math.min(100000, Math.floor(Number(incomingTel.rewardPoints || 0)))),
      pendingTickets: rawTickets.slice(0, 12).map((t) => ({
        id: String((t && t.id) || "").slice(0, 80),
        title: String((t && t.title) || "Reward").slice(0, 50),
        icon: String((t && t.icon) || "🎁").slice(0, 12),
        cost: Math.max(0, Math.min(10000, Math.floor(Number((t && t.cost) || 0))))
      })).filter((t) => Boolean(t.id)),
      sessionTimerEndAt: Math.max(0, Number(incomingTel.sessionTimerEndAt || 0)),
      sessionTimerLocked: Boolean(incomingTel.sessionTimerLocked),
      updatedAt: Date.now()
    };
    rec.updatedAt = Date.now();
    await saveRemotePairRecord(pairId, rec);
    return jsonResponse({ ok: true });
  }

  if (action === "kid_ack") {
    const cmdId = String(body.cmdId || "").trim();
    if (rec.activeCommand && (!cmdId || rec.activeCommand.cmdId === cmdId)) {
      rec.activeCommand.status = String(body.ackStatus || "acknowledged");
      rec.activeCommand.ackLabel = String(body.ackLabel || "Heard it!").slice(0, 90);
      rec.activeCommand.ackedAt = Date.now();
    }
    if (body.deskState || body.deskDetail) {
      rec.deskStatus = {
        state: String(body.deskState || "awake").slice(0, 32),
        detail: String(body.deskDetail || "✅ Confirmed on desk").slice(0, 140),
        updatedAt: Date.now()
      };
    }
    if (body.telemetry && typeof body.telemetry === "object") {
      const incomingTel = body.telemetry;
      const rawTickets = Array.isArray(incomingTel.pendingTickets) ? incomingTel.pendingTickets : [];
      rec.telemetry = {
        rewardPoints: Math.max(0, Math.min(100000, Math.floor(Number(incomingTel.rewardPoints || 0)))),
        pendingTickets: rawTickets.slice(0, 12).map((t) => ({
          id: String((t && t.id) || "").slice(0, 80),
          title: String((t && t.title) || "Reward").slice(0, 50),
          icon: String((t && t.icon) || "🎁").slice(0, 12),
          cost: Math.max(0, Math.min(10000, Math.floor(Number((t && t.cost) || 0))))
        })).filter((t) => Boolean(t.id)),
        sessionTimerEndAt: Math.max(0, Number(incomingTel.sessionTimerEndAt || 0)),
        sessionTimerLocked: Boolean(incomingTel.sessionTimerLocked),
        updatedAt: Date.now()
      };
    }
    if (typeof body.sleepLockedUntil === "number") {
      rec.sleepLockedUntil = body.sleepLockedUntil;
    }
    rec.updatedAt = Date.now();
    await saveRemotePairRecord(pairId, rec);
    return jsonResponse({ ok: true });
  }

  if (action === "push_coloring_page") {
    if (!isParent && !isDevice) return jsonResponse({ ok: false, error: "Unauthorized." }, 403);
    const title = String(body.title || "Coloring Page").replace(/\s+/g, " ").trim().slice(0, 60) || "Coloring Page";
    const imageDataUrl = String(body.imageDataUrl || "").trim();
    if (!/^data:image\/(png|jpeg|webp);base64,/i.test(imageDataUrl)) {
      return jsonResponse({ ok: false, error: "Invalid coloring page image format." }, 400);
    }
    if (imageDataUrl.length > 520000) {
      return jsonResponse({ ok: false, error: "Coloring page image is too large. Try slightly thinner lines." }, 400);
    }
    const artKey = `kd_parent_remote_art:${pairId}`;
    let inbox = await kv.get(artKey, "json").catch(() => null);
    if (!Array.isArray(inbox)) inbox = [];
    const nextSeq = Number(rec.artInboxSeq || 0) + 1;
    const item = {
      id: "rcp_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
      seq: nextSeq,
      title,
      imageDataUrl,
      announce: body.announce !== false,
      createdAt: Date.now()
    };
    inbox.push(item);
    if (inbox.length > 14) inbox = inbox.slice(inbox.length - 14);
    await kv.put(artKey, JSON.stringify(inbox), { expirationTtl: TTL_90D });

    rec.artInboxSeq = nextSeq;
    rec.artInboxCount = inbox.length;
    rec.deskStatus = {
      state: rec.deskStatus ? rec.deskStatus.state : "awake",
      detail: `🖍️ Sent "${title}" to ${rec.kidName || "Child"}'s Paint folder!`,
      updatedAt: Date.now()
    };
    rec.updatedAt = Date.now();
    await saveRemotePairRecord(pairId, rec);
    return jsonResponse({ ok: true, seq: nextSeq, itemId: item.id });
  }

  if (action === "pull_coloring_pages") {
    const afterSeq = Math.max(0, Number(body.afterSeq || 0) || 0);
    const artKey = `kd_parent_remote_art:${pairId}`;
    let inbox = await kv.get(artKey, "json").catch(() => null);
    if (!Array.isArray(inbox)) inbox = [];
    const fresh = inbox.filter((it) => it && Number(it.seq || 0) > afterSeq);
    if (fresh.length && isDevice) {
      const maxDelivered = fresh.reduce((m, it) => Math.max(m, Number(it.seq || 0)), afterSeq);
      const remaining = inbox.filter((it) => it && Number(it.seq || 0) > maxDelivered);
      await kv.put(artKey, JSON.stringify(remaining), { expirationTtl: TTL_90D });
      rec.artInboxCount = remaining.length;
      rec.deskStatus = {
        state: rec.deskStatus ? rec.deskStatus.state : "awake",
        detail: `✅ Added ${fresh.length} new coloring page${fresh.length > 1 ? "s" : ""} into ${rec.kidName || "Child"}'s Paint folder!`,
        updatedAt: Date.now()
      };
      rec.updatedAt = Date.now();
      await saveRemotePairRecord(pairId, rec);
    }
    return jsonResponse({
      ok: true,
      latestSeq: Number(rec.artInboxSeq || 0),
      items: fresh
    });
  }

  return jsonResponse({ ok: false, error: "Unknown parent-remote action." }, 400);
}

async function handleParentUnlockRequest(request, env) {
  const db = await ensureD1Schema(env);
  const kv = getEdgeKV(env);
  const url = new URL(request.url);

  if (request.method === "GET") {
    const reqId = String(url.searchParams.get("requestId") || "").trim();
    const approveNow = url.searchParams.get("approve") === "1";
    const declineNow = url.searchParams.get("decline") === "1";
    const isMobileCard = url.searchParams.get("mobile") === "1";
    const wantJson = url.searchParams.get("format") === "json";
    const returningSqTok = String(url.searchParams.get("wy_checkout_token") || "").trim();
    if (!reqId) return jsonResponse({ ok: false, error: "Missing requestId." }, 400);

    let kvRow = await kv.get(`kd_parent_req:${reqId}`, "json").catch(() => null);
    let dbRow = null;
    if (db) {
      dbRow = await db.prepare("SELECT * FROM kidsdesk_parent_requests WHERE request_id = ?").bind(reqId).first().catch(() => null);
    }
    if (!kvRow && !dbRow) return jsonResponse({ ok: false, error: "Request not found." }, 404);

    // Auto-verify any returning or in-flight Square payment linked to this parent unlock request!
    const sqTokToCheck = returningSqTok || ((kvRow && kvRow.status === "pending" && kvRow.pending_order_token) ? String(kvRow.pending_order_token) : "");
    if (sqTokToCheck && (!kvRow || kvRow.status !== "approved")) {
      try {
        const fakeVerifyReq = new Request(url.origin + "/api/kids/checkout-verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderToken: sqTokToCheck })
        });
        await handleCheckoutVerifySquare(fakeVerifyReq, env);
        kvRow = (await kv.get(`kd_parent_req:${reqId}`, "json").catch(() => null)) || kvRow;
      } catch (_sqCheckErr) {}
    }

    if (declineNow) {
      if (kvRow) {
        kvRow.status = "declined";
        kvRow.updatedAt = Date.now();
        await kv.put(`kd_parent_req:${reqId}`, JSON.stringify(kvRow), { expirationTtl: 60 * 60 * 24 * 7 });
      }
      if (db) {
        await db.prepare("UPDATE kidsdesk_parent_requests SET status = 'declined' WHERE request_id = ?").bind(reqId).run().catch(() => {});
      }
      if (wantJson) return jsonResponse({ ok: true, status: "declined" });
      if (isMobileCard && kvRow) {
        return new Response(renderParentMobileCouchPageHtml(kvRow, url.origin, null), {
          status: 200,
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
        });
      }
      return new Response(
        `<!DOCTYPE html><html><body style="font-family:sans-serif;text-align:center;padding:40px;background:#f7f3e8;color:#1b4332;"><h2>Request Declined</h2><p>This unlock request was declined.</p></body></html>`,
        { status: 200, headers: { "Content-Type": "text/html; charset=utf-8" } }
      );
    }

    if (approveNow) {
      if (kvRow && kvRow.status === "approved") {
        if (wantJson) {
          return jsonResponse({
            ok: true,
            status: "approved",
            alreadyApproved: true,
            paymentMethod: kvRow.payment_method || "remote_phone",
            spendPassToken: kvRow.spend_pass_token || undefined,
            orderClaimTicket: kvRow.order_claim_ticket || undefined,
            giftClaimTicket: kvRow.gift_claim_ticket || undefined
          });
        }
        return new Response(renderParentMobileCouchPageHtml(kvRow, url.origin, null), {
          status: 200,
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
        });
      }

      const authEmail = String((await resolveVerifiedEmail(request, {}, env)) || "").trim().toLowerCase();
      const parentEmail = String(authEmail || (kvRow && kvRow.parent_email) || "").trim().toLowerCase();

      // SECURITY LOCK: Never allow unauthenticated &approve=1 to mark a signed-out request approved without payment!
      if (!parentEmail) {
        if (wantJson) {
          return jsonResponse({
            ok: false,
            needsSignIn: true,
            message: "Sign in to your withYou account to spend Voice Credits or a Book Pass, or pay by Card right on this page."
          }, 401);
        }
        return Response.redirect(`${url.origin}/p/${encodeURIComponent(reqId)}`, 302);
      }

      let uRec = await kv.get(`user:${parentEmail}`, "json").catch(() => null);
      let d1Row = db ? await db.prepare("SELECT * FROM kidsdesk_accounts WHERE email = ?").bind(parentEmail).first().catch(() => null) : null;
      if (!uRec && d1Row) {
        uRec = {
          email: parentEmail,
          isAdmin: Boolean(d1Row.is_admin || isMasterCreatorEmail(parentEmail)),
          isVip: Boolean(d1Row.is_vip),
          profile: d1Row.profile_json ? JSON.parse(d1Row.profile_json) : {}
        };
      }
      if (!uRec) {
        if (wantJson) return jsonResponse({ ok: false, needsSignIn: true, message: "Account profile not found." }, 404);
        return Response.redirect(`${url.origin}/p/${encodeURIComponent(reqId)}`, 302);
      }

      uRec.profile = uRec.profile || {};
      const isVipOrAdm = Boolean(uRec.isAdmin || uRec.isVip || parentEmail === MASTER_CREATOR_EMAIL);
      const pTier = String((kvRow && kvRow.pass_tier) || "");
      const vcCost = Math.max(0, Number((kvRow && kvRow.voice_credit_cost) || 0));
      const curT1 = Math.max(0, Number(uRec.profile.kidsBookPasses || 0));
      const curT2 = Math.max(0, Number(uRec.profile.kidsTwinColoringPasses || 0));
      const curVc = Math.max(0, Number(uRec.profile.minutesBalance != null ? uRec.profile.minutesBalance : (uRec.profile.voiceCredits || 0)));

      let payMethod = "";
      let deductedPassTierForToken = "";
      let chargedCreditsForToken = 0;
      let remCredits = undefined;
      let remT1 = undefined;
      let remT2 = undefined;

      if (isVipOrAdm) {
        payMethod = "hq_admin_comp";
      } else if (pTier === "tier2_699" && curT2 > 0) {
        uRec.profile.kidsTwinColoringPasses = curT2 - 1;
        remT2 = uRec.profile.kidsTwinColoringPasses;
        payMethod = "remote_pass_t2";
        deductedPassTierForToken = "tier2_699";
      } else if (pTier === "tier1_499" && curT1 > 0) {
        uRec.profile.kidsBookPasses = curT1 - 1;
        remT1 = uRec.profile.kidsBookPasses;
        payMethod = "remote_pass_t1";
        deductedPassTierForToken = "tier1_499";
      } else if (pTier === "tier1_499" && curT2 > 0) {
        uRec.profile.kidsTwinColoringPasses = curT2 - 1;
        remT2 = uRec.profile.kidsTwinColoringPasses;
        payMethod = "remote_pass_t2";
        deductedPassTierForToken = "tier2_699";
      } else if (vcCost > 0 && curVc >= vcCost) {
        const nextVc = curVc - vcCost;
        uRec.profile.minutesBalance = nextVc;
        uRec.profile.voiceCredits = nextVc;
        remCredits = nextVc;
        payMethod = "remote_credits";
        chargedCreditsForToken = vcCost;
      } else {
        const needMsg = `Need ${pTier ? "a Kids Book Pass or " : ""}${vcCost ? (vcCost + " Voice Credits") : "a Book Pass"} (${curVc} Voice Credits available). Pay directly by Card on this page or top up in withYou!`;
        if (wantJson) {
          return jsonResponse({ ok: false, needsPayment: true, message: needMsg, storeUrl: "https://alongwithyou.app/?shop=credits" }, 402);
        }
        return Response.redirect(`${url.origin}/p/${encodeURIComponent(reqId)}`, 302);
      }

      if (kvRow && kvRow.item_type === "lesson_pack" && kvRow.item_id) {
        const pidClean = String(kvRow.item_id).trim().toLowerCase();
        uRec.profile.unlockedKidsPacks = Array.from(new Set([...(uRec.profile.unlockedKidsPacks || []), pidClean]));
        uRec.profile.purchasedBooks = Array.from(new Set([...(uRec.profile.purchasedBooks || []), "kd-pack-" + pidClean]));
      } else if (kvRow && kvRow.item_type === "parent_uploader") {
        uRec.profile.kidsParentUploaderUnlocked = true;
        uRec.profile.purchasedBooks = Array.from(new Set([...(uRec.profile.purchasedBooks || []), "kd-parent-book-uploader"]));
      } else if (kvRow && (kvRow.item_type === "anthology_story" || kvRow.item_type === "dr_dirt_book") && kvRow.item_id) {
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
      await kv.put(`user:${parentEmail}`, JSON.stringify(uRec));
      if (db && d1Row) {
        await db.prepare("UPDATE kidsdesk_accounts SET profile_json = ?, updated_at = ? WHERE email = ?")
          .bind(JSON.stringify(uRec.profile), Date.now(), parentEmail).run().catch(() => {});
      }

      // Pre-mint spendPassToken when approving a paid_custom_book so the kid's tablet never calls authorize-spend a 2nd time!
      let mintedSpendToken = "";
      if (kvRow && (kvRow.item_type === "paid_custom_book" || pTier === "tier1_499" || pTier === "tier2_699")) {
        const effTier = pTier === "tier2_699" ? "tier2_699" : "tier1_499";
        mintedSpendToken = await mintSpendPassToken(env, {
          kind: "book_session",
          tier: effTier,
          method: deductedPassTierForToken ? "prepaid_pass" : (payMethod === "hq_admin_comp" ? "creator_bypass" : "voice_credits"),
          passDeductedTier: deductedPassTierForToken,
          email: parentEmail,
          creditsCharged: chargedCreditsForToken,
          maxUnits: effTier === "tier2_699" ? 20 : 12,
          exp: Date.now() + 86400 * 1000
        });
      }

      if (kvRow) {
        kvRow.parent_email = parentEmail;
        kvRow.status = "approved";
        kvRow.payment_method = payMethod;
        kvRow.remaining_credits = remCredits;
        kvRow.remaining_t1 = remT1;
        kvRow.remaining_t2 = remT2;
        if (mintedSpendToken) kvRow.spend_pass_token = mintedSpendToken;
        kvRow.updatedAt = Date.now();
        await kv.put(`kd_parent_req:${reqId}`, JSON.stringify(kvRow), { expirationTtl: 60 * 60 * 24 * 7 });
      }
      if (db) {
        await db.prepare("UPDATE kidsdesk_parent_requests SET status = 'approved', payment_method = ? WHERE request_id = ?").bind(payMethod, reqId).run().catch(() => {});
      }
      if (wantJson) {
        return jsonResponse({
          ok: true,
          status: "approved",
          paymentMethod: payMethod,
          spendPassToken: mintedSpendToken || undefined,
          remainingCredits: remCredits,
          remainingPassesT1: remT1,
          remainingPassesT2: remT2
        });
      }
      return new Response(renderParentMobileCouchPageHtml(kvRow || { request_id: reqId, status: "approved" }, url.origin, null), {
        status: 200,
        headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
      });
    }

    // Serve interactive Mobile Couch Approval Card when parent scans QR (/p/<reqId> or &mobile=1)!
    if (isMobileCard && !wantJson && kvRow) {
      let linkedAcct = null;
      if (kvRow.parent_email) {
        const uRec = await kv.get(`user:${kvRow.parent_email}`, "json").catch(() => null);
        if (uRec) {
          const prof = uRec.profile || {};
          const isVipOrAdm = Boolean(uRec.isAdmin || uRec.isVip || kvRow.parent_email === MASTER_CREATOR_EMAIL);
          const curT1 = Math.max(0, Number(prof.kidsBookPasses || 0));
          const curT2 = Math.max(0, Number(prof.kidsTwinColoringPasses || 0));
          const curVc = Math.max(0, Number(prof.minutesBalance != null ? prof.minutesBalance : (prof.voiceCredits || 0)));
          const pTier = String(kvRow.pass_tier || "");
          const vcCost = Math.max(0, Number(kvRow.voice_credit_cost || 0));
          let canApproveNow = false;
          let buttonLabel = "";
          if (isVipOrAdm) {
            canApproveNow = true;
            buttonLabel = "1-Tap Approve (Creator All-Access)";
          } else if (pTier === "tier2_699" && curT2 > 0) {
            canApproveNow = true;
            buttonLabel = `1-Tap Approve (Use Twin Coloring Pass • ${curT2} avail)`;
          } else if (pTier === "tier1_499" && (curT1 > 0 || curT2 > 0)) {
            canApproveNow = true;
            buttonLabel = curT1 > 0 ? `1-Tap Approve (Use Book Pass • ${curT1} avail)` : `1-Tap Approve (Use Twin Pass • ${curT2} avail)`;
          } else if (vcCost > 0 && curVc >= vcCost) {
            canApproveNow = true;
            buttonLabel = `1-Tap Approve (${vcCost} Voice Credits • ${curVc} avail)`;
          }
          const pParts = [];
          if (curT1 > 0) pParts.push(`${curT1} Book Pass`);
          if (curT2 > 0) pParts.push(`${curT2} Twin Pass`);
          linkedAcct = {
            email: kvRow.parent_email,
            credits: curVc,
            passesLabel: pParts.join(", "),
            canApproveNow,
            buttonLabel
          };
        }
      }
      return new Response(renderParentMobileCouchPageHtml(kvRow, url.origin, linkedAcct), {
        status: 200,
        headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
      });
    }

    const activeStatus = (kvRow && kvRow.status) || (dbRow && dbRow.status) || "pending";
    const activeMethod = (kvRow && kvRow.payment_method) || (dbRow && dbRow.payment_method) || "remote_phone";
    return jsonResponse({
      ok: true,
      status: activeStatus,
      paymentMethod: activeMethod,
      spendPassToken: kvRow ? kvRow.spend_pass_token : undefined,
      orderClaimTicket: kvRow ? kvRow.order_claim_ticket : undefined,
      giftClaimTicket: kvRow ? kvRow.gift_claim_ticket : undefined,
      remainingCredits: kvRow ? kvRow.remaining_credits : undefined,
      remainingPassesT1: kvRow ? kvRow.remaining_t1 : undefined,
      remainingPassesT2: kvRow ? kvRow.remaining_t2 : undefined
    });
  }

  const body = await request.json().catch(() => ({}));

  // Couch Phone Gift Pass Code Approval (`action: "approve_with_gift"`)
  if (body && body.action === "approve_with_gift") {
    const reqIdG = String(body.requestId || "").trim();
    const gCode = String(body.code || "").trim().toUpperCase();
    if (!reqIdG || !gCode) return jsonResponse({ ok: false, error: "Enter your Gift Pass code first." }, 400);
    const kvRow = await kv.get(`kd_parent_req:${reqIdG}`, "json").catch(() => null);
    if (!kvRow) return jsonResponse({ ok: false, error: "Unlock request expired or not found." }, 404);
    if (kvRow.status === "approved") return jsonResponse({ ok: true, status: "approved" });

    const fakeGiftReq = new Request(url.origin + "/api/redeem-gift", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: gCode, email: kvRow.parent_email || "" })
    });
    const giftRes = await handleKidsRedeemGift(fakeGiftReq, env);
    const giftData = await giftRes.json().catch(() => null);
    if (!giftRes.ok || !giftData || giftData.error) {
      return jsonResponse({ ok: false, error: (giftData && giftData.error) || "Gift Pass code not found or already used." }, giftRes.status || 400);
    }

    const pTier = String(kvRow.pass_tier || "");
    let mintedGiftSpendTok = "";
    if (kvRow.item_type === "paid_custom_book" || pTier === "tier1_499" || pTier === "tier2_699") {
      const effTier = pTier === "tier2_699" ? "tier2_699" : "tier1_499";
      // Consume 1 pass from linked profile if handleKidsRedeemGift just added +1/+3 passes to it!
      if (kvRow.parent_email) {
        const uRec = await kv.get(`user:${kvRow.parent_email}`, "json").catch(() => null);
        if (uRec && uRec.profile) {
          if (effTier === "tier2_699" && Number(uRec.profile.kidsTwinColoringPasses || 0) > 0) {
            uRec.profile.kidsTwinColoringPasses = Number(uRec.profile.kidsTwinColoringPasses) - 1;
          } else if (Number(uRec.profile.kidsBookPasses || 0) > 0) {
            uRec.profile.kidsBookPasses = Number(uRec.profile.kidsBookPasses) - 1;
          }
          await kv.put(`user:${kvRow.parent_email}`, JSON.stringify(uRec));
        }
      }
      mintedGiftSpendTok = await mintSpendPassToken(env, {
        kind: "book_session",
        tier: effTier,
        method: "prepaid_pass",
        email: kvRow.parent_email || "gift_pass_holder",
        creditsCharged: 0,
        maxUnits: effTier === "tier2_699" ? 20 : 12,
        exp: Date.now() + 86400 * 1000
      });
    }

    kvRow.status = "approved";
    kvRow.payment_method = "remote_gift";
    kvRow.gift_claim_ticket = giftData.claimTicket || "";
    if (mintedGiftSpendTok) kvRow.spend_pass_token = mintedGiftSpendTok;
    kvRow.updatedAt = Date.now();
    await kv.put(`kd_parent_req:${reqIdG}`, JSON.stringify(kvRow), { expirationTtl: 60 * 60 * 24 * 7 });
    if (db) {
      await db.prepare("UPDATE kidsdesk_parent_requests SET status = 'approved', payment_method = 'remote_gift' WHERE request_id = ?").bind(reqIdG).run().catch(() => {});
    }
    return jsonResponse({ ok: true, status: "approved", paymentMethod: "remote_gift" });
  }

  const reqId = "preq_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const kidName = String(body.kidName || "Leo").slice(0, 20);
  const itemType = String(body.itemType || "book").slice(0, 40);
  const itemId = String(body.itemId || "").slice(0, 80);
  const title = String(body.title || "kidsDesk Book").slice(0, 100);
  const priceSummary = String(body.priceSummary || "$0.83").slice(0, 80);
  const passTier = String(body.passTier || "").slice(0, 24);
  const voiceCreditCost = Math.max(0, Number(body.voiceCreditCost || 0));
  const defaultUsd = passTier === "tier2_699" ? 6.99 : (passTier === "tier1_499" ? 4.99 : (itemType === "parent_uploader" ? 1.99 : (itemType === "lesson_pack" ? (itemId === "pack-50" ? 1.99 : 0.99) : 0.83)));
  const cardAmountUsd = Number(body.cardAmountUsd || defaultUsd);
  const cardPriceDisplay = String(body.cardPriceDisplay || ("$" + cardAmountUsd.toFixed(2))).slice(0, 24);
  const parentEmail = String((await resolveVerifiedEmail(request, body, env)) || "").trim().toLowerCase();
  const toPhone = String(body.parentPhone || (env && (env.JOSH_PHONE_NUMBER || env.TWILIO_TO_NUMBER)) || "").trim();
  const shortQrUrl = `${url.origin}/p/${encodeURIComponent(reqId)}`;
  const approveLink = shortQrUrl;
  const declineLink = `${url.origin}/api/kids/parent-unlock-request?requestId=${encodeURIComponent(reqId)}&decline=1&mobile=1`;

  const reqRecord = {
    request_id: reqId,
    approval_code: code,
    kid_name: kidName,
    item_type: itemType,
    item_id: itemId,
    title,
    price_summary: priceSummary,
    card_amount_usd: cardAmountUsd,
    card_price_display: cardPriceDisplay,
    pass_tier: passTier,
    voice_credit_cost: voiceCreditCost,
    parent_email: parentEmail,
    parent_phone: toPhone,
    qrUrl: shortQrUrl,
    approveUrl: approveLink,
    declineUrl: declineLink,
    status: "pending",
    payment_method: "",
    created_at: Date.now()
  };

  let notifiedWithYouApp = false;
  if (true) {
    await getEdgeKV(env).put(`kd_parent_req:${reqId}`, JSON.stringify(reqRecord), { expirationTtl: 60 * 60 * 24 * 7 });
    if (parentEmail) {
      try {
        const uRec = await getEdgeKV(env).get(`user:${parentEmail}`, "json").catch(() => null);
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
          await getEdgeKV(env).put(`user:${parentEmail}`, JSON.stringify(uRec));
          notifiedWithYouApp = true;
        }
      } catch (_) {}
    }
    try {
      const inbox = (await getEdgeKV(env).get("global:hq_inbox", "json")) || [];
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
      await getEdgeKV(env).put("global:hq_inbox", JSON.stringify(list.slice(0, 300)));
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

  return jsonResponse({ ok: true, requestId: reqId, approvalCode: code, qrUrl: shortQrUrl, smsSent, notifiedWithYouApp });
}

async function handleCheckoutBookSquare(request, env) {
  const body = await request.json().catch(() => ({}));
  const parentRequestId = String(body.parentRequestId || "").trim();
  let linkedParentReq = null;
  if (parentRequestId) {
    linkedParentReq = await getEdgeKV(env).get(`kd_parent_req:${parentRequestId}`, "json").catch(() => null);
  }
  const email = (await resolveVerifiedEmail(request, body, env)) || String((linkedParentReq && linkedParentReq.parent_email) || "").trim().toLowerCase() || "";
  const itemType = String((linkedParentReq && linkedParentReq.item_type) || body.itemType || "anthology_story").trim();
  const itemId = String((linkedParentReq && linkedParentReq.item_id) || body.itemId || "").trim();
  const rawTitle = String((linkedParentReq && linkedParentReq.title) || body.title || "kidsDesk Book").trim().slice(0, 90);
  const isMilitary = Boolean(body.isMilitary);

  // Never charge a customer's credit card for a paid AI-illustrated book if GEMINI_API_KEY is not connected on this server!
  if ((itemType === "paid_custom_book" || itemId === "tier1_499" || itemId === "tier2_699") && !getGeminiKey(env)) {
    return jsonResponse({
      ok: false,
      error: "Custom illustrated book checkout is temporarily offline right now — your card was not charged. Please try again shortly!"
    }, 503);
  }

  // Enforce strict server-side pricing & hard minimum profit floors!
  let planMult = 1.0;
  if (email) {
    const uRec = await getEdgeKV(env).get(`user:${email}`, "json").catch(() => null);
    const ap = String(uRec?.profile?.activePlan || "").toLowerCase();
    if (uRec?.isVip || ap.includes("family") || ap.includes("pro")) planMult = 0.80;
    else if (ap && ap !== "free") planMult = 0.90;
  }

  if (itemType === "dr_dirt_book") {
    return jsonResponse({ ok: true, alreadyFree: true, totalUsd: 0, message: "All 18 Dr. Dirt digital books are 100% free on kidsDesk!" });
  }
  let unitUsd = 0.83;
  let netProfitUsd = 0.50;
  if (itemId === "tier2_699" || (itemType === "paid_custom_book" && Number(body.amountUsd) >= 5.5)) {
    unitUsd = Math.max(2.79, Number((6.99 * planMult).toFixed(2)));
    netProfitUsd = Number(Math.max(2.20, unitUsd - 1.39).toFixed(2));
  } else if (itemId === "tier1_499" || itemType === "paid_custom_book") {
    unitUsd = Math.max(1.99, Number((4.99 * planMult).toFixed(2)));
    netProfitUsd = Number(Math.max(1.40, unitUsd - 1.02).toFixed(2));
  } else if (itemType === "parent_uploader" || itemId === "kd-parent-book-uploader") {
    unitUsd = Math.max(1.59, Number((1.99 * planMult).toFixed(2)));
    netProfitUsd = Number(Math.max(1.15, unitUsd - 0.36).toFixed(2));
  } else if (itemType === "lesson_pack") {
    const is199Pack = itemId === "pack-50" || Number(body.amountUsd) >= 1.5;
    const basePk = is199Pack ? 1.99 : 0.99;
    unitUsd = Math.max(is199Pack ? 1.59 : 0.89, Number((basePk * planMult).toFixed(2)));
    netProfitUsd = Number(Math.max(is199Pack ? 1.15 : 0.52, unitUsd - 0.34).toFixed(2));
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
      return jsonResponse({ ok: false, error: "Card checkout is temporarily unavailable right now — please unlock using Voice Credits or a Gift Pass." }, 503);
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
            redirect_url: parentRequestId
              ? `${reqOrigin}/p/${encodeURIComponent(parentRequestId)}?wy_checkout_token=${encodeURIComponent(orderToken)}`
              : `${reqOrigin}/?wy_checkout_token=${encodeURIComponent(orderToken)}`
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
          parentRequestId: parentRequestId || "",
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
        await getEdgeKV(env).put(`checkout:${orderToken}`, JSON.stringify(orderRecord), { expirationTtl: 60 * 60 * 24 * 7 });
        if (linkedParentReq && parentRequestId) {
          linkedParentReq.pending_order_token = orderToken;
          await getEdgeKV(env).put(`kd_parent_req:${parentRequestId}`, JSON.stringify(linkedParentReq), { expirationTtl: 60 * 60 * 24 * 7 });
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
    error: "Direct card checkout is temporarily unavailable right now — please unlock using Voice Credits or a Gift Pass."
  }, 503);
}

async function handleCheckoutVerifySquare(request, env) {
  const body = await request.json().catch(() => ({}));
  const orderToken = String(body.orderToken || "").trim();
  if (!orderToken) {
    return jsonResponse({ ok: false, verified: false, error: "No pending Square order found." }, 404);
  }
  const record = await getEdgeKV(env).get(`checkout:${orderToken}`, "json").catch(() => null);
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
    return jsonResponse({ ok: false, verified: false, error: "Card verification is temporarily unavailable right now — please try again shortly." }, 402);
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
  await getEdgeKV(env).put(`checkout:${orderToken}`, JSON.stringify(record), { expirationTtl: 60 * 60 * 24 * 30 });

  try {
    const sLog = (await getEdgeKV(env).get("hq:sales_log", "json")) || [];
    if (!sLog.some(x => x && x.orderToken === orderToken)) {
      sLog.unshift({ ...record, paid: true });
      await getEdgeKV(env).put("hq:sales_log", JSON.stringify(sLog.slice(0, 500)));
    }
    await bumpKidsDeskHqMetrics(env, { revenue: Number(record.totalUsd || 0) });
  } catch (_) {}

  // Persist verified Square purchase onto BOTH D1 (kidsdesk_accounts) AND KV (user:<email>) so multi-device sync never drops a paid pass!
  const applySquareRecordToProfile = (profObj) => {
    const pBooks = new Set(Array.isArray(profObj.purchasedBooks) ? profObj.purchasedBooks : []);
    const kde = (profObj.kidsDeskEntitlements && typeof profObj.kidsDeskEntitlements === "object")
      ? profObj.kidsDeskEntitlements
      : { freeLinearPicks: [], freeDrDirtPicks: [], unlockedLinearIds: [], unlockedDrDirtIds: [] };
    if (record.itemType === "anthology_story" && record.itemId) {
      kde.unlockedLinearIds = Array.from(new Set([...(kde.unlockedLinearIds || []), record.itemId]));
    } else if (record.itemType === "dr_dirt_book" && record.itemId) {
      pBooks.add(record.itemId);
      kde.unlockedDrDirtIds = Array.from(new Set([...(kde.unlockedDrDirtIds || []), record.itemId]));
    } else if (record.itemType === "lesson_pack" && record.itemId) {
      const pidClean = String(record.itemId).trim().toLowerCase();
      pBooks.add("kd-pack-" + pidClean);
      profObj.unlockedKidsPacks = Array.from(new Set([...(profObj.unlockedKidsPacks || []), pidClean]));
    } else if (record.itemType === "parent_uploader" || record.itemId === "kd-parent-book-uploader") {
      pBooks.add("kd-parent-book-uploader");
      profObj.kidsParentUploaderUnlocked = true;
    } else if (record.itemId === "tier2_699") {
      pBooks.add("kids-twin-coloring-pass");
      profObj.kidsTwinColoringPasses = Number(profObj.kidsTwinColoringPasses || 0) + 1;
      kde.prepaidBookPassesT2 = profObj.kidsTwinColoringPasses;
      profObj.bonusKidsImageCredits = Number(profObj.bonusKidsImageCredits || 0) + 24;
      profObj.kidsParentUploaderUnlocked = true;
    } else if (record.itemId === "tier1_499" || record.itemType === "paid_custom_book") {
      pBooks.add("kids-book-pass");
      profObj.kidsBookPasses = Number(profObj.kidsBookPasses || 0) + 1;
      kde.prepaidBookPassesT1 = profObj.kidsBookPasses;
      profObj.bonusKidsImageCredits = Number(profObj.bonusKidsImageCredits || 0) + 12;
      profObj.kidsParentUploaderUnlocked = true;
    }
    profObj.purchasedBooks = Array.from(pBooks);
    profObj.kidsDeskEntitlements = kde;
  };
  try {
    const buyerEmail = String(record.email || (await resolveVerifiedEmail(request, body, env)) || "").trim().toLowerCase();
    if (buyerEmail && buyerEmail !== "guest") {
      const dbAcc = await ensureD1Schema(env);
      if (dbAcc) {
        const d1Row = await dbAcc.prepare("SELECT profile_json FROM kidsdesk_accounts WHERE email = ?").bind(buyerEmail).first().catch(() => null);
        if (d1Row) {
          const d1Prof = d1Row.profile_json ? JSON.parse(d1Row.profile_json) : {};
          applySquareRecordToProfile(d1Prof);
          await dbAcc.prepare("UPDATE kidsdesk_accounts SET profile_json = ?, updated_at = ? WHERE email = ?")
            .bind(JSON.stringify(d1Prof), Date.now(), buyerEmail).run().catch(() => {});
          record._appliedToAccount = true;
        }
      }
      const uRec = await getEdgeKV(env).get(`user:${buyerEmail}`, "json").catch(() => null);
      if (uRec) {
        uRec.profile = uRec.profile || {};
        applySquareRecordToProfile(uRec.profile);
        uRec.updatedAt = Date.now();
        await getEdgeKV(env).put(`user:${buyerEmail}`, JSON.stringify(uRec));
        record._appliedToAccount = true;
      }
    }
  } catch (_) {}

  let orderClaimTicket = "";
  if (!record._appliedToAccount) {
    try {
      const randBytes = new Uint8Array(12);
      crypto.getRandomValues(randBytes);
      orderClaimTicket = "go_" + Array.from(randBytes).map(b => b.toString(16).padStart(2, "0")).join("");
      const mappedItems = [];
      let kidsLinearStoryId = "";
      let kidsDrDirtBookId = "";
      if (record.itemType === "anthology_story" && record.itemId) kidsLinearStoryId = String(record.itemId);
      else if (record.itemType === "dr_dirt_book" && record.itemId) kidsDrDirtBookId = String(record.itemId);
      else if (record.itemType === "lesson_pack" && record.itemId) mappedItems.push({ id: "kd-pack-" + String(record.itemId).trim().toLowerCase(), qty: 1 });
      else if (record.itemType === "parent_uploader" || record.itemId === "kd-parent-book-uploader") mappedItems.push({ id: "kd-parent-book-uploader", qty: 1 });
      else if (record.itemId === "tier2_699") mappedItems.push({ id: "kids-twin-coloring-pass", qty: 1 });
      else if (record.itemId === "tier1_499" || record.itemType === "paid_custom_book") mappedItems.push({ id: "kids-book-pass", qty: 1 });
      await getEdgeKV(env).put(`guest_order:${orderClaimTicket}`, JSON.stringify({
        orderToken,
        items: mappedItems,
        kidsLinearStoryId,
        kidsDrDirtBookId,
        mintedGiftPasses: [],
        createdAt: Date.now()
      }), { expirationTtl: 60 * 60 * 24 * 90 });
      record.pendingGuestClaimTicket = orderClaimTicket;
      await getEdgeKV(env).put(`checkout:${orderToken}`, JSON.stringify(record), { expirationTtl: 60 * 60 * 24 * 30 });
    } catch (_) {}
  }

  const db = await ensureD1Schema(env);
  if (db) {
    await db.prepare(
      `INSERT INTO kidsdesk_receipts (receipt_id, owner_email, item_type, item_id, amount_usd, net_profit_usd, payment_method, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 'square_verified', ?)`
    ).bind(rcptId, String(record.email || "guest"), String(record.itemType || "story"), String(record.itemId || ""), Number(record.totalUsd || 0), Number(record.netProfitUsd || 0), Date.now()).run().catch(() => {});
  }

  // If this Square payment came from Mom or Dad's Couch QR phone scan, mark kd_parent_req:<id> approved immediately!
  if (record.parentRequestId) {
    try {
      const kv = getEdgeKV(env);
      const pRow = await kv.get(`kd_parent_req:${record.parentRequestId}`, "json").catch(() => null);
      if (pRow && pRow.status !== "approved") {
        let mintedSqSpendTok = "";
        const isCustomBookOrder = record.itemType === "paid_custom_book" || record.itemId === "tier1_499" || record.itemId === "tier2_699";
        if (isCustomBookOrder) {
          const effTier = record.itemId === "tier2_699" ? "tier2_699" : "tier1_499";
          // Deduct the 1 pass just credited above so this book session uses the newly bought pass while keeping any prior banked passes untouched!
          const bEm = String(record.email || "").trim().toLowerCase();
          if (bEm && bEm !== "guest") {
            if (db) {
              const dRow = await db.prepare("SELECT profile_json FROM kidsdesk_accounts WHERE email = ?").bind(bEm).first().catch(() => null);
              if (dRow) {
                const dProf = dRow.profile_json ? JSON.parse(dRow.profile_json) : {};
                if (effTier === "tier2_699" && Number(dProf.kidsTwinColoringPasses || 0) > 0) {
                  dProf.kidsTwinColoringPasses = Number(dProf.kidsTwinColoringPasses) - 1;
                  if (dProf.kidsDeskEntitlements) dProf.kidsDeskEntitlements.prepaidBookPassesT2 = dProf.kidsTwinColoringPasses;
                } else if (Number(dProf.kidsBookPasses || 0) > 0) {
                  dProf.kidsBookPasses = Number(dProf.kidsBookPasses) - 1;
                  if (dProf.kidsDeskEntitlements) dProf.kidsDeskEntitlements.prepaidBookPassesT1 = dProf.kidsBookPasses;
                }
                await db.prepare("UPDATE kidsdesk_accounts SET profile_json = ?, updated_at = ? WHERE email = ?")
                  .bind(JSON.stringify(dProf), Date.now(), bEm).run().catch(() => {});
              }
            }
            const uRec = await kv.get(`user:${bEm}`, "json").catch(() => null);
            if (uRec && uRec.profile) {
              if (effTier === "tier2_699" && Number(uRec.profile.kidsTwinColoringPasses || 0) > 0) {
                uRec.profile.kidsTwinColoringPasses = Number(uRec.profile.kidsTwinColoringPasses) - 1;
              } else if (Number(uRec.profile.kidsBookPasses || 0) > 0) {
                uRec.profile.kidsBookPasses = Number(uRec.profile.kidsBookPasses) - 1;
              }
              await kv.put(`user:${bEm}`, JSON.stringify(uRec));
            }
          }
          mintedSqSpendTok = await mintSpendPassToken(env, {
            kind: "book_session",
            tier: effTier,
            method: "prepaid_pass",
            passDeductedTier: (bEm && bEm !== "guest") ? effTier : "",
            email: (bEm && bEm !== "guest") ? bEm : "guest_pass_holder",
            creditsCharged: 0,
            maxUnits: effTier === "tier2_699" ? 20 : 12,
            exp: Date.now() + 86400 * 1000
          });
        }
        pRow.status = "approved";
        pRow.payment_method = "remote_square_card";
        pRow.order_claim_ticket = orderClaimTicket || record.pendingGuestClaimTicket || "";
        pRow.receipt_id = rcptId;
        if (mintedSqSpendTok) pRow.spend_pass_token = mintedSqSpendTok;
        pRow.updatedAt = Date.now();
        await kv.put(`kd_parent_req:${record.parentRequestId}`, JSON.stringify(pRow), { expirationTtl: 60 * 60 * 24 * 7 });
        if (db) {
          await db.prepare("UPDATE kidsdesk_parent_requests SET status = 'approved', payment_method = 'remote_square_card' WHERE request_id = ?")
            .bind(record.parentRequestId).run().catch(() => {});
        }
      }
    } catch (_prErr) {}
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
async function handleCreateCustomKidsStory(request, env) {
  const body = await request.json().catch(() => ({}));
  const heroName = String(body.heroName || "Leo").trim().slice(0, 24) || "Leo";
  const sidekickName = String(body.sidekickName || "Orbie").trim().slice(0, 24) || "Orbie";
  const friend = String(body.friend || "a loyal adventure friend").trim().slice(0, 60);
  const genre = String(body.genre || "Adventure Book").trim().slice(0, 48);
  const setting = String(body.setting || "a sunlit banyan treehouse").trim().slice(0, 120);
  const discovery = String(body.discovery || "a glowing starlight compass").trim().slice(0, 120);
  const action = String(body.action || "worked together to solve the mystery").trim().slice(0, 140);
  const fmt = String(body.format || "storybook").toLowerCase() === "comic" ? "comic" : "storybook";
  const age = Math.max(3, Math.min(13, Number(body.age) || 8));
  const grade = String(body.grade || "3").trim().slice(0, 12);
  const count = fmt === "comic"
    ? Math.max(4, Math.min(6, Number(body.panelCount) || 4))
    : Math.max(4, Math.min(8, Number(body.pageCount) || 4));

  if (hasServerKidSafeViolation(`${heroName} ${sidekickName} ${friend} ${genre} ${setting} ${discovery} ${action}`)) {
    return jsonResponse({ ok: false, error: "Let's keep all story ideas kind and kid-safe!" }, 400);
  }

  const sys =
    `You are an award-winning children's author writing a warm, vivid ${fmt === "comic" ? "Sunday comic strip" : "illustrated storybook"} for a ${age}-year-old (Grade ${grade}). ` +
    `MANDATORY PAGE-1 INTRODUCTION & ZERO-MEDIUM RULES: Right on Page 1 / Panel 1, clearly introduce who ${sidekickName} and ${friend} are in relation to ${heroName} BEFORE referring to them in action or dialogue, and NEVER mention any visual art style or craft medium (${KD_ALL_34_MEDIUM_BAN_LIST}) anywhere in the title, narration, or dialogue! ` +
    `Return ONLY valid JSON with shape: ` +
    (fmt === "comic"
      ? `{"title":"Story Title","moral":"One clear life lesson","panels":[{"caption":"Short narrator setup","dialogue":"Character: Spoken line!","visual":"Clear visual scene description"}]}`
      : `{"title":"Story Title","moral":"One clear life lesson","pages":["Page 1 story prose (2-4 rich age-matched sentences)..."],"scenes":["Visual scene description for Page 1..."]}`) +
    `. Produce exact count = ${count}. Keep every detail 100% wholesome, concrete, and true to the child's prompt.`;

  const usr =
    `Hero: ${heroName}\nCompanion: ${sidekickName}\nFriend: ${friend}\nGenre: ${genre}\nSetting: ${setting}\nDiscovery: ${discovery}\nKey Action: ${action}\nCount: ${count}`;

  let parsed = await callGeminiJson(env, sys, [{ text: usr }], 0.55, null, {
    fast: false,
    thinkingBudget: 0,
    maxOutputTokens: 2048,
    timeoutMs: 12000
  });
  if (!parsed) {
    parsed = await callGeminiJson(env, sys, [{ text: usr }], 0.45, null, {
      fast: false,
      thinkingBudget: 0,
      maxOutputTokens: 2048,
      timeoutMs: 12000
    });
  }
  if (!parsed || typeof parsed !== "object") {
    return jsonResponse({ ok: false, error: "Story writer is warming up — please try again!" }, 502);
  }

  const title = kdScrubAll34ArtMediums(String(parsed.title || `${heroName} and the ${genre}`).trim()).slice(0, 80);
  const moral = kdScrubAll34ArtMediums(String(parsed.moral || "Courage and kindness light the way when friends work together.").trim()).slice(0, 140);
  if (fmt === "comic") {
    const rawPanels = Array.isArray(parsed.panels) ? parsed.panels : [];
    const panels = rawPanels.slice(0, count).map((p, idx) => ({
      panelNum: idx + 1,
      caption: kdScrubAll34ArtMediums(String((p && p.caption) || "").trim()),
      dialogue: kdScrubAll34ArtMediums(String((p && (p.dialogue || p.text)) || `${heroName}: Look what we found!`).trim()),
      visual: String((p && p.visual) || `${heroName} and ${sidekickName} in ${setting}`).trim()
    }));
    if (!panels.length) return jsonResponse({ ok: false, error: "Empty comic panels" }, 502);
    return jsonResponse({ ok: true, format: "comic", title, moral, panels, pages: panels.map((p) => p.dialogue) });
  }

  const pages = (Array.isArray(parsed.pages) ? parsed.pages : []).map((p) => kdScrubAll34ArtMediums(String(p || "").trim())).filter(Boolean).slice(0, count);
  const scenes = (Array.isArray(parsed.scenes) ? parsed.scenes : []).map((s) => String(s || "").trim());
  if (!pages.length) return jsonResponse({ ok: false, error: "Empty story pages" }, 502);
  return jsonResponse({ ok: true, format: "storybook", title, moral, pages, scenes });
}

async function handleFreeStoryScript(request, env) {
  const body = await request.json().catch(() => ({}));
  // Generous 18/day safety cap (lifted old 5-book lifetime shutoff so Gemini keeps writing complete plotted stories daily!)
  const dailyCap = await checkAndIncrementRateCap(env, request, body, "free_ai_story_daily", 18, "daily");
  if (!dailyCap.allowed || !getGeminiKey(env)) {
    return jsonResponse({ ok: true, cappedFallback: true });
  }

  const k1 = String(body.kid1Name || "Explorer").slice(0, 18);
  const rawK2 = String(body.kid2Name || "").slice(0, 18).trim();
  const k2 = /^friend$/i.test(rawK2) ? "" : rawK2;
  const skRaw = String(body.sidekickName || "").slice(0, 22).trim();
  const skCustomRaw = String(body.sidekickCustomName || "").slice(0, 22).trim();
  if (hasServerKidSafeViolation(`${k1} ${k2} ${skRaw} ${skCustomRaw} ${body.orbName || ""} ${body.worldName || ""}`)) {
    return jsonResponse({ ok: false, error: "Let's keep character names friendly and kid-safe!" }, 400);
  }
  const orbName = String(body.orbName || "Orbie").trim().slice(0, 24) || "Orbie";
  const rawWorldId = String(body.worldId || "treehouse").slice(0, 24);
  const world = String(body.worldName || "Jungle Treehouse").slice(0, 110);
  const fmt = String(body.format || "storybook");
  const routeIdx = Math.abs(Number(body.routeIdx) || 0) % 3;
  const rawLvl = String(body.readingLevel || "young_readers").toLowerCase().trim();
  const readingLevel = (rawLvl === "young_learners" || rawLvl === "ready_readers") ? rawLvl : "young_readers";

  const PET_FRIENDLY_NOUNS = {
    "friendly robot": "the little robot",
    "golden puppy": "the golden puppy",
    "calico kitten": "the fluffy kitten",
    "baby dragon": "the baby dragon",
    "unicorn": "the little unicorn",
    "pony": "the little pony",
    "astronaut monkey": "the space monkey",
    "sea turtle": "the sea turtle",
    "wise owl": "the little owl",
    "red fox": "the little fox",
    "mini t-rex": "the baby dino",
    "tree frog": "the green tree frog",
    "fluffy bunny": "the fluffy bunny",
    "koala": "the cuddly koala",
    "river otter": "the playful otter",
    "skateboard raccoon": "the skater raccoon"
  };
  const skSpeciesPhrase = skRaw ? (PET_FRIENDLY_NOUNS[skRaw.toLowerCase()] || `the ${skRaw.toLowerCase()}`) : "";
  const skHasGivenName = Boolean(
    skRaw &&
    skCustomRaw &&
    !/^(?:the\s+|a\s+|my\s+)?(unicorn|dragon|baby dragon|puppy|golden puppy|dog|kitten|calico kitten|cat|robot|friendly robot|bunny|fluffy bunny|rabbit|fox|red fox|pony|monkey|astronaut monkey|turtle|sea turtle|owl|wise owl|dino|mini t-rex|t-rex|frog|tree frog|koala|otter|river otter|raccoon|skateboard raccoon|sidekick|pet)$/i.test(skCustomRaw) &&
    skCustomRaw.toLowerCase() !== skRaw.toLowerCase()
  );
  const sk = !skRaw ? "" : (skHasGivenName ? `${skCustomRaw} (${skSpeciesPhrase})` : skSpeciesPhrase);

  // Kid-friendly landmark descriptions so Gemini uses simple everyday words kids love!
  const WORLD_SCENES_8X8_SERVER = {
    forest: {
      scenes: [
        ["s1_stone_footbridge", "mossy stone bridge over a sparkly creek (hook)"],
        ["s2_creek_stones", "four mossy stepping stones across a shallow brook (obstacle)"],
        ["s3_fairy_door_oak", "big hollow oak tree with a tiny wooden door in its roots (mystery)"],
        ["s4_twilight_glade", "sunny forest clearing with glowing acorn lanterns and a stone table (climax)"],
        ["s5_mushroom_ring", "clearing with a ring of golden mushrooms around a tree-stump table (hook/climax)"],
        ["s6_fallen_log_bridge", "big fallen log bridge across a leafy stream (obstacle)"],
        ["s7_waterfall_grotto", "gentle forest waterfall beside a hidden stone shelf (mystery)"],
        ["s8_sunset_gate_home", "lantern-lit wooden gate leading back to the cozy cottage home (conclusion_home)"]
      ],
      routes: [
        ["s1_stone_footbridge", "s2_creek_stones", "s3_fairy_door_oak", "s4_twilight_glade", "s8_sunset_gate_home"],
        ["s5_mushroom_ring", "s6_fallen_log_bridge", "s7_waterfall_grotto", "s4_twilight_glade", "s8_sunset_gate_home"],
        ["s1_stone_footbridge", "s6_fallen_log_bridge", "s3_fairy_door_oak", "s5_mushroom_ring", "s8_sunset_gate_home"]
      ]
    },
    treehouse: {
      scenes: [
        ["s1_banyan_courtyard", "sunny big treehouse yard with a rope ladder going up (hook)"],
        ["s2_rope_bridge", "wiggly wooden rope bridge high in the trees (obstacle)"],
        ["s3_spiral_stairs", "curvy wooden tree stairs with warm lanterns (hook/obstacle)"],
        ["s4_compass_hatch_deck", "top treehouse deck with a shiny secret hatch door (mystery)"],
        ["s5_brook_stepping_boulders", "four smooth river rocks across the jungle creek (obstacle)"],
        ["s6_hollow_banyan_library", "cozy round book room inside the big tree trunk (mystery/climax)"],
        ["s7_canopy_chime_lookout", "treetop lookout deck with colorful flags and wind chimes (climax)"],
        ["s8_twilight_boardwalk_home", "sunset lantern boardwalk leading back to the cottage gate home (conclusion_home)"]
      ],
      routes: [
        ["s1_banyan_courtyard", "s2_rope_bridge", "s4_compass_hatch_deck", "s7_canopy_chime_lookout", "s8_twilight_boardwalk_home"],
        ["s3_spiral_stairs", "s5_brook_stepping_boulders", "s6_hollow_banyan_library", "s7_canopy_chime_lookout", "s8_twilight_boardwalk_home"],
        ["s1_banyan_courtyard", "s3_spiral_stairs", "s4_compass_hatch_deck", "s6_hollow_banyan_library", "s8_twilight_boardwalk_home"]
      ]
    },
    volcano: {
      scenes: [
        ["s1_waterfall_lagoon", "sunny waterfall pond on a green island (hook)"],
        ["s2_basalt_stepping_stones", "five flat river stepping stones across a flower stream (obstacle)"],
        ["s3_bamboo_canyon_bridge", "bamboo rope bridge over a misty waterfall valley (obstacle)"],
        ["s4_carved_stone_alcove", "carved rock arch hiding a tiny wooden door (mystery)"],
        ["s5_crystal_waterfall_grotto", "sparkly crystal cave behind the waterfall (mystery/climax)"],
        ["s6_rainbow_mist_pools", "warm blue pools under a bright rainbow (climax)"],
        ["s7_palm_ridge_overlook", "palm-tree hill overlooking twin waterfalls (hook)"],
        ["s8_sunset_bay_trail_home", "golden sunset beach lantern path back to a cozy cottage home (conclusion_home)"]
      ],
      routes: [
        ["s1_waterfall_lagoon", "s2_basalt_stepping_stones", "s4_carved_stone_alcove", "s6_rainbow_mist_pools", "s8_sunset_bay_trail_home"],
        ["s7_palm_ridge_overlook", "s3_bamboo_canyon_bridge", "s5_crystal_waterfall_grotto", "s6_rainbow_mist_pools", "s8_sunset_bay_trail_home"],
        ["s1_waterfall_lagoon", "s3_bamboo_canyon_bridge", "s4_carved_stone_alcove", "s5_crystal_waterfall_grotto", "s8_sunset_bay_trail_home"]
      ]
    },
    ocean: {
      scenes: [
        ["s1_coral_arch_lagoon", "clear blue tidepool under a sunny coral arch (hook/climax)"],
        ["s2_coral_stepping_stones", "five flat reef stepping stones across shallow water (obstacle)"],
        ["s3_seaside_spyglass_pier", "wooden sea pier with colorful lanterns and a spyglass (hook)"],
        ["s4_seashell_grotto_door", "sandy sea cave hiding a little seashell cupboard door (mystery)"],
        ["s5_beached_sailboat_cabin", "friendly old wooden sailboat on the sand with a tiny cabin door (mystery)"],
        ["s6_floating_pontoon_bridge", "floating wooden barrel bridge over a coral reef (obstacle)"],
        ["s7_giant_clam_terrace", "sunny tidepool terrace with a giant shell table (climax)"],
        ["s8_sunset_lighthouse_home", "sunset beach boardwalk with glowing shell lanterns leading to the lighthouse home (conclusion_home)"]
      ],
      routes: [
        ["s1_coral_arch_lagoon", "s2_coral_stepping_stones", "s4_seashell_grotto_door", "s7_giant_clam_terrace", "s8_sunset_lighthouse_home"],
        ["s3_seaside_spyglass_pier", "s6_floating_pontoon_bridge", "s5_beached_sailboat_cabin", "s7_giant_clam_terrace", "s8_sunset_lighthouse_home"],
        ["s3_seaside_spyglass_pier", "s2_coral_stepping_stones", "s4_seashell_grotto_door", "s1_coral_arch_lagoon", "s8_sunset_lighthouse_home"]
      ]
    },
    space: {
      scenes: [
        ["s1_earthview_dome", "glass moon dome looking out at bright blue Earth (hook)"],
        ["s2_crater_bounce_pads", "five glowing bouncy pads across a starry moon crater (obstacle)"],
        ["s3_retro_rocket_pad", "friendly red-and-white moon rocket on a starry landing pad (hook)"],
        ["s4_planetarium_rotunda", "round planet room with hanging planet rings and a tiny star-keyhole door (mystery)"],
        ["s5_moon_garden_biodome", "glass moon garden filled with glowing star flowers (hook/climax)"],
        ["s6_moonstone_vault_tunnel", "sparkly crystal tunnel leading to a round gold keyhole door (obstacle/mystery)"],
        ["s7_starlight_pedestal_deck", "starry glass deck with a moon-and-star table under ringed Saturn (climax)"],
        ["s8_lantern_glass_walkway_home", "warm lantern-lit glass walkway leading to the cozy moon cottage door home (conclusion_home)"]
      ],
      routes: [
        ["s1_earthview_dome", "s2_crater_bounce_pads", "s4_planetarium_rotunda", "s7_starlight_pedestal_deck", "s8_lantern_glass_walkway_home"],
        ["s3_retro_rocket_pad", "s2_crater_bounce_pads", "s6_moonstone_vault_tunnel", "s5_moon_garden_biodome", "s8_lantern_glass_walkway_home"],
        ["s5_moon_garden_biodome", "s6_moonstone_vault_tunnel", "s4_planetarium_rotunda", "s7_starlight_pedestal_deck", "s8_lantern_glass_walkway_home"]
      ]
    },
    bakery: {
      scenes: [
        ["s1_bakery_square", "sunny village square outside the warm cinnamon bakery (hook)"],
        ["s2_fountain_stepping_stones", "five flat stepping stones across a bubbly fountain stream (obstacle)"],
        ["s3_brick_oven_kitchen", "warm bread-oven kitchen hiding a tiny cupboard door (mystery)"],
        ["s4_waterwheel_mill_bridge", "little wooden bridge beside a splashing waterwheel (hook/obstacle)"],
        ["s5_berry_trellis_pantry_door", "berry garden path leading to a round oak door (mystery)"],
        ["s6_bunting_pastry_terrace", "sunny flower-box bakery patio with colorful flags (climax)"],
        ["s7_village_green_gazebo", "cozy garden gazebo hung with paper lanterns and wind chimes (climax)"],
        ["s8_twilight_cobble_lane_home", "warm evening streetlamp lane leading back to glowing cottage windows home (conclusion_home)"]
      ],
      routes: [
        ["s1_bakery_square", "s2_fountain_stepping_stones", "s3_brick_oven_kitchen", "s6_bunting_pastry_terrace", "s8_twilight_cobble_lane_home"],
        ["s1_bakery_square", "s4_waterwheel_mill_bridge", "s5_berry_trellis_pantry_door", "s7_village_green_gazebo", "s8_twilight_cobble_lane_home"],
        ["s4_waterwheel_mill_bridge", "s2_fountain_stepping_stones", "s5_berry_trellis_pantry_door", "s6_bunting_pastry_terrace", "s8_twilight_cobble_lane_home"]
      ]
    },
    castle: {
      scenes: [
        ["s1_clocktower_courtyard", "friendly clocktower yard lit by warm lanterns (hook)"],
        ["s2_brass_gear_stepping_hall", "five golden gear stepping tiles across a starry floor (obstacle)"],
        ["s3_spiral_library_stairs", "curvy wooden library stairs lined with storybooks (obstacle)"],
        ["s4_astronomical_clock_door", "big wooden clock with golden gears and a tiny star door (mystery)"],
        ["s5_stained_glass_cloister", "sunny hall with colorful sun, moon, and star glass windows (hook/mystery)"],
        ["s6_rooftop_chime_belfry", "open tower balcony hung with golden bell chimes (climax)"],
        ["s7_sundial_sky_garden", "rooftop flower garden around a sunny stone table (climax)"],
        ["s8_twilight_stone_bridge_home", "sunset lantern stone bridge leading back to the cozy cottage home (conclusion_home)"]
      ],
      routes: [
        ["s1_clocktower_courtyard", "s2_brass_gear_stepping_hall", "s4_astronomical_clock_door", "s6_rooftop_chime_belfry", "s8_twilight_stone_bridge_home"],
        ["s5_stained_glass_cloister", "s3_spiral_library_stairs", "s4_astronomical_clock_door", "s7_sundial_sky_garden", "s8_twilight_stone_bridge_home"],
        ["s1_clocktower_courtyard", "s3_spiral_library_stairs", "s5_stained_glass_cloister", "s6_rooftop_chime_belfry", "s8_twilight_stone_bridge_home"]
      ]
    },
    skatepark: {
      scenes: [
        ["s1_cedar_skate_bowl", "sunny wooden skatepark bowl among tall pine trees (hook)"],
        ["s2_cedar_balance_rollers", "trail of fun log balance blocks and wooden rollers (obstacle)"],
        ["s3_pine_creek_plank_bridge", "wooden plank bridge over a clear pine creek (obstacle)"],
        ["s4_redwood_stump_door", "giant tree stump beside the ramp with a tiny wooden door (mystery)"],
        ["s5_stone_tunnel_cabinet", "stone park arch hiding a small wooden trail cubby (mystery)"],
        ["s6_mountain_overlook_deck", "high wooden lookout deck with flags and wind chimes (climax)"],
        ["s7_pine_bell_pavilion", "cozy log picnic shelter hung with shiny trail bells (hook/climax)"],
        ["s8_sunset_pine_boardwalk_home", "sunset lantern boardwalk through the pines back to cozy cabins home (conclusion_home)"]
      ],
      routes: [
        ["s1_cedar_skate_bowl", "s2_cedar_balance_rollers", "s4_redwood_stump_door", "s6_mountain_overlook_deck", "s8_sunset_pine_boardwalk_home"],
        ["s7_pine_bell_pavilion", "s3_pine_creek_plank_bridge", "s5_stone_tunnel_cabinet", "s6_mountain_overlook_deck", "s8_sunset_pine_boardwalk_home"],
        ["s1_cedar_skate_bowl", "s3_pine_creek_plank_bridge", "s4_redwood_stump_door", "s7_pine_bell_pavilion", "s8_sunset_pine_boardwalk_home"]
      ]
    }
  };

  const wKey = WORLD_SCENES_8X8_SERVER[rawWorldId] ? rawWorldId : "forest";
  const wPack = WORLD_SCENES_8X8_SERVER[wKey];
  const validIds = wPack.scenes.map(s => s[0]);
  const validSet = new Set(validIds);
  const activeRoute5 = wPack.routes[routeIdx % wPack.routes.length];
  const worldMenu = wPack.scenes.map(s => `'${s[0]}' (${s[1]})`).join(", ");

  const kidFriendlyVocabRule =
    `KID-FRIENDLY LANGUAGE RULE (CRITICAL): Use warm, simple, everyday words a child loves hearing out loud. ` +
    `NEVER use stiff adult or architectural words (BANNED words: rotunda, conservatory, biodome, cloister, belfry, astronomical, constellation capsule, iridescent, reverberated, carry-stepping, fluted, hexagonal, basalt, pontoon, alcove). ` +
    (!skRaw ? "" : (skHasGivenName
      ? `Introduce the sidekick once as "${skCustomRaw}, ${skSpeciesPhrase}," and refer to them by their given name "${skCustomRaw}". `
      : `CRITICAL SIDEKICK NAMING RULE: The sidekick has NO proper name — ALWAYS refer to them in lowercase with "the" (e.g. "${skSpeciesPhrase}" or "the ${skRaw.toLowerCase()}"), and NEVER write capitalized "${skRaw}" without "the" as if "${skRaw}" were their name! `));

  function dedupeServerScenes(items, targetCount) {
    const homeId = validIds[validIds.length - 1];
    const fallback = activeRoute5.slice(0, 4);
    if (targetCount > 5) {
      for (const id of validIds) {
        if (id !== homeId && !fallback.includes(id) && (fallback.length + 1) < targetCount) {
          fallback.push(id);
        }
      }
    }
    fallback.push(homeId);
    const used = new Set();
    return items.slice(0, targetCount).map((it, idx) => {
      const obj = Object.assign({}, it || {});
      let cand = String(obj.sceneSubId || "").trim();
      if (!validSet.has(cand) || used.has(cand)) {
        cand = (!used.has(fallback[idx]) && fallback[idx])
          || fallback.find(x => !used.has(x))
          || validIds.find(x => !used.has(x))
          || validIds[0];
      }
      used.add(cand);
      obj.sceneSubId = cand;
      return obj;
    });
  }

  if (fmt.startsWith("comic")) {
    const n = fmt === "comic8" ? 8 : 6;
    const comicBubbleRule = readingLevel === "young_learners"
      ? "Keep each panel's spoken dialogue VERY SHORT: 4-8 simple everyday words for ages 3-5 (no 'Name:' prefix)."
      : (readingLevel === "ready_readers"
          ? "Keep each panel's spoken dialogue lively and kid-friendly: 9-14 words for ages 7-9 (no 'Name:' prefix)."
          : "Keep each panel's spoken dialogue short and punchy: 6-11 simple kid-friendly words for ages 5-7 (no 'Name:' prefix).");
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
              beatIdx: { type: "INTEGER" },
              sceneSubId: { type: "STRING" },
              heroPose: { type: "STRING" },
              heroExpr: { type: "STRING" },
              sidekickPose: { type: "STRING" },
              climaxFx: { type: "STRING" }
            },
            required: ["speakerRole", "dialogue", "beatIdx", "sceneSubId", "heroPose", "heroExpr", "sidekickPose", "climaxFx"]
          }
        }
      },
      required: ["title", "panels"]
    };
    const j = await callGeminiJson(
      env,
      `You are a children's comic author & art director creating a ${n}-panel comic in ${world} starring ${k1}${k2 ? ", " + k2 : ""}${sk ? ", " + sk : ""}, and ${orbName}. ` +
      `Available 8 painted scenes in THIS world ONLY: ${worldMenu}. ` +
      `CRITICAL NON-REPEATING SCENE RULE: Every single panel MUST choose a DIFFERENT sceneSubId from [${validIds.join(", ")}] (NEVER repeat a sceneSubId twice, and end the final panel at '${validIds[validIds.length - 1]}'!). Suggested fresh route anchor for this story: [${activeRoute5.join(" -> ")}]. ` +
      `Give the comic a real cause-and-effect plot: 1) Hook/sound/clue (beatIdx 0), 2) Fun obstacle crossing on the way (beatIdx 1), 3) Finding & unlocking the hidden mystery door/hatch/cupboard (beatIdx 2), 4) Big magical payoff bursting out (beatIdx 3, set climaxFx to 'butterflies_pixie_dust', 'starlight_chimes', or 'rainbow_bubbles'), and 5) Warm conclusion enjoying it before heading home (beatIdx 4, climaxFx 'twilight_fireflies'). ` +
      `Allowed heroPose: wave, point, sprint, jump, crouch, hold_clue, hero_hips, shrug, sneak, sit_cross, cover_gasp, victory_dance. ` +
      `Allowed heroExpr: happy_smile, big_laugh, curious_wonder, big_gasp, determined, silly_grin, proud_beam, cheering, calm_cozy. ` +
      `Allowed sidekickPose: perk_alert, leap_joy, play_bow_sniff, cheer_wonder, curl_cozy. ` +
      kidFriendlyVocabRule + comicBubbleRule,
      [{ text: `Create a complete ${n}-panel comic (${readingLevel}, Variant #${routeIdx + 1}) with ${n} distinct non-repeating scenes, a magical payoff, and going-home conclusion in ${world}.` }],
      0.65,
      comicSchema,
      { fast: true }
    );
    if (j && Array.isArray(j.panels) && j.panels.length >= n) {
      const cleanedPanels = dedupeServerScenes(j.panels, n).map((pan) => Object.assign({}, pan, {
        dialogue: kdScrubAll34ArtMediums(pan.dialogue || ""),
        caption: pan.caption ? kdScrubAll34ArtMediums(pan.caption) : pan.caption
      }));
      return jsonResponse({ ok: true, title: kdScrubAll34ArtMediums(j.title || ""), routeIdx, readingLevel, panels: cleanedPanels });
    }
  } else {
    const wantFreeRhyme = (body.writingStyle === "rhyming");
    const freeStorySchema = {
      type: "OBJECT",
      properties: {
        title: { type: "STRING" },
        pages: { type: "ARRAY", items: { type: "STRING" } },
        pageDirections: {
          type: "ARRAY",
          items: {
            type: "OBJECT",
            properties: {
              beatIdx: { type: "INTEGER" },
              beatRole: { type: "STRING" },
              sceneSubId: { type: "STRING" },
              heroPose: { type: "STRING" },
              heroExpr: { type: "STRING" },
              handProp: { type: "STRING" },
              sidekickPose: { type: "STRING" },
              climaxFx: { type: "STRING" }
            },
            required: ["beatIdx", "beatRole", "sceneSubId", "heroPose", "heroExpr", "handProp", "sidekickPose", "climaxFx"]
          }
        }
      },
      required: ["title", "pages", "pageDirections"]
    };

    let writingFormatRule = "";
    if (readingLevel === "young_learners") {
      writingFormatRule = wantFreeRhyme
        ? `READING LEVEL: YOUNG LEARNERS (Ages 3-5). Write each of the 5 pages as ONE super-short 2-line rhyming couplet (STRICTLY 10-16 simple 1-to-2-syllable words per page total, 5-8 words per line, playful kid sounds, easy sight words).`
        : `READING LEVEL: YOUNG LEARNERS (Ages 3-5). Write each of the 5 pages as 1-2 super-short, simple sentences (STRICTLY 10-16 easy everyday words per page! Playful sounds like "Ding-dong!", "Hop, hop!", "Whoosh!", zero long sentences, NO rhyming couplets).`;
    } else if (readingLevel === "ready_readers") {
      writingFormatRule = wantFreeRhyme
        ? `READING LEVEL: READY READERS (Ages 7-9). Write each of the 5 pages as ONE lively 4-line rhyming stanza (STRICTLY 26-36 clear, kid-friendly words per page, natural rhythm).`
        : `READING LEVEL: READY READERS (Ages 7-9). Write each of the 5 pages as 3-4 clear, engaging kid-friendly sentences (STRICTLY 32-45 words per page, fun dialogue and action, strictly NO rhyming couplets).`;
    } else {
      writingFormatRule = wantFreeRhyme
        ? `READING LEVEL: YOUNG READERS (Ages 5-7). Write each of the 5 pages as ONE short, punchy 4-line rhyming stanza of 4-6 words per line (STRICTLY 18-24 simple words per page total so every line fits on a phone screen with zero scrolling! AABB or ABCB rhyme).`
        : `READING LEVEL: YOUNG READERS (Ages 5-7). Write each of the 5 pages as 2 short, friendly sentences (STRICTLY 18-26 simple kid-friendly words per page so a young child can read every page at a glance without scrolling! Strictly NO rhyming couplets).`;
    }

    const freeIntroLaw = sk
      ? `MANDATORY PAGE-1 COMPANION INTRODUCTION RULE: Right in Sentence 1 of Page 1, clearly introduce ${skHasGivenName ? skCustomRaw : ("their loyal pet " + skRaw.toLowerCase())} AND floating friend ${orbName} in relation to ${k1} BEFORE referring to "${skSpeciesPhrase}" in action or dialogue — NEVER write bare "${skSpeciesPhrase}" on Page 1 before introducing who they are! `
      : `MANDATORY PAGE-1 INTRODUCTION RULE: Right in Sentence 1 of Page 1, introduce ${orbName} as ${k1}'s cheerful floating friend before referring to ${orbName} in action! `;
    const freeSys =
      `You are a beloved children's picture-book author writing a COMPLETE, kid-friendly 5-page storybook set in ${world} starring ${k1}${k2 ? " and " + k2 : ""}${sk ? " with " + sk : ""} and floating helper orb ${orbName}. ` +
      freeIntroLaw +
      `ZERO ART-STYLE WORDS: NEVER mention any art medium or craft material (${KD_ALL_34_MEDIUM_BAN_LIST}) in the title or story words! ` +
      `Available 8 painted scenes in THIS world ONLY: ${worldMenu}. ` +
      `CRITICAL NON-REPEATING 5-SCENE ROUTE FOR THIS BOOK (Variant #${routeIdx + 1}): Follow this 5-scene route [${activeRoute5.join(" -> ")}] (or 5 other 100% DISTINCT sceneSubIds from [${validIds.join(", ")}] — NEVER repeat the same sceneSubId on two pages, NEVER cross into another world, and match every page's simple words directly to that page's painted scene!). ` +
      `MANDATORY 5-PAGE CAUSE-AND-EFFECT PLOT ARC: ` +
      `Page 1 (beatIdx 0, beatRole '1_hook', sceneSubId '${activeRoute5[0]}'): Hear a sweet bell/chime or spot a fun clue that starts the adventure. ` +
      `Page 2 (beatIdx 1, beatRole '2_obstacle', sceneSubId '${activeRoute5[1]}'): Hop, jump, or cross that scene's stepping stones, pads, or bridge on the way. ` +
      `Page 3 (beatIdx 2, beatRole '3_discovery', sceneSubId '${activeRoute5[2]}'): Find the tiny hidden door, hatch, or cupboard and spot the shiny key/box with ${sk || orbName} (set climaxFx to 'brass_key_clue'). ` +
      `Page 4 (beatIdx 3, beatRole '4_climax_payoff', sceneSubId '${activeRoute5[3]}'): Open the little box so magic bursts out — pick one climaxFx matching your words from ['butterflies_pixie_dust' (bright butterflies & golden sparkles!), 'starlight_chimes' (floating gold music notes & sparkles), 'rainbow_bubbles' (shiny rainbow bubbles)]. ` +
      `Page 5 (beatIdx 4, beatRole '5_conclusion_home', sceneSubId '${activeRoute5[4]}'): Smile and enjoy the magic together until suppertime/bedtime, when ${orbName} lights the path home in '${activeRoute5[4]}' (set climaxFx to 'twilight_fireflies'). ` +
      `For each page's pageDirections, pick matching poses: heroPose in [wave, point, sprint, jump, crouch, hold_clue, hero_hips, shrug, sneak, sit_cross, cover_gasp, victory_dance], heroExpr in [happy_smile, big_laugh, curious_wonder, big_gasp, determined, silly_grin, proud_beam, cheering, calm_cozy], handProp in [none, magnifying_glass, flashlight, map, lantern, brass_key], sidekickPose in [perk_alert, leap_joy, play_bow_sniff, cheer_wonder, curl_cozy]. ` +
      kidFriendlyVocabRule + writingFormatRule;
    const j = await callGeminiJson(
      env,
      freeSys,
      [{ text: `Write a fresh, short, kid-friendly 5-page ${wantFreeRhyme ? "rhyming" : "picture-book"} story (${readingLevel}, Route Variant #${routeIdx + 1}) in ${world} using [${activeRoute5.join(", ")}]. Keep the Title short and kid-friendly (3-6 simple words)!` }],
      0.62,
      freeStorySchema,
      { fast: true }
    );
    if (j && Array.isArray(j.pages) && j.pages.length >= 5) {
      const dirs5 = Array.isArray(j.pageDirections) && j.pageDirections.length >= 5
        ? dedupeServerScenes(j.pageDirections, 5)
        : activeRoute5.map((sid, idx) => ({ beatIdx: idx, sceneSubId: sid }));
      const cleanFreePages = j.pages.slice(0, 5).map((pg) => kdScrubAll34ArtMediums(pg));
      if (skRaw && !skHasGivenName) {
        const bareFreeSp = skSpeciesPhrase.replace(/^the\s+(?:little\s+|baby\s+|fluffy\s+|golden\s+|cuddly\s+|playful\s+|green\s+|space\s+|skater\s+)?/i, "").trim() || skRaw.toLowerCase();
        cleanFreePages[0] = kdEnsurePage1CompanionIntro(cleanFreePages[0], k1, orbName, { hasCompanion: true, hasProperName: false, bareSpecies: bareFreeSp }, undefined);
      }
      return jsonResponse({
        ok: true,
        title: kdScrubAll34ArtMediums(j.title || ""),
        routeIdx,
        readingLevel,
        isVerse: wantFreeRhyme,
        pages: cleanFreePages,
        pageDirections: dirs5
      });
    }
  }
  return jsonResponse({ ok: true, cappedFallback: true });
}

const KNOWN_VAULT_KEYWORDS = /\b(boy|girl|kid|friend|puppy|dog|cat|kitty|bunny|rabbit|fox|owl|turtle|dolphin|dino|dinosaur|dragon|robot|unicorn|parrot|koala|panda|treehouse|jungle|coral|reef|ocean|space|planet|rocket|castle|forest|meadow|volcano|island)\b/i;

async function handleOptionCTurn(request, env) {
  const body = await request.json().catch(() => ({}));
  const ownerEmail = await resolveVerifiedEmail(request, body, env);
  const kidName = safeChildDisplayName(body.kidName, "Explorer");
  const orbName = safeCompanionOrbName(body.orbName);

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

const CORE_ART_BIN_INDEX = {"core-art/dd-00.webp":[0,21688],"core-art/dd-01.webp":[21688,20918],"core-art/dd-02.webp":[42606,19128],"core-art/dd-03.webp":[61734,20168],"core-art/dd-04.webp":[81902,21982],"core-art/dd-05.webp":[103884,15108],"core-art/dd-06.webp":[118992,19266],"core-art/dd-07.webp":[138258,7006],"core-art/dd-08.webp":[145264,15952],"core-art/dd-09.webp":[161216,51592],"core-art/dd-10.webp":[212808,68884],"core-art/dd-11.webp":[281692,76194],"core-art/dd-12.webp":[357886,74982],"core-art/dd-13.webp":[432868,61932],"core-art/dd-14.webp":[494800,60896],"core-art/dd-15.webp":[555696,30878],"core-art/dd-16.webp":[586574,15284],"core-art/dd-17.webp":[601858,20602],"core-art/dd-18.webp":[622460,17600],"core-art/dd-19.webp":[640060,40962],"core-art/dd-20.webp":[681022,54304],"core-art/dd-21.webp":[735326,51426],"core-art/dd-22.webp":[786752,45308],"core-art/dd-23.webp":[832060,54004],"core-art/dd-24.webp":[886064,58438],"core-art/dd-25.webp":[944502,55034],"core-art/dd-26.webp":[999536,48934],"core-art/dd-27.webp":[1048470,57532],"core-art/dd-28.webp":[1106002,46534],"core-art/dd-29.webp":[1152536,44886],"core-art/dd-30.webp":[1197422,48444],"core-art/dd-31.webp":[1245866,46102],"core-art/dd-32.webp":[1291968,48950],"core-art/dd-33.webp":[1340918,46186],"core-art/dd-34.webp":[1387104,44912],"core-art/dd-35.webp":[1432016,38224],"core-art/dd-36.webp":[1470240,44418],"core-art/dd-37.webp":[1514658,44910],"core-art/dd-38.webp":[1559568,35300],"core-art/dd-39.webp":[1594868,56702],"core-art/dd-40.webp":[1651570,53856],"core-art/dd-41.webp":[1705426,39410],"core-art/dd-42.webp":[1744836,34976],"core-art/dd-43.webp":[1779812,65694],"core-art/dd-44.webp":[1845506,41672],"core-art/dd-45.webp":[1887178,48018],"core-art/dd-46.webp":[1935196,43624],"core-art/dd-47.webp":[1978820,36872],"core-art/dd-48.webp":[2015692,42162],"core-art/dd-49.webp":[2057854,56452],"core-art/dd-50.webp":[2114306,55830],"core-art/dd-51.webp":[2170136,42154],"core-art/dd-52.webp":[2212290,16804],"core-art/dd-53.webp":[2229094,29812],"core-art/dd-54.webp":[2258906,27188],"core-art/dd-55.webp":[2286094,28920],"core-art/dd-56.webp":[2315014,33182],"core-art/dd-57.webp":[2348196,42732],"core-art/fv-scene-bakery-s2_fountain_stepping_stones.webp":[2390928,80926],"core-art/fv-scene-bakery-s3_brick_oven_kitchen.webp":[2471854,67210],"core-art/fv-scene-bakery-s4_waterwheel_mill_bridge.webp":[2539064,75368],"core-art/fv-scene-bakery-s5_berry_trellis_pantry_door.webp":[2614432,98944],"core-art/fv-scene-bakery-s6_bunting_pastry_terrace.webp":[2713376,78158],"core-art/fv-scene-bakery-s7_village_green_gazebo.webp":[2791534,73490],"core-art/fv-scene-bakery-s8_twilight_cobble_lane_home.webp":[2865024,68322],"core-art/fv-scene-castle-s2_brass_gear_stepping_hall.webp":[2933346,72676],"core-art/fv-scene-castle-s3_spiral_library_stairs.webp":[3006022,69210],"core-art/fv-scene-castle-s4_astronomical_clock_door.webp":[3075232,65734],"core-art/fv-scene-castle-s5_stained_glass_cloister.webp":[3140966,62560],"core-art/fv-scene-castle-s6_rooftop_chime_belfry.webp":[3203526,62448],"core-art/fv-scene-castle-s7_sundial_sky_garden.webp":[3265974,73290],"core-art/fv-scene-castle-s8_twilight_stone_bridge_home.webp":[3339264,66784],"core-art/fv-scene-forest-s2_creek_stones.webp":[3406048,83930],"core-art/fv-scene-forest-s3_fairy_door_oak.webp":[3489978,85414],"core-art/fv-scene-forest-s4_twilight_glade.webp":[3575392,80570],"core-art/fv-scene-forest-s5_mushroom_ring.webp":[3655962,90152],"core-art/fv-scene-forest-s6_fallen_log_bridge.webp":[3746114,89944],"core-art/fv-scene-forest-s7_waterfall_grotto.webp":[3836058,91398],"core-art/fv-scene-forest-s8_sunset_gate_home.webp":[3927456,84108],"core-art/fv-scene-ocean-s2_coral_stepping_stones.webp":[4011564,54622],"core-art/fv-scene-ocean-s3_seaside_spyglass_pier.webp":[4066186,45602],"core-art/fv-scene-ocean-s4_seashell_grotto_door.webp":[4111788,57042],"core-art/fv-scene-ocean-s5_beached_sailboat_cabin.webp":[4168830,52180],"core-art/fv-scene-ocean-s6_floating_pontoon_bridge.webp":[4221010,56174],"core-art/fv-scene-ocean-s7_giant_clam_terrace.webp":[4277184,47032],"core-art/fv-scene-ocean-s8_sunset_lighthouse_home.webp":[4324216,57994],"core-art/fv-scene-skatepark-s2_cedar_balance_rollers.webp":[4382210,79138],"core-art/fv-scene-skatepark-s3_pine_creek_plank_bridge.webp":[4461348,92836],"core-art/fv-scene-skatepark-s4_redwood_stump_door.webp":[4554184,83564],"core-art/fv-scene-skatepark-s5_stone_tunnel_cabinet.webp":[4637748,86956],"core-art/fv-scene-skatepark-s6_mountain_overlook_deck.webp":[4724704,61364],"core-art/fv-scene-skatepark-s7_pine_bell_pavilion.webp":[4786068,82278],"core-art/fv-scene-skatepark-s8_sunset_pine_boardwalk_home.webp":[4868346,82916],"core-art/fv-scene-space-s2_crater_bounce_pads.webp":[4951262,53370],"core-art/fv-scene-space-s3_retro_rocket_pad.webp":[5004632,57210],"core-art/fv-scene-space-s4_planetarium_rotunda.webp":[5061842,65104],"core-art/fv-scene-space-s5_moon_garden_biodome.webp":[5126946,90246],"core-art/fv-scene-space-s6_moonstone_vault_tunnel.webp":[5217192,71224],"core-art/fv-scene-space-s7_starlight_pedestal_deck.webp":[5288416,73212],"core-art/fv-scene-space-s8_lantern_glass_walkway_home.webp":[5361628,73084],"core-art/fv-scene-treehouse-s2_rope_bridge.webp":[5434712,82374],"core-art/fv-scene-treehouse-s3_spiral_stairs.webp":[5517086,88522],"core-art/fv-scene-treehouse-s4_compass_hatch_deck.webp":[5605608,82890],"core-art/fv-scene-treehouse-s5_brook_stepping_boulders.webp":[5688498,87932],"core-art/fv-scene-treehouse-s6_hollow_banyan_library.webp":[5776430,74968],"core-art/fv-scene-treehouse-s7_canopy_chime_lookout.webp":[5851398,65234],"core-art/fv-scene-treehouse-s8_twilight_boardwalk_home.webp":[5916632,85486],"core-art/fv-scene-volcano-s2_basalt_stepping_stones.webp":[6002118,76270],"core-art/fv-scene-volcano-s3_bamboo_canyon_bridge.webp":[6078388,83776],"core-art/fv-scene-volcano-s4_carved_stone_alcove.webp":[6162164,83408],"core-art/fv-scene-volcano-s5_crystal_waterfall_grotto.webp":[6245572,80432],"core-art/fv-scene-volcano-s6_rainbow_mist_pools.webp":[6326004,59012],"core-art/fv-scene-volcano-s7_palm_ridge_overlook.webp":[6385016,75504],"core-art/fv-scene-volcano-s8_sunset_bay_trail_home.webp":[6460520,60482],"core-art/fv-world-bakery.webp":[6521002,63638],"core-art/fv-world-castle.webp":[6584640,65274],"core-art/fv-world-forest.webp":[6649914,74380],"core-art/fv-world-ocean.webp":[6724294,48574],"core-art/fv-world-skatepark.webp":[6772868,57402],"core-art/fv-world-space.webp":[6830270,49610],"core-art/fv-world-treehouse.webp":[6879880,79156],"core-art/fv-world-volcano.webp":[6959036,59014],"core-art/math-addsubLand.webp":[7018050,45568],"core-art/math-addsubPort.webp":[7063618,52022],"core-art/math-muldivLand.webp":[7115640,38570],"core-art/math-muldivPort.webp":[7154210,47904],"core-art/math-soundsLand.webp":[7202114,83256],"core-art/math-soundsPort.webp":[7285370,67778],"core-art/math-workshopLand.webp":[7353148,38278],"core-art/math-workshopPort.webp":[7391426,45862],"core-art/style-anime_cel.webp":[7437288,25804],"core-art/style-anime_kodomo.webp":[7463092,15800],"core-art/style-anime_storybook.webp":[7478892,25804],"core-art/style-clay_3d.webp":[7504696,19640],"core-art/style-colored_pencil.webp":[7524336,23022],"core-art/style-comic_ink.webp":[7547358,38862],"core-art/style-free_cutout.webp":[7586220,8416],"core-art/style-manga_bw.webp":[7594636,38712],"core-art/style-manga_color.webp":[7633348,38862],"core-art/style-storybook.webp":[7672210,24066],"core-art/style-style_01.webp":[7696276,24066],"core-art/style-style_02.webp":[7720342,15800],"core-art/style-style_03.webp":[7736142,23032],"core-art/style-style_04.webp":[7759174,12312],"core-art/style-style_05.webp":[7771486,25406],"core-art/style-style_06.webp":[7796892,19640],"core-art/style-style_07.webp":[7816532,23744],"core-art/style-style_08.webp":[7840276,16246],"core-art/style-style_09.webp":[7856522,21308],"core-art/style-style_10.webp":[7877830,23022],"core-art/style-style_12.webp":[7900852,25804],"core-art/style-style_13.webp":[7926656,38712],"core-art/style-style_14.webp":[7965368,24550],"core-art/style-style_15.webp":[7989918,38862],"core-art/style-style_16.webp":[8028780,22042],"core-art/style-style_17.webp":[8050822,35896],"core-art/style-style_18.webp":[8086718,38496],"core-art/style-style_19.webp":[8125214,38074],"core-art/style-style_20.webp":[8163288,20726],"core-art/style-watercolor.webp":[8184014,24066],"core-art/blue-acre-blight-01.webp":[8208080,133998],"core-art/blue-acre-blight-02.webp":[8342078,143402],"core-art/blue-acre-blight-cover.webp":[8485480,26362],"core-art/brittle-bamboo-01.webp":[8511842,114446],"core-art/brittle-bamboo-02.webp":[8626288,128206],"core-art/brittle-bamboo-03.webp":[8754494,126602],"core-art/brittle-bamboo-cover.webp":[8881096,24796],"core-art/drowning-taro-patch-01.webp":[8905892,122348],"core-art/drowning-taro-patch-02.webp":[9028240,115582],"core-art/drowning-taro-patch-03.webp":[9143822,132592],"core-art/drowning-taro-patch-cover.webp":[9276414,25418],"core-art/great-sprayer-showdown-01.webp":[9301832,134658],"core-art/great-sprayer-showdown-02.webp":[9436490,126854],"core-art/great-sprayer-showdown-03.webp":[9563344,119148],"core-art/great-sprayer-showdown-04.webp":[9682492,115944],"core-art/great-sprayer-showdown-05.webp":[9798436,138314],"core-art/great-sprayer-showdown-06.webp":[9936750,139698],"core-art/great-sprayer-showdown-07.webp":[10076448,132992],"core-art/great-sprayer-showdown-cover.webp":[10209440,25394],"core-art/great-tiller-tussle-01.webp":[10234834,111866],"core-art/great-tiller-tussle-02.webp":[10346700,106944],"core-art/great-tiller-tussle-03.webp":[10453644,87836],"core-art/great-tiller-tussle-04.webp":[10541480,95814],"core-art/great-tiller-tussle-05.webp":[10637294,124716],"core-art/great-tiller-tussle-06.webp":[10762010,111874],"core-art/great-tiller-tussle-07.webp":[10873884,110378],"core-art/great-tiller-tussle-cover.webp":[10984262,23920],"core-art/leaf-rolling-thrips-01.webp":[11008182,107192],"core-art/leaf-rolling-thrips-02.webp":[11115374,131868],"core-art/leaf-rolling-thrips-03.webp":[11247242,103376],"core-art/leaf-rolling-thrips-cover.webp":[11350618,23734],"core-art/living-soil-seed-01.webp":[11374352,130984],"core-art/living-soil-seed-02.webp":[11505336,109474],"core-art/living-soil-seed-03.webp":[11614810,127644],"core-art/living-soil-seed-cover.webp":[11742454,23578],"core-art/sleepy-strawberries-01.webp":[11766032,127996],"core-art/sleepy-strawberries-02.webp":[11894028,87134],"core-art/sleepy-strawberries-03.webp":[11981162,102736],"core-art/sleepy-strawberries-04.webp":[12083898,113012],"core-art/sleepy-strawberries-cover.webp":[12196910,25472],"core-art/standstill-squash-01.webp":[12222382,90624],"core-art/standstill-squash-02.webp":[12313006,106742],"core-art/standstill-squash-03.webp":[12419748,114340],"core-art/standstill-squash-04.webp":[12534088,116072],"core-art/standstill-squash-cover.webp":[12650160,24870],"core-art/star-shaped-sickness-01.webp":[12675030,136890],"core-art/star-shaped-sickness-02.webp":[12811920,104768],"core-art/star-shaped-sickness-03.webp":[12916688,130700],"core-art/star-shaped-sickness-cover.webp":[13047388,26302]};

function inferR2MediaContentType(key, metaCt) {
  if (metaCt) return metaCt;
  const lk = String(key || "").toLowerCase();
  if (lk.endsWith(".webp")) return "image/webp";
  if (lk.endsWith(".jpg") || lk.endsWith(".jpeg")) return "image/jpeg";
  if (lk.endsWith(".mp3")) return "audio/mpeg";
  if (lk.endsWith(".wav")) return "audio/wav";
  if (lk.endsWith(".svg")) return "image/svg+xml";
  return "image/png";
}

async function loadCoreArtBinArrayBuffer(request, env) {
  if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
    try {
      const assetUrl = new URL("/core-art.bin", request.url);
      const aRes = await env.ASSETS.fetch(new Request(assetUrl.toString(), { method: "GET" }));
      if (aRes && aRes.ok) return await aRes.arrayBuffer();
    } catch (_ae) {}
  }
  try {
    const ghRes = await fetch("https://raw.githubusercontent.com/Drdirtjosh/kidsDesk/main/core-art.bin", {
      cf: { cacheTtl: 86400, cacheEverything: true }
    });
    if (ghRes && ghRes.ok) return await ghRes.arrayBuffer();
  } catch (_ge) {}
  return null;
}

async function handleSeedCoreArtR2(request, env) {
  const r2 = getR2(env);
  const allKeys = Object.keys(CORE_ART_BIN_INDEX);
  if (!r2) {
    return jsonResponse({ ok: true, r2Bound: false, seeded: 0, remaining: allKeys.length });
  }
  const missing = [];
  for (let i = 0; i < allKeys.length; i++) {
    const k = allKeys[i];
    try {
      const headHit = typeof r2.head === "function" ? await r2.head(k) : await r2.get(k);
      if (!headHit) missing.push(k);
    } catch (_he) {
      missing.push(k);
    }
    if (missing.length >= 32) {
      const restEstimate = Math.max(0, allKeys.length - (i + 1));
      const fullBuf = await loadCoreArtBinArrayBuffer(request, env);
      if (!fullBuf) return jsonResponse({ ok: false, r2Bound: true, error: "core-art.bin unavailable" }, 500);
      let wrote = 0;
      for (const mk of missing) {
        const [off, len] = CORE_ART_BIN_INDEX[mk];
        const slice = new Uint8Array(fullBuf, off, len);
        await r2.put(mk, slice, { httpMetadata: { contentType: "image/webp" } });
        wrote++;
      }
      return jsonResponse({ ok: true, r2Bound: true, seeded: wrote, remaining: restEstimate });
    }
  }
  if (!missing.length) {
    return jsonResponse({ ok: true, r2Bound: true, seeded: 0, remaining: 0 });
  }
  const fullBuf = await loadCoreArtBinArrayBuffer(request, env);
  if (!fullBuf) return jsonResponse({ ok: false, r2Bound: true, error: "core-art.bin unavailable" }, 500);
  let wrote = 0;
  for (const mk of missing) {
    const [off, len] = CORE_ART_BIN_INDEX[mk];
    const slice = new Uint8Array(fullBuf, off, len);
    await r2.put(mk, slice, { httpMetadata: { contentType: "image/webp" } });
    wrote++;
  }
  return jsonResponse({ ok: true, r2Bound: true, seeded: wrote, remaining: 0 });
}

async function handleR2MediaGet(request, env, ctx) {
  const url = new URL(request.url);
  const rawKey = url.pathname.replace(/^\/api\/kids\/r2-media\//, "");
  let key = rawKey;
  try { key = decodeURIComponent(rawKey); } catch (_de) {}
  if (!key) return new Response("Missing key", { status: 400, headers: corsHeaders() });

  const edgeCache = (typeof caches !== "undefined" && caches && caches.default) ? caches.default : null;
  const cacheReq = new Request(url.origin + "/api/kids/r2-media/" + key, { method: "GET" });
  if (edgeCache) {
    try {
      const cachedRes = await edgeCache.match(cacheReq);
      if (cachedRes) return cachedRes;
    } catch (_ce) {}
  }

  const r2 = getR2(env);
  if (r2) {
    try {
      const obj = await r2.get(key);
      if (obj && obj.body) {
        const ct = inferR2MediaContentType(key, obj.httpMetadata && obj.httpMetadata.contentType);
        const res = new Response(obj.body, {
          status: 200,
          headers: corsHeaders({
            "Content-Type": ct,
            "Cache-Control": "public, max-age=31536000, immutable"
          })
        });
        if (edgeCache && ctx && typeof ctx.waitUntil === "function") {
          ctx.waitUntil(edgeCache.put(cacheReq, res.clone()).catch(() => {}));
        }
        return res;
      }
    } catch (_re) {}
  }

  // Self-healing R2 core-art slice fallback (serves in 0-downtime & populates R2 automatically!)
  const binSpec = CORE_ART_BIN_INDEX[key];
  if (binSpec) {
    const [off, len] = binSpec;
    const fullBuf = await loadCoreArtBinArrayBuffer(request, env);
    if (fullBuf && off + len <= fullBuf.byteLength) {
      const slice = new Uint8Array(fullBuf, off, len);
      if (r2 && ctx && typeof ctx.waitUntil === "function") {
        ctx.waitUntil(
          r2.put(key, slice, { httpMetadata: { contentType: "image/webp" } }).catch(() => {})
        );
      }
      const res = new Response(slice, {
        status: 200,
        headers: corsHeaders({
          "Content-Type": "image/webp",
          "Cache-Control": "public, max-age=31536000, immutable"
        })
      });
      if (edgeCache && ctx && typeof ctx.waitUntil === "function") {
        ctx.waitUntil(edgeCache.put(cacheReq, res.clone()).catch(() => {}));
      }
      return res;
    }
  }

  return new Response("Not Found", { status: 404, headers: corsHeaders() });
}


async function handleKidsSpeechToText(request, env) {
  const body = await request.json().catch(() => ({}));
  let audioB64 = String(body.audioBase64 || "").trim();
  const commaIdx = audioB64.indexOf(",");
  if (commaIdx !== -1 && audioB64.slice(0, commaIdx).includes("base64")) {
    audioB64 = audioB64.slice(commaIdx + 1).trim();
  }
  if (!audioB64 || audioB64.length < 32) {
    return jsonResponse({ ok: false, transcript: "", error: "Empty audio clip." }, 400);
  }
  if (audioB64.length > 3_600_000) {
    return jsonResponse({ ok: false, transcript: "", error: "Audio clip too long." }, 413);
  }
  const cap = await checkAndIncrementRateCap(env, request, body, "kids_stt", 3600, "daily");
  if (!cap.allowed) {
    return jsonResponse({ ok: false, transcript: "", error: cap.reason || "Daily voice limit reached." }, 429);
  }

  let rawMime = String(body.mimeType || "audio/mp4").split(";")[0].trim().toLowerCase();
  if (!/^audio\/(mp4|m4a|mpeg|mp3|webm|wav|ogg|aac|x-m4a)$/.test(rawMime)) {
    rawMime = "audio/mp4";
  }
  if (rawMime === "audio/x-m4a" || rawMime === "audio/m4a") rawMime = "audio/mp4";

  const hint = String(body.hint || "").replace(/\s+/g, " ").trim().slice(0, 220);
  const hintClause = hint ? ` Optional topic context (NEVER replace a spoken question with a hint word): ${hint}.` : "";

  // Primary Low-Latency Edge Path: Cloudflare Workers AI Whisper-Large-v3-Turbo (~180-260ms on-edge!) if bound
  if (env && env.AI && typeof env.AI.run === "function") {
    try {
      const wRes = await env.AI.run("@cf/openai/whisper-large-v3-turbo", {
        audio: audioB64,
        language: "en",
        initial_prompt: hint ? hint.slice(0, 140) : undefined
      });
      if (wRes && typeof wRes.text === "string") {
        let wTx = wRes.text.trim();
        if (/^(?:thank you(?: for watching)?|thanks(?: for watching)?|subtitles by.*|bye(?:-bye)?|\[.*\]|\(.*\))$/i.test(wTx)) {
          wTx = "";
        }
        return jsonResponse({ ok: true, transcript: wTx, alternatives: wTx ? [wTx] : [] });
      }
    } catch (_fastWErr) {}
  }

  if (getGeminiKey(env)) {
    const j = await callGeminiJson(
      env,
      `You are a fast, high-accuracy speech-to-text transcriber for a child educational voice app.${hintClause} Transcribe ONLY the exact English words or numbers spoken—preserving full questions as well as short spoken numbers or words. If silence or room hiss, return "". Return JSON: { "transcript": "..." }`,
      [
        { text: "Transcribe the spoken words." },
        { inlineData: { mimeType: rawMime, data: audioB64 } }
      ],
      0.0,
      {
        type: "OBJECT",
        properties: {
          transcript: { type: "STRING" }
        },
        required: ["transcript"]
      },
      { fast: true, maxTokens: 72 }
    );
    let tx = String((j && j.transcript) || "").replace(/[*#_`~]/g, "").trim();
    if (/^(?:thank you(?: for watching)?|thanks(?: for watching)?|subtitles by.*|bye(?:-bye)?|\[.*\]|\(.*\))$/i.test(tx)) {
      tx = "";
    }
    if (j) {
      return jsonResponse({ ok: true, transcript: tx, alternatives: tx ? [tx] : [] });
    }
  }

  // Secondary fallback: Cloudflare Workers AI Whisper Turbo / Whisper if bound
  if (env && env.AI && typeof env.AI.run === "function") {
    const whisperModels = ["@cf/openai/whisper-large-v3-turbo", "@cf/openai/whisper"];
    for (let wi = 0; wi < whisperModels.length; wi++) {
      try {
        const mName = whisperModels[wi];
        const payload = mName.includes("turbo")
          ? { audio: audioB64, language: "en" }
          : (() => {
              const binStr = atob(audioB64);
              const bytes = new Uint8Array(binStr.length);
              for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
              return { audio: Array.from(bytes) };
            })();
        const wRes = await env.AI.run(mName, payload);
        let wTx = String((wRes && wRes.text) || "").trim();
        if (/^(?:thank you(?: for watching)?|thanks(?: for watching)?|subtitles by.*|bye(?:-bye)?|\[.*\]|\(.*\))$/i.test(wTx)) {
          wTx = "";
        }
        return jsonResponse({ ok: true, transcript: wTx, alternatives: wTx ? [wTx] : [] });
      } catch (_wErr) {}
    }
  }

  // Tertiary fallback: OpenAI Whisper API if OPENAI_API_KEY is bound
  const oaKey = getOpenAiKey(env);
  if (oaKey) {
    try {
      const binStr = atob(audioB64);
      const bytes = new Uint8Array(binStr.length);
      for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
      const ext = rawMime.includes("webm") ? "webm" : (rawMime.includes("ogg") ? "ogg" : (rawMime.includes("wav") ? "wav" : "m4a"));
      const fd = new FormData();
      fd.append("file", new Blob([bytes], { type: rawMime }), `speech.${ext}`);
      fd.append("model", "whisper-1");
      fd.append("language", "en");
      const oaRes = await fetch("https://api.openai.com/v1/audio/transcriptions", {
        method: "POST",
        headers: { Authorization: `Bearer ${oaKey}` },
        body: fd
      });
      if (oaRes.ok) {
        const oaJson = await oaRes.json().catch(() => null);
        const oaTx = String((oaJson && oaJson.text) || "").trim();
        return jsonResponse({ ok: true, transcript: oaTx, alternatives: oaTx ? [oaTx] : [] });
      }
    } catch (_oaSttErr) {}
  }

  return jsonResponse({ ok: false, transcript: "", error: "Speech transcription unavailable." }, 503);
}

// Abbreviation-safe sentence splitter & spoken answer capper (NEVER slices "Washington, D.C." into "Washington, D."!)
function splitSentencesAbbrevSafeServer(rawStr) {
  let s = String(rawStr || "").replace(/[*#_`~]/g, "").replace(/\s+/g, " ").trim();
  if (!s) return [];
  const DOT_TOK = "\uE000";
  // Protect multi-initial abbreviations (D.C., U.S., U.S.A., U.K., a.m., p.m.) & titles (Dr., Mr., Mrs., Ms., St., Mt., Jr., Sr., vs., etc.) & decimals
  s = s
    .replace(/\b([A-Za-z])\.([A-Za-z])\.(?:([A-Za-z])\.)?/g, (_m, a, b, c) => c ? `${a}${DOT_TOK}${b}${DOT_TOK}${c}${DOT_TOK}` : `${a}${DOT_TOK}${b}${DOT_TOK}`)
    .replace(/\b(Dr|Mr|Mrs|Ms|St|Mt|Jr|Sr|Prof|Gen|Gov|Sgt|Capt|Col|Lt|vs|etc|approx|ft|in|lb|lbs|oz|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\./gi, `$1${DOT_TOK}`)
    .replace(/\b([A-Z])\.(?=\s+[A-Z])/g, `$1${DOT_TOK}`)
    .replace(/(\d)\.(\d)/g, `$1${DOT_TOK}$2`);
  const parts = s.match(/[^.!?]+[.!?]+(?:["')\]]+)?|[^.!?]+$/g) || [s];
  return parts
    .map((p) => p.replace(/\uE000/g, ".").trim())
    .filter((p) => p.length > 0);
}

function capKidSpokenAnswer340(rawAns) {
  const sents = splitSentencesAbbrevSafeServer(rawAns);
  if (!sents.length) return "";
  let out = "";
  for (let i = 0; i < sents.length && i < 3; i++) {
    let seg = sents[i];
    if (!/[.!?]["')\]]*$/.test(seg)) seg += ".";
    const cand = out ? (out + " " + seg) : seg;
    if (cand.length <= 345 || !out) {
      out = cand;
    } else {
      break;
    }
  }
  if (out.length > 355) {
    const cut = out.slice(0, 345);
    const sp = cut.lastIndexOf(" ");
    out = (sp > 120 ? cut.slice(0, sp) : cut).replace(/[,;:\-]+$/, "").trim() + ".";
  }
  // Final safety check against dangling single-initial abbreviation at end (e.g. "Washington, D." -> "Washington, D.C.")
  out = out.replace(/\bWashington,\s*D\.$/i, "Washington, D.C.");
  return out;
}

async function synthesizeAnswerFromWikipediaServer(rawQuestion, depth) {
  try {
    const raw = String(rawQuestion || "").trim();
    const lowQ = raw.toLowerCase();
    // Instant authoritative answers for high-frequency kid landmark/science questions if no LLM key is bound
    if (/\bwhite\s+house\b/.test(lowQ) && /\b(why|white|paint|color|colour)\b/.test(lowQ)) {
      return depth > 1
        ? "After British troops set fire to the mansion during the War of 1812, workers repainted the smoke-stained stone walls with bright white lead paint, and President Theodore Roosevelt officially named it the White House in 1901!"
        : "The White House is white because builders coated its porous Virginia sandstone with lime-based whitewash in 1798 so winter rain wouldn't soak in and crack the stone when it froze! After the 1814 fire, it was repainted bright white and stayed that way ever since.";
    }
    const stripped = raw
      .replace(/^(?:hey\s+orbie|hi\s+orbie|orbie)[,!\s]*/i, "")
      .replace(/^(?:can you tell me|tell me|do you know|explain|describe)\s+/i, "")
      .replace(/^(?:what|why|how|who|where|when|which)\s+(?:is|are|was|were|do|does|did|can|could|has|have|a|an|the)?\s*/i, "")
      .replace(/[?!.,;:]+$/g, "")
      .trim();
    if (stripped.length < 2) return "";
    const qWords = stripped.toLowerCase().split(/\s+/).filter((w) => w.length >= 3 && !/^(the|and|for|with|from|that|this|into|about|have|does)$/.test(w));
    const isWhyOrHow = /^\s*(?:hey\s+orbie[,\s]*)?(?:why|how)\b/i.test(raw);

    const sUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(stripped)}&srlimit=1&format=json&origin=*`;
    const sRes = await fetch(sUrl, { headers: { "User-Agent": "kidsDesk-Orbie/70" } });
    if (!sRes.ok) return "";
    const sJson = await sRes.json().catch(() => null);
    const hit0 = sJson && sJson.query && Array.isArray(sJson.query.search) && sJson.query.search[0];
    if (!hit0 || !hit0.title) return "";

    const eUrl = `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&exchars=6500&titles=${encodeURIComponent(hit0.title)}&format=json&origin=*`;
    const eRes = await fetch(eUrl, { headers: { "User-Agent": "kidsDesk-Orbie/70" } });
    if (!eRes.ok) return "";
    const eJson = await eRes.json().catch(() => null);
    const pages = (eJson && eJson.query && eJson.query.pages) || {};
    const firstPage = pages[Object.keys(pages)[0]];
    const fullExtract = String((firstPage && firstPage.extract) || "")
      .replace(/===+[^=]+===+/g, " ")
      .replace(/==+[^=]+==+/g, " ")
      .replace(/\([^)]{1,120}\)/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!fullExtract) return "";

    const allSents = splitSentencesAbbrevSafeServer(fullExtract).filter((sn) => sn.length >= 28 && sn.length <= 240 && !hasServerKidSafeViolation(sn));
    if (!allSents.length) return "";

    if (isWhyOrHow && allSents.length > 2) {
      let bestIdx = 0;
      let bestScore = -1;
      for (let i = 0; i < allSents.length; i++) {
        const sl = allSents[i].toLowerCase();
        let sc = 0;
        for (const kw of qWords) {
          if (sl.includes(kw)) sc += 3;
        }
        if (/\b(because|due to|caused by|in order to|protect|painted|whitewash|reason|formed|creates|allows|reflects|scatters|absorbs)\b/.test(sl)) {
          sc += 5;
        }
        if (/\b(located at|street|avenue|coordinates|census)\b/.test(sl)) sc -= 4;
        if (sc > bestScore) {
          bestScore = sc;
          bestIdx = i;
        }
      }
      if (bestScore >= 4) {
        const pick1 = allSents[bestIdx];
        const pick2 = allSents[bestIdx + 1] && (pick1.length + 1 + allSents[bestIdx + 1].length <= 335) ? allSents[bestIdx + 1] : "";
        return capKidSpokenAnswer340(pick2 ? `${pick1} ${pick2}` : pick1);
      }
    }
    const startIdx = depth > 1 ? Math.min(allSents.length - 1, 2) : 0;
    const combined = allSents.slice(startIdx, startIdx + 2).join(" ");
    return capKidSpokenAnswer340(combined);
  } catch (_) {
    return "";
  }
}

async function handleOrbieBrain(request, env) {
  const body = await request.json().catch(() => ({}));
  const q = String(body.query || body.question || body.message || "").trim().slice(0, 380);
  if (!q) return jsonResponse({ ok: false, error: "Missing question" }, 400);
  if (hasServerKidSafeViolation(q)) {
    return jsonResponse({ ok: true, answer: "Let's keep our questions friendly and desk-safe! Ask me about science, animals, space, history, math, or stories." });
  }
  const depth = Math.max(1, Math.min(3, Number(body.depth || 1) || 1));
  const grade = String(body.grade || "3").slice(0, 4);
  const normQuestion = q.toLowerCase().replace(/[^a-z0-9\s']/g, " ").replace(/\s+/g, " ").trim();
  const r2 = getR2(env);
  const qaHash = normQuestion ? await sha256Hex(`v70-qa|d${depth}|${normQuestion}`) : "";
  const qaKey = qaHash ? `orbie-offline-packs/qa-cache/${qaHash}.json` : "";

  if (r2 && qaKey && depth === 1) {
    try {
      const hit = await r2.get(qaKey);
      if (hit && hit.body) {
        const cachedDoc = await new Response(hit.body).json();
        if (cachedDoc && cachedDoc.answer && cachedDoc.answer.length > 24 && !/Washington,\s*D\.$/i.test(cachedDoc.answer)) {
          return jsonResponse({ ok: true, answer: cachedDoc.answer, reply: cachedDoc.answer, cached: true });
        }
      }
    } catch (_) {}
  }

  const cap = await checkAndIncrementRateCap(env, request, body, "orbie_brain", 120, "daily");
  if (!cap.allowed) {
    return jsonResponse({ ok: false, fallback: true, error: "Daily curiosity limit reached." }, 429);
  }

  const age = String(body.age || "8").slice(0, 4);
  const orbName = safeCompanionOrbName(body.orbName || body.sidekickName);
  const orbIntro = /^orbie$/i.test(orbName) ? "Orbie (pronounced Orby)" : orbName;
  const histArr = Array.isArray(body.history) ? body.history.slice(-3) : [];
  const histNote = (depth > 1 && histArr.length)
    ? (" Prior facts already shared: " + histArr.map((h) => String((h && (h.a || h.text)) || "")).filter(Boolean).join(" ").slice(0, 340) + ". Go one fascinating layer deeper with new concrete mechanisms or history without repeating those facts!")
    : "";

  const sysPrompt =
    `You are ${orbIntro}, a brilliant, warm, age-safe voice learning companion speaking out loud to an ${age}-year-old child (grade ${grade}).${histNote} ` +
    `CRITICAL ANSWER RULES: ` +
    `1) Directly answer the child's EXACT question (especially "Why...", "How...", "What...", "Who...") right in your first sentence with the real scientific, historical, or factual cause—NEVER give a generic encyclopedia definition or street address that ignores WHY or HOW! ` +
    `2) Give a clear, vivid, complete 2-to-3 sentence spoken explanation (35 to 62 words, maximum 330 characters, plain spoken English, zero markdown, zero bullet points, zero emojis, and never end mid-sentence). ` +
    `3) Do not include the child's name so answers cache cleanly across families. ` +
    `4) Never repeat or quote the prompt back at the start, and if a short spoken question sounds slightly clipped at the beginning (for example "pigs fly?" meaning "Can pigs fly?"), answer the intended child curiosity question naturally.`;

  let rawBrainAns = "";

  // Engine 1: Gemini 2.5 Flash-Lite / Flash
  if (getGeminiKey(env)) {
    const j = await callGeminiJson(
      env,
      `${sysPrompt} Return JSON: {"answer":"..."}`,
      [{ text: q }],
      0.3,
      {
        type: "OBJECT",
        properties: { answer: { type: "STRING" } },
        required: ["answer"]
      },
      { fast: true, maxTokens: 210 }
    );
    rawBrainAns = String((j && (j.answer || j.reply)) || "").trim();
  }

  // Engine 2: Cloudflare Workers AI Llama-3.3-70B / Llama-3.1-8B (~400ms edge latency, zero external key needed!)
  if (!rawBrainAns && env && env.AI && typeof env.AI.run === "function") {
    const cfModels = [
      "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
      "@cf/meta/llama-3.1-8b-instruct-fast",
      "@cf/meta/llama-3.1-8b-instruct"
    ];
    for (let mi = 0; mi < cfModels.length; mi++) {
      try {
        const aiRes = await env.AI.run(cfModels[mi], {
          messages: [
            { role: "system", content: sysPrompt + " Reply with ONLY the spoken answer sentences—no preamble or quotes." },
            { role: "user", content: q }
          ],
          max_tokens: 150,
          temperature: 0.3
        });
        const cand = String((aiRes && (aiRes.response || aiRes.result)) || "").replace(/^["']|["']$/g, "").trim();
        if (cand.length >= 24 && !hasServerKidSafeViolation(cand)) {
          rawBrainAns = cand;
          break;
        }
      } catch (_cfErr) {}
    }
  }

  // Engine 3: OpenAI gpt-4o-mini if OPENAI_API_KEY is bound
  const oaKey = getOpenAiKey(env);
  if (!rawBrainAns && oaKey) {
    try {
      const oaRes = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${oaKey}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.3,
          max_tokens: 150,
          messages: [
            { role: "system", content: sysPrompt + " Reply with ONLY the spoken answer sentences." },
            { role: "user", content: q }
          ]
        })
      });
      if (oaRes.ok) {
        const oaJson = await oaRes.json().catch(() => null);
        const cand = String((oaJson && oaJson.choices && oaJson.choices[0] && oaJson.choices[0].message && oaJson.choices[0].message.content) || "").trim();
        if (cand.length >= 24 && !hasServerKidSafeViolation(cand)) rawBrainAns = cand;
      }
    } catch (_oaErr) {}
  }

  // Engine 4: Fast server-to-server sibling Worker proxy + Question-Aware Full-Article Wikipedia Synthesis
  if (!rawBrainAns) {
    const reqHost = (() => { try { return new URL(request.url).hostname.toLowerCase(); } catch (_) { return ""; } })();
    const siblingUrls = [
      { url: "https://can-help-studio.pages.dev/api/kids/orbie-brain", kind: "brain" },
      { url: "https://alongwithyou.app/api/companion", kind: "companion" }
    ].filter((u) => !reqHost || !u.url.includes(reqHost));

    for (let si = 0; si < siblingUrls.length && !rawBrainAns; si++) {
      const sCtrl = new AbortController();
      const sTid = setTimeout(() => sCtrl.abort(), 2000);
      try {
        const item = siblingUrls[si];
        const sPayload = item.kind === "brain"
          ? { query: q, depth, age, grade, orbName, history: histArr }
          : { message: `${sysPrompt}
Child asked: ${q}`, history: [] };
        const sRes = await fetch(item.url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(sPayload),
          signal: sCtrl.signal
        });
        clearTimeout(sTid);
        if (sRes.ok) {
          const sJson = await sRes.json().catch(() => null);
          const cand = String((sJson && (sJson.answer || sJson.reply)) || "").trim();
          if (cand.length >= 24 && !/super curious question|ask me to zoom/i.test(cand) && !hasServerKidSafeViolation(cand)) {
            rawBrainAns = cand;
          }
        }
      } catch (_) {
        clearTimeout(sTid);
      }
    }
  }

  if (!rawBrainAns) {
    rawBrainAns = await synthesizeAnswerFromWikipediaServer(q, depth);
  }

  const ans = capKidSpokenAnswer340(rawBrainAns);
  if (ans && r2 && qaKey && depth === 1) {
    await r2.put(qaKey, JSON.stringify({ q: normQuestion, answer: ans, t: Date.now() }), {
      httpMetadata: { contentType: "application/json" }
    }).catch(() => {});
  }
  if (!ans) {
    return jsonResponse({ ok: false, fallback: true }, 503);
  }
  return jsonResponse({ ok: true, answer: ans, reply: ans, cached: false });
}

// ============================================================================
// 10. SINGLE-PAGE REDRAW FIX, CLOUD MY-BOOKS SYNC, TRANSPARENT R2 UPLOAD,
//     NATIVE AUTH & BUILD-61 COMPREHENSION / HOMESCHOOL AI ROUTES
// ============================================================================

const KD_LOCKED_DR_DIRT_BOOK_IDS = new Set([
  "bird-of-paradise", "nosy-rooster", "potato-and-tomato", "twisting-twin-stalks",
  "holiday-pine-patch", "rainy-day-rust", "stubborn-seed", "sleepy-strawberries",
  "standstill-squash", "drowning-taro-patch", "star-shaped-sickness", "brittle-bamboo",
  "blue-acre-blight", "leaf-rolling-thrips", "living-soil-seed", "great-tiller-tussle",
  "great-sprayer-showdown", "the-last-gardener"
]);

async function loadAnyIllustrationSourceAsRef(request, env, srcUrl) {
  const s = String(srcUrl || "").trim();
  if (!s) return null;
  if (s.startsWith("data:")) {
    const m = s.match(/^data:([^;]+);base64,(.+)$/);
    return m ? { mimeType: m[1], base64: m[2] } : null;
  }
  const r2Idx = s.indexOf("/api/kids/r2-media/");
  if (r2Idx !== -1) {
    let r2Key = s.slice(r2Idx + "/api/kids/r2-media/".length).split("?")[0];
    try { r2Key = decodeURIComponent(r2Key); } catch (_) {}
    const r2 = getR2(env);
    if (r2 && r2Key) {
      try {
        const obj = await r2.get(r2Key);
        if (obj && obj.body) {
          const ab = await new Response(obj.body).arrayBuffer();
          if (ab && ab.byteLength > 100) {
            return {
              mimeType: inferR2MediaContentType(r2Key, obj.httpMetadata && obj.httpMetadata.contentType),
              base64: arrayBufferToBase64(ab)
            };
          }
        }
      } catch (_) {}
    }
    const binSpec = CORE_ART_BIN_INDEX[r2Key];
    if (binSpec) {
      const fullBuf = await loadCoreArtBinArrayBuffer(request, env);
      if (fullBuf && binSpec[0] + binSpec[1] <= fullBuf.byteLength) {
        const slice = fullBuf.slice(binSpec[0], binSpec[0] + binSpec[1]);
        return { mimeType: "image/webp", base64: arrayBufferToBase64(slice) };
      }
    }
  }
  if (/^https?:\/\//i.test(s)) {
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 6500);
    try {
      const resp = await fetch(s, { signal: ctrl.signal });
      clearTimeout(tid);
      if (resp && resp.ok) {
        const ab = await resp.arrayBuffer();
        if (ab && ab.byteLength > 100) {
          const ct = (resp.headers.get("content-type") || "image/jpeg").split(";")[0].trim();
          return { mimeType: ct, base64: arrayBufferToBase64(ab) };
        }
      }
    } catch (_) {
      clearTimeout(tid);
    }
  }
  return null;
}


async function handleRenameBookCharacter(request, env) {
  const body = await request.json().catch(() => ({}));
  const bookId = String(body.bookId || "").trim();
  const newName = String(body.newName || "").replace(/\s+/g, " ").trim().slice(0, 28);
  if (!bookId || !newName) return jsonResponse({ ok: false, error: "Missing bookId or name." }, 400);
  if (KD_LOCKED_DR_DIRT_BOOK_IDS.has(bookId.toLowerCase())) {
    return jsonResponse({ ok: false, error: "Dr. Dirt books cannot be edited." }, 403);
  }
  if (hasServerKidSafeViolation(newName)) {
    return jsonResponse({ ok: false, error: "Let's keep character names friendly and kid-safe!" }, 400);
  }
  const db = await ensureD1Schema(env);
  if (!db) return jsonResponse({ ok: true, localOnly: true });

  const row = await db.prepare("SELECT manifest_json, owner_email FROM kidsdesk_books WHERE book_id = ?").bind(bookId).first().catch(() => null);
  if (!row || !row.manifest_json) return jsonResponse({ ok: true, localOnly: true });

  const email = await resolveVerifiedEmail(request, body, env);
  if (row.owner_email && row.owner_email !== "guest" && email && email.toLowerCase() !== String(row.owner_email).toLowerCase() && !isMasterCreatorEmail(email)) {
    return jsonResponse({ ok: false, error: "Not book owner." }, 403);
  }

  let manifest = null;
  try { manifest = JSON.parse(row.manifest_json); } catch (_) {}
  if (!manifest || typeof manifest !== "object") return jsonResponse({ ok: false, error: "Corrupt manifest." }, 500);

  if (typeof body.updatedTitle === "string" && body.updatedTitle.trim()) {
    manifest.title = body.updatedTitle.trim().slice(0, 140);
  }
  if (typeof body.updatedAuthor === "string" && body.updatedAuthor.trim()) {
    manifest.author = body.updatedAuthor.trim().slice(0, 60);
  }
  if (typeof body.updatedDesc === "string") {
    manifest.desc = body.updatedDesc.slice(0, 240);
  }
  if (Array.isArray(body.updatedPages) && body.updatedPages.length) {
    manifest.pages = body.updatedPages.map((p) => String(p || ""));
  }
  if (Array.isArray(body.updatedComicDialogues) && manifest.pageArtSpecs && manifest.pageArtSpecs[0] && Array.isArray(manifest.pageArtSpecs[0].panels)) {
    manifest.pageArtSpecs[0].panels.forEach((pan, idx) => {
      if (pan && typeof body.updatedComicDialogues[idx] === "string") {
        pan.dialogue = body.updatedComicDialogues[idx];
      }
    });
  }
  manifest.heroName = newName;
  manifest.customHeroName = newName;
  if (manifest.characterDNA && typeof manifest.characterDNA === "object") {
    manifest.characterDNA.heroName = newName;
  }
  const nowTs = Date.now();
  manifest.updatedAt = nowTs;

  await db.prepare(
    "UPDATE kidsdesk_books SET hero_name = ?, title = ?, manifest_json = ?, updated_at = ? WHERE book_id = ?"
  ).bind(newName, manifest.title || "My Story", JSON.stringify(manifest), nowTs, bookId).run().catch(() => {});

  return jsonResponse({ ok: true, updatedAt: nowTs });
}

async function handleEditPageCharactersOnly(request, env, ctx) {
  const body = await request.json().catch(() => ({}));
  const bookId = String(body.bookId || "").trim().toLowerCase();
  const pageKey = String(body.pageKey || "0").trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 24) || "0";
  const charNote = String(body.characterPrompt || "").replace(/\s+/g, " ").trim().slice(0, 260);
  const srcUrl = String(body.sourceImageUrl || "").trim();
  const isComicPanelEdit = Boolean(body.isComicPanel || pageKey.startsWith("panel_"));
  const editStyleSpec = body.artStyle ? resolveIllustrationStyleSpec(body.artStyle) : null;

  if (!bookId || !charNote || !srcUrl) {
    return jsonResponse({ ok: false, error: "Pick or describe a character first!" }, 400);
  }
  if (KD_LOCKED_DR_DIRT_BOOK_IDS.has(bookId) || bookId.startsWith("dr-dirt")) {
    return jsonResponse({ ok: false, error: "Dr. Dirt illustrations are locked and cannot be edited." }, 403);
  }
  if (hasServerKidSafeViolation(charNote)) {
    return jsonResponse({ ok: false, error: "Let's keep character ideas friendly and kid-safe!" }, 400);
  }
  if (!getGeminiKey(env)) {
    return jsonResponse({ ok: false, error: "Our character illustrator is resting right now — try again in a moment." }, 503);
  }
  const cap = await checkAndIncrementRateCap(env, request, body, "char_only_page_edit", 45, "daily");
  if (!cap.allowed) {
    return jsonResponse({ ok: false, error: cap.reason || "Daily character edit limit reached — try again tomorrow!" }, 429);
  }

  const srcRef = await loadAnyIllustrationSourceAsRef(request, env, srcUrl);
  if (!srcRef) {
    return jsonResponse({ ok: false, error: "Could not read the original page illustration to swap characters." }, 404);
  }
  const heroRef = body.heroAnchorUrl ? (await loadR2ImageAsBase64Ref(env, String(body.heroAnchorUrl))) : null;
  const sibRef = body.siblingAnchorUrl ? (await loadR2ImageAsBase64Ref(env, String(body.siblingAnchorUrl))) : null;
  const refs = [srcRef, heroRef, sibRef].filter(Boolean);

  let styleGuardNote = "";
  if (editStyleSpec) {
    if (editStyleSpec.isBlueprintTargetLocked) {
      styleGuardNote = " Keep the Prussian-blue blueprint style and keep any white target-lock crosshair strictly on the inanimate scene target (NEVER circle Orbie or the characters). ";
    } else if (editStyleSpec.isPaperSculpture3D) {
      styleGuardNote = " Preserve 100% full-bleed 3D sculpted layered-paper craft (never an open book on a table) with layered colored-paper irises and pupils (never hollow blank eyes). ";
    } else if (editStyleSpec.isStickerPage) {
      styleGuardNote = " Preserve the thick pure-white (#FFFFFF) die-cut vinyl sticker rim around each character against the flat uniform key sheet (#D8F3FA). ";
    }
  }

  const editPrompt =
    "CHARACTER-ONLY CHILDREN'S BOOK ILLUSTRATION EDIT: " +
    "Image 1 is the exact master page illustration. Keep the EXACT same background environment, room or landscape, buildings, furniture, props, colors, lighting, camera framing, panel borders (if multi-panel), and artistic illustration medium as Image 1. " +
    "DO NOT change the setting, background, or story objects. " +
    "ONLY change/replace the main character(s) in the picture to: " + scrubPromptSignageTriggers(charNote) + ". " +
    (heroRef ? "Match the replacement character's face, hair, skin tone, and outfit faithfully to Image 2 while rendering 100% in the exact art medium of Image 1. " : "") +
    (sibRef ? "Keep the second child companion distinct and faithful to Image 3 (never draw twins or clones). " : "") +
    styleGuardNote +
    (editStyleSpec && editStyleSpec.nativeBwColorable
      ? ("Keep the floating monochrome black-ink sphere ringless and keep the character in the same spot doing the exact same story action and expression." + KD_HARD_BW_MONOCHROME_MANDATE + " ")
      : "Keep the floating blue orb ringless and keep the character in the same spot doing the exact same story action and expression. ") +
    "Render completely free of any text, words, letters, captions, or watermarks." + KD_NO_GIBBERISH_SIGNAGE_LOCK;

  const targetAspect = isComicPanelEdit ? "1:1" : "3:4";
  const img = await callGeminiMultimodalImage(env, editPrompt, refs, targetAspect);
  if (!img || !img.base64) {
    return jsonResponse({ ok: false, error: "Illustrator couldn't swap the character right now — try again!" }, 503);
  }

  const r2 = getR2(env);
  if (r2) {
    try {
      const ext = (img.mimeType || "").includes("webp") ? "webp" : ((img.mimeType || "").includes("jpeg") ? "jpg" : "png");
      const safeBid = bookId.replace(/[^a-z0-9_-]/g, "").slice(0, 40) || "book";
      const rand = Math.random().toString(36).slice(2, 8);
      const r2Key = `anthology/custom-char/${safeBid}_${pageKey}_${Date.now()}_${rand}.${ext}`;
      const bytes = base64ToUint8Array(img.base64);
      await r2.put(r2Key, bytes, {
        httpMetadata: { contentType: img.mimeType || "image/png", cacheControl: "public, max-age=31536000, immutable" }
      });
      return jsonResponse({ ok: true, imageUrl: `/api/kids/r2-media/${r2Key}` });
    } catch (_) {}
  }

  return jsonResponse({ ok: true, imageUrl: `data:${img.mimeType || "image/png"};base64,${img.base64}` });
}

async function handleRedrawSinglePage(request, env) {
  const body = await request.json().catch(() => ({}));
  const bookId = String(body.bookId || "").trim();
  const pageIndex = Math.max(0, Number(body.pageIndex || 0));
  const explicitPanelIndex = typeof body.panelIndex === "number" ? Math.max(0, Number(body.panelIndex)) : null;
  const changeNotes = String(body.changeNotes || "").replace(/\s+/g, " ").trim().slice(0, 320);
  if (changeNotes && hasServerKidSafeViolation(changeNotes)) {
    return jsonResponse({ ok: false, error: "Let's keep illustration change notes friendly and kid-safe!" }, 400);
  }
  if (!bookId) return jsonResponse({ ok: false, error: "Missing bookId." }, 400);
  if (!getGeminiKey(env)) return jsonResponse({ ok: false, error: "Our page illustrator is resting right now — your credits will be refunded automatically." }, 503);

  const acc = await resolveVerifiedAccount(request, body, env);
  const kv = getEdgeKV(env);
  let redrawJti = "";
  if (!acc.isCreator) {
    const sp = await verifySpendPassToken(env, body.spendPassToken, ["page_redraw"]);
    if (!sp.valid || !sp.claims) {
      return jsonResponse({ ok: false, error: sp.error || "Page redraws require 60 Voice Credits." }, 402);
    }
    redrawJti = sp.claims.jti;
    const alreadyDone = await kv.get(`kd_sp_completed:${redrawJti}`).catch(() => null);
    if (alreadyDone) {
      return jsonResponse({ ok: false, error: "This page redraw pass was already used." }, 402);
    }
  }
  const cap = await checkAndIncrementRateCap(env, request, body, `paid_page_redraw_${bookId}`, 20, "daily");
  if (!cap.allowed) {
    return jsonResponse({ ok: false, error: cap.reason || "Daily page redraw safety cap reached." }, 429);
  }

  const db = await ensureD1Schema(env);
  let bk = (await loadSavedBookManifestFromAnyVault(env, db, bookId)) || body.bookManifest || null;
  if (!bk || !Array.isArray(bk.pageArtSpecs) || !bk.pageArtSpecs.length) {
    return jsonResponse({ ok: false, error: "Page spec not found." }, 404);
  }

  const isComicWrapper = Boolean(bk.isComicBook || (bk.pageArtSpecs[0] && bk.pageArtSpecs[0].kind === "comic" && Array.isArray(bk.pageArtSpecs[0].panels)));
  const panelSlotIdx = isComicWrapper ? (explicitPanelIndex !== null ? explicitPanelIndex : pageIndex) : null;
  const spec = isComicWrapper
    ? (bk.pageArtSpecs[0].panels[panelSlotIdx] || null)
    : (bk.pageArtSpecs[pageIndex] || null);
  if (!spec) {
    return jsonResponse({ ok: false, error: "Page spec not found." }, 404);
  }

  const redrawStyleSpec = resolveIllustrationStyleSpec(bk.artStyle || (bk.pageArtSpecs[0] && bk.pageArtSpecs[0].artStyle));
  const heroRef = await loadR2ImageAsBase64Ref(env, bk.heroAnchorUrl || "");
  const sibObj = bk.customSibling || null;
  const sibRef = (sibObj && sibObj.siblingAnchorUrl) ? (await loadR2ImageAsBase64Ref(env, sibObj.siblingAnchorUrl)) : null;
  const orbieRef = redrawStyleSpec.skipVectorOrbieRef ? null : (await ensureIsolatedOrbieAnchorRef(env));
  const refs = [heroRef, sibRef, orbieRef].filter(Boolean);

  const unitTextIdx = isComicWrapper ? panelSlotIdx : pageIndex;
  const pageText = isComicWrapper
    ? String(spec.dialogue || (Array.isArray(bk.pages) && bk.pages[unitTextIdx]) || "").slice(0, 240)
    : ((Array.isArray(bk.pages) && bk.pages[unitTextIdx]) ? String(bk.pages[unitTextIdx]).slice(0, 240) : "");
  const dna = bk.characterDNA || {};
  const longHairReminder = dna.hasLongHairLock
    ? " MANDATORY LONG-HAIR CHECK: Keep the hero's hair extending 2–3 inches past the shoulders onto the upper chest well below the shirt collar — strictly NOT short, NOT cropped."
    : "";
  const antiCloneNote = (sibObj && sibObj.name && sibRef)
    ? ` TWO-CHILD ANTI-CLONE LOCK: Keep the hero faithful to Reference Image 1 and their ${sibObj.role || "sibling"} ${sibObj.name} faithful to Reference Image 2 as TWO DISTINCT CHILDREN (never twins or clones).`
    : "";
  let extraStyleGuard = "";
  if (redrawStyleSpec.isBlueprintTargetLocked) {
    const bpObj = spec.blueprintTargetObject || "the hidden target object in the scene";
    extraStyleGuard = ` BLUEPRINT TARGET-LOCK: Keep ONE white target-lock crosshair + dotted sightline locked strictly onto [${bpObj}] — STRICTLY ZERO rings or reticles on Orbie or the characters!`;
  } else if (redrawStyleSpec.isPaperSculpture3D) {
    extraStyleGuard = " 3D PAPER SCULPTURE LOCK: Full-bleed edge-to-edge inside the 3D paper world (NEVER an open book on a table) with layered colored-paper irises and pupils (NEVER hollow blank eyes)!";
  } else if (redrawStyleSpec.isMultiPanelSpread) {
    extraStyleGuard = " MULTI-PANEL SPREAD LOCK: Divide the 3:4 page with crisp diagonal panel gutters into 3 dynamic panels (generous open sky headroom in Panel 1, wide clean white diagonal gutters around Panel 2's cut-in inset, dynamic lower Panel 3), with ZERO text or bubbles painted inside the art!";
  }
  if (redrawStyleSpec.nativeBwColorable) {
    extraStyleGuard += KD_HARD_BW_MONOCHROME_MANDATE;
  } else if (redrawStyleSpec.isStickerPage) {
    extraStyleGuard = " STICKER SHEET LOCK: Keep the exterior background 100% flat solid pale-aqua (#D8F3FA) and wrap every character and prop in a thick closed #FFFFFF white die-cut sticker border!";
  }

  const changeDirective = changeNotes ? ` APPLY THESE REQUESTED ILLUSTRATION CHANGES CLEARLY: ${changeNotes}.` : " Fresh, improved camera framing and lively storybook staging.";
  const basePrompt = (spec.scenePromptUsed ||
    (`${redrawStyleSpec.pageStyleLock} Full-bleed high-definition children's illustration matching the attached HeroAnchor character reference faithfully, with floating blue orb companion (${redrawStyleSpec.orbieClause || "smooth sky-blue smiling ringless helper orb"}) clearly visible. Lively action pose for: ${pageText}. Render ZERO text inside the artwork.`)) +
    longHairReminder + antiCloneNote + extraStyleGuard + changeDirective;

  const redrawAspect = isComicWrapper ? "1:1" : "3:4";
  const colorImg = await callGeminiMultimodalImage(env, scrubPromptSignageTriggers(basePrompt) + " Refresh composition cleanly with a distinct lively camera angle while strictly preserving 100% of the visual medium and keeping Orbie (ringless) and any story sidekick clearly visible." + KD_NO_GIBBERISH_SIGNAGE_LOCK, refs, redrawAspect);
  if (!colorImg) return jsonResponse({ ok: false, error: "Could not redraw page right now." }, 503);
  if (redrawJti) {
    await kv.put(`kd_sp_completed:${redrawJti}`, "1", { expirationTtl: 86400 * 2 }).catch(() => {});
  }

  const stamp = Date.now().toString(36);
  const cleanRedrawFolder = bookId.replace(/^kd-paid-/, "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64) || bookId;
  const r2UnitTag = isComicWrapper ? `panel_${panelSlotIdx + 1}` : `page_${pageIndex + 1}`;
  const colorUrl = await storeImageInR2OrDataUrl(env, `books/${cleanRedrawFolder}/${r2UnitTag}_color_${stamp}.png`, colorImg);
  spec.colorUrl = colorUrl;
  if (isComicWrapper) {
    spec.imageUrl = colorUrl;
  } else {
    spec.paidImageUrl = colorUrl;
  }
  spec.origIllustrationUrl = colorUrl;
  if (spec.scenePromptUsed) spec.scenePromptUsed = scrubPromptSignageTriggers(spec.scenePromptUsed);

  if ((bk.paidTier === "tier2_699" || bk.hasColoringEdition || spec.lineArtUrl) && redrawStyleSpec.allowColoring !== false && !redrawStyleSpec.nativeBwColorable) {
    const lineImg = await callGeminiMultimodalImage(
      env,
      "Convert this exact storybook illustration 1-to-1 into a pure children's coloring book plate: closed-contour solid #000000 black ink outlines on a pure #FFFFFF white background with ZERO gray shading, ZERO halftones, ZERO mirroring, and ZERO text.",
      [colorImg],
      redrawAspect
    );
    if (lineImg) {
      const lineUrl = await storeImageInR2OrDataUrl(env, `books/${cleanRedrawFolder}/${r2UnitTag}_line_${stamp}.png`, lineImg);
      spec.lineArtUrl = lineUrl;
      if (!isComicWrapper) spec.lineOverlayUrl = lineUrl;
    }
  }
  bk.redrawsUsed = Number(bk.redrawsUsed || 0) + 1;
  if ((isComicWrapper ? panelSlotIdx === 0 : pageIndex === 0)) bk.coverImageUrl = colorUrl;
  const nowRedrawTs = Date.now();
  bk.updatedAt = nowRedrawTs;

  if (db) {
    await db.prepare("UPDATE kidsdesk_books SET manifest_json = ?, updated_at = ? WHERE book_id = ?")
      .bind(JSON.stringify(bk), nowRedrawTs, bookId).run().catch(() => {});
  }
  await mirrorUpdatedBookToR2AndKvVault(env, bookId, bk);
  return jsonResponse({
    ok: true,
    pageIndex: isComicWrapper ? 0 : pageIndex,
    panelIndex: isComicWrapper ? panelSlotIdx : undefined,
    pageSpec: isComicWrapper ? bk.pageArtSpecs[0] : spec,
    panelSpec: isComicWrapper ? spec : undefined,
    book: bk
  });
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
const CLONE_VOICE_CREDIT_COST = 5;

function normalizeServerCustomVoiceEntry(raw) {
  if (!raw || typeof raw !== "object") return null;
  let elId = String(raw.elVoiceId || raw.voiceId || raw.voice_id || raw.id || "").trim();
  if (elId.startsWith("custom_el_")) elId = elId.slice("custom_el_".length);
  elId = elId.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
  if (!elId || elId === "KCQ1wApH6YWfIiTbVTjf" || elId === "el_orbie" || elId === ORBIE_ELEVENLABS_VOICE_ID) return null;
  const labelRaw = String(raw.label || raw.name || "Family Voice").replace(/\s+/g, " ").trim().slice(0, 28) || "Family Voice";
  if (hasServerKidSafeViolation(labelRaw)) return null;
  const compRaw = String(raw.companionName != null ? raw.companionName : labelRaw).replace(/\s+/g, " ").trim().slice(0, 18);
  if (compRaw && hasServerKidSafeViolation(compRaw)) return null;
  return {
    id: "custom_el_" + elId,
    elVoiceId: elId,
    voiceId: elId,
    label: labelRaw,
    name: labelRaw,
    companionName: compRaw,
    createdAt: Number(raw.createdAt || Date.now())
  };
}

function mergeServerCustomVoiceLists(prevCustom, prevCloned, incCustom, incCloned, deletedIdsArr) {
  const delSet = new Set(
    (Array.isArray(deletedIdsArr) ? deletedIdsArr : [])
      .map((x) => String(x || "").trim().replace(/^custom_el_/, ""))
      .filter(Boolean)
  );
  const byElId = new Map();
  const sources = [
    ...(Array.isArray(prevCloned) ? prevCloned : []),
    ...(Array.isArray(prevCustom) ? prevCustom : []),
    ...(Array.isArray(incCloned) ? incCloned : []),
    ...(Array.isArray(incCustom) ? incCustom : [])
  ];
  for (const item of sources) {
    const norm = normalizeServerCustomVoiceEntry(item);
    if (!norm || delSet.has(norm.elVoiceId)) continue;
    const prev = byElId.get(norm.elVoiceId);
    if (!prev || norm.createdAt >= prev.createdAt) {
      byElId.set(norm.elVoiceId, norm);
    }
  }
  return Array.from(byElId.values())
    .sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0))
    .slice(0, 24);
}

async function handleCloneVoice(request, env, ctx) {
  const acc = await resolveVerifiedAccount(request, {}, env);
  if (!acc.email && !acc.isCreator) {
    return jsonResponse({ ok: false, error: "Please sign in to your parent account before creating a Family Voice Clone." }, 401);
  }

  const kv = getEdgeKV(env);
  const db = await ensureD1Schema(env);
  let d1Prof = null;
  let kvUser = null;
  let availableCredits = acc.isCreator ? 999999 : 0;
  let foundAccountStore = acc.isCreator;

  if (!acc.isCreator && acc.email) {
    if (db) {
      const d1Row = acc.d1Row || (await db.prepare("SELECT profile_json FROM kidsdesk_accounts WHERE email = ?").bind(acc.email).first().catch(() => null));
      if (d1Row) {
        d1Prof = d1Row.profile_json ? JSON.parse(d1Row.profile_json) : { minutesBalance: 0, voiceCredits: 0 };
        availableCredits = Math.max(0, Math.floor(Number(d1Prof.voiceCredits != null ? d1Prof.voiceCredits : (d1Prof.minutesBalance || 0))));
        foundAccountStore = true;
      }
    }
    kvUser = await kv.get(`user:${acc.email}`, "json").catch(() => null);
    if (kvUser && kvUser.profile) {
      const kvBal = Math.max(0, Math.floor(Number(kvUser.profile.minutesBalance != null ? kvUser.profile.minutesBalance : (kvUser.profile.voiceCredits || 0))));
      if (!foundAccountStore) availableCredits = kvBal;
      foundAccountStore = true;
    }
    if (!foundAccountStore && typeof acc.upstreamBalance === "number") {
      availableCredits = Math.max(0, Math.floor(acc.upstreamBalance));
      foundAccountStore = true;
    }
  }

  if (!acc.isCreator && availableCredits < CLONE_VOICE_CREDIT_COST) {
    return jsonResponse({
      ok: false,
      needsCredits: true,
      available: availableCredits,
      required: CLONE_VOICE_CREDIT_COST,
      error: `Need ${CLONE_VOICE_CREDIT_COST} Voice Credits to create a Family Voice Clone (${availableCredits} available).`
    }, 402);
  }

  let formData = null;
  try {
    formData = await request.formData();
  } catch (_fe) {
    return jsonResponse({ ok: false, error: "Please attach or record a clear 15–30 second voice sample." }, 400);
  }

  const rawName = String(formData.get("name") || "Family Voice").replace(/\s+/g, " ").trim().slice(0, 44) || "Family Voice";
  const cleanLabel = rawName.replace(/^kidsDesk\s*-\s*/i, "").trim().slice(0, 28) || "Family Voice";
  if (hasServerKidSafeViolation(rawName) || hasServerKidSafeViolation(cleanLabel)) {
    return jsonResponse({ ok: false, error: "Please choose a friendly, family-safe name for this voice." }, 400);
  }

  const audioFile = formData.get("audio") || formData.get("files") || formData.get("file");
  if (!audioFile || typeof audioFile.arrayBuffer !== "function") {
    return jsonResponse({ ok: false, error: "Voice audio recording was missing — please record 15–30 seconds or upload an audio file." }, 400);
  }
  const audioBytes = await audioFile.arrayBuffer();
  if (!audioBytes || audioBytes.byteLength < 1000) {
    return jsonResponse({ ok: false, error: "Voice sample is too short — please record at least 15 seconds in a quiet room." }, 400);
  }
  if (audioBytes.byteLength > 14 * 1024 * 1024) {
    return jsonResponse({ ok: false, error: "Audio file is too large (max 14 MB) — a short 20–30 second clip works best!" }, 413);
  }

  const cap = await checkAndIncrementRateCap(env, request, { email: acc.email }, "voice_clone_daily", 5, "daily");
  if (!cap.allowed && !acc.isCreator) {
    return jsonResponse({ ok: false, error: cap.reason || "Daily Family Voice Clone limit reached — please try again tomorrow." }, 429);
  }

  const wgTripped = await isKidsDeskWalletGuardTripped(env);
  if (wgTripped && !acc.isCreator) {
    return jsonResponse({ ok: false, error: "Our voice studio is resting for today — please try again shortly." }, 503);
  }

  const mimeType = String(audioFile.type || "audio/webm");
  const fileName = String(audioFile.name || (mimeType.includes("mp4") ? "family-sample.mp4" : "family-sample.webm"));

  // 1. Primary path: Direct ElevenLabs Instant Voice Cloning when ELEVENLABS_API_KEY is bound
  if (env && env.ELEVENLABS_API_KEY) {
    try {
      const elForm = new FormData();
      elForm.append("name", `withYou Family - ${cleanLabel}`);
      elForm.append("description", "Family reading & desk voice clone created in kidsDesk");
      elForm.append("files", new Blob([audioBytes], { type: mimeType }), fileName);

      const elRes = await fetch("https://api.elevenlabs.io/v1/voices/add", {
        method: "POST",
        headers: { "xi-api-key": env.ELEVENLABS_API_KEY },
        body: elForm
      });
      const elData = await elRes.json().catch(() => ({}));
      if (elRes.ok && elData && elData.voice_id) {
        const clonedVoiceId = String(elData.voice_id).trim();
        let remainingCredits = undefined;
        if (!acc.isCreator && acc.email) {
          remainingCredits = Math.max(0, availableCredits - CLONE_VOICE_CREDIT_COST);
          if (db && d1Prof) {
            d1Prof.voiceCredits = remainingCredits;
            d1Prof.minutesBalance = remainingCredits;
            await db.prepare("UPDATE kidsdesk_accounts SET profile_json = ?, updated_at = ? WHERE email = ?")
              .bind(JSON.stringify(d1Prof), Date.now(), acc.email).run().catch(() => {});
          }
          if (kvUser && kvUser.profile) {
            kvUser.profile.minutesBalance = remainingCredits;
            kvUser.profile.voiceCredits = remainingCredits;
            kvUser.updatedAt = Date.now();
            await kv.put(`user:${acc.email}`, JSON.stringify(kvUser)).catch(() => {});
          }
        }
        const billTask = bumpKidsDeskHqMetrics(env, { elevenLabsChars: 450, livePaidPlays: 1 });
        if (ctx && ctx.waitUntil) ctx.waitUntil(billTask);
        return jsonResponse({ ok: true, voiceId: clonedVoiceId, label: cleanLabel, remainingCredits });
      }
      return jsonResponse({
        ok: false,
        error: "Our voice studio could not build a clear clone from that sample — try recording 20 seconds in a quiet room (0 credits charged)."
      }, 502);
    } catch (_elErr) {
      return jsonResponse({
        ok: false,
        error: "Our voice cloning studio is taking a quick rest — 0 credits were charged. Please try again shortly!"
      }, 503);
    }
  }

  // 2. Upstream bridge: Forward cleanly to alongwithyou.app/api/clone-voice when key lives on main withYou Worker
  if (!(env && env.DISABLE_UPSTREAM_AUTH_FETCH)) {
    try {
      const upForm = new FormData();
      upForm.append("name", `kidsDesk - ${cleanLabel}`);
      upForm.append("audio", new Blob([audioBytes], { type: mimeType }), fileName);
      const authHdr = request.headers.get("Authorization") || "";
      const upHeaders = authHdr ? { Authorization: authHdr } : {};
      const upRes = await fetch("https://alongwithyou.app/api/clone-voice", {
        method: "POST",
        headers: upHeaders,
        body: upForm
      });
      const upData = await upRes.json().catch(() => ({}));
      if (upRes.ok && upData && (upData.voiceId || upData.voice_id)) {
        return jsonResponse({
          ok: true,
          voiceId: String(upData.voiceId || upData.voice_id).trim(),
          label: cleanLabel
        });
      }
    } catch (_upErr) {}
  }

  return jsonResponse({
    ok: false,
    error: "Family Voice Cloning is temporarily resting right now — 0 Voice Credits were charged."
  }, 503);
}

function sanitizeAndMergeServerSavedHeroes(prevList, incList) {
  const byId = new Map();
  const ingest = (arr) => {
    if (!Array.isArray(arr)) return;
    for (const raw of arr) {
      if (!raw || typeof raw !== "object") continue;
      const id = String(raw.id || "").trim().slice(0, 64);
      const name = String(raw.name || "").trim().slice(0, 28);
      if (!id || !name) continue;
      const role = raw.role === "brother" ? "brother" : (raw.role === "sister" ? "sister" : "hero");
      const prev = byId.get(id);
      const updatedAt = Math.max(0, Number(raw.updatedAt || 0));
      const cleanUrl = (u) => {
        const s = String(u || "").trim();
        if (!s || s.startsWith("data:image/")) return "";
        return s.slice(0, 360);
      };
      const mergedAnchors = Object.assign({}, (prev && prev.styleAnchors) || {});
      if (raw.styleAnchors && typeof raw.styleAnchors === "object") {
        for (const k of Object.keys(raw.styleAnchors)) {
          if (ILLUSTRATION_STYLE_SPECS[k]) {
            const cu = cleanUrl(raw.styleAnchors[k]);
            if (cu) mergedAnchors[k] = cu;
          }
        }
      }
      if (!prev || updatedAt >= Number(prev.updatedAt || 0)) {
        const dnaIn = (raw.characterDNA && typeof raw.characterDNA === "object") ? raw.characterDNA : ((prev && prev.characterDNA) || {});
        const safeDna = {
          sourceMethod: String(dnaIn.sourceMethod || "saved_vault").slice(0, 48),
          heroName: String(dnaIn.heroName || name).slice(0, 28),
          hasLongHairLock: Boolean(dnaIn.hasLongHairLock),
          isBoyPresentation: Boolean(dnaIn.isBoyPresentation),
          selectedOptionIds: Array.isArray(dnaIn.selectedOptionIds) ? dnaIn.selectedOptionIds.slice(0, 28).map(x => String(x || "").slice(0, 32)) : undefined,
          selectedLabels: Array.isArray(dnaIn.selectedLabels) ? dnaIn.selectedLabels.slice(0, 28).map(x => String(x || "").slice(0, 48)) : undefined,
          lastAdjustmentNotes: dnaIn.lastAdjustmentNotes ? String(dnaIn.lastAdjustmentNotes).slice(0, 240) : undefined,
          anatomicalPrompt: String(dnaIn.anatomicalPrompt || "").slice(0, 2400),
          createdAt: Number(dnaIn.createdAt || updatedAt || Date.now())
        };
        byId.set(id, {
          id,
          name,
          role,
          characterDNA: safeDna,
          primaryAnchorUrl: cleanUrl(raw.primaryAnchorUrl) || (prev && prev.primaryAnchorUrl) || "",
          lastArtStyle: ILLUSTRATION_STYLE_SPECS[raw.lastArtStyle] ? raw.lastArtStyle : ((prev && prev.lastArtStyle) || "watercolor"),
          styleAnchors: mergedAnchors,
          updatedAt: updatedAt || Date.now()
        });
      } else if (prev) {
        prev.styleAnchors = mergedAnchors;
      }
    }
  };
  ingest(prevList);
  ingest(incList);
  return Array.from(byId.values()).sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0)).slice(0, 24);
}



// ============================================================================
// v92 REAL-DESK + 3D OCEAN-BLUE ORBIE OPEN GRAPH PNG & CRAWLER CARD GENERATOR
// ============================================================================
const V92_OG_ASSETS = {"w":600,"h":314,"ntCx":300.0,"ntBaselineY":41.4,"ntMaxW":104,"palB64":"xZVahlUm1KRpuoRHypti2q1zqnQ6lmIsm2cxd0ohdlc4SCoSo201iGhFkV0qvIxUXDcY+PTn1sSls31Bp4JWZj0amHhVwYtNbEMc7OjX3MGbKxcJ9OvY05pV6Nu4u5pw4NGutHo92dC4emBDjWM3wY1QyKyE4tnG0Z5gDSwczqBnPCUTNh8N176ZlHZH8ubMq5h5hV00xKV6cHZjbkosW2BRz7SMr6eNVk83xbigRkQ73qZdT46fND03L3CGgo97cRkmroxj67+BvpBamSg4XXFkqXlCHVFExsm2+fHaU1JNtpFmmZh/PlBGmIhn6ODLzryeGD8zKSsm8cFc0MmyhaidSDgk48qjpse7gnBVlm5Do7acGRUKnXE/L15RmU821rWF7NKL5rZlVCQXAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA","plateDeflateB64":"eNrknQtD2loTrrmJSqEIQhSKoIlNehOREEJoKdUWihGCsvGCWC/d//8/nJmVAAESSAK4v3PO2pVqUXrx2e+8a9bMrGQ0mYwmowusfDF5ZLSSR5nkrfGXJDNHJquYgT+PtiafOSoaLzaTLA4+afKZImu8Mkavhk8UMxk2b7wy+elXI0+wFxl4En5kJlf+1PB18JlYxmzF8qbPZC6M1+msZ06NV8z8GeoituiKqt9H/Gm5WB0l85cmWEVZs685yhSjxlgl86wZV5miCVdHRiRoXLHGWAFXeTOuLqZeTXsCKCVcZQy4MqQUn7m4MMMnZvrM6akZPjHzZxyARcUWBkv9HkZVtuzTdZsvRk2wYov7xmJ1W2TNsGLzt0caVeNgJc3lqjgUPwPiWDOuTLByzpXxurhgDaBCrsxl6cKBYF1QGXPkLszwOTUH63QpXCWHoqXSZRkrljXFit03+SKIj2ZhMHOk++OMy1XRjKs8O5SrI6th0IArdsAV64CrC9aMrFM2bwLWjEBo+szpLFkyR85ErwCsC7NnFgVrjCtNtVSskgthVczfmkZOM6qO8vByhlxZkqvJzzjKm4bBvMHL2eVqpGts/pQ1N0vGWGGIzCxTsOxHQkCHylwYR8iFwUpOrajlkDgDq6OMydck4YuS8037kWW5YvMDuTIIg6b2Kn9kolfshWW90j11mjfVq4wxVvD5p3kHgjVLlkyRi10YUkXAOl0NWEnjZSEkziLEdCs4y1yNRcEjy+6qaOauZtkrtmjOVd5qHBzjygyESeNuLdw5EawZyF1cGHIVM/HuCMaCYJlgNfTxprIFhOTNCMGtYNLMXJlGQZYdmPYkkTzd62WKM5IMJljNCIPm9gqRs8hVfkyvzMEy48pZIJwlWBemyQYDWYoN6MkYPxOLZU9Pl65XerwMhWs2VkUTrJLmaQldFDxKTpk1c7kauPZprkCULHLFjmx73glXrCOuMBDm82u4Jr88lnEgWKcztcxIkwhYk959JFPZVXGVHHGVjI6Z+ZlYgfAkHYROs9QVylVxvms/sh4GJ2376BnLXI1lI9TEqFXjPnTuebZZ/a4uvplnFxYsc+tumGwwA2sYCWPU6cq4ipr8cnFGPMvfDkjUdpajr5reC6raUoSvipq+oLm7ypsrWX6GvTL5Ki3dztr17YSrzCzjbpAyfW5+H1/V/AiLkfeaDG4Z83zUKfqoC7NclSkjM+JdaPxDKkZpa3G9ujVerBlxySR7a7qKM74qqvs83GwOjT98lema8ccoHiUNoy3mm/JmQoYpTrNlfsKTN0+MZlTk2AldfH6ufp9e1ecRszPEll3un3DWU2ap/wW5ur1ILnXdGpOavH21lREjqUiEvL3iymVexv4dXkQVpG9k6cjKvZwlzwzX89mzhcU+21ka4+zcNUkp++dkEa5uLw5vfS6j5XP57K5P+uUZWz89Ftcavs1Zs18gllg+NefaSsFKwIJH9Z3BSl3Wx/71PN9GUE2gVfO8f/9+R7+889a2bgXhzT93BXVrY3Ktm6+3w7UeDznnKnoUP70dgORkfZrBkn65TGBYW+pSuUrNgWNIiG4dT6z0jLWvrdtRII/uR2N6rNYmqRojy4Of8n58WUNse9vr3x7DbNsWYoaYmcC2uUU55uo2s8U+u3zOuQKydHD9D3C15jm1Jj0GeB1P4WUK2P7kGuPKECsdWZ73LiOorAiX11/32sHKIVSw3G9CzrmidpNrDomyJlTq8vnWVgqUbvlyDqkygOo4bRWr/f1YeBQEh1Td4TICy6lgeSe5si1Y1sHaKlBZWGa7w5lcuU9uXT+Hy2V92UMQ/q19NjBcZIXZ/4SrdG4oWB++aVjd3U1yNQCr5vJaWNvTyw8YbduJeqYStTHbXqHBihOuQgQuW1yBvYrd/lwmQYZa9snj8ln27eZBDv4jD7O/PixZxmouVzbkKp0fctXU5OruzhSs38r7cNiiQE3w5Q96LTl3v+MAqAEGBosJkWWbq9v8Vj7p2FjZ0B+Xjoa1VUbBtbUYbVmv5pmrtB2u2JhvPAoiUbhVNIyEvycs1s7Oe6sWyz+pYwsbrPUpvt6qBqsQgEXAsslVLA72ynFegbh2S3C5Vm7ZB5o2O81gLlfHi7mr/f1izKNiVRtipf5JjMGquQx8u4X94LY3aG8/6NRdEa4Y5CoLYNnk6sQ9zF451CyLXK29DldAVsxyFJybbLCxHcQNYX5SrtTf1Vixfvt2jLiyn2hYdEOIYmUC1lZ8wFXIHldHu9TtYjbKGlZGXK0oDE6mGVIRDZrErNWeWBxZI45o3Zo8ah9uCPPkf9Hq0LSDXCVSZoL1m3ft2NcrAGtiQ+jfXkaiwSAKwtrdCgy4yk5SRVEz7VUmuYhcWQ2D02mGlTks1zDNQIDh5i+abiy0BlydZjzjOYZEQnjo9FWuEKzfV4+6QPjo8w7A2nnvnKvtZaRF180CYYDRuJoQLGo2V2CvhlnRpR7b/Hfpq5+S4zi4UBjcT2dyLPw7Zr4P9SpS+yg8PDQGXF11Pj781gnWhXcElnXBAq783kXy7ba4Koy4osbVaiZXh+5bz0CuXE60ymoYfD2uwl0Hm8HjxZDSEg2nrBoGhznRj7XGw0N1wNUDxz981AdCb9gArPlcbddtGXcrcdAs20AM1oAryjJXyc3sIvbqk46reWmG18JqLcY5yDEsmLtSuSrG2AwJg0OuOh8/th5qERWr7w+VSufjd92OMAyCtWPbuE8lGla2IXyrGiw1hzWedJ/JVZTV2atVhsFX5SqxnJSoba72jwZcfRtwVXn4KD9cD+zVw0Ol9VFvsMLbw0hoLxB6X8dgvV3fRIPFDLmidFTN4Or2NP78POTKtaJKBqPt4OqwMk8zrBqr/Vsqk9dz9e0OUHpoDVPuV/DRmHG/qCNYO3ZLZsYTDcupZphlsHRcqWRpNaXmXIU2wV75Fl3z6fpkWM3wuqfOSzrBmcHVPkWxmTGu7q4fv+lOcn5ffR9LuQNX4TCIlckRtPnJ8/b0yWG9vojJMi3FUg2WjisqNixUnmGv7m9XUsQwVrmCD76111o+0YFcpZYhV/vpGMNm8t/HwCLr+tudUbXM71PC1egg1mp9A0jWjMPp+mzEghYPpglaGyODlR2CNY+rKBu/uHVyvDygyugr1Zj6MxyL1e8PD0/c7s3YJ99P15xXcro+fSL1X6PliUn/mVylM/FcJjNReYVcff/47eP36VqZ37HDP/X69rwKBgRlApU/9Rm+HDnRozKndnSmbm2AwZrkiprH1e3F1rPzmj6Pa3PrzcTa2tqK7+5ubrrJWl+Hv4c/OPVZK1xbb3bp/8hd4QnhFpWPGVX0XT1cGelVaBl/Y8NFnsB/DljxDb+zRAOWNBCDFRoLhPO5yu6ivXKYZvi0qf2d4gOUCEdB8r/Qgbbw/d2tV1xv3IklYJVOO+IqGQ/kT3VcXX8zWZpvL5iDYXUVSqUS06N6PQZ+MPDIMAJTKsmlUrkky3IvEIf/1RznRYEtNFg2uUoW9C0TduUqDDjFdzWQVIoG6jym0geb8d34663QrOxVRI+WDi9AKTVF1rEhVrPIug18zmW+WwBLlSvgivxvucDaBXyAqxyhipfLMs8LgiwLFV6uykIZFgOfteF3ytXb9fhWwC5XxXjs1nHxnucnKNSm+0BHEPWtpv58/U39Be8v5MqthcXXWbo0Qzt9HkmljyPn6XQqcrx/DB+kU+fp/ePz4/10KpW+BZhu06njfXhI36aPj2/hIU3e4GE/CRwlb9Pp2yTAlISPQOHT0aPk/v7R0e1+spjcvz06iu4nj0Zghd5RudpYIPw+g6sacLG54D8OyFWpx1AoV2VeEQAlgQeq+LJQLZflTkVm4JPGuLKVZyAZLJtc6VsmXA4OcUCV1glXG8whsY/VbypP1btvRLEOXISrdbf/9daGLs1wnsK3VETVpmN4OD7GtxR8cKyJVBrf0kSgBm9TQrUPb7fwsH+L1TDwgCUMt/gweBtuCN8FcopesL6rB4IDm/VxrKChB0wdbmjOwckKugNluST3egrFwOJLKFc3CBUPMRAey5WyUPf7neeviMEaT2DN54q0TDjDCg9wfC5PnXDFfG+hOHlB9nv4172++1bFn3+5fv0if/sPr7V8Hi9rEgMj5jHQusPan73SmS9vlAt9Oyo49hFYv9G9j/pTYTt4XyfNFs7+sp7w/SEDXPVyQFWvJ8slnmd4BpjiISIK5UqlIsjlXq9+4NxfAVdbcZtcJd0nzu0VyQ+sqVwJtd+wmT37e32NgrX3F7hC4cr+8hCu/O7Xy16dGVYznEdeYTOIi33zjlJqE2B9fCRngo8fHzAtOsKqdj/gyvYKh13vXeHDk8MAOHRGUQIoVyVisBi+AuaqUq2W5UpZLpcVvrSAXukNVtYiV3p75ajwyuc5fHvgPwjKtd+M/+Dsbx7++eoHZy9F4IqCqFgFrg7QYNXXXq2qz7C4/fyVsNovxh8CivJ9DCzg6eHjR3z4PdZO/5tynxwe/pnIX1nrnvAHvf7tk03NXsHKgXNnFAFDnwzGHYCCOFjm+U5FEeIHC8RBncGyyFU0gy0TTrn6pHK1fgDxj6/9bgVdZ3+/gl7x3pezM+Cq6od/0swvIlhutys8aJtYtWAZnjq/GlfJwsMNRX0fBwsQurq6+v39+zhWj/fA1X29rtU0jJ0R7sxvnfDCP6sb5UqgGKqp5HqlssKUmXJHbsodQehUOoBXReaVcuFgIb1Cg2WDqyO1ZcJJs8ToHOckeBB0eeu1379P9oCr5rfvtb2Xs39E+NcMwb9iDrjaevP5y7uHwlr909orYGV46nz+alzdht6961HKBFjTffSaXI24snX0vE0qGghXaK8UhqFyOTGnNJtNvtpsVoVqFRyWXO5ARGSUSsF5HNQyoyYbQhO9wpaJ8E+DZb011Q17GZfXC1zJX4ErnHXhA65YlH/4Z6wCV/8+vHv37iEWi48aU1fYk+o7teeujpeK1f4+9e4hQIVq3w3IGh9X9LsGWMyNg0YnOupOsL69sblJwqDC9CipS9Ndugur0W1I6upCHCxXGKW8aTz3Y2NWU6o+lbG1ZYuroq5lwmkbqtvvf/J4fzGPv+W/L3+/fq1+f/QAV2fX32RU/W/A1Q/g6uHmJ8TCtVctbl96rt0KVunTL+++BOqxMYSmoVKj4AgryzUyw1Yvf90bhBcowSawqfQYiT7nRi0gpA2kK2J6tNOjOm6/8/ZUFKxdO1wdRUnLhM+huVJ1x+c+cP8Crp4eH4W1s797rsDDzd+Xs79/Qw+d79fAlfDjx2eUq5D74G14zbP6/aDRdtBeIUN6Ia4yb0CwYvfU7+8z1+Pv7Eiu0F7ZrMHSuEJ7Ve6JgZ7UlkSxCTFQHKxEVxTkSqXS630+8TsvRCZdz28KNrgCe/U8yoq6nLTheH66D3aRK2/5qrz2crYWVh5l0Ku1n7nvMnL1/fHff5GrL5tB79tDKvbTs2q2wlFbHc5LqGqfSDRsvXv3J/bncDZYj2CuCFeavRr3V1Y0S+MK7BUD/qoZTXA0dhVxjUa/AYFQbLa7TV7uyILC3Lx1zpUaE21xFT3cvPW4HCfbsbTdE97d/NcLXEGwu/E9fwgf8t9qa+mXM5cITMHm8HsNAuHDu4c3Qa93/YTK3sdWLVlGxe3ns7twlsrWUeHhTbhev58J1u8BVmoYtGvbtRL3oJplAOPOiN3EeSSRGP5925HztlQtlyuCnCttvV2g4/mtWttnmauj5NHuvePDQa1bwuOKxd8AV95focfKZ1jvKt8eQ1QocCOTgSrfH+Vfvza3dnfd3gNvELiC/zyvkmZIcIn5TYPqaixrqT3PgYeCi1SeZR/Nscq6NblSuZrMMljxWEHg6gSwKjOMQond8wQIFceht2rDu4kEJwmIVSlXib9dLA6iwQoZJhoMbfvpqGXCYbYdBMvz+Qtw9fQr8FgJnIbDf6hvj52bmxJwJe8Gg/6DA693b+8fL+HKTWUBrPBq0wyD7WBidnfzVIOzKXaDFmey2Zq1tFPC0MNJOFb/c3h4kq39NqZKuHcP5UrLXtnGyotcBcqlcrnXY3iw7W1J6l83+7Ca/WrjPEFLMg+2nVE6u2/9i8kVZkYpC1wd4c00LKW3Vw67nD2H775gncfWbsG9Hj4727n49l15eTnzsd/ce/8M1577QOMqu2LBmi5utz+RIb2Qw4q9CxyenAQKsE56j7+nqXrsnahYEXe17YwrMFjePypXTE9WpPZ5QmvupmmObsDeELaDZaGM28HNhfXK/SYeogy5OpoAK5kphvT2ylkghP3gjmtv76tKjxc+AK5OgStPaH1E1VfC1YHGVXalZ4UudjHXnl4MKkw0vDkErQoAWCcnJ/dA1m89VEDVoXuAlSZXY130Vudhef3bf9wl4ErmFUGUyPAJnKSbImfqicSxJMqdTkWgejeb8/VqfaZeqQaLmjZYR5N6hReTYsuE0zg4yDO46scvLy9DgjbcMVWv/uiwGnDlJ1xRq+VqaqTaq2oV6XkuIFcAFj6euA+z/COwRdbjYy974h7DantyM+i1OGYNNoR/AuVy+YYRBFmKpnBAs362ybHUlLFIJifcLKxXePQcImDNi4N5NpkfjUF2nMHy+P6k/9GvHXcNudrw63/x69c9Nzgt/6bKlWultr1rY0btCuRqP80e4jo5rP+5J2ChjwpRvV6PCmETiTswxEqLgpNdqRb9FXJVKZflJjj3qKRaPDSCqjnkaIl/6Ajlcq4c39xYoOF5YLDICKxpvRrdoYU/8vmjo1Os6XMtKFjA1csYWP/4C9Tz4cE4Vl+/Eq7cxF5lL1bKVXslR4P71tfRPXJVR+9+rwrXdI3nyQRWtt3VNiYa/pQqsONj+KrAV7WUqCSRB1hily+XOxUGtoOb636nxe2jo+dAVh3aZ6BXR9plR0k2f1RMhmyOQTbuGpzi6p+9db1j17h6GwSuCvhHCXp3XquaYRlHgnqkLF1avB/NAlYxVxjAIn1usAIGVGkNXgbTGayS5b+HOFfu3PBYxS7DD1ko81glUxZkQeDlCl/udJjcTQH0yqxv0ELvl9Y8UQCumHGqsqq/GsOqWNzElolFG5w9G7eTXE0uoGrvn3XgqlSpZ7OH3j3vKg1W7NT0bm9L63TxRR3eh0nlHTZQ3h+qaJEVCKg/g1aBWMViYy2pJr2pQ+imyKqHKhgHhSq8yQJfwsJ2AhjSVunIYK7K5Z7y2T3gahquuco1PIYmBgvAiukVK3s0hAqxwouzjvL6lgmn+SsLXCFWwNX6QeGqck+Ffnm8T0xsdVyxeIVQ7j9dscOwWtGJivVnBBYRKlWr7kGsQK3COzv2x0AOyxz8gQ4ac9CmkiBU5Kpc5sugUxWES2hWZGCrUlZ6hKu5Q2s3Zl9qggaLrBg1BAtMzdHoalIVq+LRha6mz/kgGc+f5Ms8rJCrYNB9hVw9eT2/nkKhVQ6TiRdu7K2tm62trZvhf456FvXvF0a1wrEBWUPNOiRUkRgY9hphZbly1OsvAVcVrAlFZYJdoYD17HylUpU7At/plB/U7aB7c2PhPAMaLJIY1YGlcTV+iXIyq2uZcDxIxuepF19mY0WyW3vB3StY9348S3xiVsmVLxbL2riZkZq16tbWHwh39T+DdR/TFaGjZAFZBC113atUobUKOxmHPKqUqZOyPaxoB9FSi475Trkpo8+SK5WaAHol50rxZXA1OHqmKA0skonMTt/NfeR2O89e6eJgPf8yU6zQyG+HHgs3yNXhk8vz69dTgFrx4A9blzQtsgY9QC6Xx+Uzam5QJQvQArZw/UGoNLF67xwrkmj4A1hVylW+U4EwWAGqZCxrl2W+Vu6AXAFUIF9iOb65ubHgOc7o6Bm28wQsFavsqJQvo95desQuZq+G8zpmcoVQ1RnMCpYIV26UK+9TYKUZrDWPa23ejRTGE0Q8n9RBqIZrXneM6TOA1vaYvIFU6YyV8zjIEK4w+SlX1FZBiILlBxnCYlUg5gpse66zuTk/f2U6aHsoV+u7b7QDQgKWtoZXF+ZE7Z3Y2KGz40Do8VI5lylUO1lByzSrXD158Ij6KeR5Pb1yXs9sB69w2DcLLFStWIzUEcdiKFXh96ZYWS4Z9ZaQK7kiyE0RZIoX0GUBS7UKmvlyhXgsSjHgyna6XTt61iplAKwBV7rdSrPZxJ9C8aO1BeRqyFWYwfMJoZf17k3EQG+29Xu4SnHk6oZy7T09FVYcBj0r5Mplm6shWqNlkkiwFweJvepABBRI/OtUYSMod+CnToevPABwZR6YI9vBCa42gg7C4Mhg6cESRbHfhx99vGs1lxdFZXMhezXKkLpCg8MvoIvJel0Erz0v8/hbvzSuPn8uAFc//5/jyhWeHSffz4JqDCzr9uoe5Ip0cnXKvIAdqPiG6dAaWPhOR+g8dHjYDr4BroJL8FeawSL7mdAArH6/Wa1Wr6+r/WIun8uJSi+evXV+465uBrLrcByg379bAka/qyt4I7TVCFe4H/wY8jxtvdsq+P73ubJrsuZwNZ7wdC1Br7a9Acx98h3MLvAki1XuyCBa4OIxM1rpdORyjcmV4xa5mnMrr1ur7aPGwLoeLqkoQhTklXF75XgS5JArxOjqSiXr6vHxd7Vf+914rF3XGtd9hE3lam3P+1QIvCZXSwbL1GD57DTBz+DKMlZorzo4NqYjd1TTXuZrHQJUpfMAAiZXKx1yOrgQVyPjvvnmZFQoo4GFRN0RrvqXOSWn8MxoDLKzAqxBXZ9P5apWfXy87l8/XvX7j/Rjg79u8Fwt0aj1q1y1NuAq/tbjCnoLoVfkyvO/pFcz0NqxfT5YB6rASlVBs8okdSXjOAZArPOACYYOzijq9JROYXMTezydDv6YNFiD1F6IQrDu7oZ6JTYlNtcrbCZ94Z+GPam22lN9RK+urht9IOiRvv7daDzyXP839/gRK2Lv+r9r1xx8xuPm1VV53e3x1p8K92HPyhpTMVXrc3kcnnranr0xXLEpc65fhJSw1+7aNlt+v3/7EOUKol8HvBRAVAWBwtRCpSl0MFMK0RCEi6JwO7i5YbswZqo1FbtT4/rCPgIWQQrh6otUs9HMifH720UvRdUi4R/UK+7x6neNu6Yfa41G/yNdvWrgj8YjzfHIm8rV+rp7r+4tMNkV+3af7zUdu4bYYhplnzZiryp4uizLfKUidFCr4Ocazr4CHYNf7MiywnxGrsz3gYZZq7eGbKlHz1kdWNS9qlW4H+xJksLkcluny8hekcQopqjo2lWN5/j2Y/+uCg/VK+Tr9/XjY/U3XyWBcvPKHVx3u4LBQnbFnRMDrl4zf2U3Dr6fFQetpbAwy9DBWhhMXZWJVnWIr6rKD7AZBBnDHi/5Bmy728pNJusWMlgnYxXuABbGJEnq98VMTxR7CpudqOmzfQn4BFdVut+o3V3x19XHq9ojqbt9vFLtvGbmC4DVutsLtp1aOVee/3F/tZTsVQdPashZM48xDw90sEgGYyI4+A5JmArqdtDtuAxZL1xv1aNnSg8WZtlFEXeCVK+pKOLJZtKzJL3yC6NsgulqZWFDsb6++QSuncrG/r/m6v0stbKRvUJbxRMjhXvBDqYa0KuTIX0QFvEp5pRsBy1wtb5ugaut3YnOiVCuCTRVYeEjzytx/Rhk21fjfJrSq5lLyHr39oJunID666mQ/X+TK9er5hnAXlVQo3B6WrmDA4lQosqdGtitDvJVEcBnldXt4HL06q1msMYrPqpji584dLapWGMXmWwzjzOYemT8ANXejsZVPB6g/i/myrWaOOiIqw4F0UfJKbB66uB2oVxiyogUeQTaSkqPbAfdfodyNT636C2p7ZvGqtmENzJzpDdlr5xfkFPPnO3EsoxgQFcrtL2nrp09v8oVhsFVt9LruHotubKnV4tzBWR1SmyxWLwcLlJNgE6HoIb9Pz0qx+Dp4AJx0MBg6cuQs81+v4pvVTLLps+M1fQ5acbx6bhSC2W+7nnH6MLo91XDas+7598kEbqw+o7nNd+qdoOuVXG14+x4sCwLTK8HFDVzOXDPhKyi9oaQUbnSjXuJcRC+fTqu8DvZFMfi4O7JhL2y5a8+jV0V7r3QF2ABXfWQ0GLqrq//7I2Wd+8AudqNh0ix4etw5XmtJMN/olfeP4XP7x7ePXTKNw+4CSQlyThslOnxPfg3RtFiKp/j1uLg3HQ7yWBtbekSDcgVMVU8vvF8j+e3Ju2VU7XCQpnYdGHf3j96qCAMIlfwB3tTUIujV8uVa/Fa0JVytYRqBvWEcOsz3q7zebC+fHn35d27L53OQ2ewbr68Aa7mtzuvWzjG0QxWdkQV4aqpjXLL5cBe5ZPh5WTbp7gibRJ7E1TBQq62bm6IvVptJ/2ay0EY/GThyFnV9QXz7UZYOeNq21v48vnzCKvPhDL8WP21L+ThzURZn72u1PG8u85gZTW9AqqarNSVokU2z4bi9jpSZ6QZPnlc2XlcqZHQ7Y7f3NycrJ4r7cbfpdeyz75l+INnz2xpVOnftyNm700T8dtbXz6bL0LXly335smMay0tQDbGlWawNKxAr/hqT4lGYcOQz+cLWNPnczkUqMmQUX8Za+oarCFQoFUH8HfZ3AW5ugmQP5VvQXBIjcZYU01WHf0wuNU6a75MnnZNK1jY5MuprPO143q/NOu+7a27t0ZXOw6C4dh6o57izLgp1cJNl6P+QjRYOqyy6Kv4nAR7BjGfz8SNxiA7zbdPTv74qka+A/hLrCPloMO7ZCFWN8S3L8aVZ49UizPGCbMrsnB0y2MNFq8l7Hj8AM+XrgZr9B5Zpffa3avD28relz5eTa+P2qvrX1x7bXx2xirV4RsR/rq3lCJk9fgZ73n2a2BgiyI5H94k/+I4k2xrK77pfut3fEXc+H4Qd4TYPDE0V4QrpSmyioLbzzy2TISX465IAdYLYQlRwiNA/IvtGiyCVTy78ChIj+vr379//3E9/n7UZv9oY4DI91uAb/Z1v9Hg2olEanIQVirRprGghxdav68GVYgaZJ1SHUIVYQseIF7VS50pqFoCeXW6PX2lRSqR4OiG1G9Wa0JryNeQxo8AZPifv//8/fp+KdvBQVlD0GtURKPTJ3zwBxfPX6klDdg8MeryymbFnHJ6Sm6nV1gxG39eW8y1jyVGTUnajWsdwFpfcTxeuF98EqQnu/f169+YCtRosBTw1JfgG34++D5PLx0FCbpfrbU0aSM/VcotQWBieLOWyxVjhFKrPOIKsGjVqn1aj9OM109wXeSrVbnS4/XxY+wv2IOQazmCpXE1zZL9q+itc4UGS4dVthkKxcKkuTeUYwPuW59rWXr1yXMY35wkadiijhd6FgKBAFaw3uOQG/yx2EhkF6NhpRFVq1WbUpfDuwXxmsHR+NDhNzsVmaBKA6PdEHlhpFelFixBwOtG8b2SxhUyxTcb7fPpF4horzo+0Ax+Z/VOumPEix+qF4IFyl6a9Fc7753XYXn9dQtgBRebsq2vw9qKj3FFFTP34XAwhF3Qmd3sgvZK3zcBG0L3BEqFQkEjCVC6vx9L/KPzXSx75WL2/omBQEHM46ui1KU5bfDs+FDaMRGZwiqlfc4x12jyRLcqKlctrEEk75QwDqpMcQNqJuEc4yqVMhiLe9zm6K6k0kXAAq5UfHaWUd+HU9ztgrURdICVxtXb3a2QfhsSjUZjwXAYi0dDofhF0rU83w4OK0tIGqKU1Q2GwCFvage59uuxRYtFQa9iqFOiFI0OZhVzHGKVssEV+VwyA7ndhpgoXHXKKletRxUrolcCxD51VHJbfU3rXKUQrNFQ5WhUEisgWrGvpR2t7dn73uHkK30g9Pu9FgLhYsP69FzhYGQdV+n0cRKYgkB4qoTiz89h17LSoiSl+PNe93vdjxaQFCJb//DPn/A7fFrGtTiuXux3VRRFMsRsOPnQlCtjg6Vx1R6M046KVUHTq0cNrJKgiFFa9/LjXBm9vgFX5OW7XfKHFZsi/zEb8A766XcWkqtxrrZXbK8GXJEjk9G6uGDTmZzC5sG2B3RjkBe8FkAD65PnZ3aEEqgSkhT+ia/q+TmZo1yULJfw+7eYvo1eEqyis7gyvZd+kiv8xl+C2RrplcCLlxPYGujV+EuacqWCdRndT+c+fix53WTm6FCwFvFXww3hov7KIldosPRx8P4pc5vLUbmmIlJGLROLdDyrWcSfA1HyjWdOXWtLviV1D7hqAlaTXLWPU+pM4BE47bZunGP7WGePUolxvepGLyWJzSmCqleCkmMl6TLaHdersRcA4zS4KQA/Rfcs+XMQfzXO1WX0tvnxY9lbIN+gEVeLYDVMNCwWBudnr3TNEzrBit0fAVc8JTarTPx0vCPVsbOydsAxdjfcEg6ckSvxNjqpV+T7Ct/Rdvo2+bwGgvze69WGU+FCBYW/rGftObmfPk6paOm5ikqSmMspPQG2hD0llxMl8G9DrvD1cUOYaNNglJoKReqbxhaDBU8KfF2XI4SdE/9GD16e/IH3CVcnhzgXecDVQmFwmGiwI1i2xtbq6/q0o2cdV/ehTI5hBIbn+UCcfXZ0U7XJRYWzsXT99JjkvT6NR1KVUwu0uia5ImLF0fu3Z4ATTgk+DATg7yoIck3GvHirpq3razwmzWUyEJ7XAK/26Ds/5IqimBBFTXBFrvMDD5YjpU7wTJfWQB6pX5vrAnHwAj2GCSFgbBQ+6Rj/ZMM4qHGF09WM9cqJwarPDYSOzgOnuge1NW7cWTBXSpWHf5ZmADtStWW9D9WG5ZooOFn6Ce8YV2C5k0XWBzxtuAsFYr3VNOmjoHpwjalqrfZN68zFNkqxmYvFXJ7nKE0UK6rjqlQacYVgcUCGhE8oOYlORCysBHyBqABfDPAF29ZJvXKfnLgLbpNrUnGA9uw1Ac2fuvnxn3k/6sb8UxsTsrZ2dVwl87AZwZoGsTneMuFkErKNy3SxJngYA5dTdaWPg1E6uu3fQH0S5FaLnN09tmogVAI5EOVrAnwITFWv9Utt/q5W+R5Vj7nyR1HNX01yBb8DzXVZBeJbczZS2nZzwtcnBnhJtHEctC9R033QoFf2ku32TginGAODlR3Tq2YTb5VuUlM1fQufEM5UlwnOluPbR1wdbVQqJJEpgz5dVYAodfUIWSBULZSsb6hV+HCnLnVYBWiYIDChP9su9hLBmuAKbLuUo5heU+IsyZQWEqfVK8COc2UeBx3QZSWBtZwi5GEGS2ewinhbOflBbeWN7ZXzgxxbXK0tm6urq0oFsJIJWdVaqVQGpGpqAQOWGTw+yjUk61v1esiVRlZV/RyBOayHM+w4V6zEKiGGErsJk1w7EJPQQZQgJ0No8ROTaX3GlKsdpzkGnWaRDaF/IdtuOd2u1fbp6xkGKzDVMrGMNIO17eBSrguf5uqq0qqoOXKBr5UEgReEqsYU/FINgHscuKu7RqNBsMJhYNc4Egw+87EFMnfoj43rVS/QA6hw05gwzF1pF3Tjr8MPDu9ma3DceaRN0xNgMTP0yqlYjcAK2jzF2ViMK/dYZtS8ZWLhPnpbXK2thisULAyFgnpwrOoQBkf4sAYuq/VY+1YlcfD6DhSlAVr1DXwXrm812DbK8MnyxjhXBUk9wNHOHSexUktlEpwqWo1u6jhNp9U72ujGeP51hl69f/8KXPmXwdWIrK2t0cnzrI7Uha6bmJMZ8PnWlixXE1xd+oUKOPWWgAcvgiCXBQY+qNXwZo9aDTPoaLRqjzXNZPXvQFYwDAJo2pLR87cq5T/jXAWiHG3CFVGhwfuwY2w0JDpNbtkht++kuEZCDYzzuFqGXvnr2/5F7ZWdiUVY26fjCidBNvv9nkFN32JgeWxxtWy9utzA/qaSwDMC3j6EsiUQpgQe6zhJgATFAlFSIyEGwUZjMA1MrfVs4WddTXElcZwxV3prnmjQx+22emsTweq4S9MJGpBsW4iDzu2VnissGl3MXm1YTberGazRPOSm2uZVbTK7R2vL4GrQQ+iZPSLNN/3s8veDZIg5uqoS4QpjoYDhkFd4GUIcQkZKhlWU4H+u6zttzhzuCJGqCjo0q1zp3XqEiwJP6f19WgXrGKJht5vGlGsKDHxqHlc7S+DKvzhX67YmrL0pDEv8MSVKwCq4TeyV0wvpPXa2g6vw7aA1IFktLPfEtCi+WynxJZ4XqJ5CoVDJmNGCv3y/SvBqVmvXwBa6dvReMu4j4cvkOVyltNvI9Tu9RKKBPOFhUppEwjahLE2+BmxWyrpeOc5h2eRqY5GqvoHBGgoW31QUBf8XNmyZcJ4itZlm0MBaiC4jvep00Lqj8OCMFQCLFxhFwFM8BQKdwMstma9d3/HYPyFg7Kv21T0hvI9cVXDS3UyuRtvBRERX0gVc7YNAwcYwTdP76eN2dB8vLDw+B8y4Rnu+b19cr0iiYbVxcCLjjoORNbAUBd4YSqRM7ZWNvi8bR8+j7eCy0u2GXJFYCP+V8ForgeHh/yBZqYFcQSyEWMfDVrEmX/MkHAJVfG2QxqpW8UoZAWA006tR3Y3hkY3UjUo0rYqWJDYaYnR/P52CcChG0c9HUpbi4EIZ96Dlw0F7amV2uPOWzO1TwaoqEAh7lNSLF5+dS5OdOgaVJd/a0lvmjbiCKAgiVS6VkCmhBypF3HoVmcLtIGiSIF8LLWIFwKn3Oe7u+q5xVwUZw8HneJOMiW+nuRnVXFyDxhNK4Ap+lvr9vighYyQaXoKCAVgzuAq7Zt4QYBU3vw6zel29isfm0c78JkL9HeKYwQpp/c7wv3Av0BTjboOaPodR0EIcnN4OegbnhepcDnU2h63IOM0VaA1eM4SzL8Cuk5IVBW0TQFQjnl2QMZ9wXWuBiydcNRqJfj/RuKuRC9ZkMFeyEVfARYOD7V0iwRl0dmEQTKOlkqSo1MQj/SaCJYoi0S862pfgBVLmXO2Q/gnXbLbmw+Xf1nNVd5jHshEHSW2fCpZQKpUYRqxu3d+6FilasJloMODKoL190TxDS6i05HLnBpxVC/6WOXBVCo+ZBjBTNRkz7hXw7XeNqtwiNr1WvWs0UK6uqy2iZJUyX64YcUXsVQPA4hJce1qtJLVikO6LgBUFj6BYTQb2B30gC+/uhhhpwNXJcuOg37+94lrRSbTiW6HsPbnViwGserl+b+vCzF7NL6UyuynOtm0nKHmWxlULk6Ktzs0NvFfBKEi4qmkHhDKIGTzRqt5dX8sy7BIBMWSqj1jVZAyTeG0tvPknuaK7pKAPT2hSkQQ9eaSc6u7TUWkfK2ykflMRm/BlTSAs12f4ZldSb4W3nGfwLrQhXGw/uG5zkjsYLGyIAYslMoFcXmzOqelbeqbBZey6hih5tHEc+g/nctUa5wrlCuJY5/NNWW5h7p3pARhkIhPY9Bo54RFgB3hdA4xq6N2v7+4afeTqGrgiN43Cj0rJb7ofbGtHgYnxk+YGINUUG01SKSLmehSrsJkcy+YUrElCp9WFOGqNK+/quFpCun0yEoLBuidgKYGAkhOV+MQYZJfz2bWW/JVpmmEgXMMxL2ue0SS0mfebTnEF3FQqNdSrGgl64KswWTdIg6o05eBjocqTs53rO5oGDaIb8GQZL6wVEKtKyXK+fRQHiVJVmyLV7Dd7VHQfwCpmTnvwURNj5H46QTcscbXYhtD7qmnRYfMEgNULBLIKSy3RXlmyWC5T2665dc/aqOxvTXsYmnoC2+Co2mPC1Z+WXOmUazLYK3JaI2PZcY/nr0GxBLL/w8QCcoYZeRSufgPPk8GSSyI4LgyCsEqyUJ+dv5qmCyIk3YiScslck6HYo2KUpXLsBVLWwDQWJkwtcrWzAFgLJxrW7epVXO1ODeFQwAybDG2dJsNLBGseVp9cM4ZOTQ6kWhsv/htGzIG4DdAb5+poA7mS+coXsrWrfWthgSjyVP785d2bUjzQQ7JauA8kZQ7VptTGc2EODwpFHqSqxDNyqVSeqVftQeGCUf4KdoGigkOgcuz+pUJmFCNrjW5DlABfK/mrnf8sgbXuIAziESFJX4Wei8/Pz+zmvJYJJ2DNOCA0SjMYgTTr6UFsHPzKFFcV8Ozw4wvapBoWvJACGL5cYAKBUrwQD1HNa3KAw19j4gG5ukNUEKy7JmiYzJTIcE5jrpAnfDBuHUyB7oEm0RFO2ReZnpKOYucE/G/c4/vNvtToS1JjJXFwTK/qq+7yMm2eSCaTz0l2F+zVLNvujKtZaYblD8ab5up3BbkqlVtlganVWjJyVQMbXwoUAoH7TCFAivdIScw1otVt3N0hLVjgJyq4Q8RKCDN/RauJUdOe1EY/gRNEaCnKMihauVyvd5rrw/YQdoV4fQy3mny7d9uqcV/cXr01aJ5Qz3FuQa6ek5tmNX1OFcszW69cnpVzBf6q0gHJ+sy0gCssKibBrvXw7svnz4FY7JPvvlS95uXadZWMseerTQ6TV3cJUjZ6lwMrJuP9yIb5K+zGaSdmcoXhMSHi/o8FmcLp6fCTKOI12ngjESa/5nK1WOfEbK6Wkb4yaMrZUicnPL88P5/lzVomFjx5/vQfc1VpgWtXs58aV7Xyu8+ft+5DIY8nFGJgVwg2norFwhRw1ac5hIq7k5ArVsF71Ri5Y3Q+qLYmTnKVAMvEcWNs4TxgiVWaObBYl/B2KnIYAqU+l0qtPH+17Q8ukmhYX1+3Vc2gHj1rBiu2dnb2cootE3MaBX2W06MWTgpda0usklE3iAa+vSzLrUoJuIJ3HlvyI4Q8+fPNzWfmZ+j+ky9GBUjGQYllMs0qVsvcqdYKC92/XbMK1pjiLWvW6mQi4PkTBK6xTJaIKoXGqkcVAa4miZBSgzM8dyb9g4U/AJbliyy3t2edz2zUzc795p74WZ0AaWKwXH/WXl7u42CvZi57V6bORW/Q62zvvPqT8Rp2UE/mRctMq3LDCDUBfDupQQa5+vIlHvjjdXlcYc8n5KpK+TKKWnxVbbS5htaTc30nUgKeKpblljWuIIBqLN0lRvPVACKx0WQoJcAwATbHUFjh3mib1Mmo/YMmfam2rk+d5MpYpOZB9XbGUaDZ0ponXK7nl7NN963Pcbu8k3HcwNUnn/0yiDkiOOnbO5XKww3pmGB44IocLN88fC6c7HhisdhajAesYp41hWcYcFfVa9j6t2lSinx3Jyk8NlzImKPwW+AKaBrg1GiMhcJ+gs5RqFiZDFWVEvqxNSuJg9YTDX5HwxnmcLaldqeCWj1n59mrAT8uq57ddnH7nGT61Kz1NSv7wQreq0Dq2AWyG4Q4KHQ+v3v4fBiDv0qoxPO9mOflgmFCp0wP3DRuBxsNGuKglFOwhqYsMz3YFPot5NtRrgAhoIpL3OnrRhMNjo5wTSpXZE8perwbzJirP8vy7f6ZiYaFL6KfabDOzi5ih+Y1fc6VSY1bJsri87xGngHB0mbtYQWDUCPlxZ1OIeg+CQmtWo1xra3lldBFiKJOM5iqBK6wkbAPfgvCpwxCJwit0px6USQroXGFBQ5qbZU28jHB9RtSKiKx0WTxNBfBE0Wtq4Jrz+VqwU762RUNDveD88Y0oMGCLeFZkqJO4s9r4WUHPM+MxolVbAfNuCLFMgL2dcmELBy4R/nCZUBNyYYvlPzp6fNafi2TL0bBtXPEueNJj0Bq/vhS2Tjf3lYHQLZp9ewZkxOYV7i7IxFRLfgjifiGSGPtAnt0lA/lEm0cmARahi/AcSvWq5mJBuejGYxaB6cM1vPzRXbXir0aBUGXRaxm6NVKbgyZqmdArm4qV0KrwpNuHHVGAwpXj+LBVCkhppor5jNrL+kXXyaKXCU4HP5BKmkE0CsG81cVI64aDYlr0xxNOiHAYnEELEKYVqGc4ho4Va3Rb/QTHA1cZagchj+AqqGlKUy52lmWXs1INDgcATmuV0YZLHL0zD4/Z+LZ2+Vb9Fkzq16DK9Lv/NApk3Yt2AziXAYBi5B5ch2EojBYYtXMsazn5Tb9cpa5jUIQJFz1sUaLV8B+9Xg8fzbIX0lq+Tpg1dbOnhuDyvjEIAo26DR4NUkSRbohscX9YkbBOlNSZMpxdDvRNq7rG3G1uF4FnfsrR+5qaLBOTw1vmVgKVx6TlPun1XHVHNsPdh6Ib8c6d5JmwAfsn+fxTqAednM1xeLpaebiOZ8/Bb0CIblTWwj7VZ7p9bCY1vAcB0dg7QNYeJrT1WrcE1gJMeymALECv9btdpuSKNEN8fQoeZQJiVgswUH0pGn8aY5eeRdOt28vwNWG1QFFUwYLr9BSFOUkXrQ2p89W3eis7eDrxMFW5ePDuxJpma8JSBZTAhd+hZIFf+vT6nW/32yKbC5ExahYTNmn25yWGEWLhRWjQgnvcJ/SK7EhkdlqWJPQ3acbtC5hNWwfJIrW7dIS8IVfX8wXi1RT7JNCBgyj8GVmerW9LLmasSFc/CJ691vTDNZ9VqGUAs7pW4leveKps5FetUCxhJ4ANqulyJUyFQ6Adl0JpLxPoarX13h6J0q9Qozq9Wh1f6fl28mOUGiR6r5pvaIlPIvp0jRWJeCM2janH/uPIyL3sV0Qp7NHyc2OipRTchLWyVxG6X6DLJqbw5X31bhaTjGD3mBhR+r9rdUk6LDY3aJ3//R6aQaVq5yOq04Fm1FhS8gw5VKrQnlcOJfhSg2EVA9HYZEzYGxtoCj6mIQviIX9fp+0PJcrskxRRvn2hgTCg8oDWEkNtYkihS3NaVL5TqePsZ8rmm7T+2n8w2ArjoSAKU14RwQgu9IrcEWyDNsrq+ozy4yS2r7rGh8/TS4/DGpcfXo92z6lV51Op9IpURD9emDAGZ+LkR8fK1dkYBFD8aQ1oik2iedptBODMe93NRxiWxOqNYEXeoxR34TUhy+T+tjqpY6KgTecwIAdgjiMFiIqnU7jcNr94TRvxA6kDSJgF80ZfMDNiINeR8vgJMfYYM2Gat2pZR81T9zXvgtx9nkpVccOep09y2xOneLqY6dyU+opDI5lCOFVXC1tbwjE9MgOkdwTiBn2QdFnKsGhWPGy0MQCLGKv5Kk65Aa2AxJhGkBDBnu028fn3T5Wx/SoXI47BnSOueFngH4dpwl9KmxtM9+Ofakmd6TaGwdCTqXDWvdgfU5batD6aFt9l47akDp5tRd1//g9MLumb6H94CfPf6hX2AOPDosMuP7pwz4cgYwnQsHq8eq0xyqZUIQT9VSwcFPXx1No0DRsTIU3fjoONoAp0sCsTotJk6nb7cj5uZRLJKRcL8BQIs4ogj9HG5+93EeeiKKhVB1FCVcz8u3zLtq1HAttD4Ocg9Skghn5LTRY375tHd7aPmi2iNmrbgen42BFEDqV0g2EwaxnLQbBsMlfVciwIkynf/uGI9Wqg5m1mvNuNFTbDlpGUWSeA88b1vV1pX0iPHSak9hiMnp52WifJzIsjaPac7kml1KFCraZx+02DWJFS1EtWBIW24llx0GrFQ0WStsdWvaRwbq73oolwzbLF3RQuf5XuboEf9WCzVypxARO8IYnvPSBJ5MhsUyhxl9/I0sbpNbXBow2yHYQ67GaVYpS23amuSLX4+DohXRX7EaLyf0iK12KEk2zmdPLaDudikocmcaAAtU9BrKi0WOJbQKGx+jEjiXgzISrgurbl0OW6YbQoW23hBZmRr/L8fyzfa4s6ZXH95ppBo+BvyqVbkqlXuAkq4Sws5tvVR5rj481iG1NMu6KVLerUyDVUcjw0FdBa8LzYPeBLCOuyC0pqFZSNxpNSzmRTaUkLtVWsENCAqzEKOhTM5qmybAi1KlojsUyZFYSJVZkcUb3zPzVSrkKzr/AZMO5c8ej58eSRXvloGDGp13f/jpphkmu1iulslC6ucH5E6BVFPxEla9wniiYLJAjcFugYKBM6LH6Glp311WSY6hhp04TZ/fzNcYwDgJWUVGUulIuk1GiqeMI9rRyopJL30a7IidB3IPn05LYxRwEqFS7K+bIcDVakqQ8lRMbK+VqgFB929lwhnlgzazt283W4ie3vrDdUj6ddNkPhD89r+TbSzieCLiqlOQSU8Imq8oVYlXutGpVsQkui1dyGOzIiD4sRL5uAiQkJYr18ODuGYYRSsFprsQmpqQupX2s2culJfqco9vnEPTE3H5KopqYaO+SpDyNEyDbx6k2UJY7iqJjP6ZpJXccpZeeZzDiKri9xFMciw5rayuEY5DDLudc+f53uep0SgKA0WPKN50SjmbolSu/sVJBESroyntYDYNaxqsjVrHZiwJ+ms0eg30UtVaNxxNCg3w7ncvlgBrc8OUohT2Ocpx4jiP5jttA3KUk9kUJLFa7nYYfx8eJFAeI4eUL2O6lNJvwRc1uYqX5q5kJrODiPV6zuAKDxcQzz/a5sgrWf6tXlXKpl2XUa456ENNCAlaNyjzVK5dOXGs4s08RcP42REWIhHwuh5e8KWRRpz2ULaFsyJWoKCLepYqjYXLiZTrVbUrAWjdFV6/x0PH6rqF02+jXMRNP45Ve4K9ElgztAwMmKpQ4Mw4uLS/qKDFqwbbP3BCCwSrsFtcW48purmFV20FS367fDyISN9gHT+wVU2IoBb2WIJQYXrh3eUIlHMMtV2TAqimJPIMDUAQBNoCMIMNXUBgDK0Z1fZLEgj/KsXj6x+Zw8FBUkmiW7dL9Jte/i0Q4vs/hzEey9ZOko0Ha/RaxOgbT1az2G9yrxEELiYZFbkk1M1hxt017ZTVH+trVDNN5hhI5GAS1AkLQvkNUvPfHAlilUC6Fwq5AWS53yoKMs2objWpZgHBI4eA1bJYQ8AtLJv3ONEQ/kcV7ToEwpSEqgGVTxNGQYiJyLbY5usqd48xHLKQhlkpLtYN9T52nMOUOf8Jlx0HjO+OCThJYGwsd5KDBslbT56BRxxS+n65PFtsvfCaNXZ9G113O0ivA56ZMdoNMqSagh7/fcMsQ+HpyuQx61SMZeOx0Fq9xTC3QxJCfcTQDqUEm4xkqNwZxEKelsZf76S7eaCnSzUYERCuRSkTF62u8RK6fOG6nJEmM3kLUi2ppdhqgoruJ86h2jjMjf7XEOOjfXrwM+a3VM+dBZvRN/OI5Fra9Frn1Muwypkhf+EdyXHaPKYle7eu5AqxwCjImORWw46H7w5DcwoHbZeHQtdYDjii+etdgo3f9PtYo8wreeIL9Er2egCSWcPbtzfS5M16HTXQIfiOpySWkBtaxtyO0VK0msG2wwR0fc5I6DpJgBFhJXXLrxHGKHBQmEmZcbTjgyvyGy+C4wZqFk+2erhkGa5ddm8LFcmmDy0kkXFUY9ExxVbrpYEk7ylIP9EUI3Ssij8315bIcCHuwVEGW+X4/wza4u2pNybGn4K0VCow8BEOwZUqvVKp0bozqRS/JZhCJYcFcQfiLNLsprtu/7uNtElyfO45KWCSjTtrGuyfadBtCId6/mt6/xEqa6X4c/JYUCod/6ob9zfX6YALtvKnGeoo2Nvxzm5xtdThb4Wxzy510YK9cqnN3dkq4qu2gGgd1XMmABAoW6BWOX5SFHqPgWTIZsSZQHhzrwTf7d/1sBi+ZqPGxGHWbThdDFM6ALJcociVzuTPtrwCOWyxv7+5H9y9zUUnBHkI6kcLR7CTBen1Nt0UkT+Iaaa2AgRa7SBd+cbeL769Sr3QaZbAhdHpRqnW0tsBe/XTU5zyefreRxXotrvyCjDtCMFjk9mqGDHEXiI0HwGpVvBugVr2uXvd5KsOy4LOoUIal8mwOnbuA00h7vR7uJ6fn1jYuo3gauB9lo1KOUrB6KyolzrnueeObeh7USHTBXUnSYDbycardVm/1SuGRM8eZ+6uNZZw762Y0bK+mFWfm2r1IOrqCXuNq7IJ5a2CtbDs4xVUZC/tkMv8fwh3wUerlcjlsbjtlk7jdI9ORa/x1NXN29pLM55qnrBIAtCiB1NbgG1a43xjoFU2TZDrAxUm5HFtki7dH3cj5+Xn/+u66X71uSudpzD90OVq8BL3qUmIilWpLbTx1Tp0n6OiyuTI1WAaJhuBKs6IkED6vhR1v+HRNhdaPc16Lq6ONMvbRY2Ee0IVDs1GpKMxLxTK5XBkzVLF8XgTNymCjvi+TVJTMUTJZzOHARoAKxIop3ZQ7n/0GfV7gqbCyOJpOtXMuNplM3t5KKbIh7DfOG2KaSxzvRxuxtbWzvLRPQ0DsQbyketI5udiLa6dncVXfWRCrMb2qL79nYr5zd5K9GmI1RpPLWmHDqk6dp/1VuVXplIVy56GDFygBX0wJPpRLeIUEpjuxkavHKnw1z55mPD72LMcrlHLKlBQFoUKubrBXzMC3d8WmiGXrqDr0xXPyiC1eSvT5eaLfjbbPE+egUwmIe93617U1tguqBuESh0uIEmZLAbv0srkyDYP+6YqG4MIt9PO5SrrCCyaqBoUzFhVrpVxd6bkicz9QsZAi9f0yWnXc65Vvbki+gVIEPueB0Hd6kX8GZwUw4SU6ePbDMCV1cMhNcDovenl5WZSkfXLxG53Ls13pmObOI43rahdv3KX716hb7dO9vy6JFqWGFP76de3sbwb0qp3movv7oki3l8uVxUTDUgZAzufqOeyYp4kUlcVzwpXZ9gmu8NyZkIWXpt7c3JSFQcaBonIKnuz0SphWl6mLGGwAe0qMTT5nekoTTBe5YlUuYzuPob/iLi9vk6xIirCwr7nbPj+G3WEqJfUbXdz9tcFhibBBlPzevcxltMFJrrW12NevYZY+3pck+jIt9k25OnTAlXkYNNgQzt0Orq8vthuEtRZ2LUGv5p4X/hdcVSolBr37O7zJBHaFeNNEKcCEsgBHk7kB84SZU4FiwGLJIFTsEZsTWazLwku85IrK1Y1B/gpoOLoUpf0ozq7FDhuIgFICVImGt+TlJTgvUreXSkjihctztlbMsYkImDKmi3VZEnoz2jTPcOhIr0yxMufK5sQ+W1z5wosf2fh8BttDE658r6hXZRzcgc30YNxLsMUDXkqlUDYGfpyXISiWKuXe6SmVuyyyPdCwTBHsFZXDm1LxBkxMUQBZwNV0nuHy6JmVLvfJdIacKEUg9AEsfS5yjlejknEzHLneJBVh9/7+PTtb+3kRjYhVUeqCaxebjSZ4ruVy5TXlatK4D6AK+tW5gPDZ9ouv5qHlCltKsC9Nsla3HTSKgyVGgFAI3zI04eQ6ws7nEuzxyjcl2CV2yr0YC3KlNCEw5thTNilSPZw1WmvJ5VKPCoGiyYZ6JYGlEjEOpjmuKYld+C3ZZo4+T6nrOAGgneP2MMFd/P379+vXv3/32AQnNmgazH6jT4v9vln/IHK1xCg4yZVGld/r+qutr1/39rwHQcutg5bOdZzsBH1a67Ou3N1yxv01uap0SgIx32Ws79NyDuQ2QrBcwBVDZSlSHEpOBflmLlNkWaWIYOEYNoaRexTO2Z7OM0TZYpHsCNNRSZ3VgEc6qeFqw6JhTxhpxPb2XKdna1//rkUjKfh0ECupjz/EmXq1+N04usq++pRg1V2goRpUQBUul9e/TANvaeKVwx5Vu00TU3d3zbt5Yt5+EGKZIFQ+VnoY0yAglmL4WCFDrbC/voeckLpjvLlLqFJ5lhUzrIhdXgL8Cl7fW5YN5skcFY+ikkhfRrW6qpTaZQMxEH8QxcLBaxGaoS5ZMZSTMnt/L7kci1mGKDbfS/2+yf04J+77+rZrxoWWNhGrb/vr2+NdqV7P2QtS9Q8sQhagBd/vHa/f2hWp47ekGktZeAlxcNhhPzMSqkmsnytLM+C58xhX4LtRmfCNYAUk9UrgttBvoXZ1yliEjNUyAqP0yMw1XsHJWIpCMTWBJLlw7sf0/CvwV0Us6UMsyCgGWsWKdNPTbVQsjIHthMhIifNELJeQ6n9zYuxCgs+IRruk0LSxtDg4GQYPJuVpPO3gIlQBUu/9G4SBjQMv6hWsA0tTr6zEwfDPZRRbDVJYLpMgCP9LaLnR1dn2Ka5IkQtSVUHd6eiWek9956Ykk0FEtSrOfGkqDOlYrTaVXo9M566QK1M7BlxFj5JHyWIRgyBNLtelufPzSOQ8dZ4aStcxFiF3afjjsKFc6vI+F4lEA0oEJesWxM5Ir5z6qxmnOJOlfcH62ssZrL/vD3d3C4UArEIhvru57t1DJTwIri9aKzrUq/AyBGsyaKowqRpL/sRfv/pWux2c4mp4HX0Ft3cVrKmqgIcnPgtvE0enhVzBtpFXcHy/QhHxwhGRAl5ICJJF8vRG/oplAS0svgL7jqeFHBh1bv8SDXsXS5ABKnLKfMxFLy/hs6O5gNQ+F8Xz83Mai9z309zSuNqew5XOuG94XxCrv/XNQiA0XCcnhXjcfbDjPTg48Fu5veStFa6WEghVsoY0ESMI9D89/SLrx49fe6hYr8cVmbOtoYVxEDtrWq0OybIDSVW5TN5HLYMn1YYcJIpRL6FvkcHcLVQ2A72CEMiKOIgvykrRdFeSLiWaNMonIu1oN6EqVjrd1oJjGg8UxYASPT7HfeIxHSXHOMvTq5lY6bgKvkesXlybBcJTlorFKCobOjw5OQnEt956zcGyuR0kXC1+lONyjcOk0aRfP56+Ancul8f3WnqlxTxMVJWIbFXIQCysFgWMZPVjPNvB6Cfj1RLkIkuSFUWNwzm3OETSoL6dLUbJNc370UaUTu/vq30RCVrqcnhJCXDFcWQeFmnJSSBN5ymOSwN82oYxkVgiV9sWuQruELU6jIeyoSzOFgCmtBUgd3H5EazgvCnIVshS60QXwyrs9T49GcI0tvZwz+Z6vTjYgZD38BGnFeFqYTmWwDA8j6Tx1ZqqZiT5UBbklky8GN6J0yMFMkwPE6Qt2XC+aLQoQgSUopekF4fsCulUWpK62AMtdqUuNk2oYz/2i2xUHSaTIkktjI3H2mS/pcXBOVwNsMIg+PJ3s5ANUaensSz8bfBeqJwSCgSYAJC1uxVEzx/cmGOvrHH1E94W4Sr868kLevRr3tpj67H7+1j41eJgC2vUS4MzQkZdoFR4pQnOuOqgfcJzwAoWJBOuymXSmgrBAefP8FhiY3Q/Dnqm5iX8Rn2x0Yiyabob5Y7Tonj0ktZ+fy0D0VaTD23S8ZVKRzHHdZ7S7u5dEldztoPYOqH9dIZY7Qay2dgpFVLI2N1ut0tDlFYYdPDuwtY6fvV03spmFFR9+2LG3Vf/8eR9MufqByzys+uIOjwJhQ6zrlfy7WUc1IeJdXBMAqlUwJLR8k0JlAhnMMBuDz4QiN9qoadCwVLLRJleIACuC1vCZMEg3y6iXuWwarRLd/eBq0aDVhsEuwDJ/j4Zwa1tC3Hqh7ZHhDB4Prj/ZGVxcJordUMYxJ0gYhU7jYWUKEeLOYrEQCoH/6dQQ7CCweDsfLs1rtS1AFfbxlypNP2C+Fh/wnd/eJOZw5P7+/vDe98r+Xa5VNI2gEIJIxvTw94v4EruVLTR/62S3CrjpQFltYtC4HtMCX7Af3iKg1pmOGe72eSboiL2pWhf4tC5kzFr6TZHtwcrMb4wCp6j04oMLqNYDlfb23PslcZV0IXeahOwioVCItfNac6KQamiJE4MaWCRbouF81eDVhznXHmnuXp6CsbCP8mEUfbuLufzIVcHL3nC1f1h/ZXyohgCPxLzXurclPFUsHTTUaf4VVqPZMeH93WRIX4tWS7Xaniog03Q5RLuCyvlz1gKMc1VXxSrVbHP8yBb4NPTiTYXsbdSy9SrcbgOTK4hBKpe/sRhCxiiokDRcDGErJwUIoq1G8d8+0QW6639OLh4VvT9j1/IFQHrSU02wA4xHFOTDHd33779cFE/kCtW5er+3vUqegVa9ZHoFfj3B6xrwCpR0KubN6BZEOewxL2H/6zYpSPUZLxqCeOejEsgrgs+u2LUNyFiKrVfxT3h2H30iQRH43R3UV14dtiluekL61OGcdB9ghdbHtb9Fm8ZnKFRU1xtoFy5trIxCrHKTVA1WifxzeC8/NXbt5b1yrT91MI59Iir4Fpd2xb+0GwVD1zdMU8XwFXwJVc4JFgd/nydPMNH2A9+1Mr7Pr/Z2nS/XYe9kZd0xnpG985hnuRnGFM5DDZ4kW2hjH0WeERomBdFdrpdMu1Wu36Q60qwsSKWH5aiLXy/R4pP8ShSxJPoWXqlthyc/PljfDHq7LtRZ9TurUNgC56RKEiBpZI4ZcjUOFREsbbWASyL6QRnXFlbrsIvzDMgRZ6nSZsV+Pbt7tuPJx9w9XTG/nsSwrPVw5hhmc2gWMLo+FtX5WVUZ0/WVJ4BpermpuB2b/i3d1yetefkLakcnrzpG9wOpgJuk2u+n7EslseQrWGZJLgM7w3ntJuTkKio2FQopSmy4OGNXhw1jFBHgTj2esBXlCOftZo4eGCgV8Rd/T3zxhH0UC6nD4KTXJ3s7gYHnfMO252XdD7o3/u6t7eDFHmmt4P8t2/MiKvAvcqVTz2rdn7n6vQZpG/qfBCIwjojz1ryluQjNYamlh6C4/Tts8dVPwyAn69odczG9w/iLQJdEe9uzkl0e+xFzH6DFBCGM4pCqF9NUWIkQ6789WWVXum4+nv29x83diSF9MtArwKBLTcOOl5oO6jTK8dZ9w9PT16vGgc9JpmGXz58+Hv5byBL4mDsFeIgEvUc3ce6zVRkmDJSbwbUvtn46xED8WrvH3nCwJZMkvQlg/tS28gUhDhFH9siumty9BDr94Twi+fnGDVzSo8JTHF1YlevLHEVDPq3ASvX7jRWBlyd7G5CGHRvOD4bXBJXnqdfwSc1MeozzrkPuDr6t3B/qG4IfavlqtvtRrVghZPNUmP7fZ2ITMjV6PrcNhc98oX/BErl6bxoI0GL2HlB4pn+Ml49nITXwe+l/+3htdXF0dFu1Igr/wq4eg9c/SlYwSrABOKEHRPPbtdf/XQ5DImejV9B72yufhCuvibj8QFXnlVzRUbLatflphKGXE1FweGF3u02CXX0ZT68EZiaW9ukGAaz1fhZappKF+pS4z+NMz0Ei1NH39Ld7mJcTR3hHJgEwr2/f/+6Q1awOmFOtsj+YYFsu44rl+PkqCf4Y3CQ4woay9UP3xNsD/eiha0s4SrrWzlXUTOuEmOmZ8pgjbhSv/HFTH0yDgYoNsrpXl7P1UCs1F8h7ly9PG7IV2rs5RfUK4v5ho06lhzvjnNlgtUJE9rdxBEL7gXs1fh+0JlgfRgd5IRjPwyggh8u5Mp1G/iX6FXo3rf8QOgz5ypxPvymooBoWhLh+n1u3BZNcYUvJLHjXImXAz2c4qrNNRLaKyV4fG26yUXaEpea1ituOXplg6udXUtYnZyECrsQBTc3h0PV7MvVOFcLH+TEwj/0x4IkhYUPP8JB+Mn7wvxL8levwZUuDoJPTmg8cRzeksvRXIOORKrXbUArQiciZBZapFEd+Pv2MFJ1o5eSNM4VDr8avbyKzLnKVZ9v1FIpOhWBlxdocPSJSjVSrcAnwVMgW+eqds7jyr+sSgY9V/9sF6i5W0FQK4YJBXZhP+iOu50m26f0KrzIQQ4wFPz5Y3SU8xQLP/0KU0SvYjHg6uClp3KFCffX4yrVr/b75Ar4Pl1rNqpVWmgK1wJw1Kolav1+tcpVq/0mR/d5DmLWOXHtnPadxzloU1xFh1y1ORzLcI7Bjm7AK/KAT7Xa7Fd5eLcPktisNapCqtFsiHyCPudS55HzeXHwxDJXltPuG/6/X//xj3FluBMErFCvAvH19Q0jrpzmRR069yFXTz7C1PNT7Cn2/JR8SlLPF0S5qDA8+F+of0Nqwt21/NtMzLg6plsgUv1qk2/WuFq/es33a41aQ4BveoS/5hvVPi/xjQjfb/SbzT4QcE7T532+PfzGz+CK5puSRDf6dLMpVXk6Qtfa8Ps0+CqgzAt9AK3B8w0hIeH9FiJAhvcdLo+ruRV9Y1xtBKiZWBGqGKJXwFXQHd90VNlukm93xNWvMa5+sM+xH0/Pv55/sLFf+Qvk6uknPARflH8P1Q1hGLj64Fs2V1cG/opLSS2IgA2hIXC1KnzHeV4S+rV+rR25lvp0FfWKFrhIvxap4g1xElBWbTSrECvnc3UMWsf1BVrkJRC7RAReqCo1qyINr8lLNXhVqd/vCw2Zr1ZbfKLVFEHI2rPi4Il70xpXts4Ig8DV3w2dXjEnJt4K4QKuNjb87vjuW723crttcaVOFF2oAAsPcrxBkmJQuVrLJ4NPL79envJBigoSrlz4cJb7Vz14PgyvZD94Zejb261+pN9oQUTqgxwlpEZK3SRGUjgKNBHhEolGO9KAT+pXgbNqVazirUwNK1yJgtjgahGapxNNKYG3F4I2cmQTiE6KlMTQDXBx/SYCK6ZAxGb5q8E5jt2m1HmMBb+OczXQK+KniEbpV2A3CFzt7r7dGL/E0sb2cBmT210He1/3XN7hQc6PfOwp/xR+ooK/fgxOoH0qV19UrkKr50rnryDU9RM4+SWhbtVSU/nLCGKF1QiwR6QhojVqQvPYQhxsd2U6xUEURXOV0u0qRzvMYQoCDbvEiY0Z/or0pSJXdm9GNeBrvBl1Y+/rV/84V4wRUQOu4EuAK/eoDXVj6o7U2b5rOg46iIVPw4IGz+jo5od+Ea5+/VUPCMlBDoRB34dlhkKfGVft83O046OznNE5ziCVNTp4wSZAiIBVscZZ4qoqJdq6Qhkt3zqWb9flzeAXz2fkr9zW/dW2QfXxgXkgXN/b+3oQn23ZSQwEh3USKmz6/dsQB93r9hPtJlw5OyCEOGiYcB+BpR7kFHUHOXOupVgeV1N1m2PngwbnOKlE+5jrWvFXHJc4HiAzeY4TMT7HmZ8Xdb4fNOfq7c7e3s6uSeKKOZkIh7vubf/25q6aGXXi2o3rZJwf5GBefUKufj09/XqK/XjGX/g6xtUH8mPVvn3GOc7UkbMuL9q2tB/k2kb59olz58QsrrrOubJT2/f2YG9vbzNg6NlPhhvBQUyMb8Cr7e6SRIMzrAz0yj5YH4YHOT9+agVYwBIV+/XjiYV9IewMX6hncpCT/DeOhTL3h380uVoiWDO5Gubb0UQlRlUM5Lse0WGhPx+0oleaHKZMqo1T6iuqx9mpeVzZiINTKdHZJaPr63uuvfXCNFYnBlgFdre3vRtx1Ku3dutEzfXKZbuywecfcuWCeBe7CD5nLmJ5iv1xnwz+eD7N/3hKkgNCVzL+r8rVvQbVEiOhzzVPr8i8YpoEuzaAhbaIZi+Ll5FZ54NWuBpRlehyCTXwAVI4cA22n7A9lPD3I3SnErP91QlwVfcvpb1rLIHldu3tEYMFQW86Bo5hFSq4vds7bsKVs2S7ab2os4McPK9J/vhBsb+Aq6dnNvYjfPH8I3nx/OvXs+eJHOQUBlzhxvKDGgl9K+GKntSrSDGaSmWiHDxfvMxE2WImn4nQ+UsWr3vjLqM4VwiTD9iLbFOv4DPJATON54HYX4/tFKlED69jEiOc2G12aSzpS5FtwRyunOavZtclbx7s7bggEE6o1cmJQaYhjr8/2Kvdt04qr5bHlWt4kPMjCFxB3Es+PcfgP4r68Uxd/Lq///V0QZGDnMCQK88wEn54Ba7gjV6PtROxRCRzms9k8vjGZhJ0hmXhXXiIZrjLS0CsTWc4G1wl6G7qXBLbpFcil0hgx0RTbKYkMSKJCj6kJKUJS1Qk0gpNn8/ZD266He0HZ3IV9Lvde15XMB4KnIxrFVIFbyEdVoVNr9flB7nadHqIM4srO2y9H3L19PIUAy+Vj1Hg1Z+eRhvC+xg5yGEw4Y5gqVyBYsF/CJZv5XEwdRmNpKLFKPzAG75BQNptPDXEKwJprNtsZ9hiMQ+I2YqDCiNFaCUhRbtSV4q0afT7bQ4zrSlM9kfoLodz1PCKcaWp5JTu+Qx/hf041riy5a6Aq/Vd7453Z7cQ0lyVoV9X1xb89i73pL1yL3iOozPw9g9y0KU/acUx4+sJDwg3XnpfNK7Ugxwk68OH1/FX5CEy3XKl91ZpAIxl1XIGa/tBTqS4FCdG2pxWFKG9VFv9YFTmBTTBq+Uo+nymb7fI1bat3SBwtbG77vJ6/Vsn41gRrsaTonH3jte1DViNpa9sHuMsJX/lIh05hCuS/zRaT3hM+PRCfTnROic+TE2aROUiydKVxMHRLl9LNUS0t/HKPpwNastfpejxPMOwGHWivB1/8TwSFell6JVNcxUM+oPu3QP4QjdGwpOJnNUYWIVdr/c9ylV8kTC4jD4vgNH9C0fKqAl3Y660gxzlSwCHLR2e1Jd+Q+tPS1zNqW/XOLCbZ0gZ1Lcb5kXJmOTZeVGLcXCSrYOD2a2pG7tu78GBFyPhyciuhybVKrC1/f49cVe7+uyV9RsttRWbWNY4mlyYddvzbv74RRokDBc5yDnLfQmocTA2ug71w3CZaJX2GWomdfCpk2eUPpczriaSo87yV5a5mp1vd5+4Ua/+BLdnNjdbVqmxOyXW40GcbhXXLJZm3fULhCuw5Xe9d73fjcfju273EvtSHXXlfBgeEKqF7FPLvb6ZwZ//5r4U1DhYn+Zqlf4qZa5Xpn0T9Gtw1Z3ud3YH/9R1l6T6nfU4T041fuvf3T3AcXxjYE0cP6tYudy77q1dt8MIaCEOWoXsw4aaGP1hwpX7xZslQvaV/XfA1YdpvXLG0+CL5+dF/+e5shMHbYVBMFgb9fX4JnzWgX83HgqdGFYyFOIEq4034Re3e30Re+W2Fe7mHeQAVz+DRlx5sypXe0X1IOdQTbiPwPJpYH1YGle0Bb0yOndeRhxM2YuD0fG5H3O5shkP/doNE3533E3w29wKkNPnSazim973iNWW+69nw73IbnCeXlkUrMFBDibcMf8ZnIRrPbt7QQ5yiv9uaVy5JjaChI0PDsAafK1VfzVO12Sv+4JcTb2swe88pVfJSa7qy+fKvw57ws34JtGut7txPIIe3wkWdtd3CFbx3QM/fM6mewG5ctt16MZrdJCDDRI7//xzMJVn8OCjN7n17zRXI7Bsx8IPng92uEql5o2lUj/V/rlzytLAK2O9ssmVI//u3wCuNgCsIPnYvRsvMGOVfLvu7fdewGo9vruOg1IONjY311fHVdjuQc7PH7/++eefPV2ZzD0VC/vU/MPBS1zj6lCfvPqgA+vDkrga1rdjH/35cO5Go9HHy+fH1vV1v98Yju5IJWzkRdVCGe0ryas3ybzu4apid06/0eAGn3Se0lFLxjNMcVX3L69AZujmNzYArY3d+O5bHPMYXAey4ruFQKCg3gvwFu/2eu/C42ZsSX27TsByHAbn61XY3kEOjiryAlf3VPhCBeciHLt/0ty8/6Xwr4rVYfjDeFJ0xNWH+TBNBkFTrtrHmDFqcw1sj+Bx9iPeI17FC+qbOXXBe4QEeKZaBQTa6ldY5Qo/m0OcePUmFJ7HF9deGkdg4VUDZMHrNwm/OMJdLe+KGnC1OYerbUf2CrnCx02sAlUHp8HWcxfWJgQ89cY4iIHA3Zs38a1NcFd6sNxu97LzorYOckgCFMf/A0wUnuhMRMONl4AJV2NgzWPrw+DhgylXUZoM+2z0RfINB5pwQlXxMhkdriRZw4+OiqyIdOC3X6Lb2nd+FldAbZuWmvj68PI5tngEr3N7Gx1f5BeSl0UWMAPCcDIg4QvHO2h/Cltc2SuQ0d1i6cfpagBWXM144nf/LSgXfg68itf13g/Qxd+82dp6AwJGQqF700kNsjWuwrYOcn78+GGWGSUHOczgIAe4mhAs35hifZiN1QRVeq7IkoiCoDwBT8WjpIrO0eWMdUQ+K3nJ5hTUtH4XJcucK47r9vFGuf/T3vmwpY1te5iMjpCEYC4mKTNeD1UsrQ/URyTcgIrRU4M8FHoqFaYq0jnT7/8d7lo7CYT8gSRAbGfyUxCVkJC8rLX22mvvDUB9/h3h8fHq8LT3/6cQvoBFtTvhLkh7MJS50rkCsNLEARr2J4MDIhCrjVcbhLhcjgcBWzpYaaA8DFUrs1fUN1wD42qRtv77UGYmHYSbHgbLV5T17p0XV2BBwISg2VGIBVlwwZ0EAADvES6wW/deXN03gFtA6j3iGvTlDbyqEmwKVvL9e1v/YGv14RUEVVvGMqlJGsnCuT2AqjQxVlspyvhbMilOwMqkw4MVqBtwToMQV1dayNW38z8kk6vWO9eBY3a69JsdIqc23039oKqCCcn+8RptF7mUhg2bXNqsXfa/w9WHi/9ZQYvyudEoWrkq4vwM2a6qfP7jdfb9zEZzX3z2MMgs738gVl3VyIs2ffQ7uw7D2feVgk+a+fd0OkOTjhoSW1EkzCK/GlNe5VYBlmVuBjJJbbglAn75dmMttnIR/e1bav+v99lPZfuInFWNy9l8U6jdnbwmSz28JjJSjtOHWWMhG1dNnjTRa+OPdntl/s/xfD+vPns45m/AVb1ujJug/M3XF6xQRk80TCGjCFoTEVNljhGkrWBtUXoiKwxXHwzpZQHhOgjJiBxbDQPAlkrvb7za2zvH6Yf/hI/nSZknQ+lNrlY4zutN4bzehWDFcb0JBeTiIiOK0f6rGo1DzAV0Iab/nH09w4HlZTDkMrkqfraCNLMJPA9jJ7P9V9Pbh9A8VJDF6TE4jg65qp8zxnqpFBnvHGxAqnXaZKusbD3PrvOcMtqDeoswRYIvoy+R5kWM30UdrAxNOVblzbitlWqlL2BBjJfMDkIDpi2AKWHA9CeEy+8nV+jke0nvyXmcN476nU9ZN0kAV+fF17Nm5/X0gsPl7vWadzbdovQHPaRAxQSEoijFCQn66xU/IVefihZMkdIiLoiJmQqI6ODFjzx11+zhMocnymfzmGYM3evi+Xnd9IPpLd8phn3/PdGYwPJYT9exHo5hsaZgZdYSXy0e+5XWE1gbYJnOdZh+//191kUn39nhoY0rb6Ym7b+FERbhau/811NVeT31SdnPSlfVej0XlhyyPIGAACRgk61oUFRErv7vX6+JAyzimtBzOfJUH1+2q+hLQ+sfgtfd6smv53tTrlqrK+izBlhbKd8rg1vASiFYdGZtcfvchIMxZV/RHSaLit9LC7jybawsTG2aXMHVGevmoEEu/e2dqxaBZcKFahakbrH45z4ZFvnn743uQ6F5tLQQL8mEtjfEI2d2JlztrDjHYDYIfVIFbo6agmVkSNfWHpwHlsmVFaH3v9vDWnSE31l20pHjgdZMt44vrIgfbAlwdf46lxRC1J23bv1gNcGr3zw73rh5Rbi6+XJ+JZ81+0ez6IWXbrwe4LDP94RDg6vnrZ3VpESdq04EBYudgEVl1liH7MmVoHN1YrNO77N6vPO5CE11SeIY+ep7iXfharbU/V0wo2VsNGx9wbLVvTrxYgvlhZTDspw1z7+IQ2P5DOrm1dlZ/2ilOiOH/aU1PFzA1VIVo25cJZOeqzlPwTJS79RLcLVNOnJurJbp17/+Ov9yLT0UGFn8/v17ubwLKpdLLHPoErfbku9+wTIHTWPLsn60IZDij3qNLGjprpqXPJ4/7J9xr4ajkc7V7mj4hjvrD+urFKncFDaOgnMVqIA0aQ/ck95gZaZgGan31HPqBbhKiDffbqTPWUwf40IwANPeF5C4WwaWkCbsdxJFWZYrurlqLZpay6ehmnD1jhsd1cnyO8erFBzpcX80KhsT5IxG/ePWyncBqh+NZIOrdHrHnxdcNLjLXpW8FcBeGWCZfTrp/f/++hJcyeXv32UGDZNpmQhXKVaHiTFxenw0+503lwPLipQeX20PR0drUP9oBPo+4WqEa0avQaM+GSbjba8CYuWod0/ZGoTJ+VhhNmrap5Pc++vfyTWO8/IqnHkslb6jaSqV0DAhTOdfNja+7FX0YfOHFZMnQ8Km+8L2m1PA5kfv9gE5wFUL7IrXRVvmglu4Akc4Go3WgxU14crVXu0sFbSjucr45Wqa58yZzcL9vfO/1smVp91iDDeHA2mJYdrbqlSeNwyMKpUZqh63PecqJTe3StL5XCWAK+FQHq5e/d2hKA7N+cPhXQ53+4FfpLTwGcQJGlz5zTMEJMuRaEgmF1ksHSw+l9na39t4CT+YEGbJQZaM25Srx8fHVqslCNves5da24bvFtmsmTgLuKocPreen59hH8+zOrT/wb/A2MKtAo0SkQe4Kmh+4Y2k4L2kUod+VfH4s0XTkZ0QCO2sZnDXrHmiXEnK2GeinU0o0KTKD8v8AiUaBHcFt2DbjxXbKTON1OPjc+tRWGJx8k33BS8dZLcqjNdl5fxefzdRYIYBKxB9Q8syRVU85X2iK/5HDKfSW8HafR6I2cnKuHGVWWqYIA53nD6gaQ97JQTS9gx+wqF1WiUdJ2KcUK0lBul7ZDYSdrBbLdjzDBloJ8iofeYwvBCIw+d0BQvBZfrbIcVQleAvUvFLMukf9JVn2A/mBlOORMPi8CogbPRkGD0d/nJvuxgMRElwM03CcnMvTKzVdCle8kgfQE8eEj/oocl0v2EEFLWEHeFZn3j+ead1SFksFg59X2CpgtorlzzDzvJBO9FWQKxeYn3nQCPutzeDs2RCYw2yNu1RuwU9sJheNoE59AWQsXD2rJCqHfODApa3pZM1X+gtyU/0oTLe6w/Q5Bk/UMav9IycXO0sn2PQSdrym7sKO1xiNfPJ+McqBFf2Hp53lmS8OdPHzNMET5/eajk9fMufcKqElvWNvtkGsGYje10LnCmG7j5DMSdXLljthwi1rImG5I9qr4KE4aFDdtPjbdrToJuue/GQG1c+BVTZffibnVZwPe+4VNqZwj+T/5gp8oX2aitgbGVwlV5jcLVKe+XXGS6/6r2NqWDmzzv4D/fx0Qs5BfhynVDIBaut5x33Ik4LXNOS4a1Fmfb9cOGVpefZ01xlQk9Vu8J51Xxf2OWnTZtvquZXSW8n3iXWrDc2vZrVRivhv6TYYawCmyuPhEMylY4mal/JfH0+zrqQWBlYvlJZDqw314WTAygXqF5tBOFq8VSiO1uhrJWVq6SvqD3zUlz5DZyE1VzXTWui4YfgyhUrG1iEjvBcuVVd7YcIrmbtlWc9349jr3yYLGEz8ZLaXp/7S0TAVcCpRL25sgTua3aD1LpagKHSV5tuyxvO6yK0NRKjtFd+DZWh1pvVmCriA/fDOEGTKz8ucFmqZrj6AF/TsYRkDdUPK7IXHzYDobRpJD6Xn3V0cxO/E5u/bNqSYF5al6fcSbjRt9pFUX1UNLQ8u6WtGQhbcG86R48xg64Ybm9H4Am3txMv6wdf0g0TkhI7iUQwAxeIMs+xqPbZtltbi2ofbMMJrUs8Rx9fLQBHSCT+XvGVKyFzGWltr8YPho+t9IqGdCRecHVczSXtb8PVGy+9cqQWluTKdb72/WUrZZJY1LDukD3UuuHhrusv0/yTW/j9y5q17T7VrYt8vJk9iwIseTZN1s9VaDOGU2jv+5sM0vfoCUfF36qoW4kq1KSYJJwCVTmReitb+QJ1GKo+Rv9ezUmgQ2+4hHIOiS5/M/81M8GMX5GxDPrPGQmxYoXRNqnr1GtIXMqL/x0r1hp0HivWGrQXK1asWD+JErFirUGvYsVagzZixVqD9mPFihXrJ9FWrFhrUDpWrDUoGStWrFg/iahYsWLF+klEx4oVK9ZPolysWGuQrSxZjLVa8XP093mTC94oLocSa7X6x5zs2Tdni+JxHZvSRGWbdp0awRfcT++Mv5rfhoz/uDzv7/233aqXaoVaf/Qyx7fr43m2yzzLgcmHFau5A45oFw79M2ZXacgOh2TT3X+qzlQdIqIO0RlRDf56NvqxD94VJi9zNZ+rOcbZja+5hzUcDkXZiDHqw38mV7Wuqnaazb5TVfjHKFKwyk0i8wAWXD07UYv83zyuMtRi1z8L15zjqg+H+rzVuGhOfVj6Z3KldKv9pkX6YjjwoNbt1kaRgtWbynJA/XlczSPKFi16Te6nT9adE/1Flm6eccaQDQt1ebL+RAEYK+2WIxaeHMPGetn2tR9CoaFU8erVjaUkzOndm00NiBsCV5EdS8mC1dRs9np9r+d7IuXWrM1RGZMhHafZkfc07b/dMhctpKlQ4OBWYArMEOxV1FCVh52apqkoTasNyy+h3UK7oTbPzpoUWcCSmvTKnjWrilKtY4Ac1aE0O1OuJsuM9YExD6z8EoVQ4WK9mXmzY9G0e9plbsjlVJmVcac5srICIw/r9SFbLkUkchZLHVW9uLy8vBgM4MGFOtDOStamTESHUm23u81e74xwNV34FrlqKGqHtG4i0e6o15moBw0HHawz4KrkelIWQDXJXelp0AVcZXBdMI+UXiCyWFmUUBwDkTtfZ5ghG+HVLJXP1MHXp4EKVIEuNLzXxsNyKVqu2PLD23vkqlfBKQ2S4AD1ufCSPeCq0a0hV1GcGBbsYseIquBHzxpq9UusD67coDKRwrVXqIoNJMcUNPrkIq5sBciSyXK+3qvVHk7yHzm+Dp4wujQgXM7O4CsIiAKeVLBalyqCpQ3LEecKyw+/vVXw6h0mthMb1NHRkawvJdLroSWrYeAXySmB/WjNmmrkPDp67A633rjZD5jztEA1XdLHGVCl7CZr0mu4FFrA1ae72qdmL38qAVeFCLliy3WgCLEaXFxcDNAbXo4v1AtNq0aehH747T9PPelb7xinwEoSrsh8jJ1e9f5eqZUi4gr4bWpNVekq3a6qwa1ag7CzVqtqPrhyMVUzULn4wBTNO2bZoui5ZPlM6jNyPn9X/UM6kooSX4iWK1b9eoGBFcHq6xOANb4EvCCG70TO1f/81uht6FztpJCrHZOrgwOlAFyVI+Kqh1whVmCyNOAK7vEGXJWD2qpZqrD154CI5zOOVTVXwRULXJ00a1K9dxI9V/UBcIUGC7H6Ovg6uIQAS8W2oRY1V4X/Ba4gUEautuq4PjhFwOr0NOCqGpW9gt10xr0uSqvimdA0rVetadVO724RV+xirpwMsTLtbrCW5UomXFV7tdPTyLnSAKUL4gfBWunuEOMsPJtnUXP122+NTo9wtbF19JJcab2OwVWXZF7UKhgtbbyYKx/2yokQz4mO+SYr/rny7KrnZRH94O8nd9XiMeFqfiHFKiWClRrg9+CSWC3ACryiqo3HmlZj+SiFXLWxYc8hV2TFUl3A1b3OVTmK4yjv9snbN0RcIPpCcIN3u+z8couFXNEOc5XOiYIzwEr55cr7yuZk4Eo6qhWvmzXwg/X6sB4dV3USWg30gP0CvSFwdXExvr2FM8tHKwtXO1vTqfwhvtLa90p1GBlXPaCppmlwBsYTdTpjCK922QWFPAujdidBvJwXKbvBSlM5s450Lli8Uc81vcM9k0SoLNP8x0KtV2/2PgFXmJcbDs1pTnn7Zqu8gx8dI2S/1BuCF/pD7Ra4UjXj/UR1Z3DV6RQKNWtRw4SrcimKU1Iua9WNj9vfOk+KonRUBR1hVdMMrvAZbpvxvrByMVcZljllaAdXKd1ezU+NuhJOkAKwOI7ipfxp/uTk9PT0GLjS08pDoG79H86a7vsQpvH4VtP5utTAXmkDNWJ7xZhc2QV+8P4pMnu1O7zkEvmNG+2t0vjcaXe7/6qp2W5WHY/v5tgrV5NlSWB5mas0zTMQVSNXZG5v/U43WFNr5e50XetROYlBpiROkhh4jlx5FITr/COPWNXBGQ6H9bq89qrYhzZpCaIfBKwMfwhBO/6iRlyhy7z9z9tqzybkSnu6v28QexXFYZR7GvPt27ehmlVef9IOuo1Gp61Us1UM23f5eRNs895ZUZOr9Aw+eIP3nf/IpxyD6zO5GT9oC8lhR/B/YtNm7ugc8MTpkjieLfPfWeIZeVLjB2AxBbnOuG67yrvCV70tCEDdXuo/L7ULbFyrA02kc2vdue0OuTroks5vbIyBF3oCNRqN9n0buSqXWTwfaz0M+Cpp2gPD1DtatVrtdOBYqj04lGIHwvZSmZ9zSuCLZ+2lC7OOMOPAB8IrJn8qU87lL+aEV4CV6DW4hymYXHEVmpSflhlZhKixDMaLYRhOluvy2kcYFb629ebg4EJ7etJ/glvEnI06FqMd7sS8/e3grUUH7YODtwcHB/dtEHJVYqMYdDW8lM5/2Utp90qj2+tirSEQhuHVXb9cXnRKxKnFcguwHGZpi+IZ4IrLOSeVoeZE7fycs8hYuJJFdJgV8gtFy0yhwDH1wlBe/7X8imnRgZm3Il3OJBN4qWk9OnquDg7aiBHYqEZ7oKqNQePpqR0tVx3t1d6ve7J6X71XauAGsx0ADMIrcIOlUm7h9jzrbbAoBzxbNOFKgADLZq7AESJWrjHcPLoZRsAahgJDGhUQxLMlUeZwZREOqOJk7H9eP1c5TFxdDoy8FWIFTUEAC7yh1slFzNUBcDVQB3oqEqvByG1g2Kuzsp/LuvwZ0ToVCHvOug0lW1UPulmlA86ZhFelxfZq1mRZamQMN+igB31TPp/nM86leDzyV6w4fyUcRgKw4CCGMoRYkoDBO1cs5gWsl2FkrEseMmufGiCnDkjhFWkSXuhYAVjIlcrQ0U5TwLSBKx0qzPgPSKQ1UJ9MrkoLBhys6Ci0KniNzhhzC72apHZrHQUTDuMmmKuSnwMAstz9oEtrMMUSrk5l2smVqyNk+QWHgFwJHMtg/E5Bq5BwdZqvatWT/DUniliHJa9/ygnmK6no0zNXFzpWyJV2UaVfgquB1iB+j3jD+3v9AeGqzkbCVU17db63x6gQXqkdRVWrvUl4xZZ8HgDtXiLjwhWGV8iVS1dOKuMWuOcWrtzFgJHieMBKurrijpErlst3blV1rCl5WYQmIctHMJdJ9yv24OgJ0QtMXGHqaqBFb650rtrtA7XaOLgn0olSMNjSuYrgKLTq3t7eRv0p2/2Xqv0Lw6tGQ7knnYPAlW8/YAmvvJOiJMtA/OC1S1cOOsJZH7jQWJHxABheAVcCd3VFSTpX0q1W/PPk9uQjRFz1Icvm1o4VGKzBpGPwgoCloffRaqUFjnwdXN1DC7DRP1L/c9A21ZBubgCrqOwVc1nLJNNUT2kAUd1s96CrHXS72RpmGQJwRdHONqFLH06KNP2Bq7zo8l/KxpUvHNBe6VzJHH0FXJV2We7htlo8Pa0CV0NRHJZK67+yABZy9dWo6wO6sBBZHd9h7TsfLVgN4Krd6OK4LsVwf+2Dk5vtGyk6rrBfcNzrYY9zrad9UrsdDQym0kM3GISrqcmaxxXFMjpXp0wuBeYsgybNuMvYAyxxflm8UXx6iFxJPCdIV4f0FSUwpRHaq+rpabFYvJYJVyydWbMoii/3saAP2oUEK8yJAlb9EdaklPhMZKpkkKu33X6zD989nSuJa3y6ubl5MLmi1n4UGik9u1XuwfspGF5VkbAOcYMQAVeCnFuRn/GDGSc5mGXQ7ZXEp5yvQFux8snCIbYCkSvuiqaurh7l8oitCLcd4OoUueL5UgTnMSOW2NGIdOCMx5rRAa01R6ORXmmUiVDAVfutSrhqnpF4HVzgjXJ1ddUFrtQIuKpkCoSrcQ+ju2y2oWYPsvCjUcMsA3IV7PXoGbCc/0/xosnVR97lvVHTbhyxkvK502MEiy8IcgVM1hXFAFeM8HCrnXzqKIIM3hQCnFQUXJVGoyaWgWDRUQcHneDQYn2MCZ2KDqtU5Qm46o6OmnAETWKuviFXygNiZXC13uM5zNS03u3t+K7W+Aw8ZZVuFujK3n/uGKXtfCrgW8oZ3Xi06+AuipVNrvIy7caV6GPkvV3YNchz3JUscfBYLO+yonT9Cfx7tQhcsaVSFM0fGscq6nPZ9PuTCW1KOCqtvP5mw6yU39oHbaV71qw96cmGwtXNFUZaDZMrOprwatyp1bRqVcVOyiIE8Cd6eAVxQfDza0RZrlzpbpBwdcrxzsH1GX0gIZ/LpIKIK3AiVwGmGJkvkUGzvHx8fQKRuyAPyyU+2KuFUqZSyZmjG/WhqNPinlwE+585FuDq/v7gvjnqvNWDdvCBDwSqqb1ar5IMxOzjjm69xxjAw+MaCa+GpAMlxLuied1guWBDsgyGvRJcmcXZ/JxVfwuUljiZ4RgRL+qkpkY+lIS8IKMPikZpaHfYC+p5EVov6VTEQq7a7ftqp2u2BhtKW8H4WY/beZZa+zH17u70Eamoablo84587sUQ+09TpBfHjRpennKVd/V10KgMzkEyJWEBw66tDF4UZVnkqWhtBUXTeohIhnmnXkKZTwckF2pUMCBW7W5VxUELgFe1w0bwWUsenvX7QNZd8458G4zd3fVJS0YM96o0fk5dxDJTrk4Z16QS19oOI457BIM1o6EoFx5DvtzPrU9P03Soqa7SfcJbtVaDU/MYwVGU9FgTRagigN1h2Bl+/y0Id9yMkYWrPOfmCJ8TH8IpkUh8EHRJ8KXrwz9TgnBtkXCNp8L4BXN9cIa2IzgKiXuciJsIfxOE0PtPPLu5QdHK1TW/6jUD4gUIJufBcTJo4xbdmVnP0hCublC2cpUXI25+x/qbLl9iuEGDq9MCT9HxWYm1JFWUOMtVXmLjlXJiLe9vTTdocvWRz8VnJdbSsnOVl/l4qZxYS4rmTTc44Ypjc/FiNrGWU44V7VxJ0yHMfKxYPqbtccFl4gYnXF3Hay7FWl6MjauPgiQ/ZswkGVZe6SObGX+SZSakZPjSJwsJqnBbLSFRln+aXYphNxP9PpE/PLTiIpIhy7KTq4/ch439rXQqmTTwyok8Ox2/PF8FzucTVydmiQ0LocQUwm7IcGE/dqE3LIT+nPvcUtze2LLjYjFDE66uGWFn5nmEqwgush9snVeUYexP8X2VQ1+r0Bcr/FUOvcfQ8rtLUdiY4DKXq8IsV3QArgoRWZ0pXl4b+jApPxVXa8cj9C79cXWNXG2E5Sq0uSoUAj15Kk+u1umUoufqBYiUfRIpSjouyUVccaG5isRcOaxOKKpirla1pRtX8mrtFRMBV4XFXK09iH4BruTCj+oIxeNXaSdXspMrRtpI27nyZ4kKUtRccUzBT3D/w3DFvABXa96n/OjkSizYuRIEoRCWqzWZq7mYMFPvWwiWN3gJp7QEVz+sI5Qf36Rd4ivZzpXEtWa4InkGTlosjpv/3xcIzOZnoX4mrl5kn74Mlnzo5Eq250U/Xh8L3KPTXpnF6fMkSddCOEmcIIWUvy2PJe7YAZ0UTU5kZkuG80B88RXkflAXKh8m0vY8gzztO5l041xzhsO02CveD1ecEFacFJar4yWIlI7D4iGF71QIvWXhJT4GBbsncX4mOMbgymqvmGlyEKH6mP8oCXau8In8Ws2VwEnh4QjOFVlh+Zhbpsfpp+JqmT4yHztlKk57xXAV89/EWkFzENAyArEZrqxDlPQfNl1L1zMK5AevXShdD1fHxwZYPx1X3HH4Tddp6kyuZuzVdNP/B1zvy4I=","fontLg":{"ascent":22,"descent":6,"lineH":30,"glyphs":{"A":{"adv":18,"w":20,"h":17,"ox":-1,"oy":5,"b64":"AAAAAAAAAAAGCAgDAAAAAAAAAAAAAAAAAAAAAAgICAYAAAAAAAAAAAAAAAAAAAAECAgICAEAAAAAAAAAAAAAAAAAAAcICAgIBQAAAAAAAAAAAAAAAAACCAcICAgIAAAAAAAAAAAAAAAAAAYIAQgICAgDAAAAAAAAAAAAAAAACAQABwgICAYAAAAAAAAAAAAAAAQIAQADCAgICAEAAAAAAAAAAAAABwYAAAAICAgIBAAAAAAAAAAAAAIIAwAAAAUICAgIAAAAAAAAAAAABQgAAAAAAggICAgDAAAAAAAAAAAICAgICAgICAgICAYAAAAAAAAAAwgAAAAAAAACCAgICAEAAAAAAAAHBgAAAAAAAAAICAgIBAAAAAAAAggDAAAAAAAAAAUICAgIAAAAAAAFCAAAAAAAAAAAAggICAgCAAABCAgICAcAAAAAAAYICAgICAgIAA=="},"B":{"adv":19,"w":18,"h":17,"ox":1,"oy":5,"b64":"CAgICAgICAgICAgIBgQAAAAAAAAHCAgIBAAAAQQICAgIAQAAAAAHCAgIBAAAAAAECAgIBwAAAAAHCAgIBAAAAAACCAgICAAAAAAHCAgIBAAAAAACCAgICAAAAAAHCAgIBAAAAAAFCAgIBwAAAAAHCAgIBAAAAQQICAgGAAAAAAAHCAgICAgICAgIBwMAAAAAAAAHCAgIBAAAAQQICAgIAwAAAAAHCAgIBAAAAAACCAgICAMAAAAHCAgIBAAAAAAABwgICAgAAAAHCAgIBAAAAAAABggICAgBAAAHCAgIBAAAAAAABggICAgBAAAHCAgIBAAAAAAABwgICAgAAAAHCAgIBAAAAAACCAgICAQAAAAHCAgIBAAAAQQICAgIBQAACAgICAgICAgICAgHBgQBAAAA"},"C":{"adv":18,"w":18,"h":17,"ox":0,"oy":5,"b64":"AAAAAAAABAYHCAgHBwYEAgAAAAAAAAQICAgEAQABAwcICAYAAAAABggICAIAAAAAAAAHCAYAAAAFCAgIBQAAAAAAAAACCAYAAAEICAgIAgAAAAAAAAAACAYAAAUICAgIAAAAAAAAAAAAAAAAAAcICAgHAAAAAAAAAAAAAAAAAAgICAgHAAAAAAAAAAAAAAAAAAgICAgGAAAAAAAAAAAAAAAAAAgICAgHAAAAAAAAAAAAAAAAAAcICAgHAAAAAAAAAAAAAAAAAAUICAgIAAAAAAAAAAAAAAAAAAEICAgIAgAAAAAAAAACCAgAAAAFCAgIBQAAAAAAAAAFCAUAAAAABggICAIAAAAAAAIICAAAAAAAAAQICAgEAQABBAgHAQAAAAAAAAAABAYHCAgIBgMAAAAA"},"D":{"adv":20,"w":18,"h":17,"ox":1,"oy":5,"b64":"CAgICAgICAgICAcGBAAAAAAAAAAHCAgIBAAAAQQICAgFAAAAAAAHCAgIBAAAAAACCAgIBwAAAAAHCAgIBAAAAAAABggICAUAAAAHCAgIBAAAAAAAAggICAgBAAAHCAgIBAAAAAAAAAgICAgEAAAHCAgIBAAAAAAAAAgICAgHAAAHCAgIBAAAAAAAAAcICAgIAAAHCAgIBAAAAAAAAAcICAgIAAAHCAgIBAAAAAAAAAcICAgIAAAHCAgIBAAAAAAAAAgICAgHAAAHCAgIBAAAAAAAAAgICAgEAAAHCAgIBAAAAAAAAggICAgBAAAHCAgIBAAAAAAABggICAUAAAAHCAgIBAAAAAACCAgIBwAAAAAHCAgIBAAAAQQICAgFAAAACAgICAgICAgICAcGBAAAAAAA"},"E":{"adv":18,"w":16,"h":17,"ox":1,"oy":5,"b64":"CAgICAgICAgICAgICAgIAQAABwgICAQAAAAAAAADCAEAAAcICAgEAAAAAAAAAwgBAAAHCAgIBAAAAAAAAAAAAAAABwgICAQAAAAAAAAAAAAAAAcICAgEAAAAAAgEAAAAAAAHCAgIBAAAAAAIBAAAAAAABwgICAgICAgICAQAAAAAAAcICAgEAAAAAAgEAAAAAAAHCAgIBAAAAAAIBAAAAAAABwgICAQAAAAAAAAAAAAAAAcICAgEAAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAABwgICAQAAAAAAAAAAAAAAAcICAgEAAAAAAAAAQgDAAAHCAgIBAAAAAAAAAEIAwgICAgICAgICAgICAgICAM="},"F":{"adv":16,"w":16,"h":17,"ox":1,"oy":5,"b64":"CAgICAgICAgICAgICAgIAAAABwgICAUAAAAAAAAECAAAAAcICAgFAAAAAAAABAgAAAAHCAgIBQAAAAAAAAAAAAAABwgICAUAAAAAAAAAAAAAAAcICAgFAAAAAQgDAAAAAAAHCAgIBQAAAAEIAwAAAAAABwgICAgICAgICAMAAAAAAAcICAgFAAAAAQgDAAAAAAAHCAgIBQAAAAEIAwAAAAAABwgICAUAAAAAAAAAAAAAAAcICAgFAAAAAAAAAAAAAAAHCAgIBQAAAAAAAAAAAAAABwgICAUAAAAAAAAAAAAAAAcICAgFAAAAAAAAAAAAAAAHCAgIBQAAAAAAAAAAAAgICAgICAgICAEAAAAAAAA="},"G":{"adv":20,"w":18,"h":17,"ox":0,"oy":5,"b64":"AAAAAAAABAYHCAgIBwYFAwEAAAAAAAQICAgEAQAAAgUICAgCAAAABggICAIAAAAAAAADCAgCAAAFCAgIBQAAAAAAAAAABggCAAEICAgIAgAAAAAAAAAAAggCAAUICAgIAAAAAAAAAAAAAAAAAAcICAgHAAAAAAAAAAAAAAAAAAgICAgHAAAAAAAAAAAAAAAAAAgICAgGAAAAAAAAAAAAAAAAAAgICAgHAAAAAAABCAgICAgHAAcICAgHAAAAAAAAAAEICAgHAAUICAgIAAAAAAAAAAEICAgHAAEICAgIAgAAAAAAAAEICAgHAAAFCAgIBQAAAAAAAAEICAgHAAAABggICAIAAAAAAAIICAgHAAAAAAQICAgEAQABBAgICAUBAAAAAAAABAYHCAgIBwUDAAAA"},"H":{"adv":22,"w":20,"h":17,"ox":1,"oy":5,"b64":"CAgICAgICAgGAAAICAgICAgICAYAAAcICAgEAAAAAAAABwgICAQAAAAABwgICAQAAAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAAAAcICAgEAAAAAAcICAgEAAAAAAAABwgICAQAAAAABwgICAQAAAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAAAAcICAgEAAAAAAcICAgEAAAAAAAABwgICAQAAAAABwgICAgICAgICAgICAgIBAAAAAAHCAgIBAAAAAAAAAcICAgEAAAAAAcICAgEAAAAAAAABwgICAQAAAAABwgICAQAAAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAAAAcICAgEAAAAAAcICAgEAAAAAAAABwgICAQAAAAABwgICAQAAAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAAAAcICAgEAAAICAgICAgICAYAAAgICAgICAgIBg=="},"I":{"adv":11,"w":9,"h":17,"ox":1,"oy":5,"b64":"CAgICAgICAgGAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAAAAAHCAgIBAAACAgICAgICAgG"},"J":{"adv":11,"w":12,"h":22,"ox":-2,"oy":5,"b64":"AAAACAgICAgICAgIAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBwAAAAAAAAAECAgIBgAABgcAAAAGCAgIAwAABggDAAIICAgGAAAAAAQGCAgIBgMAAAAA"},"K":{"adv":20,"w":20,"h":17,"ox":1,"oy":5,"b64":"CAgICAgICAgGAAABCAgICAgIAAAAAAcICAgEAAAAAAAABwgDAAAAAAAABwgICAQAAAAAAQcIAgAAAAAAAAAHCAgIBAAAAAEICAIAAAAAAAAAAAcICAgEAAACCAgBAAAAAAAAAAAABwgICAQAAggHAQAAAAAAAAAAAAAHCAgIBAMICAEAAAAAAAAAAAAAAAcICAgHCAgIBgAAAAAAAAAAAAAABwgICAgICAgIBQAAAAAAAAAAAAAHCAgIBQYICAgIAwAAAAAAAAAAAAcICAgEAAcICAgIAgAAAAAAAAAABwgICAQAAAcICAgIAQAAAAAAAAAHCAgIBAAAAQgICAgIAQAAAAAAAAcICAgEAAAAAQgICAgHAAAAAAAABwgICAQAAAAAAggICAgGAAAAAAAHCAgIBAAAAAAAAwgICAgFAAAICAgICAgICAYAAAAAAwgICAgIBg=="},"L":{"adv":16,"w":15,"h":17,"ox":1,"oy":5,"b64":"CAgICAgICAgGAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAHCAgIBAAAAAAAAAcGAAAHCAgIBAAAAAAAAAcGAAAHCAgIBAAAAAAAAAcGCAgICAgICAgICAgICAgG"},"M":{"adv":25,"w":25,"h":17,"ox":0,"oy":5,"b64":"AAgICAgICAgBAAAAAAAAAAAGCAgICAgIAwAAAAgICAgIBAAAAAAAAAABCAgICAgCAAAAAAAICAgICAgAAAAAAAAABQgICAgIAgAAAAAACAYHCAgIAwAAAAAAAAgECAgICAIAAAAAAAgGBAgICAcAAAAAAAQIAQgICAgCAAAAAAAIBgAICAgIAgAAAAAHBQAICAgIAgAAAAAACAYABQgICAYAAAACCAEACAgICAIAAAAAAAgGAAIICAgIAQAABgYAAAgICAgCAAAAAAAIBgAABwgICAQAAQgDAAAICAgIAgAAAAAACAYAAAMICAgIAAUIAAAACAgICAIAAAAAAAgGAAAACAgICAQIBAAAAAgICAgCAAAAAAAIBgAAAAUICAgICAEAAAAICAgIAgAAAAAACAYAAAABCAgICAYAAAAACAgICAIAAAAAAAgGAAAAAAYICAgCAAAAAAgICAgCAAAAAAAIBgAAAAADCAgHAAAAAAAICAgIAgAAAAAACAYAAAAAAAAAAAAAAAAACAgICAIAAAAICAgICAcAAAAAAAAAAAIICAgICAgICAM="},"N":{"adv":21,"w":20,"h":17,"ox":1,"oy":5,"b64":"CAgICAgGAAAAAAAAAAYICAgICAAAAAcICAgEAAAAAAAAAAAFCAAAAAAABwgICAgDAAAAAAAAAAUIAAAAAAAHCAgICAgBAAAAAAAABQgAAAAAAAcICAgICAcAAAAAAAAFCAAAAAAABwYECAgICAcAAAAAAAUIAAAAAAAHBgAFCAgICAUAAAAABQgAAAAAAAcGAAAGCAgICAQAAAAFCAAAAAAABwYAAAAHCAgICAIAAAUIAAAAAAAHBgAAAAEICAgICAEABQgAAAAAAAcGAAAAAAMICAgIBwAFCAAAAAAABwYAAAAAAAQICAgIBgUIAAAAAAAHBgAAAAAAAAYICAgICAgAAAAAAAcGAAAAAAAAAAcICAgICAAAAAAABwYAAAAAAAAAAQgICAgIAAAAAAAHBgAAAAAAAAAAAggICAgAAAAICAgICAcAAAAAAAAAAwgICAAAAA=="},"O":{"adv":20,"w":20,"h":17,"ox":0,"oy":5,"b64":"AAAAAAABBAYHCAgHBgQBAAAAAAAAAAAABQgIBwIAAAIHCAgFAAAAAAAAAAYICAgBAAAAAAEICAgGAAAAAAAFCAgIBAAAAAAAAAQICAgFAAAAAQgICAgBAAAAAAAAAQgICAgBAAAFCAgICAAAAAAAAAAACAgICAUAAAcICAgHAAAAAAAAAAAHCAgIBwAACAgICAcAAAAAAAAAAAcICAgIAAAICAgIBgAAAAAAAAAABggICAgAAAgICAgHAAAAAAAAAAAHCAgICAAABwgICAcAAAAAAAAAAAcICAgHAAAFCAgICAAAAAAAAAAACAgICAUAAAEICAgIAQAAAAAAAAEICAgIAQAAAAUICAgEAAAAAAAABAgICAUAAAAAAAcICAgBAAAAAAEICAgHAAAAAAAAAAUICAcCAAACBwgIBQAAAAAAAAAAAAEEBggICAgGBAEAAAAAAA=="},"P":{"adv":17,"w":16,"h":17,"ox":1,"oy":5,"b64":"CAgICAgICAgICAgHBAAAAAAABwgICAQAAAQICAgIAgAAAAcICAgEAAAABQgICAgAAAAHCAgIBAAAAAEICAgIBAAABwgICAQAAAAACAgICAYAAAcICAgEAAAAAAgICAgFAAAHCAgIBAAAAAIICAgIBAAABwgICAQAAAAGCAgICAAAAAcICAgEAAAECAgICAIAAAAHCAgICAgICAgHBAAAAAAABwgICAQAAAAAAAAAAAAAAAcICAgEAAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAAABwgICAQAAAAAAAAAAAAAAAcICAgEAAAAAAAAAAAAAAAHCAgIBAAAAAAAAAAAAAgICAgICAgICAIAAAAAAAA="},"Q":{"adv":20,"w":20,"h":21,"ox":0,"oy":5,"b64":"AAAAAAABBAYHCAgHBgQBAAAAAAAAAAAABQgIBwIAAAIHCAgFAAAAAAAAAAYICAgBAAAAAAEICAgGAAAAAAAFCAgIBAAAAAAAAAQICAgFAAAAAQgICAgBAAAAAAAAAQgICAgBAAAFCAgICAAAAAAAAAAACAgICAUAAAcICAgHAAAAAAAAAAAHCAgIBwAACAgICAcAAAAAAAAAAAcICAgIAAAICAgIBgAAAAAAAAAABggICAgAAAgICAgHAAAAAAAAAAAHCAgICAAABwgICAcAAAAAAAAAAAcICAgHAAAFCAgICAAAAAAAAAAACAgICAUAAAEICAgIAQAAAAAAAAEICAgIAgAAAAUICAgEAAAAAAAABAgICAYAAAAAAAYICAgBAAAAAAEICAgHAAAAAAAAAAUICAcCAAACBwgIBQAAAAAAAAAAAAEEBgcICAgGBAEAAAAAAAAAAAAAAAAAAAAHCAYCAAAAAAAAAAAAAAAAAAAAAAIICAgICAEAAAAAAAAAAAAAAAAAAAMICAgIAQAAAAAAAAAAAAAAAAAAAAEFBwgBAAAA"},"R":{"adv":19,"w":19,"h":17,"ox":1,"oy":5,"b64":"CAgICAgICAgICAgHBQEAAAAAAAAABwgICAQAAAIICAgIAwAAAAAAAAcICAgEAAAAAggICAgBAAAAAAAHCAgIBAAAAAAICAgIBAAAAAAABwgICAQAAAAABggICAYAAAAAAAcICAgEAAAAAAcICAgGAAAAAAAHCAgIBAAAAAAICAgIBAAAAAAABwgICAQAAAACCAgICAAAAAAAAAcICAgEAAACCAgIBwEAAAAAAAAHCAgICAgICAgHAgAAAAAAAAAABwgICAQAAggICAgDAAAAAAAAAAcICAgEAAADCAgICAEAAAAAAAAHCAgIBAAAAAcICAgFAAAAAAAABwgICAQAAAACCAgICAEAAAAAAAcICAgEAAAAAAYICAgGAAAAAAAHCAgIBAAAAAABCAgICAIAAAgICAgICAgIBgAAAAQICAgICAI="},"S":{"adv":17,"w":15,"h":17,"ox":1,"oy":5,"b64":"AAAAAwYICAgHBgUDAQAAAAEHCAYCAAABAwcICAEAAAcICAAAAAAAAAAHCAEAAggIBwAAAAAAAAAECAEAAwgICAIAAAAAAAAAAAAAAwgICAgGAwEAAAAAAAAAAggICAgICAgIBQMAAAAAAAcICAgICAgICAgIAwAAAAEHCAgICAgICAgICAIAAAAAAgUICAgICAgICAcAAAAAAAAAAQQGCAgICAgBAAAAAAAAAAAAAQgICAgBAQgCAAAAAAAAAAQICAgBAQgFAAAAAAAAAAMICAgAAQgIAgAAAAAAAAYICAQAAQgICAUBAAABBQgIBQAAAAEDBQcHCAgIBwUBAAAA"},"T":{"adv":17,"w":17,"h":17,"ox":0,"oy":5,"b64":"BggICAgICAgICAgICAgICAcGBwAAAAAFCAgIBgAAAAAFBwYHAAAAAAUICAgGAAAAAAUHBQYAAAAABQgICAYAAAAABAYAAAAAAAAFCAgIBgAAAAAAAAAAAAAAAAUICAgGAAAAAAAAAAAAAAAABQgICAYAAAAAAAAAAAAAAAAFCAgIBgAAAAAAAAAAAAAAAAUICAgGAAAAAAAAAAAAAAAABQgICAYAAAAAAAAAAAAAAAAFCAgIBgAAAAAAAAAAAAAAAAUICAgGAAAAAAAAAAAAAAAABQgICAYAAAAAAAAAAAAAAAAFCAgIBgAAAAAAAAAAAAAAAAUICAgGAAAAAAAAAAAAAAAABQgICAYAAAAAAAAAAAAABwgICAgICAgIAAAAAA=="},"U":{"adv":20,"w":20,"h":17,"ox":0,"oy":5,"b64":"AQgICAgICAgIAwAAAAIICAgICAQAAAAICAgIAgAAAAAAAAABCAMAAAAAAAgICAgCAAAAAAAAAAEIAwAAAAAACAgICAIAAAAAAAAAAQgDAAAAAAAICAgIAgAAAAAAAAABCAMAAAAAAAgICAgCAAAAAAAAAAEIAwAAAAAACAgICAIAAAAAAAAAAQgDAAAAAAAICAgIAgAAAAAAAAABCAMAAAAAAAgICAgCAAAAAAAAAAEIAwAAAAAACAgICAIAAAAAAAAAAQgDAAAAAAAICAgIAgAAAAAAAAABCAMAAAAAAAgICAgDAAAAAAAAAAIIAgAAAAAABggICAUAAAAAAAAABAgAAAAAAAAECAgICAEAAAAAAAAIBwAAAAAAAAAICAgIBwMAAAACBwgCAAAAAAAAAAEICAgICAgICAgIBAAAAAAAAAAAAAADBggICAgHBAEAAAAAAA=="},"V":{"adv":18,"w":20,"h":17,"ox":-1,"oy":5,"b64":"AQgICAgICAgGAAAAAAAHCAgICAEAAAMICAgIAgAAAAAAAAAACAUAAAAAAAgICAgGAAAAAAAAAAMIAQAAAAAABQgICAgAAAAAAAAABwYAAAAAAAABCAgICAQAAAAAAAEIAwAAAAAAAAAGCAgIBwAAAAAABQgAAAAAAAAAAAMICAgIAgAAAAAIBQAAAAAAAAAAAAgICAgFAAAAAwgBAAAAAAAAAAAABQgICAgAAAAHBwAAAAAAAAAAAAABCAgICAMAAQgDAAAAAAAAAAAAAAAHCAgIBwAFCAAAAAAAAAAAAAAAAAMICAgIAggFAAAAAAAAAAAAAAAAAAgICAgHCAEAAAAAAAAAAAAAAAAABQgICAgHAAAAAAAAAAAAAAAAAAACCAgICAMAAAAAAAAAAAAAAAAAAAAHCAgIAAAAAAAAAAAAAAAAAAAAAAMICAUAAAAAAAAAAA=="},"W":{"adv":26,"w":28,"h":17,"ox":-1,"oy":5,"b64":"AQgICAgICAgGAAAAAAMICAgAAAAAAAgICAgIAAAAAwgICAgAAAAAAAAGCAgIAwAAAAAAAggCAAAAAAEICAgIAwAAAAAACAgICAYAAAAAAAQIAAAAAAAABwgICAYAAAAAAggICAgIAAAAAAAHBQAAAAAAAAQICAgIAAAAAAUHCAgICAMAAAABCAIAAAAAAAACCAgICAIAAAAIBAYICAgFAAAABAgAAAAAAAAAAAgICAgFAAACCAIECAgICAAAAAYGAAAAAAAAAAAFCAgICAAABAgAAQgICAgCAAAIAwAAAAAAAAAAAwgICAgBAAcFAAAHCAgIBQADCAEAAAAAAAAAAAAICAgIBAEIAwAABAgICAgABQcAAAAAAAAAAAAABggICAcECAAAAAIICAgIAQgEAAAAAAAAAAAAAAMICAgIBwYAAAAACAgICAYIAgAAAAAAAAAAAAABCAgICAgEAAAAAAUICAgICAAAAAAAAAAAAAAAAAcICAgIAQAAAAADCAgICAUAAAAAAAAAAAAAAAAECAgIBwAAAAAAAAgICAgDAAAAAAAAAAAAAAAAAggICAQAAAAAAAAGCAgIAAAAAAAAAAAAAAAAAAAICAgCAAAAAAAABAgIBgAAAAAAAAA="},"X":{"adv":18,"w":18,"h":17,"ox":0,"oy":5,"b64":"CAgICAgICAgEAAAICAgICAgAAAAICAgIBwAAAAAAAggFAAAAAAADCAgICAUAAAAABwcAAAAAAAAABggICAgCAAAECAIAAAAAAAAAAQgICAgHAAEIBQAAAAAAAAAAAAQICAgIBAcIAAAAAAAAAAAAAAAHCAgICAgCAAAAAAAAAAAAAAABCAgICAcAAAAAAAAAAAAAAAAABAgICAgDAAAAAAAAAAAAAAAAAwgICAgIAQAAAAAAAAAAAAAACAcICAgIBgAAAAAAAAAAAAAFCAEFCAgICAMAAAAAAAAAAAIIBAAABwgICAgAAAAAAAAAAAcHAAAAAggICAgFAAAAAAAABAgCAAAAAAUICAgIAgAAAAABCAUAAAAAAAAICAgIBwAABQgICAgIAwAABAgICAgICAgH"},"Y":{"adv":16,"w":18,"h":17,"ox":-1,"oy":5,"b64":"AQgICAgICAgHAAAAAQgICAgFAAAECAgICAIAAAAAAAAGBwAAAAAACAgICAcAAAAAAAIIAwAAAAAAAwgICAgDAAAAAAcHAAAAAAAAAAcICAgHAAAAAwgCAAAAAAAAAAIICAgIBAAACAYAAAAAAAAAAAAGCAgICAAECAEAAAAAAAAAAAABCAgICAUIBQAAAAAAAAAAAAAABQgICAgIAAAAAAAAAAAAAAAAAQgICAgFAAAAAAAAAAAAAAAAAAcICAgFAAAAAAAAAAAAAAAAAAcICAgFAAAAAAAAAAAAAAAAAAcICAgFAAAAAAAAAAAAAAAAAAcICAgFAAAAAAAAAAAAAAAAAAcICAgFAAAAAAAAAAAAAAAAAAcICAgFAAAAAAAAAAAAAAAICAgICAgICAcAAAAA"},"Z":{"adv":17,"w":16,"h":17,"ox":0,"oy":5,"b64":"AAYICAgICAgICAgICAgIBwAGBwAAAAAAAAAECAgICAcABgcAAAAAAAABCAgICAgCAAYHAAAAAAAABwgICAgFAAAAAAAAAAAABQgICAgHAAAAAAAAAAAAAggICAgIAQAAAAAAAAAAAAgICAgIBAAAAAAAAAAAAAYICAgIBwAAAAAAAAAAAAMICAgICAEAAAAAAAAAAAEICAgICAMAAAAAAAAAAAAGCAgICAYAAAAAAAAAAAAECAgICAgBAAAAAAAAAAABCAgICAgDAAAAAAAAAAAABwgICAgGAAAAAAAAAAAABAgICAgIAAAAAAAAAAUIAAgICAgIAgAAAAAAAAAFCAEICAgICAgICAgICAgICAg="},"a":{"adv":15,"w":15,"h":12,"ox":0,"oy":10,"b64":"AAABBAcICAgHBQEAAAAAAAEICAIAAAMICAgDAAAAAAEIAwAAAAAFCAgIAQAAAAAAAAAAAAADCAgIBAAAAAAAAAAAAAACCAgIBQAAAAABBQcICAgICAgIBgAAAAIICAgGAQACCAgIBgAAAAcICAgAAAACCAgIBgAAAAgICAgAAAACCAgIBgAAAAgICAgAAAAECAgIBgAAAAQICAgEAAIICAgIBgAAAAADBwgIBwUDCAgICAgD"},"b":{"adv":16,"w":16,"h":17,"ox":0,"oy":5,"b64":"BAgICAgIAQAAAAAAAAAAAAAABggICAEAAAAAAAAAAAAAAAYICAgBAAAAAAAAAAAAAAAGCAgIAQAAAAAAAAAAAAAABggICAEAAAAAAAAAAAAAAAYICAgDBggICAYCAAAAAAAGCAgICAIAAggICAQAAAAABggICAUAAAAGCAgIAgAAAAYICAgCAAAABAgICAYAAAAGCAgIAgAAAAMICAgIAAAABggICAEAAAACCAgICAEAAAYICAgBAAAAAggICAgBAAAGCAgIAgAAAAMICAgIAAAABggICAIAAAAECAgIBgAAAAYICAgEAAAABggICAIAAAAGCAgICAIAAggICAQAAAQICAgICAMGCAgIBgIAAAA="},"c":{"adv":14,"w":13,"h":12,"ox":0,"oy":10,"b64":"AAAAAAQGCAgIBwUCAAAAAggICAYBAAEHCAUAAQgICAcAAAAAAQgFAAUICAgFAAAAAAAHBQAICAgIBAAAAAAAAAAACAgICAMAAAAAAAAAAAgICAgDAAAAAAAAAAAICAgIBAAAAAAAAAAABQgICAUAAAAAAAgHAAEICAgIAAAAAAMIAwAAAggICAUBAAIIBgAAAAAABAYICAgGAwAA"},"d":{"adv":16,"w":16,"h":17,"ox":0,"oy":5,"b64":"AAAAAAAAAAAHCAgICAcAAAAAAAAAAAAAAAEICAgHAAAAAAAAAAAAAAABCAgIBwAAAAAAAAAAAAAAAQgICAcAAAAAAAAAAAAAAAEICAgHAAAAAAACBggICAYDCAgIBwAAAAAECAgIAwACCAgICAcAAAACCAgIBgAAAAQICAgHAAAABggICAQAAAACCAgIBwAAAAgICAgDAAAAAQgICAcAAAAICAgIAwAAAAEICAgHAAAACAgICAMAAAABCAgIBwAAAAgICAgDAAAAAQgICAcAAAAGCAgIBAAAAAIICAgHAAAAAggICAYAAAAECAgIBwAAAAAECAgIAwACCAgICAcAAAAAAAIGCAgIBgMICAgICAQ="},"e":{"adv":15,"w":14,"h":12,"ox":0,"oy":10,"b64":"AAAAAAQHCAgIBgMAAAAAAAIICAgCAAUICAYAAAABCAgIBQAAAAgICAUAAAUICAgDAAAABwgICAEACAgICAMAAAAHCAgIAwAICAgICAgICAgICAgEAAgICAgDAAAAAAAAAAAACAgICAQAAAAAAAAAAAAFCAgIBQAAAAAABggBAAEICAgIAAAAAAEIBgAAAAIICAgFAQACBwcAAAAAAAEEBwgICAYEAAAA"},"f":{"adv":10,"w":12,"h":17,"ox":0,"oy":5,"b64":"AAAAAAMGCAgICAgBAAAABggICAEABggBAAACCAgIBQAAAggBAAAECAgIBAAAAAAAAAAECAgIBAAAAAAAAggICAgICAgIBAAAAAAECAgIBAAAAAAAAAAECAgIBAAAAAAAAAAECAgIBAAAAAAAAAAECAgIBAAAAAAAAAAECAgIBAAAAAAAAAAECAgIBAAAAAAAAAAECAgIBAAAAAAAAAAECAgIBAAAAAAAAAAECAgIBAAAAAAAAAAECAgIBAAAAAAAAQgICAgICAgGAAAA"},"g":{"adv":16,"w":16,"h":17,"ox":0,"oy":10,"b64":"AAAAAgYICAgGAwgICAgIBAAABAgICAMAAggICAgHAAAAAggICAYAAAAECAgIBwAAAAYICAgEAAAAAggICAcAAAAICAgIAwAAAAEICAgHAAAACAgICAMAAAABCAgIBwAAAAgICAgDAAAAAQgICAcAAAAICAgIAwAAAAEICAgHAAAABggICAQAAAACCAgIBwAAAAIICAgGAAAABAgICAcAAAAABAgICAMAAggICAgHAAAAAAACBggICAYDCAgIBwAAAAAAAAAAAAAAAQgICAYAAAAAAAAAAAAAAAIICAgEAAAAAAgEAAAAAAAFCAgIAAAAAAAICAMAAAAECAgIAgAAAAAAAQMGBwgICAYDAAAAAAA="},"h":{"adv":17,"w":17,"h":17,"ox":0,"oy":5,"b64":"AggICAgIBAAAAAAAAAAAAAAAAAQICAgEAAAAAAAAAAAAAAAABAgICAQAAAAAAAAAAAAAAAAECAgIBAAAAAAAAAAAAAAAAAQICAgEAAAAAAAAAAAAAAAABAgICAQEBwgIBwUAAAAAAAAECAgICAQAAQgICAYAAAAAAAQICAgHAAAABQgICAIAAAAABAgICAUAAAAECAgIAwAAAAAECAgIBAAAAAQICAgEAAAAAAQICAgEAAAABAgICAQAAAAABAgICAQAAAAECAgIBAAAAAAECAgIBAAAAAQICAgEAAAAAAQICAgEAAAABAgICAQAAAAABAgICAQAAAAECAgIBAAAAAAECAgIBAAAAAQICAgEAAABCAgICAgICAAICAgICAgIAQ=="},"i":{"adv":9,"w":9,"h":17,"ox":0,"oy":5,"b64":"AAABBwgFAAAAAAAGCAgIAgAAAAAGCAgIAgAAAAABBwgFAAAAAAAAAAAAAAAAAQgICAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAQgICAgICAgB"},"j":{"adv":8,"w":9,"h":22,"ox":-2,"oy":5,"b64":"AAAAAAIHCAQAAAAAAAcICAgBAAAAAAcICAgBAAAAAAIHCAQAAAAAAAAAAAAAAAACCAgICAgDAAAAAAQICAgDAAAAAAQICAgDAAAAAAQICAgDAAAAAAQICAgDAAAAAAQICAgDAAAAAAQICAgDAAAAAAQICAgDAAAAAAQICAgDAAAAAAQICAgDAAAAAAQICAgDAAAAAAQICAgDAAAAAAQICAgDAAAAAAUICAgDBgUAAAUICAgCBgcBAQgICAYABAcICAgGAwAA"},"k":{"adv":16,"w":17,"h":17,"ox":0,"oy":5,"b64":"AQgICAgIBAAAAAAAAAAAAAAAAAQICAgEAAAAAAAAAAAAAAAABAgICAQAAAAAAAAAAAAAAAAECAgIBAAAAAAAAAAAAAAAAAQICAgEAAAAAAAAAAAAAAAABAgICAQAAAEICAgICAIAAAAECAgIBAAAAAIIBQAAAAAAAAQICAgEAAACCAQAAAAAAAAABAgICAQAAggEAAAAAAAAAAAECAgIBAMICAMAAAAAAAAAAAQICAgGCAgICAEAAAAAAAAABAgICAgGCAgIBgAAAAAAAAAECAgIBQAFCAgIBAAAAAAAAAQICAgEAAAHCAgIAgAAAAAABAgICAQAAAEICAgHAAAAAAAECAgIBAAAAAQICAgGAAABCAgICAgICAAECAgICAgIAg=="},"l":{"adv":9,"w":9,"h":17,"ox":0,"oy":5,"b64":"AQgICAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAAAECAgIBAAAAQgICAgICAgB"},"m":{"adv":24,"w":24,"h":12,"ox":0,"oy":10,"b64":"AQgICAgIBAQHCAgHBQEABAcICAcDAAAAAAAECAgICAQAAggICAcHAwADCAgIAwAAAAAECAgIBwAAAAcICAgFAAAACAgIBwAAAAAECAgIBAAAAAYICAgDAAAACAgICAAAAAAECAgIBAAAAAYICAgCAAAABwgICAAAAAAECAgIBAAAAAYICAgCAAAABwgICAAAAAAECAgIBAAAAAYICAgCAAAABwgICAAAAAAECAgIBAAAAAYICAgCAAAABwgICAAAAAAECAgIBAAAAAYICAgCAAAABwgICAAAAAAECAgIBAAAAAYICAgCAAAABwgICAAAAAAECAgIBAAAAAYICAgCAAAABwgICAAAAQgICAgICAgACAgICAgIBgIICAgICAgH"},"n":{"adv":17,"w":17,"h":12,"ox":0,"oy":10,"b64":"AQgICAgIBAQHCAgHBQAAAAAAAAQICAgIBAABCAgIBgAAAAAABAgICAcAAAAFCAgIAgAAAAAECAgIBQAAAAQICAgDAAAAAAQICAgEAAAABAgICAQAAAAABAgICAQAAAAECAgIBAAAAAAECAgIBAAAAAQICAgEAAAAAAQICAgEAAAABAgICAQAAAAABAgICAQAAAAECAgIBAAAAAAECAgIBAAAAAQICAgEAAAAAAQICAgEAAAABAgICAQAAAEICAgICAgIAAgICAgICAgB"},"o":{"adv":15,"w":15,"h":12,"ox":0,"oy":10,"b64":"AAAAAAMGCAgIBwUBAAAAAAABBwgIAwABBwgIBAAAAAEICAgGAAAAAwgICAMAAAUICAgEAAAAAQgICAgAAAgICAgDAAAAAAgICAgCAAgICAgDAAAAAAgICAgDAAgICAgDAAAAAAgICAgDAAgICAgDAAAAAAgICAgCAAUICAgEAAAAAQgICAgAAAAICAgGAAAAAwgICAMAAAABCAgIAwABBwgIBAAAAAAAAAQGCAgIBwUBAAAA"},"p":{"adv":16,"w":16,"h":17,"ox":0,"oy":10,"b64":"BAgICAgIAwYICAgGAgAAAAAABggICAgCAAIICAgEAAAAAAYICAgFAAAABggICAIAAAAGCAgIAgAAAAQICAgGAAAABggICAIAAAADCAgICAAAAAYICAgBAAAAAggICAgBAAAGCAgIAQAAAAIICAgIAQAABggICAIAAAADCAgICAAAAAYICAgCAAAABAgICAYAAAAGCAgIBAAAAAYICAgCAAAABggICAgCAAIICAgEAAAAAAYICAgDBggICAYCAAAAAAAGCAgIAQAAAAAAAAAAAAAABggICAEAAAAAAAAAAAAAAAYICAgBAAAAAAAAAAAAAAAGCAgIAQAAAAAAAAAAAAQICAgICAgIAAAAAAAAAAA="},"q":{"adv":16,"w":16,"h":17,"ox":0,"oy":10,"b64":"AAAAAgYICAgGAwgICAgIBAAABAgICAMAAggICAgHAAAAAggICAYAAAAECAgIBwAAAAYICAgEAAAAAggICAcAAAAICAgIAwAAAAEICAgHAAAACAgICAMAAAABCAgIBwAAAAgICAgDAAAAAQgICAcAAAAICAgIAwAAAAEICAgHAAAABggICAQAAAACCAgIBwAAAAIICAgGAAAABAgICAcAAAAABAgICAMAAggICAgHAAAAAAACBggICAYDCAgIBwAAAAAAAAAAAAAAAQgICAcAAAAAAAAAAAAAAAEICAgHAAAAAAAAAAAAAAABCAgIBwAAAAAAAAAAAAAAAQgICAcAAAAAAAAAAAAACAgICAgICAQ="},"r":{"adv":12,"w":13,"h":12,"ox":0,"oy":10,"b64":"AwgICAgIBAIGCAgIAwAABAgICAcHAQAECAMAAAQICAgIAQAAAAgDAAAECAgIBgAAAAAAAAAABAgICAUAAAAAAAAAAAQICAgEAAAAAAAAAAAECAgIBAAAAAAAAAAABAgICAQAAAAAAAAAAAQICAgEAAAAAAAAAAAECAgIBAAAAAAAAAAABAgICAQAAAAAAAABCAgICAgICAUAAAAA"},"s":{"adv":13,"w":11,"h":12,"ox":1,"oy":10,"b64":"AAEFBwgIBwYFAgACCAgIAgAAAQYIAwYICAUAAAAAAAgDCAgICAQBAAAAAAAICAgICAgHBQEAAAUICAgICAgICAYAAAcICAgICAgICAUAAAIFCAgICAgICAAAAAAAAgUICAgICAQAAAAAAAgICAYICAQBAAADCAgIAQEDBgcICAgHBAAA"},"t":{"adv":11,"w":11,"h":16,"ox":0,"oy":6,"b64":"AAAGCAgIAgAAAAAAAAYICAgCAAAAAAAABggICAIAAAAAAAAGCAgIAgAAAAAECAgICAgICAgFAAAABggICAIAAAAAAAAGCAgIAgAAAAAAAAYICAgCAAAAAAAABggICAIAAAAAAAAGCAgIAgAAAAAAAAYICAgCAAAAAAAABggICAIAAAAAAAAGCAgIAgAAAAAAAAUICAgCAAEIAwAAAwgICAQABQgBAAAABAcICAgGAgA="},"u":{"adv":17,"w":16,"h":12,"ox":0,"oy":10,"b64":"BAgICAgIAQABCAgICAgCAAAABggICAEAAAAGCAgIAgAAAAYICAgBAAAABggICAIAAAAGCAgIAQAAAAYICAgCAAAABggICAEAAAAGCAgIAgAAAAYICAgBAAAABggICAIAAAAGCAgIAQAAAAYICAgCAAAABggICAEAAAAGCAgIAgAAAAYICAgCAAAABwgICAIAAAAECAgIAwAAAAgICAgCAAAAAQgICAYAAQYICAgIAgAAAAABBggICAYCBggICAgI"},"v":{"adv":13,"w":15,"h":12,"ox":-1,"oy":10,"b64":"AwgICAgICAMAAAQICAgIAAAICAgIAQAAAAABCAMAAAAECAgIBQAAAAAFCAAAAAABCAgICAAAAAAIBQAAAAAABggICAIAAAIIAQAAAAAAAwgICAYAAAYHAAAAAAAAAAgICAgAAAgDAAAAAAAAAAUICAgEBAgAAAAAAAAAAAEICAgHBwYAAAAAAAAAAAAHCAgICAIAAAAAAAAAAAAECAgICAAAAAAAAAAAAAAACAgIBAAAAAAA"},"w":{"adv":20,"w":22,"h":12,"ox":-1,"oy":10,"b64":"AQgICAgICAUAAAEICAUAAAEICAgIAgAABggICAIAAAAECAgIAAAAAAcGAAAAAAMICAgFAAAABwgICAIAAAEIAwAAAAAACAgICAAAAQgICAgFAAAECAAAAAAAAAYICAgCAAQHCAgICAAABwYAAAAAAAADCAgIBQAHBQUICAgCAQgDAAAAAAAAAAgICAgCCAICCAgIBQQIAAAAAAAAAAAGCAgIBwgAAAgICAgHBgAAAAAAAAAAAwgICAgFAAAFCAgICAMAAAAAAAAAAAAICAgIAgAAAggICAgAAAAAAAAAAAAABggICAAAAAAICAgGAAAAAAAAAAAAAAQICAUAAAAABQgIAwAAAAAA"},"x":{"adv":14,"w":14,"h":12,"ox":0,"oy":10,"b64":"CAgICAgICAMCCAgICAMAAggICAgCAAABCAQAAAAABAgICAcAAAcGAAAAAAAABwgICAUECAEAAAAAAAACCAgICAgEAAAAAAAAAAAFCAgICAAAAAAAAAAAAAMICAgIAgAAAAAAAAAACAcICAgIAAAAAAAAAAUIAAcICAgFAAAAAAACCAIAAQgICAgCAAAAAAgFAAAABAgICAgAAAgICAgIAAYICAgICAgH"},"y":{"adv":13,"w":15,"h":17,"ox":-1,"oy":10,"b64":"AggICAgICAUAAAUICAgIAAAHCAgIAwAAAAABCAIAAAADCAgIBgAAAAAFBwAAAAAACAgICAEAAAAIBAAAAAAABAgICAUAAAIIAQAAAAAAAQgICAgAAAYGAAAAAAAAAAYICAgDAQgCAAAAAAAAAAIICAgHBAgAAAAAAAAAAAAHCAgICAQAAAAAAAAAAAADCAgICAEAAAAAAAAAAAAACAgIBwAAAAAAAAAAAAAABQgIAwAAAAAAAAAAAAAAAQgIAAAAAAAAAAAAAAAAAAgFAAAAAAAAAAAHBAAAAggCAAAAAAAAAAAHBwABBwYAAAAAAAAAAAAFBwgIBQAAAAAAAAAA"},"z":{"adv":13,"w":13,"h":12,"ox":0,"oy":10,"b64":"AAcICAgICAgICAgIAgAHBAAAAAAGCAgICAEABwQAAAADCAgICAQAAAAAAAABCAgICAYAAAAAAAAABwgICAgBAAAAAAAABAgICAgDAAAAAAAAAggICAgFAAAAAAAAAAgICAgHAAAAAAAAAAYICAgIAgAAAAAAAAMICAgIBAAAAAAIAgAICAgIBgAAAAAACAIBCAgICAgICAgICAgC"},"0":{"adv":16,"w":14,"h":17,"ox":1,"oy":5,"b64":"AAAAAQUHCAgHBQEAAAAAAAMICAYAAAYICAMAAAACCAgIAAAAAAgICAIAAAgICAcAAAAABwgICAACCAgIBwAAAAAGCAgIAgUICAgGAAAAAAYICAgFBwgICAYAAAAABggICAcHCAgIBgAAAAAFCAgIBwgICAgFAAAAAAUICAgIBwgICAYAAAAABQgICAcHCAgIBgAAAAAGCAgIBwUICAgGAAAAAAYICAgFAwgICAcAAAAABggICAIACAgIBwAAAAAHCAgIAAADCAgIAAAAAAgICAIAAAADCAgGAAAFCAgDAAAAAAABBQcICAcFAQAAAA=="},"1":{"adv":16,"w":12,"h":17,"ox":2,"oy":5,"b64":"AAAAAAYICAgFAAAAAAAECAgICAgFAAAAAAcIBgcICAgFAAAAAQcCAAYICAgFAAAAAAAAAAYICAgFAAAAAAAAAAYICAgFAAAAAAAAAAYICAgFAAAAAAAAAAYICAgFAAAAAAAAAAYICAgFAAAAAAAAAAYICAgFAAAAAAAAAAYICAgFAAAAAAAAAAYICAgFAAAAAAAAAAYICAgFAAAAAAAAAAYICAgFAAAAAAAAAAYICAgFAAAAAAAAAAYICAgFAAAAAAcICAgICAgICAgG"},"2":{"adv":16,"w":13,"h":17,"ox":1,"oy":5,"b64":"AAIEBgcICAgGBAAAAAIICAQAAAIHCAgIAwACCAQAAAAAAggICAgBAggBAAAAAAAHCAgIBgAAAAAAAAAABggICAcAAAAAAAAAAAYICAgHAAAAAAAAAAAHCAgIBQAAAAAAAAABCAgICAAAAAAAAAAABQgICAIAAAAAAAAAAwgIBwEAAAAAAAAABAgIBQAAAAAAAAAABQgIAgAAAAAAAAABBwgFAAAAAAAFCAAECAgCAAAAAAAABQgDCAgICAgICAgICAgIBAgICAgICAgICAgICAQICAgICAgICAgICAg="},"3":{"adv":16,"w":14,"h":17,"ox":1,"oy":5,"b64":"AAEDBQcICAgHBQIAAAAACAgFAQABBggICAYAAAAIBwAAAAAACAgICAQAAAgEAAAAAAAGCAgIBwAAAAAAAAAAAAYICAgGAAAAAAAAAAAACAgICAMAAAAAAAAAAgYICAgEAAAAAAAABAgICAgHAgAAAAAAAAAAAAEGCAgIBgAAAAAAAAAAAAAGCAgIBwAAAAAAAAAAAAIICAgIAgAAAAAAAAAAAQgICAgEAAAAAAAAAAAACAgICAQDCAAAAAAAAAIICAgIAgMIBAAAAAAABggICAcAAwgIBAEAAQUICAgHAQAAAgQGBwgICAcFAgAAAA=="},"4":{"adv":16,"w":16,"h":17,"ox":0,"oy":5,"b64":"AAAAAAAAAAMICAgIAQAAAAAAAAAAAAAICAgICAEAAAAAAAAAAAAFCAgICAgBAAAAAAAAAAACCAYICAgIAQAAAAAAAAAACAgBCAgICAEAAAAAAAAABQgDAAgICAgBAAAAAAAAAggGAAAICAgIAQAAAAAAAAcIAQAACAgICAEAAAAAAAUIBAAAAAgICAgBAAAAAAIIBwAAAAAICAgIAQAAAAAHCAIAAAAACAgICAEAAAAACAgICAgICAgICAgICAgAAAAAAAAAAAAICAgIAQAAAAAAAAAAAAAACAgICAEAAAAAAAAAAAAAAAgICAgBAAAAAAAAAAAAAAAICAgIAQAAAAAAAAAABAgICAgICAgIBgA="},"5":{"adv":16,"w":14,"h":17,"ox":1,"oy":5,"b64":"AAMICAgICAgICAgIAAAAAwgICAgICAgICAgAAAADCAgICAgICAgICAAAAAMIAAAAAAAAAAAAAAAAAwgAAAAAAAAAAAAAAAADCAAAAAAAAAAAAAAAAAMIAwYHCAgHBAEAAAAAAwgGAQABBggICAMAAAABBAAAAAAABwgICAMAAAAAAAAAAAAECAgIBwAAAAAAAAAAAAMICAgIAQAAAAAAAAAAAggICAgCAAAAAAAAAAADCAgICAEACAIAAAAAAAQICAgIAAAIBQAAAAAABwgICAMAAAgIBAEAAQYICAgEAAAAAQQGBwgICAcFAQAAAA=="},"6":{"adv":16,"w":14,"h":17,"ox":1,"oy":5,"b64":"AAAAAAIFBwgIBwYDAQAAAAAFCAgEAQABBQgIAAAABggIBAAAAAAABggAAAMICAgAAAAAAAAAAAAABwgIBwAAAAAAAAAAAAEICAgGAAAAAAAAAAAAAwgICAYEBwgIBwUBAAAECAgICAcBAAUICAgCAAQICAgIAwAAAAgICAgABAgICAgBAAAABwgICAQECAgICAAAAAAGCAgIBgIICAgIAAAAAAYICAgGAAgICAgAAAAABggICAUABggICAEAAAAHCAgIAwABCAgIAwAAAAgICAgAAAACCAgHAQAFCAgIAQAAAAAABAcICAgGBAAAAA=="},"7":{"adv":16,"w":14,"h":17,"ox":1,"oy":5,"b64":"AQgICAgICAgICAgICAABCAgICAgICAgICAgIAAEICAgICAgICAgICAgAAQgDAAAAAAAAAAUIBwABCAMAAAAAAAAACAgCAAAAAAAAAAAAAAUIBwAAAAAAAAAAAAAACAgCAAAAAAAAAAAAAAQIBwAAAAAAAAAAAAAACAgDAAAAAAAAAAAAAAQIBwAAAAAAAAAAAAAACAgDAAAAAAAAAAAAAAQIBwAAAAAAAAAAAAAACAgDAAAAAAAAAAAAAAMIBwAAAAAAAAAAAAAABwgDAAAAAAAAAAAAAAMIBwAAAAAAAAAAAAAABwgDAAAAAAAAAA=="},"8":{"adv":16,"w":14,"h":17,"ox":1,"oy":5,"b64":"AAAABAYICAgIBgQAAAAAAggICAYAAAYICAgBAAAICAgIAgAAAggICAcAAQgICAgAAAABCAgICAEBCAgICAAAAAEICAgIAQAHCAgIAgAAAggICAcAAAEHCAgGAAAGCAgHAQAAAAAECAgICAgIBAAAAAABBwgIBQAABQgIBwEAAQgICAgAAAAACAgICAEFCAgIBgAAAAAGCAgIBAYICAgGAAAAAAYICAgGBggICAYAAAAABggICAYFCAgIBgAAAAAGCAgIBAEICAgIAAAAAAgICAgBAAMICAgFAAAFCAgIAgAAAAAEBggICAgGBAAAAA=="},"9":{"adv":16,"w":14,"h":17,"ox":1,"oy":5,"b64":"AAAABAYICAgHBAAAAAAAAQgICAUAAQcICAIAAAAICAgIAAAAAwgICAEAAwgICAcAAAABCAgIBgAFCAgIBgAAAAAICAgIAAYICAgGAAAAAAgICAgCBggICAYAAAAACAgICAQECAgIBwAAAAEICAgIBAAICAgIAAAAAwgICAgEAAIICAgFAAEHCAgICAQAAAEFBwgIBwQGCAgIAwAAAAAAAAAAAAYICAgBAAAAAAAAAAAABwgIBwAAAAAAAAAAAAAICAgDAAAIBgAAAAAABAgIBgAAAAgIBQEAAQQICAYAAAAAAQMGBwgIBwUCAAAAAA=="}," ":{"adv":8,"w":0,"h":0,"ox":0,"oy":0,"b64":""},"'":{"adv":7,"w":3,"h":6,"ox":2,"oy":5,"b64":"BwgHBwgHBwgHBwgHBwgHBwgH"},"-":{"adv":10,"w":8,"h":3,"ox":1,"oy":14,"b64":"BggICAgICAIGCAgICAgIAgYICAgICAgC"},".":{"adv":8,"w":6,"h":4,"ox":1,"oy":18,"b64":"AAMICAMAAAgICAgAAAgICAgAAAMICAMA"}}},"fontSm":{"ascent":16,"descent":4,"lineH":22,"glyphs":{"A":{"adv":12,"w":14,"h":12,"ox":-1,"oy":4,"b64":"AAAAAAAACAgCAAAAAAAAAAAAAAMICAYAAAAAAAAAAAAABwgICAAAAAAAAAAAAAEIBwgIBAAAAAAAAAAABQUDCAgHAAAAAAAAAAAIAgAICAgCAAAAAAAAAwcAAAUICAYAAAAAAAAGBAAAAggICAAAAAAAAQgICAgICAgIBAAAAAAFBgAAAAAECAgHAAAAAAgBAAAAAAAICAgCAAEICAgDAAAABwgICAgF"},"B":{"adv":14,"w":13,"h":12,"ox":0,"oy":4,"b64":"AggICAgICAgIBwMAAAAABggIAgABBggIBAAAAAYICAIAAAEICAcAAAAGCAgCAAABCAgHAAAABggIAgABBggIAgAAAAYICAgICAgHAgAAAAAGCAgCAAEFCAgFAAAABggIAgAAAAgICAMAAAYICAIAAAAGCAgFAAAGCAgCAAAABwgIBAAABggIAgABBQgICAACCAgICAgICAgHBAAA"},"C":{"adv":13,"w":12,"h":12,"ox":0,"oy":4,"b64":"AAAAAQUHCAgHBQMAAAADCAgFAQABBggFAAIICAYAAAAAAAgFAAcICAIAAAAAAAQFAQgICAEAAAAAAAAAAggICAAAAAAAAAAAAggICAAAAAAAAAAAAQgICAEAAAAAAAAAAAcICAIAAAAAAAcGAAIICAYAAAAAAQgDAAADCAgFAQACBwYAAAAAAQUHCAgHAwAA"},"D":{"adv":14,"w":14,"h":12,"ox":0,"oy":4,"b64":"AggICAgICAgHBQEAAAAAAAYICAIAAQYICAMAAAAABggIAgAAAAcICAIAAAAGCAgCAAAAAwgIBgAAAAYICAIAAAACCAgIAAAABggIAgAAAAEICAgBAAAGCAgCAAAAAQgICAEAAAYICAIAAAACCAgIAAAABggIAgAAAAMICAYAAAAGCAgCAAAABwgIAgAAAAYICAIAAQYICAMAAAIICAgICAgIBwUBAAAA"},"E":{"adv":12,"w":12,"h":12,"ox":0,"oy":4,"b64":"AggICAgICAgICAgCAAAGCAgCAAAAAAcCAAAGCAgCAAAAAAAAAAAGCAgCAAAAAAAAAAAGCAgCAAAGAwAAAAAGCAgICAgIAwAAAAAGCAgCAAAGAwAAAAAGCAgCAAAAAAAAAAAGCAgCAAAAAAAAAAAGCAgCAAAAAAAAAAAGCAgCAAAAAAYDAggICAgICAgICAgD"},"F":{"adv":11,"w":12,"h":12,"ox":0,"oy":4,"b64":"AggICAgICAgICAgBAAAGCAgCAAAAAAgBAAAGCAgCAAAAAAAAAAAGCAgCAAAAAAAAAAAGCAgCAAAGAgAAAAAGCAgICAgIAgAAAAAGCAgCAAAGAgAAAAAGCAgCAAAAAAAAAAAGCAgCAAAAAAAAAAAGCAgCAAAAAAAAAAAGCAgCAAAAAAAAAggICAgICAAAAAAA"},"G":{"adv":14,"w":13,"h":12,"ox":0,"oy":4,"b64":"AAAAAQUHCAgHBgQBAAAAAwgIBQEAAQQICAAAAggIBgAAAAAABQgAAAcICAIAAAAAAAEIAAEICAgAAAAAAAAAAAACCAgIAAAAAAAAAAAAAggICAAAAAAAAAAAAAEICAgAAAAABwgICAMABwgIAgAAAAADCAgDAAMICAYAAAAAAwgIAwAABAgIBQEAAAQICAMAAAABBQcICAcGBAIA"},"H":{"adv":15,"w":15,"h":12,"ox":0,"oy":4,"b64":"AggICAgIBgAFCAgICAgDAAAGCAgCAAAAAAgICAAAAAAGCAgCAAAAAAgICAAAAAAGCAgCAAAAAAgICAAAAAAGCAgCAAAAAAgICAAAAAAGCAgICAgICAgICAAAAAAGCAgCAAAAAAgICAAAAAAGCAgCAAAAAAgICAAAAAAGCAgCAAAAAAgICAAAAAAGCAgCAAAAAAgICAAAAAAGCAgCAAAAAAgICAAAAggICAgIBgAFCAgICAgD"},"I":{"adv":7,"w":7,"h":12,"ox":0,"oy":4,"b64":"AggICAgIBgAABggIAgAAAAYICAIAAAAGCAgCAAAABggIAgAAAAYICAIAAAAGCAgCAAAABggIAgAAAAYICAIAAAAGCAgCAAAABggIAgACCAgICAgG"},"J":{"adv":8,"w":9,"h":15,"ox":-2,"oy":4,"b64":"AAACCAgICAgIAAAAAAQICAQAAAAAAAQICAQAAAAAAAQICAQAAAAAAAQICAQAAAAAAAQICAQAAAAAAAQICAQAAAAAAAQICAQAAAAAAAQICAQAAAAAAAQICAQAAAAAAAQICAQAAAAAAAQICAQAAAAAAAUICAMAAQgBAAcICAAAAAMHCAgGAQAA"},"K":{"adv":14,"w":15,"h":12,"ox":0,"oy":4,"b64":"AggICAgIBgAACAgICAIAAAAGCAgCAAAAAwgCAAAAAAAGCAgCAAAEBwEAAAAAAAAGCAgCAAUHAAAAAAAAAAAGCAgCBgcAAAAAAAAAAAAGCAgICAgCAAAAAAAAAAAGCAgGCAgIAgAAAAAAAAAGCAgCBQgICAEAAAAAAAAGCAgCAAUICAcBAAAAAAAGCAgCAAAGCAgHAAAAAAAGCAgCAAAABwgIBgAAAggICAgIBgAAAAcICAgD"},"L":{"adv":11,"w":11,"h":12,"ox":0,"oy":4,"b64":"AggICAgIBgAAAAAAAAYICAIAAAAAAAAABggIAgAAAAAAAAAGCAgCAAAAAAAAAAYICAIAAAAAAAAABggIAgAAAAAAAAAGCAgCAAAAAAAAAAYICAIAAAAAAAAABggIAgAAAAAAAAAGCAgCAAAAAQgAAAYICAIAAAABCAIICAgICAgICAgI"},"M":{"adv":18,"w":17,"h":12,"ox":0,"oy":4,"b64":"AggICAgGAAAAAAAACAgICAgAAAcICAgBAAAAAAQICAgEAAAABwYICAUAAAAACAYICAQAAAAHAggICAAAAAMGBAgIBAAAAAcCBQgIBAAABwIECAgEAAAABwIBCAgIAAIHAAQICAQAAAAHAgAGCAgDBgMABAgIBAAAAAcCAAIICAcIAAAECAgEAAAABwIAAAcICAQAAAQICAQAAAAHAgAAAwgIAAAABAgIBAAAAAcCAAAAAAAAAAAECAgEAAIICAgGAAAAAAAACAgICAgI"},"N":{"adv":15,"w":14,"h":12,"ox":0,"oy":4,"b64":"AggICAYAAAAAAAgICAgAAAcICAUAAAAAAAUEAAAABwgICAMAAAAABQQAAAAHBwgICAIAAAAFBAAAAAcCBggICAEAAAUEAAAABwIABwgIBwAABQQAAAAHAgABCAgIBgAFBAAAAAcCAAACCAgIBQUEAAAABwIAAAADCAgICAQAAAAHAgAAAAAFCAgIBAAAAAcCAAAAAAAGCAgEAAIICAgHAAAAAAAHCAQA"},"O":{"adv":14,"w":14,"h":12,"ox":0,"oy":4,"b64":"AAAAAQUHCAgHBQEAAAAAAAQICAQAAAQICAMAAAADCAgFAAAAAAYICAIAAAcICAIAAAAAAwgIBwABCAgIAAAAAAABCAgIAAIICAgAAAAAAAEICAgBAggICAAAAAAAAQgICAEBCAgIAAAAAAABCAgIAAAHCAgCAAAAAAMICAcAAAMICAUAAAAABggIAgAAAAQICAQAAAQICAMAAAAAAAEFBwgIBwUBAAAA"},"P":{"adv":12,"w":12,"h":12,"ox":0,"oy":4,"b64":"AggICAgICAgHBQAAAAAGCAgCAAQICAcAAAAGCAgCAAAHCAgEAAAGCAgCAAAGCAgFAAAGCAgCAAAHCAgEAAAGCAgCAAQICAcAAAAGCAgICAgHBQAAAAAGCAgCAAAAAAAAAAAGCAgCAAAAAAAAAAAGCAgCAAAAAAAAAAAGCAgCAAAAAAAAAggICAgICAEAAAAA"},"Q":{"adv":14,"w":14,"h":15,"ox":0,"oy":4,"b64":"AAAAAQUHCAgHBQEAAAAAAAQICAQAAAQICAMAAAADCAgFAAAAAAYICAIAAAcICAIAAAAAAwgIBwABCAgIAAAAAAABCAgIAAIICAgAAAAAAAEICAgBAggICAAAAAAAAQgICAEBCAgIAAAAAAABCAgIAAAHCAgCAAAAAAMICAcAAAMICAUAAAAABggIAgAAAAQICAQAAAQICAQAAAAAAAEFBwgIBwUBAAAAAAAAAAAAAAcHAQAAAAAAAAAAAAAAAQgICAIAAAAAAAAAAAAAAQYIAgAA"},"R":{"adv":13,"w":14,"h":12,"ox":0,"oy":4,"b64":"AggICAgICAgHBQEAAAAAAAYICAIAAwgICAEAAAAABggIAgAABQgIBAAAAAAGCAgCAAAECAgFAAAAAAYICAIAAAUICAMAAAAABggIAgADCAgGAAAAAAAGCAgICAgIAwAAAAAAAAYICAIBCAgIAQAAAAAABggIAgADCAgHAAAAAAAGCAgCAAAHCAgDAAAAAAYICAIAAAIICAcAAAIICAgICAYAAAYICAgD"},"S":{"adv":12,"w":10,"h":12,"ox":1,"oy":4,"b64":"AAIGBwgHBgMBAAIIBgEAAAMIBwAHCAMAAAAAAgcACAgHAgAAAAAAAAYICAgIBgQBAAABCAgICAgICAQAAAADBggICAgIAQAAAAAAAgYICAQGAwAAAAAACAgFBgYAAAAAAAgIAwYIBQEAAQUIBwAAAwYHCAgHBAAA"},"T":{"adv":12,"w":12,"h":12,"ox":0,"oy":4,"b64":"BwgICAgICAgICAgGBwIAAAQICAQAAAIGBgIAAAQICAQAAAIGAAAAAAQICAQAAAAAAAAAAAQICAQAAAAAAAAAAAQICAQAAAAAAAAAAAQICAQAAAAAAAAAAAQICAQAAAAAAAAAAAQICAQAAAAAAAAAAAQICAQAAAAAAAAAAAQICAQAAAAAAAAACAgICAgIAAAA"},"U":{"adv":14,"w":14,"h":12,"ox":0,"oy":4,"b64":"BAgICAgIBAAABAgICAUAAAgICAAAAAAAAAgAAAAACAgIAAAAAAAACAAAAAAICAgAAAAAAAAIAAAAAAgICAAAAAAAAAgAAAAACAgIAAAAAAAACAAAAAAICAgAAAAAAAAIAAAAAAgICAAAAAAAAAgAAAAABwgIAQAAAAAACAAAAAAFCAgDAAAAAAMGAAAAAAEICAgDAAACCAIAAAAAAAEFBwgICAYBAAAA"},"V":{"adv":12,"w":14,"h":12,"ox":-1,"oy":4,"b64":"AAgICAgIAwAAAAcICAUAAAcICAQAAAAAAAUEAAAAAwgIBwAAAAAACAAAAAAACAgIAgAAAAMGAAAAAAAFCAgFAAAABwIAAAAAAAEICAgAAAIHAAAAAAAAAAcICAMABQQAAAAAAAAAAwgIBwAIAAAAAAAAAAAACAgIBQUAAAAAAAAAAAAFCAgIAgAAAAAAAAAAAAEICAcAAAAAAAAAAAAAAAcIBAAAAAAA"},"W":{"adv":18,"w":20,"h":12,"ox":-1,"oy":4,"b64":"AQgICAgIAwAAAggIAgAABAgICAEAAAcICAIAAAAFCAgFAAAAAQcAAAAABAgIBQAAAAcICAcAAAAEBAAAAAACCAgIAAABCAgICAEAAAcBAAAAAAAICAgBAAQFBQgIBAABCAAAAAAAAAUICAQABgIDCAgGAAMFAAAAAAAAAwgIBwAIAAAICAgABgIAAAAAAAAACAgIBAYAAAYICAMIAAAAAAAAAAAGCAgIAwAAAwgICAYAAAAAAAAAAAMICAgAAAABCAgIAwAAAAAAAAAAAQgIBwAAAAAHCAgAAAAAAAAAAAAABwgEAAAAAAQIBwAAAAAA"},"X":{"adv":12,"w":13,"h":12,"ox":0,"oy":4,"b64":"CAgICAgHAAIICAgHAAAECAgHAAAAAggAAAAAAAcICAUAAAcDAAAAAAABCAgIAgUGAAAAAAAAAAQICAgIAAAAAAAAAAAABwgIBQAAAAAAAAAAAAMICAgCAAAAAAAAAAAHBggICAAAAAAAAAAFBgAHCAgFAAAAAAACCAAAAQgICAIAAAAABwIAAAAECAgIAAAGCAgIAwADCAgICAgD"},"Y":{"adv":11,"w":13,"h":12,"ox":-1,"oy":4,"b64":"AQgICAgIBAAABggIBQAABwgIAwAAAAAHAgAAAAIICAgAAAAEBgAAAAAABggIBQAACAEAAAAAAAEICAgBBQUAAAAAAAAABAgIBwgAAAAAAAAAAAAICAgEAAAAAAAAAAAABggIAwAAAAAAAAAAAAYICAMAAAAAAAAAAAAGCAgDAAAAAAAAAAAABggIAwAAAAAAAAACCAgICAgIAAAA"},"Z":{"adv":12,"w":12,"h":12,"ox":0,"oy":4,"b64":"AAgICAgICAgICAgAAAgAAAAAAAYICAYAAAgAAAAABAgICAEAAAAAAAABCAgIAwAAAAAAAAAHCAgGAAAAAAAAAAUICAgAAAAAAAAAAggICAIAAAAAAAAACAgIBQAAAAAAAAAGCAgHAAAAAAAAAAQICAgBAAAAAAgAAQgICAQAAAAAAAgAAwgICAgICAgICAgA"},"a":{"adv":10,"w":10,"h":9,"ox":0,"oy":7,"b64":"AAEFBwgIBgEAAAAGBQAABAgIAQAAAAAAAAAICAUAAAAAAAAACAgGAAABBggICAgIBwAACAgGAAAICAcAAggIAwAACAgHAAEICAYAAwgIBwAAAwcIBwMICAgI"},"b":{"adv":11,"w":11,"h":12,"ox":0,"oy":4,"b64":"BQgICAIAAAAAAAAAAwgIAgAAAAAAAAADCAgCAAAAAAAAAAMICAQHCAgFAAAAAwgIBwECCAgGAAADCAgEAAAGCAgCAAMICAMAAAUICAQAAwgIAgAABQgIBAADCAgDAAAFCAgEAAMICAQAAAYICAIAAwgIBwECCAgGAAUICAgEBwgIBQAA"},"c":{"adv":10,"w":9,"h":9,"ox":0,"oy":7,"b64":"AAACBggIBwQBAAMICAUAAQYGAAgICAAAAAIGAggIBwAAAAAAAggIBgAAAAAAAggIBwAAAAAAAAgICAAAAAMHAAMICAUAAQcDAAACBggIBwMA"},"d":{"adv":11,"w":11,"h":12,"ox":0,"oy":4,"b64":"AAAAAAACCAgIBQAAAAAAAAABCAgFAAAAAAAAAAEICAUAAAAEBwgHBAgIBQAABAgIAwAGCAgFAAAICAgAAAIICAUAAggIBwAAAQgIBQACCAgGAAABCAgFAAIICAYAAAEICAUAAAgICAAAAggIBQAABAgIAwAGCAgFAAAABAcIBwQICAgH"},"e":{"adv":10,"w":10,"h":9,"ox":0,"oy":7,"b64":"AAACBggIBwMAAAADCAgCAQgIAwAACAgHAAAGCAgAAggIBgAABQgIAgIICAgICAgICAMCCAgHAAAAAAAAAAgICAAAAAEIAAADCAgEAAEHBQAAAAIGCAgHBAAA"},"f":{"adv":7,"w":8,"h":12,"ox":0,"oy":4,"b64":"AAACBggICAYAAAgIBgADBgACCAgEAAAABAgICAgIBQAAAggIBAAAAAACCAgEAAAAAAIICAQAAAAAAggIBAAAAAACCAgEAAAAAAIICAQAAAAAAggIBAAAAAQICAgICAAA"},"g":{"adv":11,"w":11,"h":12,"ox":0,"oy":7,"b64":"AAAEBwgHBAgICAcABAgIAwAGCAgFAAAICAgAAAIICAUAAggIBwAAAQgIBQACCAgGAAABCAgFAAIICAYAAAEICAUAAAgICAAAAggIBQAABAgIAwAGCAgFAAAABAcIBwQICAUAAAUEAAAAAggIBAAABQgCAAEGCAgBAAAABAcICAcFAAAA"},"h":{"adv":12,"w":12,"h":12,"ox":0,"oy":4,"b64":"BAgICAQAAAAAAAAAAAIICAQAAAAAAAAAAAIICAQAAAAAAAAAAAIICAUFCAgGAQAAAAIICAgBAQgIBgAAAAIICAUAAAYICAAAAAIICAQAAAYICAAAAAIICAQAAAYICAAAAAIICAQAAAYICAAAAAIICAQAAAYICAAAAAIICAQAAAYICAAABAgICAgEBggICAgC"},"i":{"adv":6,"w":6,"h":12,"ox":0,"oy":4,"b64":"AAIICAEAAAIICAIAAAAAAAAABAgICAQAAAIICAQAAAIICAQAAAIICAQAAAIICAQAAAIICAQAAAIICAQAAAIICAQABAgICAgG"},"j":{"adv":6,"w":7,"h":15,"ox":-2,"oy":4,"b64":"AAAAAggHAQAAAAIIBwEAAAAAAAAAAAAECAgIBAAAAAIICAQAAAACCAgEAAAAAggIBAAAAAIICAQAAAACCAgEAAAAAggIBAAAAAIICAQAAAACCAgEAAAAAggIBAEHAAQICAIBBwgIBwMA"},"k":{"adv":11,"w":12,"h":12,"ox":0,"oy":4,"b64":"BAgICAQAAAAAAAAAAAIICAQAAAAAAAAAAAIICAQAAAAAAAAAAAIICAQAAQgICAUAAAIICAQAAAUFAAAAAAIICAQABQUAAAAAAAIICAQGCAIAAAAAAAIICAgICAgAAAAAAAIICAUCCAgGAAAAAAIICAQABAgIAwAAAAIICAQAAAYICAEABAgICAgEAwgICAgD"},"l":{"adv":6,"w":6,"h":12,"ox":0,"oy":4,"b64":"BAgICAQAAAIICAQAAAIICAQAAAIICAQAAAIICAQAAAIICAQAAAIICAQAAAIICAQAAAIICAQAAAIICAQAAAIICAQABAgICAgG"},"m":{"adv":17,"w":17,"h":9,"ox":0,"oy":7,"b64":"BAgICAUFCAgGAQMHCAcCAAAAAggICAEBCAgIBAAGCAgAAAACCAgFAAAHCAgAAAMICAIAAAIICAQAAAcICAAAAwgIAwAAAggIBAAABwgIAAADCAgDAAACCAgEAAAHCAgAAAMICAMAAAIICAQAAAcICAAAAwgIAwAAAggIBAAABwgIAAADCAgDAAQICAgIBAcICAgIAwgICAgF"},"n":{"adv":12,"w":12,"h":9,"ox":0,"oy":7,"b64":"BAgICAUFCAgGAQAAAAIICAgBAQgIBgAAAAIICAUAAAYICAAAAAIICAQAAAYICAAAAAIICAQAAAYICAAAAAIICAQAAAYICAAAAAIICAQAAAYICAAAAAIICAQAAAYICAAABAgICAgEBggICAgC"},"o":{"adv":11,"w":11,"h":9,"ox":0,"oy":7,"b64":"AAACBggIBwUAAAAAAwgIAwAFCAgBAAAICAgAAAEICAUAAggIBwAAAAgICAACCAgGAAAACAgIAAIICAcAAAAICAgAAAgICAAAAQgIBQAAAwgIAwAFCAgBAAAAAgYICAcFAAAA"},"p":{"adv":11,"w":11,"h":12,"ox":0,"oy":7,"b64":"BQgICAQHCAgFAAAAAwgIBwECCAgGAAADCAgEAAAGCAgCAAMICAMAAAUICAQAAwgIAgAABQgIBAADCAgDAAAFCAgEAAMICAQAAAYICAIAAwgIBwECCAgGAAADCAgEBwgIBQAAAAMICAIAAAAAAAAAAwgIAgAAAAAAAAUICAgIBQAAAAAA"},"q":{"adv":11,"w":11,"h":12,"ox":0,"oy":7,"b64":"AAAEBwgHBAgICAcABAgIAwAGCAgFAAAICAgAAAIICAUAAggIBwAAAQgIBQACCAgGAAABCAgFAAIICAYAAAEICAUAAAgICAAAAggIBQAABAgIAwAGCAgFAAAABAcIBwQICAUAAAAAAAAAAQgIBQAAAAAAAAABCAgFAAAAAAAAAwgICAgH"},"r":{"adv":8,"w":9,"h":9,"ox":0,"oy":7,"b64":"BAgICAQFCAgFAAIICAgDAAQFAAIICAYAAAAAAAIICAQAAAAAAAIICAQAAAAAAAIICAQAAAAAAAIICAQAAAAAAAIICAQAAAAABAgICAgIAAAA"},"s":{"adv":9,"w":9,"h":9,"ox":0,"oy":7,"b64":"AAEGCAgICAgAAAgIBAAABQgAAggIAgAAAAgAAQgICAUDAAAAAAQICAgICAQAAAAAAwUICAgBAgYAAAADCAgCAggEAAAFCAgAAggICAgIBgEA"},"t":{"adv":7,"w":8,"h":12,"ox":0,"oy":4,"b64":"AAMICAMAAAAAAwgIAwAAAAADCAgDAAAABQgICAgIBQAAAwgIAwAAAAADCAgDAAAAAAMICAMAAAAAAwgIAwAAAAADCAgDAAAAAAMICAMAAAAAAggIBAAIAQAABQgICAQA"},"u":{"adv":12,"w":12,"h":9,"ox":0,"oy":7,"b64":"BQgICAIABwgICAAAAAMICAIAAAcICAAAAAMICAIAAAcICAAAAAMICAIAAAcICAAAAAMICAIAAAcICAAAAAMICAIAAAcICAAAAAMICAMAAAgICAAAAAEICAUABAgICAAAAAACBwgHAwcICAgA"},"v":{"adv":9,"w":11,"h":9,"ox":-1,"oy":7,"b64":"AggICAgEAAMICAYAAQgIBQAAAAQEAAAABwgIAAAABwEAAAAECAgDAAIHAAAAAAAICAYABQQAAAAAAAYICAEIAAAAAAAAAwgIBwYAAAAAAAAACAgIAwAAAAAAAAAFCAgAAAAA"},"w":{"adv":14,"w":16,"h":9,"ox":-1,"oy":7,"b64":"AQgICAgFAAEIBgAACAgIAAAACAgGAAAECAgAAAAIAAAAAAYICAAABwgIAwADBQAAAAAECAgDAQgICAYABgMAAAAAAQgIBgMFBggIAAgAAAAAAAAHCAgHAgMICAYGAAAAAAAABAgICAAACAgIAwAAAAAAAAEICAUAAAYICAAAAAAAAAAABwgCAAAECAYAAAAA"},"x":{"adv":10,"w":10,"h":9,"ox":0,"oy":7,"b64":"CAgICAgBCAgIAgAFCAgEAAIHAAAAAAgICAEHAgAAAAADCAgIBQAAAAAAAAcICAIAAAAAAAEICAgHAAAAAAAHAgQICAUAAAAEBQAABwgIAgAICAgDBQgICAgF"},"y":{"adv":9,"w":11,"h":12,"ox":-1,"oy":7,"b64":"AQgICAgFAAMICAYAAQgIBwAAAAQEAAAABggIAQAABwAAAAACCAgFAAIGAAAAAAAHCAgABQIAAAAAAAMICAMHAAAAAAAAAAgICAQAAAAAAAAABQgIAQAAAAAAAAABCAYAAAAAAAAAAAAHAgAAAAAAAQcAAgcAAAAAAAABBwgHAgAAAAAA"},"z":{"adv":9,"w":9,"h":9,"ox":0,"oy":7,"b64":"AQgICAgICAgEAQYAAAAICAgCAAAAAAYICAQAAAAAAwgIBwAAAAABCAgIAQAAAAAGCAgEAAAAAAMICAcAAAAAAQgICAEAAAMEAwgICAgICAgE"},"0":{"adv":11,"w":11,"h":12,"ox":0,"oy":4,"b64":"AAAABQcICAUBAAAAAAcIBQAECAgBAAAFCAgBAAAICAYAAAgICAAAAAcICAABCAgIAAAABwgIAgIICAgAAAAHCAgDAggICAAAAAcICAMBCAgIAAAABwgIAgAICAgAAAAHCAgAAAUICAEAAAgIBgAAAAcIBQAECAgBAAAAAAUHCAgFAQAA"},"1":{"adv":11,"w":9,"h":12,"ox":1,"oy":4,"b64":"AAABBggIAwAAAAQIBwgIAwAAAAUABQgIAwAAAAAABQgIAwAAAAAABQgIAwAAAAAABQgIAwAAAAAABQgIAwAAAAAABQgIAwAAAAAABQgIAwAAAAAABQgIAwAAAAAABQgIAwAAAAcICAgICAgE"},"2":{"adv":11,"w":9,"h":12,"ox":1,"oy":4,"b64":"AQQHCAgHBAAABwcBAAMICAcABwIAAAAGCAgEAAAAAAAFCAgFAAAAAAAFCAgEAAAAAAAHCAgBAAAAAAIICAMAAAAAAQgIAgAAAAACCAUAAAAAAAUGAQAAAAMGBwgICAgICAgGCAgICAgICAgG"},"3":{"adv":11,"w":10,"h":12,"ox":1,"oy":4,"b64":"AAMGCAgHBQEAAAUIAgACCAgIAgAFBAAAAAQICAUAAAAAAAAFCAgEAAAAAAACCAgHAAAAAAEICAgGAQAAAAAAAAIHCAgCAAAAAAAAAggICAAAAAAAAAAICAgABwEAAAACCAgIAAcHAQABBwgIBAABBAcICAgGAgAA"},"4":{"adv":11,"w":11,"h":12,"ox":0,"oy":4,"b64":"AAAAAAAGCAgEAAAAAAAAAwgICAQAAAAAAAAIBwgIBAAAAAAABQYECAgEAAAAAAEIAQQICAQAAAAABgQABAgIBAAAAAMIAAAECAgEAAAACAMAAAQICAQAAAMICAgICAgICAgEAAAAAAAECAgEAAAAAAAAAAQICAQAAAAAAAEICAgICAgB"},"5":{"adv":11,"w":9,"h":12,"ox":1,"oy":4,"b64":"AQgICAgICAgAAQgICAgICAgAAQcAAAAAAAAAAQcAAAAAAAAAAQcEBwgHBQAAAQgCAAIICAgBAAAAAAAECAgFAAAAAAACCAgHAAAAAAACCAgHBgMAAAAECAgFBgcBAAIICAgBAAQHCAgHBQEA"},"6":{"adv":11,"w":10,"h":12,"ox":1,"oy":4,"b64":"AAACBggICAgGAAAECAcCAAIIBgABCAgCAAAABAYABQgIAAAAAAAAAAcICAQHCAcEAAAICAgGAAMICAUACAgIAgAACAgIAAgICAIAAAcICAIGCAgCAAAHCAgCAwgIAgAACAgIAAAGCAYAAwgIBAAAAAQHCAgHAwAA"},"7":{"adv":11,"w":9,"h":12,"ox":1,"oy":4,"b64":"BggICAgICAgHBggICAgICAgHBgMAAAAAAQgFBgMAAAAABQgBAAAAAAAACAUAAAAAAAAECAEAAAAAAAAIBQAAAAAAAAQIAQAAAAAAAAgGAAAAAAAAAwgBAAAAAAAABwYAAAAAAAADCAIAAAAA"},"8":{"adv":11,"w":11,"h":12,"ox":0,"oy":4,"b64":"AAACBggICAYDAAAAAwgIBQAECAgEAAAGCAgCAAEICAcAAAYICAIAAQgIBwAAAQgIBQAECAgCAAAAAgcICAgIAgAAAAMICAQAAwgIAwAACAgIAAAACAgIAAEICAgAAAAHCAgCAAgICAAAAAgICAEABQgIBAADCAgGAAAAAwYICAgHAwAA"},"9":{"adv":11,"w":11,"h":12,"ox":0,"oy":4,"b64":"AAACBggIBwQAAAAAAwgIBAAFCAcAAAAHCAgAAAEICAQAAAgICAAAAAgIBwAACAgIAAAACAgIAAAICAgAAAEICAgAAAMICAQABQgICAAAAAMHCAcEBwgIAAAAAAAAAAAICAYAAAQFAAAAAQgIAgAABAgCAAEHCAUAAAAECAgICAYDAAAA"}," ":{"adv":6,"w":0,"h":0,"ox":0,"oy":0,"b64":""},"'":{"adv":5,"w":3,"h":4,"ox":1,"oy":4,"b64":"BAgDBAgDBAgDBAgD"},"-":{"adv":7,"w":6,"h":2,"ox":0,"oy":11,"b64":"AQgICAgHAQgICAgH"},".":{"adv":6,"w":4,"h":3,"ox":1,"oy":13,"b64":"AggGAAUICAICCAYA"}}}};

const V92_BLOCKED_NAME_WORDS = new Set([
  "fuck","shit","bitch","ass","asshole","dick","cock","pussy","cunt","slut","whore",
  "nigger","nigga","fag","faggot","porn","sex","penis","vagina","boob","boobs","tit",
  "tits","damn","hell","crap","bastard","piss","rape","kill","murder","nazi"
]);

function sanitizeSharedKidNameServer(rawVal) {
  if (rawVal === undefined || rawVal === null) return "";
  let s = String(rawVal);
  try { s = decodeURIComponent(s); } catch (_e) {}
  s = s.replace(/[_+]+/g, " ")
       .replace(/[^A-Za-z0-9 '\-\.]/g, " ")
       .replace(/\s+/g, " ")
       .trim();
  if (!s) return "";
  if (s.length > 22) s = s.slice(0, 22).trim();
  if (!/[A-Za-z]/.test(s)) return "";
  const toks = s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  for (let i = 0; i < toks.length; i++) {
    if (V92_BLOCKED_NAME_WORDS.has(toks[i])) return "";
  }
  if (s === s.toLowerCase() || (s.length > 2 && s === s.toUpperCase())) {
    s = s.split(" ").map((w) =>
      w.split("-").map((seg) => (seg ? seg.charAt(0).toUpperCase() + seg.slice(1).toLowerCase() : "")).join("-")
    ).join(" ");
  } else if (/^[a-z]/.test(s)) {
    s = s.charAt(0).toUpperCase() + s.slice(1);
  }
  return s;
}

function escapeHtmlAttrServer(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isLinkPreviewCrawlerUA(uaRaw) {
  const ua = String(uaRaw || "");
  if (!ua) return false;
  return /Facebot|facebookexternalhit|Twitterbot|WhatsApp|Slackbot|Discordbot|TelegramBot|Applebot|LinkedInBot|Pinterest|Snapchat|Google-PageRenderer|Googlebot|bingbot|Embedly|Quora Link Preview|vkShare|W3C_Validator|Line\/|Viber|SkypeUriPreview|redditbot|Mastodon|Bluesky|meta-externalagent/i.test(ua);
}

let _v92DecodedPlatePromise = null;
let _v92CrcTable = null;

function b64ToBytesServer(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function streamTransformBytes(inputBytes, streamInstance) {
  const writer = streamInstance.writable.getWriter();
  writer.write(inputBytes);
  writer.close();
  const reader = streamInstance.readable.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    chunks.push(value);
    total += value.byteLength;
  }
  const merged = new Uint8Array(total);
  let off = 0;
  for (let i = 0; i < chunks.length; i++) {
    merged.set(chunks[i], off);
    off += chunks[i].byteLength;
  }
  return merged;
}

async function getDecodedOgBasePlate() {
  if (!_v92DecodedPlatePromise) {
    _v92DecodedPlatePromise = (async () => {
      const pal = b64ToBytesServer(V92_OG_ASSETS.palB64);
      const comp = b64ToBytesServer(V92_OG_ASSETS.plateDeflateB64);
      const pixels = await streamTransformBytes(comp, new DecompressionStream("deflate"));
      const inkR = 22, inkG = 61, inkB = 40;
      const numColors = Math.min(256, Math.floor(pal.length / 3));
      const ramp = new Uint8Array(numColors * 9);
      for (let ci = 0; ci < numColors; ci++) {
        const br = pal[ci * 3], bg = pal[ci * 3 + 1], bb = pal[ci * 3 + 2];
        ramp[ci * 9] = ci;
        for (let lv = 1; lv <= 8; lv++) {
          const a = lv / 8.0;
          const tr = Math.round(br * (1 - a) + inkR * a);
          const tg = Math.round(bg * (1 - a) + inkG * a);
          const tb = Math.round(bb * (1 - a) + inkB * a);
          let bestIdx = ci, bestDist = 1e9;
          for (let pi = 0; pi < numColors; pi++) {
            const dr = pal[pi * 3] - tr, dg = pal[pi * 3 + 1] - tg, db = pal[pi * 3 + 2] - tb;
            const d = dr * dr + dg * dg + db * db;
            if (d < bestDist) { bestDist = d; bestIdx = pi; }
          }
          ramp[ci * 9 + lv] = bestIdx;
        }
      }
      const decodeFont = (fObj) => {
        const map = {};
        for (const [ch, g] of Object.entries(fObj.glyphs || {})) {
          map[ch] = {
            adv: g.adv, w: g.w, h: g.h, ox: g.ox, oy: g.oy,
            alpha: g.b64 ? b64ToBytesServer(g.b64) : new Uint8Array(0)
          };
        }
        return { ascent: fObj.ascent, descent: fObj.descent, lineH: fObj.lineH, glyphs: map };
      };
      return {
        w: V92_OG_ASSETS.w, h: V92_OG_ASSETS.h,
        ntCx: V92_OG_ASSETS.ntCx, ntBaselineY: V92_OG_ASSETS.ntBaselineY, ntMaxW: V92_OG_ASSETS.ntMaxW,
        pal, pixels, ramp,
        fontLg: decodeFont(V92_OG_ASSETS.fontLg),
        fontSm: decodeFont(V92_OG_ASSETS.fontSm)
      };
    })();
  }
  return _v92DecodedPlatePromise;
}

function crc32PngChunk(typeBytes, dataBytes) {
  if (!_v92CrcTable) {
    _v92CrcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      _v92CrcTable[n] = c >>> 0;
    }
  }
  let c = 0xffffffff;
  for (let i = 0; i < typeBytes.length; i++) c = _v92CrcTable[(c ^ typeBytes[i]) & 0xff] ^ (c >>> 8);
  for (let i = 0; i < dataBytes.length; i++) c = _v92CrcTable[(c ^ dataBytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function makePngChunk(typeStr, dataBytes) {
  const typeBytes = new Uint8Array(4);
  for (let i = 0; i < 4; i++) typeBytes[i] = typeStr.charCodeAt(i);
  const len = dataBytes.byteLength;
  const out = new Uint8Array(12 + len);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, len, false);
  out.set(typeBytes, 4);
  out.set(dataBytes, 8);
  dv.setUint32(8 + len, crc32PngChunk(typeBytes, dataBytes), false);
  return out;
}

async function renderPersonalizedOgDeskPngBytes(rawName) {
  const cleanName = sanitizeSharedKidNameServer(rawName) || "Your Name";
  const base = await getDecodedOgBasePlate();
  const W = base.w, H = base.h;
  const frame = new Uint8Array(base.pixels);

  const measureText = (font, str) => {
    let w = 0;
    for (let i = 0; i < str.length; i++) {
      const g = font.glyphs[str[i]] || font.glyphs[" "];
      if (g) w += g.adv;
    }
    return w;
  };

  let chosenFont = base.fontLg;
  let textW = measureText(chosenFont, cleanName);
  if (textW > base.ntMaxW) {
    chosenFont = base.fontSm;
    textW = measureText(chosenFont, cleanName);
  }

  let penX = Math.round(base.ntCx - textW * 0.5);
  const topOriginY = Math.round(base.ntBaselineY - chosenFont.ascent);

  for (let i = 0; i < cleanName.length; i++) {
    const g = chosenFont.glyphs[cleanName[i]] || chosenFont.glyphs[" "];
    if (!g) continue;
    if (g.w > 0 && g.h > 0 && g.alpha.length) {
      const gx0 = penX + g.ox, gy0 = topOriginY + g.oy;
      for (let ry = 0; ry < g.h; ry++) {
        const py = gy0 + ry;
        if (py < 0 || py >= H) continue;
        const rowOff = py * W, gRowOff = ry * g.w;
        for (let rx = 0; rx < g.w; rx++) {
          const lv = g.alpha[gRowOff + rx];
          if (!lv) continue;
          const px = gx0 + rx;
          if (px < 0 || px >= W) continue;
          const bgIdx = frame[rowOff + px];
          frame[rowOff + px] = base.ramp[bgIdx * 9 + (lv > 8 ? 8 : lv)];
        }
      }
    }
    penX += g.adv;
  }

  const rawScanlines = new Uint8Array(H * (W + 1));
  for (let y = 0; y < H; y++) {
    const dstOff = y * (W + 1);
    rawScanlines[dstOff] = 0;
    rawScanlines.set(frame.subarray(y * W, (y + 1) * W), dstOff + 1);
  }
  const idatCompressed = await streamTransformBytes(rawScanlines, new CompressionStream("deflate"));

  const ihdr = new Uint8Array(13);
  const ihdrDv = new DataView(ihdr.buffer);
  ihdrDv.setUint32(0, W, false);
  ihdrDv.setUint32(4, H, false);
  ihdr[8] = 8; ihdr[9] = 3;

  const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
  const cIHDR = makePngChunk("IHDR", ihdr);
  const cPLTE = makePngChunk("PLTE", base.pal);
  const cIDAT = makePngChunk("IDAT", idatCompressed);
  const cIEND = makePngChunk("IEND", new Uint8Array(0));

  const totalLen = sig.byteLength + cIHDR.byteLength + cPLTE.byteLength + cIDAT.byteLength + cIEND.byteLength;
  const pngOut = new Uint8Array(totalLen);
  let pOff = 0;
  for (const part of [sig, cIHDR, cPLTE, cIDAT, cIEND]) {
    pngOut.set(part, pOff);
    pOff += part.byteLength;
  }
  return pngOut;
}

function extractSharedKidNameFromUrlServer(url) {
  if (!url) return "";
  let rawParam = url.searchParams.get("name") || url.searchParams.get("kid") || url.searchParams.get("n") || url.searchParams.get("for") || url.searchParams.get("desk") || "";
  if (!rawParam && url.pathname) {
    const pm = url.pathname.match(/^\/(?:@([^\/]+)|(?:for|d|desk)\/([^\/]+))\/?$/i);
    if (pm) {
      rawParam = pm[1] || pm[2] || "";
      try { rawParam = decodeURIComponent(rawParam); } catch (_) {}
    }
  }
  return sanitizeSharedKidNameServer(rawParam);
}

function isPersonalizedDeskHtmlPathServer(pathname) {
  if (pathname === "/" || pathname === "/index.html") return true;
  return /^\/(?:@[^\/]+|(?:for|d|desk)\/[^\/]+)\/?$/i.test(String(pathname || ""));
}

async function handleOgNameTagPngRequest(request, url, ctx) {
  const cleanName = extractSharedKidNameFromUrlServer(url);
  const cacheKeyUrl = new URL(url.origin + "/api/og-nametag.png");
  cacheKeyUrl.searchParams.set("n", cleanName || "__default__");
  cacheKeyUrl.searchParams.set("v", "92");
  const cacheReq = new Request(cacheKeyUrl.toString(), { method: "GET" });
  const edgeCache = (typeof caches !== "undefined" && caches.default) ? caches.default : null;
  if (edgeCache) {
    const hit = await edgeCache.match(cacheReq).catch(() => null);
    if (hit) return hit;
  }
  const pngBytes = await renderPersonalizedOgDeskPngBytes(cleanName || "kidsDesk");
  const resp = new Response(pngBytes, {
    status: 200,
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=604800, s-maxage=604800",
      "Access-Control-Allow-Origin": "*"
    }
  });
  if (edgeCache) {
    const putPromise = edgeCache.put(cacheReq, resp.clone()).catch(() => {});
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(putPromise);
  }
  return resp;
}

function buildCrawlerOpenGraphHtmlResponse(url) {
  const cleanName = extractSharedKidNameFromUrlServer(url);
  const ogTitle = cleanName ? `${cleanName}'s Desk` : "kidsDesk — Interactive Desk with Orbie";
  const ogDesc = cleanName
    ? `Tap to open ${cleanName}'s personalized desk with Orbie — stories, coloring, games, and voice learning!`
    : "Tap to open your interactive wooden desk with Orbie — stories, coloring, games, and voice learning!";
  const canonicalOrigin = (url.hostname && (url.hostname.includes("cryptobotman") || url.hostname.endsWith(".workers.dev")))
    ? "https://kidsdesk.alongwithyou.app"
    : url.origin;
  const imgUrl = `${canonicalOrigin}/api/og-nametag.png?name=${encodeURIComponent(cleanName || "kidsDesk")}&v=130`;
  const isPathStyle = /^\/(?:@[^\/]+|(?:for|d|desk)\/[^\/]+)\/?$/i.test(url.pathname || "");
  const pageUrl = cleanName
    ? (isPathStyle ? `${canonicalOrigin}${url.pathname}${url.search || ""}` : `${canonicalOrigin}/?name=${encodeURIComponent(cleanName)}`)
    : `${canonicalOrigin}/`;

  const htmlCard = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtmlAttrServer(ogTitle)}</title>
  <meta name="description" content="${escapeHtmlAttrServer(ogDesc)}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="kidsDesk" />
  <meta property="og:title" content="${escapeHtmlAttrServer(ogTitle)}" />
  <meta property="og:description" content="${escapeHtmlAttrServer(ogDesc)}" />
  <meta property="og:url" content="${escapeHtmlAttrServer(pageUrl)}" />
  <meta property="og:image" content="${escapeHtmlAttrServer(imgUrl)}" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="${V92_OG_ASSETS.w}" />
  <meta property="og:image:height" content="${V92_OG_ASSETS.h}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtmlAttrServer(ogTitle)}" />
  <meta name="twitter:description" content="${escapeHtmlAttrServer(ogDesc)}" />
  <meta name="twitter:image" content="${escapeHtmlAttrServer(imgUrl)}" />
</head>
<body>${escapeHtmlAttrServer(ogTitle)}</body>
</html>`;

  return new Response(htmlCard, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      "Vary": "User-Agent"
    }
  });
}

function sanitizeServerKidDeskProfile(prevProf, incProf) {
  if (!incProf || typeof incProf !== "object") return prevProf || undefined;
  const incTs = Math.max(0, Math.floor(Number(incProf.updatedAt || 0)));
  const prevTs = Math.max(0, Math.floor(Number((prevProf && prevProf.updatedAt) || 0)));
  if (prevProf && prevTs > 0 && incTs > 0 && incTs < prevTs) return prevProf;
  if (prevProf && prevTs > 0 && incTs === 0) return prevProf;
  const cleanStr = (v, maxLen, fb = "") => {
    const s = String(v !== undefined && v !== null ? v : fb).trim();
    return s ? s.slice(0, maxLen) : fb;
  };
  const out = {
    name: cleanStr(incProf.name, 24, (prevProf && prevProf.name) || "Leo"),
    friendName: cleanStr(incProf.friendName, 24, ""),
    grade: cleanStr(incProf.grade, 12, "3"),
    age: cleanStr(incProf.age, 8, "8"),
    skin: cleanStr(incProf.skin, 16, "#f1c29b"),
    hairStyle: cleanStr(incProf.hairStyle, 24, "tousled"),
    hairColor: cleanStr(incProf.hairColor, 16, "#5c381c"),
    shirtColor: cleanStr(incProf.shirtColor, 16, "#2c6b45"),
    accessory: cleanStr(incProf.accessory, 24, "cap"),
    voiceBuddy: cleanStr(incProf.voiceBuddy, 64, "KCQ1wApH6YWfIiTbVTjf"),
    sidekickName: cleanStr(incProf.sidekickName, 20, "Orbie"),
    hobby: cleanStr(incProf.hobby, 80, "Exploring outside"),
    heroAnchorUrl: (incProf.heroAnchorUrl && !String(incProf.heroAnchorUrl).startsWith("data:")) ? cleanStr(incProf.heroAnchorUrl, 360, (prevProf && prevProf.heroAnchorUrl) || "") : ((prevProf && prevProf.heroAnchorUrl) || ""),
    heroAnchorStyle: cleanStr(incProf.heroAnchorStyle, 24, (prevProf && prevProf.heroAnchorStyle) || ""),
    updatedAt: incTs || Date.now()
  };
  if (incProf.characterDNA && typeof incProf.characterDNA === "object" && JSON.stringify(incProf.characterDNA).length <= 4096) {
    out.characterDNA = incProf.characterDNA;
  } else if (prevProf && prevProf.characterDNA) {
    out.characterDNA = prevProf.characterDNA;
  }
  return out;
}

function sanitizeServerKidOrbFace(prevOrb, incOrb) {
  if (!incOrb || typeof incOrb !== "object" || !incOrb.layers || typeof incOrb.layers !== "object") {
    return prevOrb || undefined;
  }
  const incTs = Math.max(0, Math.floor(Number(incOrb.updatedAt || 0)));
  const prevTs = Math.max(0, Math.floor(Number((prevOrb && prevOrb.updatedAt) || 0)));
  if (prevOrb && prevTs > 0 && incTs > 0 && incTs < prevTs) return prevOrb;
  if (prevOrb && prevTs > 0 && incTs === 0) return prevOrb;
  const cleanStrokes = (arr, maxStrokes) => {
    if (!Array.isArray(arr)) return [];
    return arr.slice(0, maxStrokes).map((st) => {
      if (!st || typeof st !== "object" || !Array.isArray(st.pts)) return null;
      const pts = st.pts.slice(0, 140).map((p) => (
        Array.isArray(p) && p.length >= 2
          ? [Math.round(Number(p[0] || 0) * 10) / 10, Math.round(Number(p[1] || 0) * 10) / 10]
          : null
      )).filter(Boolean);
      if (!pts.length) return null;
      const o = {
        color: String(st.color || "#141414").slice(0, 20),
        size: Math.max(1, Math.min(28, Number(st.size) || 6.5)),
        pts
      };
      if (st.fill) o.fill = true;
      if (st.batchId) o.batchId = String(st.batchId).slice(0, 36);
      return o;
    }).filter(Boolean);
  };
  const stickers = Array.isArray(incOrb.stickers)
    ? incOrb.stickers.slice(0, 10).map((s) => (
        s && s.icon ? { icon: String(s.icon).slice(0, 12), x: Math.round(Number(s.x || 0) * 10) / 10, y: Math.round(Number(s.y || 0) * 10) / 10 } : null
      )).filter(Boolean)
    : [];
  const sl = (incOrb.isStarterLayer && typeof incOrb.isStarterLayer === "object") ? incOrb.isStarterLayer : {};
  return {
    orbColor: String(incOrb.orbColor || "ocean").slice(0, 20),
    voiceId: String(incOrb.voiceId || "KCQ1wApH6YWfIiTbVTjf").slice(0, 64),
    eyewear: String(incOrb.eyewear || "none").slice(0, 24),
    funGear: String(incOrb.funGear || "none").slice(0, 24),
    isStarterLayer: {
      eyes: Boolean(sl.eyes),
      nose: Boolean(sl.nose),
      mouth: Boolean(sl.mouth),
      hair: Boolean(sl.hair)
    },
    stickers,
    layers: {
      hair: cleanStrokes(incOrb.layers.hair, 14),
      eyes: cleanStrokes(incOrb.layers.eyes, 14),
      nose: cleanStrokes(incOrb.layers.nose, 8),
      mouth: cleanStrokes(incOrb.layers.mouth, 8)
    },
    updatedAt: incTs || Date.now()
  };
}

async function loadCloudIdentityByEmail(env, rawEmail) {
  const email = String(rawEmail || "").trim().toLowerCase();
  if (!email) return null;
  const kv = getEdgeKV(env);
  if (kv) {
    const hit = await kv.get(`kd_identity_v89:${email}`, "json").catch(() => null);
    if (hit && typeof hit === "object") return hit;
  }
  const r2 = getR2(env);
  if (r2) {
    const emHash = await sha256Hex(`kd_id_v89:${email}`);
    const obj = await r2.get(`accounts/identity/${emHash}.json`).catch(() => null);
    if (obj) {
      const data = await obj.json().catch(() => null);
      if (data && typeof data === "object") return data;
    }
  }
  return null;
}

function sanitizeServerKidParentLimits(existingLim, incomingLim) {
  const prev = (existingLim && typeof existingLim === "object") ? existingLim : null;
  const inc = (incomingLim && typeof incomingLim === "object") ? incomingLim : null;
  if (!inc) return prev;
  const prevTs = Number((prev && prev.limitsUpdatedAt) || 0);
  const incTs = Number(inc.limitsUpdatedAt || 0);
  if (prev && prevTs > 0 && incTs > 0 && incTs < prevTs) return prev;
  const allowedCarts = Array.isArray(inc.cartridges)
    ? Array.from(new Set(inc.cartridges.map((c) => String(c || "").trim()).filter(Boolean))).slice(0, 32)
    : (prev && Array.isArray(prev.cartridges) ? prev.cartridges : undefined);
  return {
    lockGradeLevel: Boolean(inc.lockGradeLevel),
    showGameBox: inc.showGameBox !== false,
    showOrbieMunch: inc.showOrbieMunch !== false,
    curiosityPracticeGate: inc.curiosityPracticeGate !== false,
    allowPaidAi: Boolean(inc.allowPaidAi),
    maxVoiceCreditUsage: Math.max(5, Math.min(5000, Math.floor(Number(inc.maxVoiceCreditUsage) || 25))),
    cartridges: allowedCarts,
    limitsUpdatedAt: incTs || Date.now()
  };
}

async function saveCloudIdentityByEmail(env, rawEmail, kidDeskProfile, kidOrbFace, kidParentLimits) {
  const email = String(rawEmail || "").trim().toLowerCase();
  if (!email || (!kidDeskProfile && !kidOrbFace && !kidParentLimits)) return null;
  const existing = (await loadCloudIdentityByEmail(env, email)) || {};
  const merged = {
    kidDeskProfile: kidDeskProfile ? sanitizeServerKidDeskProfile(existing.kidDeskProfile, kidDeskProfile) : existing.kidDeskProfile,
    kidOrbFace: kidOrbFace ? sanitizeServerKidOrbFace(existing.kidOrbFace, kidOrbFace) : existing.kidOrbFace,
    kidParentLimits: kidParentLimits ? sanitizeServerKidParentLimits(existing.kidParentLimits, kidParentLimits) : existing.kidParentLimits,
    updatedAt: Date.now()
  };
  const jsonStr = JSON.stringify(merged);
  const kv = getEdgeKV(env);
  if (kv) {
    await kv.put(`kd_identity_v89:${email}`, jsonStr).catch(() => {});
  }
  const r2 = getR2(env);
  if (r2) {
    const emHash = await sha256Hex(`kd_id_v89:${email}`);
    await r2.put(`accounts/identity/${emHash}.json`, jsonStr, {
      httpMetadata: { contentType: "application/json" }
    }).catch(() => {});
  }
  return merged;
}

function attachStoredIdentityToProfile(profObj, storedId) {
  if (!profObj || typeof profObj !== "object" || !storedId) return profObj;
  if (storedId.kidDeskProfile) {
    profObj.kidDeskProfile = sanitizeServerKidDeskProfile(profObj.kidDeskProfile, storedId.kidDeskProfile);
  }
  if (storedId.kidOrbFace) {
    profObj.kidOrbFace = sanitizeServerKidOrbFace(profObj.kidOrbFace, storedId.kidOrbFace);
  }
  if (storedId.kidParentLimits) {
    profObj.kidParentLimits = sanitizeServerKidParentLimits(profObj.kidParentLimits, storedId.kidParentLimits);
  }
  return profObj;
}

function sanitizeAndClampIncomingProfile(existingProf, incomingProf, isCreatorAcct) {
  const prev = Object.assign({ minutesBalance: 0, voiceCredits: 0 }, existingProf || {});
  const inc = (incomingProf && typeof incomingProf === "object") ? incomingProf : {};
  const next = Object.assign({}, prev);

  if (Array.isArray(inc.unlockedKidsPacks)) {
    next.unlockedKidsPacks = Array.from(new Set([...(prev.unlockedKidsPacks || []), ...inc.unlockedKidsPacks])).slice(0, 120);
  }
  if (Array.isArray(inc.purchasedBooks)) {
    next.purchasedBooks = Array.from(new Set([...(prev.purchasedBooks || []), ...inc.purchasedBooks])).slice(0, 300);
  }
  if (Array.isArray(inc.customSpellingWords)) {
    next.customSpellingWords = inc.customSpellingWords.slice(0, 500);
  }
  if (Array.isArray(inc.offlineDeskBookIds)) {
    next.offlineDeskBookIds = Array.from(new Set(inc.offlineDeskBookIds.map((x) => String(x || "").trim()).filter(Boolean))).slice(0, 120);
  }
  if (Array.isArray(inc.savedHeroes)) {
    next.savedHeroes = sanitizeAndMergeServerSavedHeroes(prev.savedHeroes, inc.savedHeroes);
  }
  if (inc.kidDeskProfile && typeof inc.kidDeskProfile === "object") {
    next.kidDeskProfile = sanitizeServerKidDeskProfile(prev.kidDeskProfile, inc.kidDeskProfile);
  }
  if (inc.kidOrbFace && typeof inc.kidOrbFace === "object") {
    next.kidOrbFace = sanitizeServerKidOrbFace(prev.kidOrbFace, inc.kidOrbFace);
  }
  if (inc.kidParentLimits && typeof inc.kidParentLimits === "object") {
    next.kidParentLimits = sanitizeServerKidParentLimits(prev.kidParentLimits, inc.kidParentLimits);
  }
  if (inc.kidsParentUploaderUnlocked) next.kidsParentUploaderUnlocked = true;

  if (Array.isArray(inc.customVoices) || Array.isArray(inc.clonedVoices) || Array.isArray(inc.deletedVoiceIds)) {
    const mergedDelVoices = Array.from(new Set([
      ...(Array.isArray(prev.deletedVoiceIds) ? prev.deletedVoiceIds : []),
      ...(Array.isArray(inc.deletedVoiceIds) ? inc.deletedVoiceIds : [])
    ].map((x) => String(x || "").trim().replace(/^custom_el_/, "")).filter(Boolean))).slice(-120);
    const mergedVoices = mergeServerCustomVoiceLists(prev.customVoices, prev.clonedVoices, inc.customVoices, inc.clonedVoices, mergedDelVoices);
    next.deletedVoiceIds = mergedDelVoices;
    next.customVoices = mergedVoices;
    next.clonedVoices = mergedVoices;
  }

  // Clamp all monetary credit & pass balances so non-admin clients can ONLY decrease (spend) balances via sync, NEVER mint free credits!
  const prevBal = Math.max(0, Math.floor(Number(prev.voiceCredits != null ? prev.voiceCredits : (prev.minutesBalance || 0))));
  if (typeof inc.voiceCredits === "number" && isFinite(inc.voiceCredits)) {
    const reqV = Math.max(0, Math.floor(inc.voiceCredits));
    next.voiceCredits = isCreatorAcct ? reqV : Math.min(prevBal, reqV);
    next.minutesBalance = next.voiceCredits;
  } else if (typeof inc.minutesBalance === "number" && isFinite(inc.minutesBalance)) {
    const reqM = Math.max(0, Math.floor(inc.minutesBalance));
    next.minutesBalance = isCreatorAcct ? reqM : Math.min(prevBal, reqM);
    next.voiceCredits = next.minutesBalance;
  }

  const curVoiceAfter = Math.max(0, Math.floor(Number(next.voiceCredits != null ? next.voiceCredits : prevBal)));
  const creditsSpentDelta = Math.max(0, prevBal - curVoiceAfter);
  for (const counterKey of ["kidsBookPasses", "kidsTwinColoringPasses", "bonusKidsImageCredits", "prepaidSpellingSlots"]) {
    if (typeof inc[counterKey] === "number" && isFinite(inc[counterKey])) {
      const reqVal = Math.max(0, Math.floor(inc[counterKey]));
      const curVal = Math.max(0, Math.floor(Number(prev[counterKey] || 0)));
      const maxAllowed = counterKey === "prepaidSpellingSlots" ? (curVal + creditsSpentDelta * 2) : curVal;
      next[counterKey] = isCreatorAcct ? reqVal : Math.min(maxAllowed, reqVal);
    }
  }

  if (inc.kidsDeskEntitlements && typeof inc.kidsDeskEntitlements === "object") {
    const prevKde = prev.kidsDeskEntitlements || {};
    const incKde = inc.kidsDeskEntitlements;
    const prevT1 = Math.max(0, Math.floor(Number(prevKde.prepaidBookPassesT1 != null ? prevKde.prepaidBookPassesT1 : (prev.kidsBookPasses || 0))));
    const prevT2 = Math.max(0, Math.floor(Number(prevKde.prepaidBookPassesT2 != null ? prevKde.prepaidBookPassesT2 : (prev.kidsTwinColoringPasses || 0))));
    next.kidsDeskEntitlements = {
      parentPin: /^\d{4}$/.test(String(incKde.parentPin || "")) ? String(incKde.parentPin) : String(prevKde.parentPin || ""),
      parentPinConfigured: Boolean(prevKde.parentPinConfigured || incKde.parentPinConfigured),
      freeLinearPicks: Array.from(new Set([...(prevKde.freeLinearPicks || []), ...(incKde.freeLinearPicks || [])])).slice(0, 3),
      freeDrDirtPicks: Array.from(new Set([...(prevKde.freeDrDirtPicks || []), ...(incKde.freeDrDirtPicks || [])])).slice(0, 2),
      unlockedLinearIds: Array.from(new Set([...(prevKde.unlockedLinearIds || []), ...(incKde.unlockedLinearIds || [])])).slice(0, 200),
      unlockedDrDirtIds: Array.from(new Set([...(prevKde.unlockedDrDirtIds || []), ...(incKde.unlockedDrDirtIds || [])])).slice(0, 40),
      prepaidBookPassesT1: typeof incKde.prepaidBookPassesT1 === "number"
        ? (isCreatorAcct ? Math.max(0, Math.floor(incKde.prepaidBookPassesT1)) : Math.min(prevT1, Math.max(0, Math.floor(incKde.prepaidBookPassesT1))))
        : prevT1,
      prepaidBookPassesT2: typeof incKde.prepaidBookPassesT2 === "number"
        ? (isCreatorAcct ? Math.max(0, Math.floor(incKde.prepaidBookPassesT2)) : Math.min(prevT2, Math.max(0, Math.floor(incKde.prepaidBookPassesT2))))
        : prevT2
    };
  }

  if (Object.prototype.hasOwnProperty.call(inc, "activeKidsBookSession")) {
    if (inc.activeKidsBookSession === null) {
      next.activeKidsBookSession = null;
    } else if (inc.activeKidsBookSession && typeof inc.activeKidsBookSession === "object") {
      const sJson = JSON.stringify(inc.activeKidsBookSession);
      if (sJson.length <= 4096) next.activeKidsBookSession = inc.activeKidsBookSession;
    }
  }

  if (Array.isArray(inc.deletedBookIds) || Array.isArray(inc.personalBooks)) {
    const tombs = Array.from(new Set([...(prev.deletedBookIds || []), ...(inc.deletedBookIds || [])].map(x => String(x || "").trim()).filter(Boolean))).slice(-300);
    next.deletedBookIds = tombs;
    const delSet = new Set(tombs);
    if (Array.isArray(inc.personalBooks)) {
      const bMap = new Map();
      for (const b of [...(Array.isArray(prev.personalBooks) ? prev.personalBooks : []), ...inc.personalBooks]) {
        if (!b || !b.id) continue;
        const bid = String(b.id).trim();
        if (!bid || delSet.has(bid)) continue;
        const oldB = bMap.get(bid);
        if (!oldB || Number(b.updatedAt || 0) >= Number(oldB.updatedAt || 0)) bMap.set(bid, b);
      }
      next.personalBooks = Array.from(bMap.values()).slice(0, 60);
    }
  }

  return next;
}

async function handleAuthRoutes(request, env, pathname) {
  const db = await ensureD1Schema(env);
  const kv = getEdgeKV(env);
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
    const isCreator = isMasterCreatorEmail(email);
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
    if (!db) {
      const existingKv = await kv.get(`user:${email}`, "json").catch(() => null);
      if (existingKv && !isCreator) {
        return jsonResponse({ ok: false, error: "An account with this email already exists. Please Sign In." }, 409);
      }
      await kv.put(`user:${email}`, JSON.stringify({
        email,
        name,
        passwordHash: pwHash,
        isAdmin: isCreator,
        isVip: isCreator,
        isMilitary: false,
        profile: defaultProfile,
        createdAt: Date.now(),
        updatedAt: Date.now()
      })).catch(() => {});
    }
    await kv.put(`session:${token}`, JSON.stringify({ email, user: userObj }), { expirationTtl: 60 * 60 * 24 * 60 }).catch(() => {});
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
          const storedId = await loadCloudIdentityByEmail(env, email);
          attachStoredIdentityToProfile(prof, storedId);
          const userObj = { name: row.name || (isCreator ? "Josh (Creator)" : "Parent"), email, isAdmin: Boolean(isCreator || row.is_admin), isVip: Boolean(isCreator || row.is_vip), isMilitary: Boolean(row.is_military) };
          await kv.put(`session:${token}`, JSON.stringify({ email, user: userObj }), { expirationTtl: 60 * 60 * 24 * 60 }).catch(() => {});
          return jsonResponse({ ok: true, token, user: userObj, profile: prof });
        }
        if (!isCreator) return jsonResponse({ ok: false, error: "Incorrect password." }, 401);
      }
    } else {
      const kvAcct = await kv.get(`user:${email}`, "json").catch(() => null);
      if (kvAcct && kvAcct.passwordHash) {
        const adminPwMatch = isCreator && env && env.ADMIN_PASSWORD && pw === env.ADMIN_PASSWORD;
        if (kvAcct.passwordHash === pwHash || adminPwMatch) {
          const token = "kdtok_" + (await sha256Hex(`${email}:${Date.now()}:${Math.random()}`)).slice(0, 40);
          const userObj = { name: kvAcct.name || "Parent", email, isAdmin: Boolean(isCreator || kvAcct.isAdmin), isVip: Boolean(isCreator || kvAcct.isVip), isMilitary: Boolean(kvAcct.isMilitary) };
          await kv.put(`session:${token}`, JSON.stringify({ email, user: userObj }), { expirationTtl: 60 * 60 * 24 * 60 }).catch(() => {});
          return jsonResponse({ ok: true, token, user: userObj, profile: kvAcct.profile || { minutesBalance: 30, voiceCredits: 30 } });
        }
        if (!isCreator) return jsonResponse({ ok: false, error: "Incorrect password." }, 401);
      }
    }

    // Try upstream alongwithyou.app so existing withYou accounts sign in seamlessly AND cache session locally!
    try {
      const upRes = await fetch("https://alongwithyou.app/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (upRes.ok) {
        const upData = await upRes.json();
        if (upData && upData.token) {
          const uObj = Object.assign({ email, name: "Parent" }, upData.user || {});
          const uEm = String(uObj.email || email).trim().toLowerCase();
          const uProf = Object.assign({}, upData.profile || upData.serverProfile || { minutesBalance: 30, voiceCredits: 30 });
          const storedUpId = await loadCloudIdentityByEmail(env, uEm);
          attachStoredIdentityToProfile(uProf, storedUpId);
          const uAdmin = isMasterCreatorEmail(uEm) || Boolean(uObj.isAdmin);
          uObj.email = uEm;
          uObj.isAdmin = uAdmin;
          if (kv) {
            await kv.put(`session:${upData.token}`, JSON.stringify({ email: uEm, user: uObj }), { expirationTtl: 60 * 60 * 24 * 60 }).catch(() => {});
          }
          if (db) {
            const prevD1 = await db.prepare("SELECT profile_json, created_at FROM kidsdesk_accounts WHERE email = ?").bind(uEm).first().catch(() => null);
            if (prevD1 && prevD1.profile_json) {
              try {
                const prevP = JSON.parse(prevD1.profile_json);
                if (prevP && prevP.kidDeskProfile) uProf.kidDeskProfile = sanitizeServerKidDeskProfile(uProf.kidDeskProfile, prevP.kidDeskProfile);
                if (prevP && prevP.kidOrbFace) uProf.kidOrbFace = sanitizeServerKidOrbFace(uProf.kidOrbFace, prevP.kidOrbFace);
              } catch (_pe) {}
            }
            await db.prepare(
              `INSERT OR REPLACE INTO kidsdesk_accounts (email, name, password_hash, token, is_admin, is_vip, is_military, profile_json, created_at, updated_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
            ).bind(
              uEm,
              String(uObj.name || "Parent"),
              pwHash,
              String(upData.token),
              uAdmin ? 1 : 0,
              (uAdmin || uObj.isVip) ? 1 : 0,
              uObj.isMilitary ? 1 : 0,
              JSON.stringify(uProf),
              Number((prevD1 && prevD1.created_at) || Date.now()),
              Date.now()
            ).run().catch(() => {});
          }
          return jsonResponse(Object.assign({}, upData, { user: uObj, profile: uProf, serverProfile: uProf }));
        }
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
    let sessionEmailHint = "";
    if (kv) {
      const sRaw = await kv.get(`session:${bearer}`).catch(() => null);
      if (sRaw) {
        try {
          const sParsed = JSON.parse(sRaw);
          sessionEmailHint = String((sParsed && sParsed.email) || "").trim().toLowerCase();
        } catch (_se2) {}
      }
    }
    if (db) {
      let row = await db.prepare("SELECT * FROM kidsdesk_accounts WHERE token = ?").bind(bearer).first().catch(() => null);
      if (!row && sessionEmailHint) {
        row = await db.prepare("SELECT * FROM kidsdesk_accounts WHERE email = ?").bind(sessionEmailHint).first().catch(() => null);
      }
      if (row) {
        const isCreator = row.email === MASTER_CREATOR_EMAIL || Boolean(row.is_admin);
        let prof = row.profile_json ? JSON.parse(row.profile_json) : { minutesBalance: 30, voiceCredits: 30 };
        const storedId = await loadCloudIdentityByEmail(env, row.email);
        attachStoredIdentityToProfile(prof, storedId);
        if (body && body.profile && typeof body.profile === "object") {
          prof = sanitizeAndClampIncomingProfile(prof, body.profile, isCreator);
          if (prof.kidDeskProfile || prof.kidOrbFace || prof.kidParentLimits) {
            await saveCloudIdentityByEmail(env, row.email, prof.kidDeskProfile, prof.kidOrbFace, prof.kidParentLimits);
          }
          await db.prepare("UPDATE kidsdesk_accounts SET profile_json = ?, updated_at = ? WHERE email = ?")
            .bind(JSON.stringify(prof), Date.now(), row.email).run().catch(() => {});
          if (bearer.indexOf("kdtok_") !== 0) {
            pushUpstreamWithYouProfilePatch(bearer, body.profile, env).catch(() => {});
          }
        }
        const userObj = { name: row.name || "Parent", email: row.email, isAdmin: isCreator, isVip: Boolean(isCreator || row.is_vip), isMilitary: Boolean(row.is_military) };
        return jsonResponse({ ok: true, user: userObj, profile: prof, serverProfile: prof });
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
            if (Array.isArray(incoming.offlineDeskBookIds)) {
              uRec.profile.offlineDeskBookIds = Array.from(new Set(incoming.offlineDeskBookIds.map((x) => String(x || "").trim()).filter(Boolean))).slice(0, 120);
            }
            if (Array.isArray(incoming.savedHeroes)) {
              uRec.profile.savedHeroes = sanitizeAndMergeServerSavedHeroes(uRec.profile.savedHeroes, incoming.savedHeroes);
            }
            if (incoming.kidDeskProfile && typeof incoming.kidDeskProfile === "object") {
              uRec.profile.kidDeskProfile = sanitizeServerKidDeskProfile(uRec.profile.kidDeskProfile, incoming.kidDeskProfile);
            }
            if (incoming.kidOrbFace && typeof incoming.kidOrbFace === "object") {
              uRec.profile.kidOrbFace = sanitizeServerKidOrbFace(uRec.profile.kidOrbFace, incoming.kidOrbFace);
            }
            if (incoming.kidParentLimits && typeof incoming.kidParentLimits === "object") {
              uRec.profile.kidParentLimits = sanitizeServerKidParentLimits(uRec.profile.kidParentLimits, incoming.kidParentLimits);
            }
            if (uRec.profile.kidDeskProfile || uRec.profile.kidOrbFace || uRec.profile.kidParentLimits) {
              await saveCloudIdentityByEmail(env, uEmail, uRec.profile.kidDeskProfile, uRec.profile.kidOrbFace, uRec.profile.kidParentLimits);
            }
            if (Array.isArray(incoming.customVoices) || Array.isArray(incoming.clonedVoices) || Array.isArray(incoming.deletedVoiceIds)) {
              const mergedDelVoicesKv = Array.from(new Set([
                ...(Array.isArray(uRec.profile.deletedVoiceIds) ? uRec.profile.deletedVoiceIds : []),
                ...(Array.isArray(incoming.deletedVoiceIds) ? incoming.deletedVoiceIds : [])
              ].map((x) => String(x || "").trim().replace(/^custom_el_/, "")).filter(Boolean))).slice(-120);
              const mergedVoicesKv = mergeServerCustomVoiceLists(
                uRec.profile.customVoices,
                uRec.profile.clonedVoices,
                incoming.customVoices,
                incoming.clonedVoices,
                mergedDelVoicesKv
              );
              uRec.profile.deletedVoiceIds = mergedDelVoicesKv;
              uRec.profile.customVoices = mergedVoicesKv;
              uRec.profile.clonedVoices = mergedVoicesKv;
            }
            const isCreatorAcct = uEmail === MASTER_CREATOR_EMAIL || Boolean(uRec.isAdmin);
            const curKvCredits = Math.max(0, Math.floor(Number(uRec.profile.minutesBalance != null ? uRec.profile.minutesBalance : (uRec.profile.voiceCredits || 0))));
            if (typeof incoming.minutesBalance === "number" && isFinite(incoming.minutesBalance)) {
              const reqM = Math.max(0, Math.floor(incoming.minutesBalance));
              uRec.profile.minutesBalance = isCreatorAcct ? reqM : Math.min(curKvCredits, reqM);
              uRec.profile.voiceCredits = uRec.profile.minutesBalance;
            } else if (typeof incoming.voiceCredits === "number" && isFinite(incoming.voiceCredits)) {
              const reqV = Math.max(0, Math.floor(incoming.voiceCredits));
              uRec.profile.voiceCredits = isCreatorAcct ? reqV : Math.min(curKvCredits, reqV);
              uRec.profile.minutesBalance = uRec.profile.voiceCredits;
            }
            const nextKvCredits = Math.max(0, Math.floor(Number(uRec.profile.voiceCredits != null ? uRec.profile.voiceCredits : curKvCredits)));
            const kvCreditsSpentDelta = Math.max(0, curKvCredits - nextKvCredits);
            if (typeof incoming.prepaidSpellingSlots === "number" && isFinite(incoming.prepaidSpellingSlots)) {
              const reqSp = Math.max(0, Math.floor(incoming.prepaidSpellingSlots));
              const curSp = Math.max(0, Math.floor(Number(uRec.profile.prepaidSpellingSlots || 0)));
              uRec.profile.prepaidSpellingSlots = isCreatorAcct ? reqSp : Math.min(curSp + kvCreditsSpentDelta * 2, reqSp);
            }
            if (typeof incoming.bonusKidsImageCredits === "number" && isFinite(incoming.bonusKidsImageCredits)) {
              const reqBi = Math.max(0, Math.floor(incoming.bonusKidsImageCredits));
              uRec.profile.bonusKidsImageCredits = isCreatorAcct ? reqBi : Math.min(Number(uRec.profile.bonusKidsImageCredits || 0), reqBi);
            }
            if (typeof incoming.kidsBookPasses === "number" && isFinite(incoming.kidsBookPasses)) {
              const reqT1 = Math.max(0, Math.floor(incoming.kidsBookPasses));
              uRec.profile.kidsBookPasses = isCreatorAcct ? reqT1 : Math.min(Number(uRec.profile.kidsBookPasses || 0), reqT1);
            }
            if (typeof incoming.kidsTwinColoringPasses === "number" && isFinite(incoming.kidsTwinColoringPasses)) {
              const reqT2 = Math.max(0, Math.floor(incoming.kidsTwinColoringPasses));
              uRec.profile.kidsTwinColoringPasses = isCreatorAcct ? reqT2 : Math.min(Number(uRec.profile.kidsTwinColoringPasses || 0), reqT2);
            }
            if (Object.prototype.hasOwnProperty.call(incoming, "activeKidsBookSession")) {
              if (incoming.activeKidsBookSession === null) uRec.profile.activeKidsBookSession = null;
              else if (incoming.activeKidsBookSession && typeof incoming.activeKidsBookSession === "object" && JSON.stringify(incoming.activeKidsBookSession).length <= 4096) {
                uRec.profile.activeKidsBookSession = incoming.activeKidsBookSession;
              }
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
          const storedKvId = await loadCloudIdentityByEmail(env, uEmail);
          attachStoredIdentityToProfile(uRec.profile, storedKvId);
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
    if (!(env && env.DISABLE_UPSTREAM_AUTH_FETCH)) {
      try {
        const upRes = await fetch("https://alongwithyou.app/api/account/sync", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${bearer}` },
          body: JSON.stringify(body || { clientSyncedAt: Date.now() })
        });
        if (upRes && upRes.ok) {
          const upData = await upRes.json().catch(() => null);
          if (upData && upData.ok !== false) {
            const upEmail = String((upData.user && upData.user.email) || sessionEmailHint || "").trim().toLowerCase();
            if (upEmail) {
              if (kv && !sessionEmailHint) {
                await kv.put(`session:${bearer}`, JSON.stringify({ email: upEmail, user: upData.user || { email: upEmail } }), { expirationTtl: 60 * 60 * 24 * 60 }).catch(() => {});
              }
              const incP = (body && body.profile && typeof body.profile === "object") ? body.profile : null;
              let latestId = null;
              if (incP && (incP.kidDeskProfile || incP.kidOrbFace)) {
                latestId = await saveCloudIdentityByEmail(env, upEmail, incP.kidDeskProfile, incP.kidOrbFace);
              } else {
                latestId = await loadCloudIdentityByEmail(env, upEmail);
              }
              const targetProf = upData.serverProfile || upData.profile;
              if (targetProf && typeof targetProf === "object" && latestId) {
                attachStoredIdentityToProfile(targetProf, latestId);
              }
            }
            return jsonResponse(upData);
          }
        }
      } catch (_e) {}
    }
    return jsonResponse({ ok: false, error: "Local session not found" }, 401);
  }

  return jsonResponse({ ok: false }, 404);
}

// Build 61 Preserved AI Endpoints: Comprehension (/api/book-quiz, /api/book-eval, /api/book-qa) & Homeschool Packs (/api/pack-eval, /api/custom-deck, /api/spelling-custom-word)
const QUIZ_STOPWORDS = new Set([
  "the","and","for","that","with","this","from","they","were","have","had","has","was","are","but",
  "not","you","all","can","her","his","him","she","one","our","out","who","what","when","where","why",
  "how","into","onto","over","under","very","just","like","then","than","them","some","said","says",
  "will","would","could","should","about","after","before","there","their","been","being","each","more",
  "most","other","such","only","same","also","back","down","even","made","make","many","much","must",
  "well","went","came","come","here","upon","once","time","little","every","while","through","around",
  "because","page","story","book"
]);

function extractPageContentWordsForQuiz(pageStr, choiceStr, explainStr = "") {
  const pWords = String(pageStr || "")
    .replace(/[^A-Za-z0-9'\s-]/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^'+|'+$/g, "").trim())
    .filter((w) => w.length >= 4 && !QUIZ_STOPWORDS.has(w.toLowerCase()));
  const toWordSet = (s) => new Set(
    String(s || "")
      .toLowerCase()
      .replace(/[^a-z0-9'\s-]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !QUIZ_STOPWORDS.has(w))
  );
  const choiceSet = toWordSet(choiceStr);
  const explainSet = toWordSet(explainStr);
  const matchesSet = (low, setObj) => {
    if (setObj.has(low)) return true;
    if (low.length >= 5) {
      for (const aw of setObj) {
        if (aw.length >= 5 && aw.slice(0, 4) === low.slice(0, 4)) return true;
      }
    }
    return false;
  };
  const choiceHits = [];
  const explainHits = [];
  const other = [];
  const seen = new Set();
  for (const w of pWords) {
    const low = w.toLowerCase();
    if (seen.has(low)) continue;
    seen.add(low);
    if (matchesSet(low, choiceSet)) choiceHits.push(w);
    else if (matchesSet(low, explainSet)) explainHits.push(w);
    else other.push(w);
  }
  return choiceHits.concat(explainHits, other).slice(0, 5);
}

async function handleBookQuiz(request, env) {
  const body = await request.json().catch(() => ({}));
  const cap = await checkAndIncrementRateCap(env, request, body, "book_quiz", 140, "daily");
  if (!cap.allowed || !getGeminiKey(env)) return jsonResponse({ ok: false }, 503);

  const rawTitle = String(body.title || "Storybook").replace(/^\s*\[(?:TEST|SAMPLE|DRAFT)\]\s*/i, "").trim().slice(0, 100) || "Storybook";
  const text = String(body.text || "").slice(0, 12000);
  if (text.length < 40) return jsonResponse({ ok: false, error: "Story text too short" }, 400);

  const pageCount = Math.max(1, Math.min(60, Number(body.pageCount || 6) || 6));
  const childAge = Math.max(3, Math.min(16, Number(body.childAge || 8) || 8));
  const childGrade = String(body.childGrade !== undefined ? body.childGrade : "").trim().slice(0, 12);
  const whyLesson = String(body.whyLesson || "").trim().slice(0, 220);
  const readNumber = Math.max(1, Math.min(20, Number(body.readNumber || 1) || 1));
  const prevQs = Array.isArray(body.previousQuestions)
    ? body.previousQuestions.map((s) => String(s || "").trim().slice(0, 160)).filter(Boolean).slice(0, 20)
    : [];

  const targetCount = pageCount >= 10 ? 5 : (pageCount <= 1 ? 2 : 4);
  const minValidCount = pageCount <= 1 ? 2 : (pageCount === 2 ? 3 : 4);

  // Build lookup of [Page N] -> page prose for deterministic highlightWords & spoken accept keywords
  const pageTextByIdx = {};
  const pageBlocks = text.split(/(?=\[Page\s+\d+\])/i);
  for (const blk of pageBlocks) {
    const m = blk.match(/^\[Page\s+(\d+)\]\s*([\s\S]*)$/i);
    if (m) {
      const idx0 = Math.max(0, parseInt(m[1], 10) - 1);
      pageTextByIdx[idx0] = String(m[2] || "").trim();
    }
  }

  const depthDirective = readNumber >= 2
    ? `RE-READ SESSION (Read #${readNumber}): The child has ALREADY read this story before. Do NOT repeat or paraphrase ANY question in PREVIOUS_QUESTIONS. Write ${targetCount} fresh, deeper comprehension questions exploring character motives (why someone acted), cause-and-effect clues across pages, and what a key turning point or lesson meant.`
    : `FIRST-READ SESSION: Write ${targetCount} crisp, teacher-grade reading comprehension questions ordered chronologically from the beginning -> middle -> turning point -> ending of the story, calibrated for a ${childAge}-year-old${childGrade ? " (grade " + childGrade + ")" : ""}.`;

  const sys = [
    `You are an expert elementary reading teacher creating a ${targetCount}-question "Let's Talk Story" multiple-choice reading comprehension worksheet strictly from the provided [Page N] story text.`,
    depthDirective,
    "STRICT QUALITY RULES:",
    "1. Every question MUST be 4-option multiple choice (choices array of EXACTLY 4 strings: A, B, C, D). NEVER write True/False questions. NEVER put '1.' or 'A)' prefixes inside 'q' or 'choices'.",
    "2. Ask concrete, story-specific Where, Why, How, or What questions about real settings, motives, problems, clues, or discoveries on that exact [Page N]. NEVER ask vague filler like 'Right at the beginning of the story, what happens first?'.",
    "3. ZERO ANSWER LEAKING: NEVER include words or descriptive adjectives from the correct choice inside the question stem (e.g., NEVER ask 'What graceful white bird...' if a choice is 'A graceful white swan').",
    "4. PARALLEL SAME-STORY CHOICES: All 4 choices MUST match in grammar and length (4 to 13 words each; e.g., four 'Because ...' clauses for a Why question, four place phrases for a Where question, four observation/action phrases for a What question).",
    "5. BELIEVABLE SAME-WORLD DISTRACTORS: All 3 wrong choices MUST be plausible places, motives, objects, or details from THIS story's own world so a child who truly read the story recognizes the right answer, while guessing fails. NEVER use silly jokes or modern playground/chore filler.",
    "6. Include BOTH 'correctChoice' (an EXACT character-for-character copy of the 1 true answer string from choices) AND 'correctIndex' (strictly 0-based array index: 0 for choices[0], 1 for choices[1], 2 for choices[2], 3 for choices[3]). Vary where the right choice sits across 0, 1, 2, and 3. Map pageIndex to the exact 0-based page ([Page 1] -> 0, [Page 2] -> 1).",
    'Return ONLY valid JSON matching this exact structure: {"questions":[{"pageIndex":0,"q":"...","choices":["First option","Second option","Third option","Fourth option"],"correctChoice":"Third option","correctIndex":2,"hint":"1 gentle clue pointing to that part of the page without spoiling the answer","explain":"1 short complete sentence stating what happened on that page"}]}'
  ].join("\n");

  const userPayload =
    `Title: ${rawTitle}\n` +
    (whyLesson ? `Story Moral / Lesson: ${whyLesson}\n` : "") +
    `Total Pages: ${pageCount} | Reader Age: ${childAge}${childGrade ? " (Grade " + childGrade + ")" : ""} | Read #${readNumber}\n` +
    (prevQs.length ? `PREVIOUS_QUESTIONS (DO NOT REPEAT):\n- ${prevQs.join("\n- ")}\n` : "") +
    `Story Text:\n${text}`;

  function parseAndNormalizeQuizResult(jObj) {
    const rawList = Array.isArray(jObj)
      ? jObj
      : (Array.isArray(jObj?.questions) ? jObj.questions : (Array.isArray(jObj?.quiz) ? jObj.quiz : (Array.isArray(jObj?.items) ? jObj.items : [])));
    if (!rawList.length) return [];
    const maxPageIdx = Math.max(0, pageCount - 1);
    return rawList.slice(0, 8).map((item, idx) => {
      if (!item || typeof item !== "object") return null;
      const choices = Array.isArray(item.choices)
        ? item.choices.map((c) => String(c || "").replace(/^\s*[A-Da-d][)\.:\-]\s*/, "").trim()).filter(Boolean).slice(0, 4)
        : [];
      if (choices.length < 4) return null;
      if (/^true$/i.test(choices[0]) && /^false$/i.test(choices[1])) return null;
      let pIdx = Number(item.pageIndex);
      if (!Number.isFinite(pIdx)) pIdx = Math.min(maxPageIdx, idx);
      pIdx = Math.max(0, Math.min(maxPageIdx, Math.round(pIdx)));
      const qClean = String(item.q || item.question || "").replace(/^\s*(?:Question\s*)?\d+[)\.:\-]\s*/i, "").trim();
      if (qClean.length < 8) return null;

      const pgProse = pageTextByIdx[pIdx] || "";
      const rawExplainForVerify = String(item.explain || item.explainOneSentence || "");
      const normQuizCmp = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
      let cIdx = Number(item.correctIndex);
      if (!Number.isFinite(cIdx) || cIdx < 0 || cIdx >= choices.length) cIdx = 0;
      cIdx = Math.round(cIdx);

      const rawCorrectStr = String(item.correctChoice || item.correctAnswer || item.rightChoice || item.answer || "")
        .replace(/^\s*[A-Da-d][)\.:\-]\s*/, "")
        .trim();
      let lockedByExactString = false;
      if (/^[A-Da-d]$/.test(rawCorrectStr)) {
        const lIdx = "abcd".indexOf(rawCorrectStr.toLowerCase());
        if (lIdx >= 0 && lIdx < choices.length) { cIdx = lIdx; lockedByExactString = true; }
      } else if (rawCorrectStr.length >= 2) {
        const targetNorm = normQuizCmp(rawCorrectStr);
        const exactHit = choices.findIndex((ch) => normQuizCmp(ch) === targetNorm);
        if (exactHit !== -1) {
          cIdx = exactHit;
          lockedByExactString = true;
        } else {
          const targetWords = targetNorm.split(" ").filter((w) => w.length >= 3 && !QUIZ_STOPWORDS.has(w));
          if (targetWords.length) {
            let bestOverlapIdx = -1, bestOverlapRatio = 0;
            choices.forEach((ch, ci) => {
              const cw = new Set(normQuizCmp(ch).split(" ").filter((w) => w.length >= 3));
              let hits = 0;
              targetWords.forEach((tw) => { if (cw.has(tw)) hits++; });
              const ratio = hits / targetWords.length;
              if (ratio > bestOverlapRatio) { bestOverlapRatio = ratio; bestOverlapIdx = ci; }
            });
            if (bestOverlapIdx !== -1 && bestOverlapRatio >= 0.66) {
              cIdx = bestOverlapIdx;
              lockedByExactString = true;
            }
          }
        }
      }

      if (!lockedByExactString && (rawExplainForVerify || pgProse)) {
        const stemSet = new Set(normQuizCmp(qClean).split(" ").filter((w) => w.length >= 3));
        const expSet = new Set(normQuizCmp(rawExplainForVerify).split(" ").filter((w) => w.length >= 3));
        const pgSet = new Set(normQuizCmp(pgProse).split(" ").filter((w) => w.length >= 3));
        let bestGIdx = cIdx, bestGScore = -1, curGScore = 0;
        choices.forEach((ch, ci) => {
          const toks = normQuizCmp(ch).split(" ").filter((w) => w.length >= 3 && !QUIZ_STOPWORDS.has(w) && !stemSet.has(w));
          let sc = 0;
          toks.forEach((tw) => {
            if (expSet.has(tw)) sc += 3;
            if (pgSet.has(tw)) sc += 2;
          });
          if (ci === cIdx) curGScore = sc;
          if (sc > bestGScore) { bestGScore = sc; bestGIdx = ci; }
        });
        if (bestGIdx !== cIdx && ((curGScore === 0 && bestGScore >= 3) || (bestGScore >= curGScore + 5))) {
          cIdx = bestGIdx;
        }
      }

      const rightChoice = choices[cIdx];
      const autoHighlights = Array.isArray(item.highlightWords) && item.highlightWords.length >= 2
        ? item.highlightWords.map((w) => String(w || "").trim()).filter(Boolean).slice(0, 5)
        : extractPageContentWordsForQuiz(pgProse, rightChoice, String(item.explain || item.explainOneSentence || ""));
      const explainClean = String(item.explain || item.explainOneSentence || rightChoice).trim().replace(/^That'?s right[!.,\s-]*/i, "");
      const explainSent = /[.!?]$/.test(explainClean) ? explainClean : (explainClean + ".");
      const hintClean = String(item.hint || "Look closely at the clues right on this page.").trim();
      const acceptList = Array.isArray(item.accept) && item.accept.length
        ? [rightChoice].concat(item.accept.map((a) => String(a || "").trim()).filter(Boolean)).slice(0, 8)
        : [rightChoice].concat(autoHighlights).slice(0, 8);

      return {
        kind: "mc",
        q: qClean,
        choices,
        correctChoice: rightChoice,
        correctIndex: cIdx,
        pageIndex: pIdx,
        highlightWords: autoHighlights,
        hint: hintClean,
        explainOneSentence: explainSent,
        echoComplete: "That's right! " + explainSent,
        accept: acceptList
      };
    }).filter(Boolean);
  }

  // Primary call on gemini-2.5-flash (fast: false, no responseSchema choke — exact proven 2.1s Vertex signature!)
  let j = await callGeminiJson(env, sys, [{ text: userPayload }], 0.35, null, { fast: false, maxTokens: 1650, timeoutMs: 8500 });
  let cleanQuestions = parseAndNormalizeQuizResult(j);

  // Automatic 1-time retry if first response was truncated or malformed
  if (cleanQuestions.length < minValidCount) {
    j = await callGeminiJson(env, sys, [{ text: userPayload }], 0.42, null, { fast: false, maxTokens: 1800, timeoutMs: 8500 });
    const retryQuestions = parseAndNormalizeQuizResult(j);
    if (retryQuestions.length > cleanQuestions.length) {
      cleanQuestions = retryQuestions;
    }
  }

  if (cleanQuestions.length < Math.min(2, minValidCount)) {
    return jsonResponse({ ok: false, diag: _lastGeminiTextDiag }, 502);
  }

  cleanQuestions.sort((a, b) => a.pageIndex - b.pageIndex);
  return jsonResponse({ ok: true, liveAi: true, questions: cleanQuestions });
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

  const orbName = safeCompanionOrbName(body.orbName || body.companionName);
  const cleanTitle = bookTitle.replace(/^\s*\[(?:TEST|SAMPLE|DRAFT)\]\s*/i, "").trim() || "the story";
  const choicesCtx = Array.isArray(body.choices) ? body.choices.slice(0, 5).map((c) => String(c || "").slice(0, 90)) : [];
  const rightChoiceTxt = String(body.correctChoiceText || "").slice(0, 120);
  const sysPrompt = [
    `You are ${orbName}, a warm, perceptive human-sounding reading partner chatting out loud with ${childName || "a young reader"} (age ${childAge}).`,
    "Grade the child's spoken answer honestly against the ACTUAL STORY PASSAGE and QUESTION. Judge genuine meaning—NEVER demand exact wording.",
    "NEVER mention question numbers or counts. NEVER rubber-stamp off-topic answers.",
    "Choose ONE of three outcomes:",
    "1. status = 'correct' (isCorrect = true): The child captured the real meaning of the right answer in everyday kid words, slang, or imperfect speech-to-text. Warmly affirm what happened in 1 natural sentence.",
    "2. status = 'partial' (isCorrect = false): The child caught PART of the right idea or headed in the right direction, but missed a key piece. First explicitly acknowledge the specific part they got right ('You got the part about ... right!'), then invite them to look at the open story page and tell a little more.",
    "3. status = 'wrong' (isCorrect = false): Off-topic or contradicts what happened on the page. NEVER say 'Almost', 'So close', or 'Close one' when the answer is not close at all. Respond warmly and honestly without scolding in 1 short sentence pointing back to the story.",
    "Keep feedback to 1-2 short, natural spoken sentences (maximum 25 words, plain English, zero markdown).",
    'Return JSON: { "status": "correct" | "partial" | "wrong", "isCorrect": boolean, "feedback": "..." }'
  ].join("\n");

  const userMsg = [
    `BOOK TITLE: "${bookTitle}"`,
    `READER PROFILE: ${childName || "Reader"} (Age ${childAge}, Grade ${childGrade})`,
    whyLesson ? `CORE LESSON: "${whyLesson}"` : "",
    `QUESTION: "${question}"`,
    rightChoiceTxt ? `CORRECT ANSWER IDEA: "${rightChoiceTxt}"` : "",
    choicesCtx.length ? `CHOICES ON SCREEN: ${JSON.stringify(choicesCtx)}` : "",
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
  const feedback = sanitizeGradedFeedback(j.feedback, kidAnswer, isCorrect, cleanTitle);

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
  const orbName = safeCompanionOrbName(body.orbName);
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
  const orbName = safeCompanionOrbName(body.orbName);
  const j = await callGeminiJson(
    env,
    `You are ${orbName} tutoring a child out loud in 1-2 short natural sentences (under 30 words, zero markdown, never say 'Spot on!'). If the child asks a spontaneous curiosity question (Why/How/What is...), set isFollowUp=true, correct=false, and answer their question warmly in fluidEcho. Otherwise if wrong on attempt 1, NEVER say 'Almost', 'So close', or 'Close one' unless their answer is genuinely off by 1 or partially right—give an honest, warm Socratic clue without spoiling the answer; if correct, affirm warmly. Return JSON: { "correct": boolean, "isFollowUp": boolean, "fluidEcho": "..." }`,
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
  const deckCap = await checkAndIncrementRateCap(env, request, body, "custom_deck_publish", 25, "daily");
  if (!deckCap.allowed) return jsonResponse({ ok: false, error: deckCap.reason }, 429);
  const rawTitle = String(body.title || "Co-op Custom Deck").slice(0, 80);
  const rawQuestions = Array.isArray(body.questions) ? body.questions.slice(0, 150) : [];
  if (hasServerKidSafeViolation(rawTitle)) {
    return jsonResponse({ ok: false, error: "Please keep custom deck titles friendly and kid-safe." }, 400);
  }
  const cleanQuestions = [];
  for (const qItem of rawQuestions) {
    if (!qItem || typeof qItem !== "object") continue;
    const qStr = String(qItem.q || "").slice(0, 260).trim();
    const accArr = (Array.isArray(qItem.accept) ? qItem.accept : []).map(a => String(a || "").slice(0, 140).trim()).filter(Boolean);
    if (!qStr || !accArr.length) continue;
    if (hasServerKidSafeViolation(qStr + " " + accArr.join(" "))) {
      return jsonResponse({ ok: false, error: "Please keep all custom questions and answers friendly and kid-safe." }, 400);
    }
    cleanQuestions.push({
      tier: Math.max(1, Math.min(3, Number(qItem.tier || 2))),
      mode: qItem.mode === "exact" ? "exact" : "explain",
      q: qStr,
      accept: accArr.slice(0, 12),
      echoComplete: String(qItem.echoComplete || `That's right! ${accArr[0]}!`).slice(0, 180),
      hint: String(qItem.hint || "").slice(0, 160)
    });
  }
  if (!cleanQuestions.length) {
    return jsonResponse({ ok: false, error: "Add at least 1 kid-safe question before sharing a Co-op Deck." }, 400);
  }
  const code = String(body.code || ("COOP-" + Math.random().toString(36).slice(2, 7))).trim().toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 12);
  const deckObj = { title: rawTitle, questions: cleanQuestions };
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
  if (!word || hasServerKidSafeViolation(word)) {
    return jsonResponse({ ok: false, error: "Please choose a friendly, kid-safe spelling word." }, 400);
  }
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
  const img = await callGeminiMultimodalImage(env, "Warm hand-inked watercolor children's picture-book illustration: " + scrubPromptSignageTriggers(prompt) + KD_NO_GIBBERISH_SIGNAGE_LOCK, []);
  if (!img) return jsonResponse({ ok: false }, 503);
  return jsonResponse({ ok: true, imageUrl: `data:${img.mimeType};base64,${img.base64}` });
}

// ============================================================================
// MAIN CLOUDFLARE PAGES + WORKERS FETCH ROUTER
// ============================================================================

// === MEET JOSH (THE CREATOR) & CUSTOM WORK KV INBOX ROUTES ===
const MJ_REQ_KEY = "meet_josh:custom_requests_v1";
const MJ_IDEA_KEY = "meet_josh:free_ideas_v1";
const mjMemFallback = { [MJ_REQ_KEY]: [], [MJ_IDEA_KEY]: [] };

async function mjLoadList(env, key) {
  const kv = getKV(env);
  if (kv) {
    try {
      const raw = await kv.get(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_e) { return []; }
  }
  return Array.isArray(mjMemFallback[key]) ? mjMemFallback[key] : [];
}

async function mjSaveList(env, key, list) {
  const capped = Array.isArray(list) ? list.slice(0, 250) : [];
  const kv = getKV(env);
  if (kv) {
    await kv.put(key, JSON.stringify(capped));
    return true;
  }
  mjMemFallback[key] = capped;
  return false;
}

async function mjCheckCreatorPin(request, env) {
  const expected = String((env && env.CREATOR_PIN) || "").trim();
  const provided = String(request.headers.get("X-Creator-Pin") || "").trim();
  if (expected && expected !== "1234" && provided && provided === expected) {
    return true;
  }
  const acc = await resolveVerifiedAccount(request, {}, env);
  if (acc && acc.isRawAdmin && isMasterCreatorEmail(acc.email)) {
    return true;
  }
  return false;
}


// === ORBIE'S SPELLER & SOLAR BLOCK CALCULATOR v7 LUNA TTS & WHISPER STT ===
const ORBIE_LUNA_MODEL = "@cf/deepgram/aura-2-en";
const ORBIE_LUNA_SPEAKER = "luna";
const ORBIE_SPELLING_STT_PROMPT =
  "A child or parent speaking a single English spelling word clearly with full vowels, " +
  "such as bad, bed, bat, bag, dad, sad, mad, had, pad, cat, dog, pig, sun, run, red, " +
  "mom, look, book, apple, happy, school.";

function ocCleanSpeechText(raw) {
  return String(raw || "")
    .replace(/\bOr[-\s]*bee['\u2019]s\b/gi, "Orby's")
    .replace(/\bOr[-\s]*bee\b/gi, "Orby")
    .replace(/\bOrbie['\u2019]s\b/gi, "Orby's")
    .replace(/\bOrbie\b/gi, "Orby")
    .replace(/\bkidsDesk\b/gi, "kids desk")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 320);
}

async function ocSha256Hex(input) {
  const data = new TextEncoder().encode(String(input || ""));
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

function ocBase64ToUint8Array(b64) {
  const clean = String(b64 || "").replace(/^data:[^;]+;base64,/, "").trim();
  const bin = atob(clean);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

async function ocExtractWorkersAiAudio(aiRes) {
  if (!aiRes) return null;
  if (aiRes instanceof Response) return await aiRes.arrayBuffer();
  if (typeof ReadableStream !== "undefined" && aiRes instanceof ReadableStream) {
    return await new Response(aiRes).arrayBuffer();
  }
  if (aiRes instanceof ArrayBuffer) return aiRes;
  if (ArrayBuffer.isView(aiRes)) {
    return aiRes.buffer.slice(aiRes.byteOffset, aiRes.byteOffset + aiRes.byteLength);
  }
  if (aiRes.audio && typeof aiRes.audio === "string") {
    return ocBase64ToUint8Array(aiRes.audio).buffer;
  }
  if (typeof aiRes.getReader === "function") {
    return await new Response(aiRes).arrayBuffer();
  }
  return null;
}

async function handleOrbieLunaTts(request, env, ctx) {
  const body = await request.json().catch(() => ({}));
  const text = ocCleanSpeechText(body.text);
  if (!text) return jsonResponse({ ok: false, error: "Missing text" }, 400);

  const normText = text.toLowerCase();
  const hash = await ocSha256Hex(`v7-luna-native|aura2|${ORBIE_LUNA_SPEAKER}|${normText}`);
  const r2Key = `tts/v7-luna-native/aura2/${ORBIE_LUNA_SPEAKER}/${hash}.mp3`;

  const edgeCache = (typeof caches !== "undefined" && caches.default) ? caches.default : null;
  const cacheUrl = new URL(request.url);
  cacheUrl.pathname = `/_luna_speller_tts_v7/${hash}.mp3`;
  cacheUrl.search = "";
  const cacheReq = new Request(cacheUrl.toString(), { method: "GET" });

  if (edgeCache) {
    const hit = await edgeCache.match(cacheReq).catch(() => null);
    if (hit && hit.ok) {
      const buf = await hit.arrayBuffer();
      if (buf && buf.byteLength > 100) {
        return new Response(buf, {
          status: 200,
          headers: Object.assign(corsHeaders(), {
            "Content-Type": "audio/mpeg",
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-Luna-Cache": "HIT-EDGE"
          })
        });
      }
    }
  }

  const r2 = (env && (env.KIDSDESK_R2 || env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2)) || null;
  if (r2) {
    try {
      const obj = await r2.get(r2Key);
      if (obj && obj.body) {
        const buf = await new Response(obj.body).arrayBuffer();
        if (buf && buf.byteLength > 100) {
          if (edgeCache) {
            const p = edgeCache.put(cacheReq, new Response(buf.slice(0), {
              status: 200,
              headers: { "Content-Type": "audio/mpeg", "Cache-Control": "public, max-age=31536000, immutable" }
            })).catch(() => {});
            if (ctx && ctx.waitUntil) ctx.waitUntil(p);
          }
          return new Response(buf, {
            status: 200,
            headers: Object.assign(corsHeaders(), {
              "Content-Type": "audio/mpeg",
              "Cache-Control": "public, max-age=31536000, immutable",
              "X-Luna-Cache": "HIT-R2"
            })
          });
        }
      }
    } catch (_) {}
  }

  let audioBuf = null;
  let sourceTag = "workers-ai-luna";

  if (env && env.AI && typeof env.AI.run === "function") {
    try {
      const aiRes = await env.AI.run(ORBIE_LUNA_MODEL, { text, speaker: ORBIE_LUNA_SPEAKER, encoding: "mp3" });
      const ab = await ocExtractWorkersAiAudio(aiRes);
      if (ab && ab.byteLength > 100) audioBuf = ab;
    } catch (_) {}
    if (!audioBuf) {
      try {
        const aiRes1 = await env.AI.run("@cf/deepgram/aura-1", { text, speaker: ORBIE_LUNA_SPEAKER });
        const ab1 = await ocExtractWorkersAiAudio(aiRes1);
        if (ab1 && ab1.byteLength > 100) audioBuf = ab1;
      } catch (_) {}
    }
  }

  if (!audioBuf) {
    const reqHost = new URL(request.url).hostname.toLowerCase();
    const lunaUpstreams = [
      "https://alongwithyou.app/api/free-tts",
      "https://can-help-studio.pages.dev/api/free-tts"
    ].filter((u) => !reqHost || !u.includes(reqHost));

    for (const upUrl of lunaUpstreams) {
      try {
        const uRes = await fetch(upUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text, speaker: ORBIE_LUNA_SPEAKER, voiceId: ORBIE_LUNA_SPEAKER })
        });
        const ct = (uRes.headers.get("content-type") || "").toLowerCase();
        if (uRes.ok && (ct.includes("audio") || ct.includes("octet-stream"))) {
          const ab = await uRes.arrayBuffer();
          if (ab && ab.byteLength > 100) {
            audioBuf = ab;
            sourceTag = "upstream-luna";
            break;
          }
        }
      } catch (_) {}
    }
  }

  if (!audioBuf || audioBuf.byteLength < 100) {
    return jsonResponse({ ok: false, error: "Luna TTS unavailable" }, 503);
  }

  const mime = (new Uint8Array(audioBuf, 0, 4)[0] === 0x52) ? "audio/wav" : "audio/mpeg";
  if (r2) {
    const p = r2.put(r2Key, audioBuf, { httpMetadata: { contentType: mime } }).catch(() => {});
    if (ctx && ctx.waitUntil) ctx.waitUntil(p);
  }
  if (edgeCache) {
    const ep = edgeCache.put(cacheReq, new Response(audioBuf.slice(0), {
      status: 200,
      headers: { "Content-Type": mime, "Cache-Control": "public, max-age=31536000, immutable" }
    })).catch(() => {});
    if (ctx && ctx.waitUntil) ctx.waitUntil(ep);
  }

  return new Response(audioBuf, {
    status: 200,
    headers: Object.assign(corsHeaders(), {
      "Content-Type": mime,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Luna-Cache": "MISS-CACHED",
      "X-Luna-Source": sourceTag
    })
  });
}

function ocLooksLikeVowellessAcronym(tx) {
  const clean = String(tx || "").toLowerCase().replace(/[^a-z]/g, "");
  return clean.length >= 2 && clean.length <= 4 && !/[aeiouy]/.test(clean);
}

async function handleOrbieSpellerStt(request, env) {
  const rawBodyText = await request.text().catch(() => "{}");
  let body = {};
  try { body = JSON.parse(rawBodyText); } catch (_) {}
  const audioB64 = String(body.audioBase64 || "").replace(/^data:[^;]+;base64,/, "").trim();
  if (!audioB64 || audioB64.length < 160) {
    return jsonResponse({ ok: false, transcript: "", error: "Empty audio clip" }, 400);
  }
  const hintPrompt = String(body.hint || ORBIE_SPELLING_STT_PROMPT).replace(/\s+/g, " ").trim().slice(0, 220);
  let whisperFallbackTx = "";

  if (env && env.AI && typeof env.AI.run === "function") {
    try {
      const wRes = await env.AI.run("@cf/openai/whisper-large-v3-turbo", {
        audio: audioB64,
        language: "en",
        initial_prompt: hintPrompt.slice(0, 180)
      });
      if (wRes && typeof wRes.text === "string" && wRes.text.trim()) {
        const wTx = wRes.text.trim();
        if (!ocLooksLikeVowellessAcronym(wTx)) {
          return jsonResponse({ ok: true, transcript: wTx, engine: "cf-whisper" });
        }
        whisperFallbackTx = wTx;
      }
    } catch (_) {}
  }

  if (typeof handleKidsSpeechToText === "function") {
    try {
      const delegatedReq = new Request(request.url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: rawBodyText
      });
      const kdRes = await handleKidsSpeechToText(delegatedReq, env);
      if (kdRes && kdRes.ok) return kdRes;
    } catch (_) {}
  }

  if (whisperFallbackTx) {
    return jsonResponse({ ok: true, transcript: whisperFallbackTx, engine: "cf-whisper-raw" });
  }
  return jsonResponse({ ok: false, transcript: "", error: "Speech transcription unavailable" }, 503);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }

    if ((url.pathname === "/api/og-nametag.png" || url.pathname === "/og-nametag.png") && (request.method === "GET" || request.method === "HEAD")) {
      return handleOgNameTagPngRequest(request, url, ctx);
    }

    if (isPersonalizedDeskHtmlPathServer(url.pathname) && (request.method === "GET" || request.method === "HEAD")) {
      if (isLinkPreviewCrawlerUA(request.headers.get("user-agent"))) {
        return buildCrawlerOpenGraphHtmlResponse(url);
      }
    }

    // Orbie's Speller & Solar Block Calculator v7 Pure Luna TTS & Spelling STT
    if (url.pathname === "/api/luna-tts" && request.method === "POST") {
      return handleElevenLabsOrCachedTTS(request, env, ctx);
    }
    if (url.pathname === "/api/stt" && request.method === "POST") {
      return handleOrbieSpellerStt(request, env);
    }


    // Meet Josh & Custom Work API Endpoints
    if (url.pathname === "/api/custom-request" && request.method === "POST") {
      try {
        const body = await request.json();
        const parentName = String(body.parentName || "").trim().slice(0, 120);
        const contact = String(body.contact || "").trim().slice(0, 160);
        const notes = String(body.notes || "").trim().slice(0, 4000);
        if (!parentName || !contact || !notes) return jsonResponse({ ok: false, error: "Missing required fields." }, 400);
        const rawPhotos = Array.isArray(body.photos) ? body.photos.slice(0, 3) : [];
        const safePhotos = rawPhotos
          .filter(p => p && typeof p.dataUrl === "string" && p.dataUrl.startsWith("data:image/"))
          .map(p => ({ name: String(p.name || "photo.jpg").slice(0, 60), dataUrl: p.dataUrl.slice(0, 900000) }));
        const entry = {
          id: String(body.id || ("req_" + Date.now().toString(36))),
          createdAt: new Date().toISOString(),
          status: "New",
          projectType: String(body.projectType || "book").slice(0, 32),
          projectLabel: String(body.projectLabel || "Custom Book ($49.99)").slice(0, 140),
          wantPaperback: Boolean(body.wantPaperback),
          wantHardback99: Boolean(body.wantHardback99),
          parentName,
          contact,
          allowCall: Boolean(body.allowCall),
          kidInfo: String(body.kidInfo || "").trim().slice(0, 200),
          timeline: String(body.timeline || "").trim().slice(0, 160),
          notes,
          photos: safePhotos,
          photosWipedAt: ""
        };
        const list = await mjLoadList(env, MJ_REQ_KEY);
        list.unshift(entry);
        const kvConnected = await mjSaveList(env, MJ_REQ_KEY, list);
        return jsonResponse({ ok: true, kvConnected });
      } catch (_e) { return jsonResponse({ ok: false, error: "Could not save request." }, 500); }
    }
    if (url.pathname === "/api/free-idea" && request.method === "POST") {
      try {
        const body = await request.json();
        const details = String(body.details || "").trim().slice(0, 4000);
        if (!details) return jsonResponse({ ok: false, error: "Missing idea details." }, 400);
        const entry = {
          id: String(body.id || ("idea_" + Date.now().toString(36))),
          createdAt: new Date().toISOString(),
          topic: String(body.topic || "Orbie / kidsDesk Game Idea").slice(0, 100),
          details,
          author: String(body.author || "").trim().slice(0, 120),
          contact: String(body.contact || "").trim().slice(0, 160)
        };
        const list = await mjLoadList(env, MJ_IDEA_KEY);
        list.unshift(entry);
        const kvConnected = await mjSaveList(env, MJ_IDEA_KEY, list);
        return jsonResponse({ ok: true, kvConnected });
      } catch (_e) { return jsonResponse({ ok: false, error: "Could not save idea." }, 500); }
    }
    if (url.pathname === "/api/creator-inbox" && request.method === "GET") {
      if (!(await mjCheckCreatorPin(request, env))) return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
      const requests = await mjLoadList(env, MJ_REQ_KEY);
      const ideas = await mjLoadList(env, MJ_IDEA_KEY);
      return jsonResponse({ ok: true, kvConnected: Boolean(getKV(env)), requests, ideas });
    }
    if (url.pathname === "/api/creator-wipe-photos" && request.method === "POST") {
      if (!(await mjCheckCreatorPin(request, env))) return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
      try {
        const body = await request.json();
        const targetId = String(body.id || "");
        const stamp = new Date().toISOString().slice(0, 10);
        const list = await mjLoadList(env, MJ_REQ_KEY);
        const updated = list.map(r => (r && r.id === targetId ? { ...r, photos: [], photosWipedAt: stamp } : r));
        await mjSaveList(env, MJ_REQ_KEY, updated);
        return jsonResponse({ ok: true });
      } catch (_e) { return jsonResponse({ ok: false }, 500); }
    }
    if (url.pathname === "/api/creator-status" && request.method === "POST") {
      if (!(await mjCheckCreatorPin(request, env))) return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
      try {
        const body = await request.json();
        const targetId = String(body.id || "");
        const nextStatus = String(body.status || "Talking").slice(0, 32);
        const list = await mjLoadList(env, MJ_REQ_KEY);
        const updated = list.map(r => (r && r.id === targetId ? { ...r, status: nextStatus } : r));
        await mjSaveList(env, MJ_REQ_KEY, updated);
        return jsonResponse({ ok: true });
      } catch (_e) { return jsonResponse({ ok: false }, 500); }
    }


    if (url.pathname === "/api/health" && request.method === "GET") {
      const k = getGeminiKey(env);
      return jsonResponse({
        ok: true,
        version: "v143",
        workerActive: true,
        hasGeminiKey: Boolean(k),
        keyHint: k ? (k.slice(0, 6) + "..." + k.slice(-3)) : "",
        hasD1: Boolean(getD1(env)),
        hasKV: Boolean(getKV(env)),
        hasR2: Boolean(getR2(env)),
        hasAI: Boolean(env && env.AI),
        edgeStorageActive: true,
        spendTokensActive: true
      });
    }
    if (url.pathname === "/manifest.json" && request.method === "GET") {
      return new Response("{\"name\": \"withYou \\u2014 kidsDesk\", \"short_name\": \"kidsDesk\", \"start_url\": \"/\", \"scope\": \"/\", \"display\": \"fullscreen\", \"orientation\": \"any\", \"background_color\": \"#d7ba93\", \"theme_color\": \"#ead8b8\", \"icons\": [{\"src\": \"/icon-192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\", \"purpose\": \"any maskable\"}, {\"src\": \"/icon-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\", \"purpose\": \"any maskable\"}]}", {
        status: 200,
        headers: corsHeaders({ "Content-Type": "application/manifest+json; charset=utf-8", "Cache-Control": "public, max-age=3600" })
      });
    }
    if ((url.pathname === "/parent-icon-180.png" || url.pathname === "/parent-icon-192.png" || url.pathname === "/parent-icon-512.png") && request.method === "GET") {
      if (url.pathname === "/parent-icon-512.png" && env && env.ASSETS) {
        try {
          const a512 = await env.ASSETS.fetch(new Request(new URL("/parent-icon-512.png", url.origin).toString(), request));
          if (a512 && a512.status === 200) return a512;
        } catch (_e512) {}
      }
      const pBin = atob(url.pathname === "/parent-icon-180.png" ? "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" : "iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAMAAABlApw1AAADAFBMVEX35qzu1ZWp7u+l3ODhx4/Ts3mvubO4p4mK4u2F1OKKx9lvx9+CvNJ8q8ldtNZUpcy8mWO4jlGnlXaki2Wsgk6dgl2lekubeU13l7CCiIiQe2F9e3RNmMNMibdOfqk+fKicckeTcUiXa0OPakKGb1V8b2CGaEh7aFWNYz+GYj97Yk1+YD+DWzp6W0B8Vjh3VDhma3RkYmVuXU9dXWZoV0xvVDxVVmdcVE9AcJQ8Z4lKXnw5Xn1IV3VIU25BVHIyVXNvTjVrSDBjSjhjRTBQTWBNR2JXTERSRkBgQi1dPSpRQDtVPStWOCZUNSFPNydONCJDTm9BS25HTGRATGRESWNGR2dAR2hIRl1BRlxFQ2E/QmFCQldHQkRBPlJAO0tEOzhGNCs6TGo6SGg5RWQySmgzRWErSGY3QmM3QVoxQV4qQV84PV0wPVw6PFAyPFMrPFsrO1YmPFk1OFczNVcsOFcsNVY4N0Q2NEIuNksuM0koOFUoOFIoNVQoNE4mNlEmNFAiNVFPMSBMMCBLMB9HMCFHLh9ILBxGLB1FLB1GKhtEKRs8LilAKx9AKx4+KR1CKhtBKBo/KRs8KBstMFAoL08vMD4pL0IkMU0hMk0jL0wiL0gjLUUoK0wkKkooK0AqKjUlKkAhK0ciKEciKkBBJxk+Jxo8Jho9JRg8Ixc5Jh05JRk4JBg4IhcvJCQ0Ihg1IhY0IRYiJ0UhJEIiJjohIzY0IBUyHxYxHxYwHRQuHhUuHBMrGxMnGxUpGREnGBEmFxAkFxEjFg8jFQ4hFQ4hEg0dLkoeKkUeKEMbKEIdJUEdJToZJT4dIz4bIjwbITwbIjgcITMZIToZITUXITcUIDYZHzgZHjcWHjUWHDQYHjAWHTEVHDAVGy8THjMTHTAUGzATGy0QHTEQHDAQGy0TGi8TGi0SGSwRGS0RGC4RGCsTGCcQGCoQFyoQFykQFikPGCsPFikPFigNGCsOFSgOFScLFSkeEw0cDwwMFCcNEiQJFCoJFCYJFCUJEicHEyYGECa5s7nIAABeFElEQVR42pW9CUCNefsGfMzUv2GYaW+mGO2bFJWaMTJFkyKKUCqhNEorkhYVKkJEWqiUNo0ikt0YM4z2Pe1RaBFlN+Od95Xvun/Pc5J5Z97v++7O8pzT6Zzruvf793sqwb//pwwPD//79YsH3d3dnUN1j/ra2voeDz4eGBh43IebwYGhocePh4bwDF0GBgefPHs2NDjwdKB/YODBvfv379+5c+f2nfsPHtx/cB+3nHTjcvfBg3480fvgbld3T3dPR0d7S3t7S0tDfXV1dnZFQ0X2ndq7bd0PXtDnD/9vhIL/if7fr58Ce3fvwOCTl0J5/mxoYIBjMcjwDw0ODtLN0OCzoedDzwb7B58+fXDnNsmd2/fA4f7du/fu3L07wqAXHMCov7///t2e7q5e4G9vBYeW2pqamur6muqa6qp6SG1tbdvdB6//8z85/DMBoH/Q3dndR2odHHxG8hxXUHj2+PHgYN8A4A8Q/qHHDD+eezb07Mnjvv7B/ntQPFG4c+8++4I17t0lCt2MQTegk+Z7HvTguKeno5043CELVFVXV1VV19fX1Dc11VRVNTU0tHX0v/738P9vAsP/ftHd3Qd9wjeGBp8MDT179fL58ydkCOLzmCwwyKDz4PGqoWdDTwbhPY/vk97v0vXeA3IlqJtdmRv1c3a4308P7/f09HTd7bl7t729o6G9pbG+ugZuVFPdBKmvqmpube952NPR1v30HykI/gH+g+6+JwR1AKCGcP/8JWkfBF69JD/nGQwK/Yd9MTd6PDjw4O59QL9Lcu/e3ft3R0JAeN9Dh/0PQA9u1N3d09XR0dXWXtfe1NJUU1NfDwPUNzXDGrVdXV2tXb29PX2dnQ/+gYLgH+APwNefPXlGWh18gvtnz18+B/4nXBA8Yzpn6h8aosgdGrHE0EA/dHzvAbwelzv3iMJ9PCa5NxLJjAjQw39ggq5ufHX0tDe0kOtXk/s01ZdX1ze1dnW09vT0D+CD+zof/y2FvyEw/ALwXz57ybz+OfMX+MoT8n5QgTXIMIOkf15gGuKKA2SgFwNP+x8wvyfHhzNRENAjykrkTg9w9ACsCP5DogAX6kEsdLd3tLQ0kfdDGqvKq6orGoC/q6vnIfuIgbb2F8P/HwgM/7u7j7RMzv4cXj849PLt23fv3r3913t58683b97861+veHkuPHj15tXzR/jW46cvnr94wZz9xYMHT1+8ePHgvtDzn77Ac09fvHza92Cgr6+7r/9xb09vb/fAQF9vD2Wi5obm5qaWlvrbrffut7bUN7cgCp49gf6e9LS3df+3Ef5KYPh19+OXXLJ5iaz47M27t48yMlZZzJkzQ3vGjKn40p4xFXdTtaeoT5mqrT11qrq6tra6kpy8DIkULlLiUkzEOZFhD+ib8vJy8uqq6qqq6tqqGhoaqqoa+vr62hBV1al0p66tDtHWwIG+oaHhvMSM2tb797s6e5idB3q6n3S3vR7+3wSGn3bDUTjnGXr29t3zc6uAXHvqDItVe1fRZUTmz58/+tG8efMs5llA5lkYGxpbWBjjihtjQzxgN3jBvPnz5jOh169y5n903nxnZ2c8wu0853kWzkzmzTPEp4KHRWLd29cDKJsPe3p6Bwa6Gp4O/y8CwP8KwUsBDPj/OjdfW3uGxd66R6/eMXnLnEl49PbPtyPyTih//km3w3T9E8f4Esrwu/fHnLz+8/XDFw9f3L9zDx5DVQOlo76yshJRgNv66uKMVfO0tTUsMp68Hux5ONDb9/BhV0vDg+F/JjDc0ffmOfnOy6Ghd68y5k2dsyrj1bu3b56xkvsEgfsYPQTLoPDfvr7eXtxwh/So+243pU52A3+nO6pmLbdvNwLdXRSwB3hRRwf6ks7Ojo7O7t6Ozo62hoaW2toKhGxFFaT0bFFREV3Ls8qbUQM6M1YZ6lts6X3d1Tvw8GFPa0tjbcfwPxEY7u59xdLks8dv/rVKW3t+xvN3b8EF7kQZtJMSDeXUZ0+oZcAVuenJ0MsnA8/6Hj9+/PQxRS3F6AuGnt3dv9/C17R79/spcVEbxTijxuO2rq2joav4WEtDcWBTbVV5UTmwnz1bfjbraNrR8obahrb2p297MyxUVVe9fN3Z34U8hYaje/jvCTD9U/p58vJdm76S4bm3b98MsR4IVkE+guqfPet98pzkCfFC6n/25Hkn19Kh/2FZh3JO290XwnR/v6HhDmvp7iCHDAz09yLZkPT19QwM9PbW1XW1ttbVNtTXVldWVhUVlWZlZZH6S7PSioqqautQhns6XwxkGMppnHvX0d7a3NLa0lTbPvx3BIafDhD+5y8H37ybJ6ed8e7t8yfkTy9fvSKfwnfQAj0ZeMIq2cvOoefP+waGQIdKWF/308cD3YwC5cwHI6ULDSncp7IRHV1fN6f0bjgR0n4vpActaGNLczO6NtQv+H1pOQHPyirPLCovKkU31977sL+ns+vh6wxVKcNnDxta2luaWhorRsWB4H356nvDUvnQ20eq4vP+9Y5qL0F/hkT/pO/Ry1fP+rqHHve1wSjdfa86h4ZeATyc6dkQBUX3AG8CumNdDkfgHoVBY+XtB4gXXPqBH0W3s6u7s727s6GhobYWF1zrK5Kqq3xKyw8FFWUR+NLSorRqEECbRz/S8fqNhbj8ufvNCAL0GxXvS5rgff5/8/LNG+B/1yYjlfHu2ZNXvPbfPHr05tWTJ28eoQMdHHwz0Ieqi8752RASFsXH0GNi0Nf/4CnTP25fUMtAdZeNBKyvbkESRL2iktXZDlTtHbBDRx3Ao3errm9orKUYDgwuKj169GhWZkkJ3Ki+uaGWXtzT3dvX093xZ4a4eMb92tbGRlTqhpF6MGKB7pekfuCvE5d59G4IDwj/y5dkFuIx1NcHawxkDL58Ocg6uJd9FAVPqJ0G/gdC9SOIz92+xws8CTPB7TsdPZzzdAIINf/4amvvbG9raKysLC9Dyqwk/ymp9EkoPZqZmXkks7S8vLqlFehbGhAFaPb6e9vu18mIZzxsaECnV9/U8BcLDD8YAFpY4F2buMyrt0NvOAJoC3D05mUfasNg3+Pul0O9TwYfQ+tIP0+eDww9fo5QoNTS3dfR/ZRloBcPXjsfe8Hgw/EbGimF1nZSykUG7QL6BswuDe1txQ0t6N0qb5VBglMrS8oqSzNLy0rKSkrCMkszAb+5toP6u44+tHk9/Q87Gtpa28DgTnV1U2NTS4MwFQmE/dtL6h5e/eeRlMyjt0/evGStDXqK57BK59Cbx9Rbo7hB/eivH3cODDx6NEjNBqICsY2Egibn6dNu1ve8uM81cHfuPUgsvt3Y2NiGnNNP+EGgtaGhlRRLfl9ZWXbr1q3DJZnAXVZWksLw3yoprSQnIcV39vUQ9R7U4c72jtqWTinxYnTbTWiWGvgwEAgdiHLlq1fv1KUevXtCSn/5lhzo5TPArOt7g9QKBm+eP6aofdZ2rq2urq1tkFq9wU7qTPv6+ztI/SwHPSD1N8KP7ty/B/xVLZ1omREE/Z0dXSAA9CTAX1Z2+PDhW4dvMSlJKSkphTmAv6Khob2jq+9lRsbrHhrcejo7UNPam2rvF0up3gb+ZvR8baMIDD/te0Xwn7xbJXOK8MObhtq4puj5kyG0l/Chvpd93S/7ngzRONl57tSqU3W9NMAM9FFlgp46utteDAjT/717DY3AvyX7TmNlc88Aeubuh+eKewCfHBvFt6GiurzsVvi2cMbg8OFthyMO34IZqhEJFQ1w/+6Oh2hQUbl7O3se9mHs7Gqtra+9s0Xc4mFtYwPVMy6XCngDPH/56s3zd6fk5jH8r56/6Ux884x1pdQZvRxE/A4+oyIMGwx01p1arX7qVBsNlUihqKz9NMV0sxTKkie0DwvcT6+404IE1E5jb1dxYk8r5sb2hiYkzvLy+jLgDtm2LYSu4du2gUlZalJldjbqb1s7xsi2zr5ecBjs62vDxNbZjo6jqeq2oVTinSYqyC1tIxYYfjr0kuWgV1PV/8WOyNXf0JQ+yM01zwD/5Vt0An2oZUN9bRmrZERUV9X1Pu5m3QGk/ynr/Rl6Glnu3Ef3cPd+V0MzcmBbA/A3tHS1NxS3Qfdw/9LSyrISgA7ftmHDtm3bNviHhB9OKSnNzK7ILq6rqGs7l1h8rg0hMDDQkTEA+m2oZx1NFZj672irt6Ac48q1dcwCyOgE+91euVNvaep9Q4ApVz5jnTUM8KztWVvGICUgWhfqPLd3hvicvXW9Az20HsQIPOByP3Ofe3ca4P3o36D4zr6Orrr0jpZWZI72YpeW2gp8VWWWldy6tW3DtsPbNqzfsGH9D+v9QlJSU1NSs4vTi88V19UVJyYmtnWeo2axrQ/+j0/q7knPRuw/zJBbdR8VGdLGW2D4xcAb0vubf+nPfzdEPvOSGxQJGhlgoO5Z39DbDMM3yJuD1M/01mXsnXMqo663j/Vng4BPcfuAg3/n9gtn4z/vPLjfg88f6O+jjN/Q0NTAMk9xRXZFBVJ+ya3DUDwpf/0PP4BDaEr2seCk9PQMyDkI7upAADZ42NH78CH8tLuntraxsaXh4Tz9ulYUaCRjmg0EXA0DgSfv9mq3oZsmt+8DfHTP0DhqARoJ9JAD3a8GHj+Fq/T1oaicy1iVgTwE3yflP2hoYIn/QfFd5v/32+ruP+ih5q2jd6AXrTMcv5bahuL0xPRj2ZWULOE9BJ/UvyHc1yclKT0pOJGTDE7q2uo6ezuo8aN5E1kYAydSQE+G6qqHDZ1EoJ0RoCaCCAy9mzHn3SDazr5OjD5wm8HuNrTXPb3nOp9RF9bdi0LV3z3Q2373DjRZfA6Abt990Efav02tf8XtBw13yBR3H7R19/R3nBtg00J3e3dXK7SPZqE4fYtzYmJ6dmpJyWEePghsiEj2ME8KDg7esiVxCwnH4dw5aKj3XFtfV1dnb3fP3XZOOtsfWuj3t2Kc6GlpeM0IPOhlA/DbDHVEADq4xy/hHIlDfU+7O572Dfa2UZJhTeRddGZ377RWtLTcJm+obKxvvHOX9frc6ILKi96HLSH29/f29/f1dyP9w9qdrfR64E901k9MTEoKS7kVMUJgQ3hYWBJkS+CWwMBAbsxkFM7Vodhg4mmjotNJq6gd1Me2P0yUyXjRjVmoncoxXKh7kHXI7+Zro2dj626DaDp74R60dsJW4liurGug0aqR7IhMjVLU2Hi7G/gb79zhWv57jEp792Mkb9Y69NKyLVqHjhY0/LUV2VucZUQMXRKDfZMPMwuEEAfgD2b4AwNpGuZH7S3MCLBBG9x1L/y1ox95qAv1pLtnQNXwbSc62g4qZoJ/v+6kCf7ls3/NQAgjGyHzPkb+7HiMAQaT9ABbSexrGxjoQRt4+zbcuaujuaXtzp2KitpGKP5ORSO3DspMcYcWg9FY9BP+vr4O6jzRAjfXY2Y8tsVZUkTDOTA4KDSF6ldISMj6DSERyWSAxC1M+/PnWWD8ZyQ4BnVEYI7qqYy2vg6oo6ert6/zTwu5Z7BHFzLp62EB5nhavnr+9pxqxltaQBxiNqCFQ6QcvKhnkA29A13VVWgRq5taWT9zF9WUCuKd2+RGd2kZFP7V/qC9Y6AbZLv78Xk4ogrU3NBUX19VXlWRHbzFQm2LS1BwcnJE6GFf/5AN69evD0lOTU9PTwQBZ31acDG0mDNnjsW8+UIGbXUZq0THaGe09VA8o7Hr736RAR9q7+pqb697CgLdSDkA/G6V+qOXROBlZzeqAFzm6cBAV2tzU1Nrf19ve09HTVVV+dnqmqbW1pZm0it8iLX6QH8XI3B/b0//AMtWFLno7vq6++pqu5A5moC/vrK8Mjs12GelsctK39SUw6Ghh6c7bPNb7+eXnJZ0jCdgKC86RkRUXHXGnBlzLMBgC2eDjFWq4uRDvTRT9NBU0Slj8SdC6057w91hwb+7Hz+DqvveWli8pXXDx8/6aKeCWuSujvrm5pqamtb2GlowqDpbXlVdW13dQhzu9tTBBi2NjbT20EHXno7uF+fOPevoowaAtUdkdDJUfSP6tsryzOSUIF8nBw/fsPDwkJCth8O3bg3ZGoHiJSTgPM9CRmQMOMhMnTFjDmcE5CJaV8s4105zaFcHHLSv64W+9mvYtqMFtUzw705WjPqG9Fe9GxqgD+wZeDzYPzDYg6avuau1qaam6izA0xU8MLvWNtc20IJ+R3ELDex3z9X1t5NBO3q769r6Ef0Dj3v6XgYmvmxD41ld0XRnZVJ9acrhiOTM5AgPXw9vPz8/T/9wv5CArQkJh8KOZhOBdCIwz8LQQlt0DFFQnQoGzIu4okYe1EE6olXUjj/nyVF7197SAQIv2tlqz9M6VUw7FdmZmaWVtS39g30N1dlJqanZFU1NhB4C/E01rU31NTUt6efAHz1uF96kAW1XT3cXWn0M7dS6U/nv4RZMULvg/5VVlWUpoR4OvmERId7+3u5unv4Rh5MDEtLSEhLSjh47lj1iAjAwVBcdIxgjIiJPNli1d9WWc5RN8WZIB3V1fV20Dtz5IlHuHBIpRruGF4IHbXDdpz0vMrSLUeFTkqGo0vLGruqSzOQgX18fkuCzZ4uAv6qmJsO5uKa6qaG1rb0V9us4l9iPzrGD1mVZXsY7Il66+ga44aulvr4YMy+GxiPhvk4GHh7+fiGhfmtdvZOTjxxJYARSk44dO5Y+4kMWhvozZMYwBmQDzokoE3VQ5a2r625H9uzq6GpT3fsnxQAaOsHdht7+x4Pdr1dpF9NQFAFJTklNOZKZmezr4eDgsMTcfGUQGQBSEyhfXN3U3NqK5hw+WZxeh2juJWtSu0vbdM0trUBOrUNDfweSP62WlJdmhnp7TBeb7uHt7efubee2OSwt7eihtKKs1KzU7Cr0b+CA0hXITKANJxIIRERE1KfOQCSzgoZyhqTf0Eb7UHj7zo5u1VV/ss9p6BbcxdTffbf9vrNhPY3XlSXJIaERiC+/9evd3NwcTIwMphvYB8GLyhEMxRnFxc0t7V09ba1wH3hkS1tPX2d7a1dnGxuzmqrLy9nuUE1Fu/O5rmaGv7wkxd/TAQTcPT1BwMDhUEJqWmpR8LGzx84WpweiQhcXcyZYRSbQlhtDDMaITp1KYcD1FB3F59D6NNBGVENPe/tL7Xl/tkOHXQ1tgrb2u+0tdxtvW1hUYqArrWwsS0lODt+6fi3EzdXVdpbB9OnTzYPBAONEcU1xLVcHznW10SJnR89dPGxftaqutqW+pbaqqLy8qr66vKqquiGxtrWV4JeXHo3w93R3MHBwX+9p5+mWkJVVdLb42Nn0Y0loqBID0UAXFzMbcFGgjSgYAxMIpJgTcT1F27liWKCuBeWnoePOnRcW8140sK3BDkFDI1qCxsZ7hob1paXZGKsbKyNQIt3Xrl0ze82a2SazZs2aDhsgCKqqa2qqa7s62pBF67bAqncp+bS23mnqVNNva4D71JQT3qyjpaBRRfm/vLS0JOvoVr8Qb28PN3f3te52bmHlZ5OOVQFzU0VFVW3xuWZn54ZiooBEBAZEQJpFwRiRKVNnMBOAQUNdLRTdXgwbtEBpf1oYvmhpYYEtaKysrKgoK2vUt6hMSUktKSsJD48ID2UE1syePWsmBDYwCjpbXVHR0NRSiwBuJ43UdbL+trmptaW1Fh9R31xTXZ6VdRTReaSkhAzRVFNekpWFx1sDvNchdbrTV0Baeo1PUk3xMfKb4vRz54px4QkwE4CAHIoBRCAzhaIA5awYQxzml9qHzon3MSZ13fnTQv8hWjKqZILsstKSzJSUMg3jymxEcWpKaEh4BGxOLrTmu2+JwMxp0wwc0qobijEHdTXX4auNT6FQchOVi9paZFdyloStW7emHc0C8PIqsgXxSdi62TsgwM/b09Pd2z8sLemcS3oNBxouVFxRLCSAfmgLfEhfXYkRQBRMmWoxj9q64oqGtpZizKL4yEaEQcuLedr3W0h/dyoEFZiOUlIO39IwvJ1debsxNYUSUWiEvztjwPDPmjZ9ut2hs7XNXZ1d7a2tzXXtrW0dqFwYE9EkNDfXN6HhqIb7Z6WBwOatCUeySvGo/OiRtKNbEzZvTth6aNNGbw9PN29v36CjZ6uKq2oB+hjDf+5cRUVx8YgPIYyJgEDAKKgjjJ0DEzPSi2EBShO11IPdD0r609nwPj6ezk4QZJcCMxEwvhUWGorDI9C/t7enO1x2zWyGn4LANeBoU3Nda3NHe3MztULopFqh/2ZAr2lubkG3eba8iBzIb906vyNZxOZo1tFNGzdv3nwI100bvdat8w445BCcXoycfK62+EPJ5iwQOIqAiMgYpamG8+ZhOACB4oY7tWCQ2NByu+VOy31ni4cNjbRz0i5Igf6Tk5NBYJs/SVhKOPAj43m62dmazPp2JhfFbt5hVSgAbXXFSUnFLW3tzXD/5hqWMbnb8vKzIJCwFY7uffRo0dmzWWlHj27ctHkTwd+0ycvLa+OhQ2lpKFpJxefeIz82csDHgDHFgIBKmcgYmamGzIfSiysCKxpcEu80pDfQjk/jw3mG9263wp9aKgRhBP9IcgkIePuHhof4R0T4efsBvqvrGlc7EwrjWbMMjNZ5BAWnVrQVB6EyByYdQ4qkgsaDJyEDnC1KSAjw9vbeevRo2tG0hLRNG6F5Qk/4vTYdSjtaVHT2WDCS0DEh6vR0dszXYhfKQqrSYzgCAhk01/PJAscqmhprEQkNd9ppcbrxvgViAE1iY2O2IDklGX6Tckuft4C/f6i/t5838EPc7IxmAf/MWSZ2HkAeFOyE4uyE+/SG5voaMECrV0PtHi5VWWmwQELCZr/NCIO0tEMJm8hz7MEC+InIobR0YpB0rIZlfkKPIT894xiDz7IoEVASF4CAKKsEPIFijHO1mD/u3AbssrLKexb6LxpxWF+ZLUhhknxY2zgEuP1RhkNBwpvgr3FzczUymk2RYGTn4eHh4GFksGTJUgcnJx+f9BpEcyuNCwgCxuHsUbRmFLEBYADPh/Cus5HdbDwUhPwEAsHHqrnSxWALZQuHHx6kJCpgQQwLgIAzcyGUa4zix2pvt9SXVZaVMwJso6BUkJKZklmSEr5N39gPoYtG8UhYaICf+xrIYld3d3MDV9fZtiZGDnZLliwxMSJZ4rFkiUNwVXkNkg/zoaYa2lk8m4Uae2hzgJ/f5q3k9ZtI9Ru9HL28VrDjQxQCWUeLqmqqKjj8SQz2lhH8q7gkSh5EFEQEckQgEB5UXFHRhMm1pbGitrKkvKzs3nzt+zRmNDZWCDIhKREBWzWMN4CAt3doREQYel5koNmzwcBuiZudyRpbKshwJRNGAcFtYheEcov+iMpATU1QEfpVxPChhENEYPNmaHyTFyNABlhB6CEIDTIBinpxNgtamuQDA9laSiAbaOBAcqIMP7qhMar6hojhLYnAX11R23KnEQYouVVGFtC+X88TQBJKiQjx36qqvxUE4EShoX6UREFgMXoJVzc3d9c1XD5FOM+meDCxtbMzMfHw9YfBwo4czcpE9J5NOFqUFeyUsHmrXwAssBlxy6wAHxJqH5e0Imar8irWQQO0i4uzs7NLILciQfhVWQSwNDpGVF3fYp7zlsDECkhtAwpZbUtlSWllZdm9edq32W54Y6UgMyU5PCQUFtDf5g8n8sbIgRRKZcB1je0adzd371B/0GE9xWwm5F2uJkYIbOQpd2/m8FmUNYuQeRICUMoSSPleywj6xo0rvAh/wiHENdJrUVHaWRqQyACAb0HnF/AnF1AnKsRPMSAQ1yYCgYnHilHpgT8bmG+VlDECqvXcvlQlgjg5FAS2qepvC/D396MaxhGAO7m5enr7hoWF+XuSd3m6whBEACUaXdIsW3dqDgICfL09PAKyEuAdNKKgl9gc4LXR28vLkSIBrsT5DyKc9u+yipyOVZ3Npu6Tsqa+PDvBgs6rAHx1Hj/XSYxR0h4pA2SB2lo0tyUltCd1z1DudiVRKCMCxCAEBG6Fbd0aChLeXB3z9PSGj4SGpYBBKHJreKi/5xoma39gnZ6bp+c6N3dkJzcPDOpoG9DKJaQd2oxSEMBF8abN5Eec/6MspHERUJRaXsQRQNYRFzc0NjQ0ZKetqKu/x08GUNc2hgG2OKVXUBDUgkU97eCg6b+nL3OfNqg4CxxB9xB6mAgQ0oDNAcwKyKWegI3ZgNCjmfRejyK7Hg3GWnf39X7h20Lga5hvPTy8fUNRCY+Qf0DHhzZuRi0L2Ixb1kJw/k9C1S2LzoNIPVuUzRoHF+d5+qKiMto8fDkpEcGIAQQicrwHwYWyKyqyqfFjBEoqS+5pyNwrZx5UJuDqWPItVf3DoWCwNSwsIMwfdggNDWU3oaEhgL+eifsPnutx6Bd6OBPj85HkiNCtGECPHM0k5yg6izCmCrw5gMtElEzTppsz/IcI/9EsHypkJNnHOAIWFvKiIqLiUlIyUpKiYwSCUQ4kQ4tczs5btmDuAYGKdNXA2upy2gcsK7mtIXWvrJpcqERQSWkoNeWWvP4tBGNYAklaAmwRFhSE7i6ciPj5+SG7ItgpSEJCIlJKy7NoO/fIkZRMjC40xhRlwYGyWBhvRv+/eeumzQnkObBAGiNA+keYBxWVgkM2CCQxAsaG4iIoujz2EQcSkAMZGlMVSEwi+CBgnNhQUQkLeKSU3VYDgUrmQwI8Rw11map+CUMPVR1JSS1CmkP+SkoOS06OQLNUUlldgnKdTBM/CkBZSeatEvxYSWl5ZlFlaQlAZbEY3UwMHJciEcF9ELgJzPUZgawsulIU4CuVaz6dnREA4iIkY957P+GXorO2kKAQwulEoLqqorGinjY2UcgyYYHbFMxllZmC6ooqRHjlbVX9Srgx4GdmZmWWoutNdLbISEzPLs0ur65hp2LA+0rK4HnltL9y6xY4ZGaWlGRmlmLsAnYicCSNVODjkECpFRmI934KAAQ4ZVoIOyUIhSxpyxZmAn0pWspiDITwRaQpA8GBUIZZHa5G+a6uRvdAai/hCJRXUkQIahtvNza2t72QM3yYXUozVEpmUXlTxbHEREPVLVuK6TzaynLuRAAuahj6W0eOcDdH6JYME5HAy9bN1NIh7ycc2uQDBiz70HAABwpOLeJlxATI/vryomNGiWCMuJwqApjOPtuyJf0YCBRX11fD5VtQeisz8YmVIFBKm8og0FDb0nG3o+OtquG79tqGpvLUVIyzzQ3ntliIiWg4J1YQAeZtZZn0AylsU5p2dg9za/zbtm0NCdkagvRPi1UJmw8lbMYtLbqRLVb68PovovyTlRp8FLcIg9TgVN4E82ACfW0ZURFhCIiIy6kDP/zfwiKReRBcqJrqLq71Kf5+IclEoOwIzF9WcktQWXu7vb274bWM9ru2po7W5trm+uaW2pZzgRoiY6ScE4+VV5ZSrJSVVjLCybduCYELd1gQ4n642YpREvoH7M1EgS5pPAM4VxFqAAIgLamoKJMsQOuJfCY1NqY0qiojKS4mJiYlo6SuTSf7kf+gz0O5gAfVl5fRolV1fTIKrF9ExC0NqW0gkgIHFlQ2orFuabgvr/9nc0trKw2arbirSEzUEF+1JR2jOem/jINPyh8BvmH9hvVC8cPDEKgGI30aIWcMSPc+K12IQFZRUBpTfVoCxVgmCGSn8wxYHPAnYEI0AN8YBcA5kAhQGa6qLmfBV9lYhg7BOzzcb5uGFD7bPzyFI1BZ397wUEbjz5auVky6rT09mHFr0xPnGW7ZcqyqvNLHvp5MQPhJ+Qw65IdRgof05LYjzPsxCBxKEEavjz3PgMK3tCgzgc6ngfVT0U4kJSUGMgYWxhwHJnTWJsEn/FuS0IpWlRzJTEmhGAxDLUVZ9dymJunn7hcaEpFaIqinjZb2xocy2rAAZvTmh/YuD5tbmoqLA50xylWW0/4/OqiSCB6+EPt3o2QtY+G3YSuF8iEf85Wb0qjsIqsdSltpvjI4LYkxKEX+OpqWWQL8Jaml1BAFB3MdKXeSKScE34VX/xaEcPaRiPAwFCD/iJQQb+qWPT03qEmud/ejAT5VUNVQXYsJ/TVcqJVOHm966AwCiIUKDKvZVVVlnAsdvuW/jYPPY/92tHy39rvvfgCLDQiEQxtd5I19gllihQWCg+2NVyYlpXIEQCE4FfDBISmY2SBY2FQ7s7aOdaYuhH+LS2IiG5xT/P19PTzsjIxMvMPDQmnNyn29mtQP7tTuHEkVlJZjLG9t/VMGBFox2Ta3wIsg9TW1LAEhBlJCS+icmG0bfli/gcH/9ttvPhCiADOs/cHPL2TrZie1MWLmQZQ6iUBasI+x4crgpFSGv6S0LJUxKC0LDmSBTPt7NNe4OPPi4sLhRwkm+HVJDuYG06dBZs5c4woHCkWvCQLr1xKDsBRBUVF9UxMIyBu+a2muqWpGKqVzG1vYxlx1aSpXwACfnRQA+Bz6r7/+imTy10x4DsyPAjzMJae7BLPumRrU4GDz6YYuwUnpYEDIS4ODM3GbzYRswCgwDi4uPitX+vgEBvoEBSfSzkFxccXK6dMUFBh8zFPUC1OvTwTc3de5e4eFCYrOVjc1Nze/kNd/hwn9mFMtLRXSUhtV37KgpHruxADyHk77AD950oTx48aNG4vruPETJk3mOcAGa39YjxHCfGXQoaOMQdHRQ2lBPsZqhoFbkpKySyl8y5J8kko5Bkk+2ak0GyexqTgYARHk4xMECQ5OSkIFO5ZdFaSgoPClwjThQIguHgzceALrMK0Iss7ScF7/UN7wTwAvdqkl/IBfjdJXWm8QhJ7jlhA/B3/i+HFjCfv48cRi3Mcfjxv/BXEAA1BYv947wGPjoUOOxAA1GBNCkIu+mnFgYHB6dmYKfKfEJ5CCoZQ6OmYFzpPoZINgAh/ki4N0e4RIamrwdAUFyS+n8fAhtmtmu3t7+KnJrF+3bh0GvyDB0ap6QK7pUjV8CNi1zbW1bLGhHj1EeXYpss97/XPwx308FmqfMJ4XHIDDx0RByABTccJmrzTOBOiwgwNXqqkZuwQmHcukDrAseGVSGccgOxXCSKQmBScBvr8vEQgLDk4JTgKxIKfpCpKSCrS8DBIY0m0Xw4m8PbaqyXi6OXp5bQwKFmRV1TS3NjX1aOg/rKmvramqrm+qrad1nirkuVJ2Vh5lflI/4E8ixU+AfMYYjGPCKIz7ghgQBRBAMkJDlEYNXibCIMjFUF7N2WULnIjiuHSlC2eCSnv7kpRUTjCThIUG+fqGov8NCgtLTslOSk/3WDLtS0mKACIwa7YrLbfh6higIeXlOIpAUxNZ4H4NrdYeS0pH61ddXYVSmc36zm0cfqh/8njS/YTPOSEeIxxAYTznRggD9BUBW6mTPopcBEkLdFKT14cJ0ktTU8pKy4Kck8pKiEtSKqIiNROzUUom8EeYTycGyO5HksNSk1LCPIwUvvxSgQviWZjC17m52dktXmy7Tk3ea7kjxCeICNDaTo+G4UNy/+am4JXN1fTLXMeCj5WWsM4H+Jn3Q/2EfiKD/9lnnwnRw4M4CpNGGKC5Sz6a4BOcRSMAMpGLsZS8BRgkBYelhpVnOweWZ4axcgAGNNOWeDiVhPmGqkn6+sMEqakY9pITwkLcjKYRAfKfWbNmL3ZzW77EwMDIxNZVTd6NEdi4UXCUtk+balq1jR82sexDmxUVFVXZgcEMP1UvTv+fjx0/on3A/3ScEP5HH31EkYyjL0YxiDhyNMgpiC1EZAX7rJSX0nd2CfY5RoqvDHSG2qmhKGHrainJR4KCMpNRsBww/4W4GwGlnWeAn5uJARHg1M/hNzJAQTNZrCa/fLnjCuDfKKDNLzqdQN/ifhWlo/rimnq4T3GgSzp/XhjiF/i/njAW8CdC7Z8xEeJnBASCjz6mw49GGKAmY5JzMvehigwfctGXlKc4hluWloWtNPbJpGJABFIy2eb0keTkrf7e/gERniYs8RvYIVwRvO/1v27d8mUmQG+y2MSWEaAFV7LA2bOI2Wb9ea01zUU19RU19TXlx4qTnLdkZwrzD+L36y/GAf6kz5FAGXwSVIKxYz/+gAF5EVU0MkF4RFiQuUFQ2tGEo6nBgRbykhowQXo22vMwH2NnTHIgkMlG64gIum4NQV8e4G/EgtbAwMTW1pYIMPizZtu6ubktW2y72NbE1sTEdbr8ckdactq0SZCGIZXW9zXm3W9qrmqqKa5BABQXOzsnpY7C/82ksRMmTpxEOfRTIf5PCT4nH5FwDL4iBmQChEFEmI+acTBNqUk+zhqSMoiC9GyH1LKSFHvjFHaONPwoJSyC7VBs3RrgF+AX4jZNKAazmP6RPm1pmdZt+fLli0nWuLqum67qTerfGBAgwKBxtgaZSNviHi00FxcjgZ4tTjR2Sc/MPLwthM//X40j/JMmjv+U6f8zHj8YfPQBgXEfj5vMnAj9dUh4eHiQsYJ9cHBqatJK+JCkvnNgUnZQaklyykrjoBK0RJlHaGV2K7S/ldN/iJ8JYQduAwMDPn3OnGUC+AgAhn/NGhyun64a4E0UAkIEGLQRxlUg0EoEjmF6KM1OdzZGhiMDcPi/Hj8e6gcBFr68BQj/Jwz7ewaI5AmTyQRr3THhhEf4OsmrBQanJgchD8mIyc9zSUwqzU45nOJjvBINacoR5jpbA7zd7Fzd17stsbPjUVPYGk3jO4iZs5czgU+R/te5uq6frhHAIsCfIwAGTfrGrTX1TdVJVeXl2cVb9J3TU1MogrkC9vm4z4F+0sSJLAEJ4X8C+egjnsG4L776ggiMQxh8wzGACUJ9pkvCBGhuXCxUxSSNnQODk1IOH04JMjYvIecPwTy9NQTdzRI7IDaaJYTP/H4W3wHZui03MVm2fDHhX8x2jsgCXrBAQGi4IIF25KqqQKCpqqY+OwnT77F0Z/3ApBQQCOEMMHnchEkQhv/zz4TKH4EvVP8XrE5/PB5O9N136FkwZIaiNVVz8QlKCnZx1hAT03Be6RuUfPjw4SBzI19/Pz9vb1oN8Pf2pC0HtiE9Uyiz+F12tKDr1rktoeSznEOPEPAjC3gHBIQfTgYBBEF5OQjcLq+uTk+qLC86tkVfH4o6cjjc3Z1loAlwoEmTRxng88kT/0qABOpHcftoEnOi2SYYmfx9V8pLGrvABj4W+pKiMsZOPkEREaGhvubTHfw82TLfVk93NzonQAh4FAFKPiZ2buvc1i03QfofwQ8CiIGAkIgjKclwoaNna8qLavSN6zF7JaHNSk1yVjNOSoABvO2EEUz4P2M1mPBPnvzpJ5/8lQDFMkXBpyyOYYJpJhtAwGm6GEwAAs6GUqKS+iAQCs/yB4HQ8OTk8IgQd373ZNYsbvsBuGkbBY0n/MXNlfA7ogSYmNguJuwknkQgJDwZThJBBIqqzmbVwwKlZaXBqWWlScHGas7BRw4fDrez+2EtGWAcGWDiZ5/zBpj8+X/D/4hPqCAw9uNJkykKDKa5w4XsjcUknV2CQMBYXlRUzX5lUFj4tnB/h+nmntT0+a3l9kz4fRP0atSw2dqyLTp6tM6R8K/jle+2jm1egMC2iMPADwJwoayz5UXl+hb1pWUpQaUlKcGBGsgc8FQPA3c+AkZ50KdIpJ+M/SsDDj2FxvhPP/2IS0SzFYxC/H3tjaVEDREFIKAqKipvvJLO+dvm72Fg7u1Jp8/5ebq7uru7sz4TQgqmO3wtXY7U6eaIkutITwjd3w8/tU1fdVs44T8cjjqAGKgqrdG2QOsf5IPcEOwsrxEYlJx82IgjMIl5EAiQC72vAB8Q+OSTj8dNmjQeTwt9CAwUFDw9PRygeHlncx8fe2MNUREKgtAIfK6vublvSEgAhmh2FgiJp/d7CfBzcPBiVJYvX7bEZMly3ncY55AAEEAqIwbhgqzSUiSh8noNYxDwCSrNDAs0ltIHgcOh0wzWw4O+mUA5lBlgIp9D/ysJ4Xjst2UbvhvPCIzlMukP0yTNPTycjNVEJY3tfXycjFXFRKRwhChGl2Fu7k85lEgAuR99BQQw6AEBm7cGbHbw8PMG4nXUgE43XwrsqNOcBPgfNlYtoSJOMYAkVF5VVVmvalhZmrkyuORIUKCGpLEPCHgomLAQoCLGDPC50ABwo0mTxn5I4PNbt/7vi6+JwPixH3/OfMhIbDoR0BAV1WcENMRFxA3NnXzDkomAfVg4mo3wrSEBECTTAIafKDAG4MX8fd1SczUp86Ue3n6sWBPp5COVxqplbIP+8GEBPIgtn2gbVpYkOSWVBAe5qBGBsGQjhSVrhUXgAwJIoz+U3fru0/cMQOCrW7dmTvthHBH4lErBt9+tMRGTd+AIaHAEJEXE9UEgFPknzN4Jo1cy9RBMIiLYzhSUbAcT+G7eHBFKD2CYJdPFxsibe3hTyYtIpj2V7MxKQ9XKTO4MA0FpeXllVSUsYFx2JMg+NSUo0Fle0sIFU52agh0IfE1J9CuegLCL+JbU/c17J8LRpPU/oG6P/5gRGEcEvrMTk+QIiKiZO1EMSImIayCK/UNhASf7MMAP4Wox8IMAyWbuBgTCI+jscASDubzYdAffgJAQavlS0MRmp5YZqpZlcudIEIFytA/18vpHUgOdE8KQLqRQenxDfeUl7ciDJiEE/kLg8w0bbk37csOnowlM+GYy2miOwFiuEthJipk7OBhriInIGzs5OREBUQ1EsW9oSESyk31oeAhqNYTmN+ZD3gz/xk0BAVD1YaoSeNrXx3w6fiQiOSzlcHJESlFqdnZqpb58ZUrKLfIhQSkxKC+pVDUsSXFxCoMHWYDAyiB/H0kFd47Af1ng8x++24BR+XPOBFxK/WTy5K+/Q8mg1ZaxaKq/+XY2CBjZLTUCARljeyd7noC9h3+4f0iEkwO1n34cAdaNMs1zBgjdlhwGeEdQjA6H+TqZBwE/7UlA/9mp2UWZZYYaXAyAQGY5GCQkEIGwlU7BQUErjSVBwNd3JQh89/cEPvtu8tc/fPfDhwTGfz1p/Mf/BxkhYEIElhjokwXsRywAApAQBwd/2vD081uPhoInwAmdMoNiTfDYuEa7jclHaDs4s6g8KKg0OzuTXIgMAE6CzNLKsoSEBNrkC3ICAR8hASci8O0HBDAIcDHw9TdUa/l+gpexmGb+jwmSKRWCWTwBNRCAK42yAG17ejgQdr/17rjZwFwoBNNAgNG0zd7oYkPCD0f4sw1gmCE55Qg7SMmk9ZciXInArVuskgmOlGUGbI4IyFTVLwtysvdlFpAydgIBsQ8JgAEjQItZX0z66qtvvxIWZJ7AWB4/CLBKNnOWpOQSjgCCeKm9sRqCWB8EvFF93e3c4EIb1q91p1+CiGADJdU1Tzd/5lYwgXdoBEVpCkoqbcPRCdGpqSlF2aklR0r05ckCh6mVSEHRCPD28lPV3+rh5OQf5LvSGDHg5OvhJCbpyhP4iifAraWMH/9//8e1DR9aYOw4Dv+E8R9/zAjMlPzSzs7OSE0MLZATSjIsIKWPt/ZD2V3v5hlC+En8MD5vDQjZBgsAvT/zILBDoSOvJxLkQamZIMC8yjf0lqFqSXIy26cTBHhjIPJe5y2v9sMaWxN3TxBAA+zk4eEjKWlHBCaPH7EAGEyYwKv547F/oTCawDiegMIaOztzNTGx6SDAYkDG2NzezZ0RcKdNf8K/3h9ZNNTf3wTjQwidGgB7QP8gEJp8pMQnLDMVyf8IgWe3R46Eht3Sl6dta/Qk/oJ1Xih+XkRgretyEzSBS83lqev18JUUe0/gq8ncPMPhF6ObcX/FP3bcOC6GuZnm29kzJaettVsCApLm9h4e5tPhQvLG5kvd3NfSOZ10ysgPtJ7tTsMzXMYuJByqD6fyFhEeEupL+5HkQtD8ETJBMi3g0SmKyeEgcAspCrxDBOx8TnQdILBm+RLXNbNnGahJTl/p4+GhIGbECNA4w5lgIkdAbISAkMLYT8ZOGlmyRiFDK/HNzNnTvrRzX7MELiRvb04ENCRF1QzMHVjn9sNa9x/o3FrYIoROZ8A1gnJPRDLpPzwkUEp8fqg/inUKOX5yWHKQb1gKaCTjMGwrI0AnDoSHCtDjkQWIgOtio8VozGcqSKo5wYcMxKZRGp38+bgvvviCM8HEEQ/6v3Hjxn76zecj+seMQATYgjUNBGSBadPWrrEzN0Ahxds5metrSIpNNzK3YwRGtjcpXP25c0roNhzowyNCI+aIipsG+oWx3gH4Ib5hoENnoyBgDoMALcaEwwLUpcIARGDxYgMTVwTCNEkFcwdf9yWSX84mCyCKv/gC7eh7E/AG+Gzi5K/Gkw0+nfjNRPIhJFhab0cIsBiYtuYHVzvz6ZKSiAAPe7KApAGcydvbc/0GVsUo37CzSfy9vVEb/FjyoSdC/ReZWVlu8QMXtmjk4OBr5Ovru9nXN3RrGBznFk8ALxSs42aIdfLTQcDIZC0R+PJLAzsPV1eFL2ejF5o8eRxjwAhM/GICozCercp9Mnbi17Td9M3k8Tx+WnMZTwPNN98iiOEgREDNyQEEjKarScqbmzugDIT4OxgsgcKBnzutx9Pfm1U3ciJcQv3CtC1tVoWx830iSPvwBw8vWs318vLw3QwCqrcS6LfRiADNa2tcyQK2i00QxbNnTftSchoOXI2+nDWbNpQmfDzhPYMJ3Ko6vzb3ydhP8Wgswefxf/7ZuI8mcgTWwMXtjBQkjRw4AvKSaub2OAzwUFMw9yVNEwN/mmg8GQHmSWiRvLcZSq8ODiN6ESGhYWGb6dRTxxHx8orQV80kt9q8OQAElrsuxvzJLGAyyxYE8JnTZs5es3jNtGmzaTdv4icoXV98xRGYSKmUx88NN0D/KcPP4H8u9CD002vXui4xUlAg0A4gICU5nQh4G0iqefiH8CdTeXqsNDa28AkL3+BHW5ChxGiDs/QiX0/UazxBU8JGLwabhB04btLXB/xDYWEbNwqW0ym6IKBGBGwZAZhAYebMxbazZ+GOtiPHf/LeBJ9/sDo3QoOHzwzwOYefTt9HIVYwcIAFHMxBQAoh4OA9XWx6gLevgwPTv6eTvrioqLiUkqFz0LYN62klZv16H2nTLe7e7u7+5F1ujl6OS5fz+HnZqK96aPOh4OBgHx/B4uWugM8s4OpKi1+2JrMMFL6cRkuqttOmzfzma6j+E4qCL/i1Lb6r+2w0eg4/9P/5hBEDgIGr3ZJp0xw83DwcHMwN1KTUzDEbGoiqIafKK5j7+wdA//qiohJMxCVULQJTtvn5HU5V19xLmQrp3RP5xYvGeqZ9L96DiEAC4Q/ycQIBtl63TlVtHUxBBGbPQhhPmznT1hbxPJPtCH82yoneb3GM4vAZww9uE7gI4Pb7KASmGXm4e6xzWIp0Kg8PWuogJunjpCaq5kCnqHp6GgO+uKg4MZDGRd0iMENd2nK1B3feJGV44If+PVgMOzmtIAZOG/U1DgUdCkoL2ujIE1jjqqa2jtavbQk2bTGwRUnXWTPJBF9NGjtWyGCSkAFHgZaqefTAjxBHFWZrEt+tYTFsMM3Nzd3DzQFZVB4hbO+lIGLuoCai5uHt4Obt6eZM+MXBAAL8irLS0ppaOparPOlMVSRHOv2U1nWXMd07qak50Z3PJhDYRNvJQY4CtmjNYsCVHTICRuRDM2fNthUS+PyTcePhRNDwxPcMRjjwjwj/2HGTvuIMQPjdTAyoboGAubkaGcDBXlTeyUBEfqWTgsISb1cfwGbQRUU5BrKyyoqKmlarKTFRcl/ntW75MshSulnhNH06EYA1DDU2eW0EfliAYhgWWKc2nSywnCNgYqCgQCuTs2fOYmE8adKEjxgDTFyfT5r42cRRJD7nomIiKxLjPhY6EK1PwwBLaM3HjYWAmhGq2HRRI3sxEXN7SUkHLzdveRhAVkJCWVeUGBABRWVFTWXZRUHcOpDbOloX4ggsXboMU9GKFY5OHl4bDVU3Om7cFITsKoDe2XqYhrG3o+MKejERMJqmYDBLuMRNJpg0/qOxxGD8uPETJwsTKpBPZMLd4bsffwEH+paL4LVr3UxMyJMRAvAgNYoAbwVJJ3MRBQcFMad1bn6GohKi4joqOlaKwI8olpBV1pRVVNSV1cqA6tm61jKGn5cV9itWIKU5OSIGKJR9vYgALeR5eQXoGyNKVixd9j29comRkcI07pT7WYwAMfiEMUBCnTR5spCDUCg4CD9Gh6+/+frb2ZwD2ZH/gIDjUnsywPf2Sz0kFbwMxIwcJKd7ubk7k/+ISmhqSiMTKStSGIsraikra0qrr/JYB19ZztT/nsL3K1YQA0Zgo48P22QSkPa9vNYFaOijXKxYuuJ7TqAxgyXLTDgTfMXZ4ONx4//vC5ZOJ0/mOIwW8h+G/1t40Bq2E+Tmyc4kRxnjDGC/dCmQG0guXfKlkZtboBRLQOKifADAAKLi0ro6ysqyCyx8ljMCbq7LR5tgKWzgQHlIXxvYHalAYx4Afm+vzar6mxDxK0YImE+fbr7se3gTbTx8xWww4eOPKRdxJW0Sx4G3xSQKj4+/+IoFMC03z2a/ecByoYejg/10BUTA90uXLVUw8jJXcFw6bYmrr5KEtLSIiLgy1C9N/iMhrSMtLWelqylhtWhOIAgs90L5nm7uuJxzC+ZELI2CgAb73QpyIVSLjT6+Gw+p6h/y8nJaYf+9+YgNptPdEhMTFsgUyV8IGQhJMJn4BYvuj8fz+IkA/aqHnR1bZXZ0XPo9GjkDFLGlyxynGXk5GpFy12mLS0toiktI64ojB6nIkgV0zXQszXRkdc4vmLNquePylapScnKy0qr2nP9QKK+Ailc4cgQ2esEIXgKvjZs2BgX5EAEfLy8ygIICATcCA4Pvv7fnGXBnOMGNGIUJEzgerLnjkhON/oR/5rezZiOVLZ+m4LgEFWj58qVLyR8xCJAaly9BRgen5a7G4tLi4jpmemayEuIiotK6EtLKKoqaulqaioo/7o6CBZatVFKZv9LHZb6essUyQrSMIoAYgIChBrmQ10ZHR4EX8AcHBYMAcXJc8b29gsKK72GJ71d8b2DOmcCELwc8hXET/iI8fODnNoemmdgugRBgePD35vTbpISf22yk4FjszLKOhLKOtKissoSEip60oqiEjoqssop0ZNzuBfN9ljlaqCQuNzd3Wu44X3PeshECjIOjsT6C2IuaPBCgU3SCgikGqGllQbCCxfuK75G5v1+2ZJmtLcumX3NWmMDOcRKCpxM+2DLLV19z+L+eNXum7TJa1Ofy95IlcGQjorOcF1c3Wxf0DVC8sgRFrxnZQVlCVELFTFlHwjRvZ5zlKnjZHFNHCwlxpfkmy0x1V3xAAC6k6uXktJER2LjRl0ryIQ0iwDOw515oT7H8/fdLlyw2saUdODpTjtnhiwkjZwqNn8ChB/yvZ/K7o7NtbfmYY3kQBAx4c/Cy2EMJIYvso6gizqqvCsJBRVbRzFJHWjkncs+CvSuBdr6Z8yIrMy0dZxMLlZUm3/PYuSDWkPdyQh71WrZMwEIgaNMhbcONTsTAEcVuhROJPUUAEVhqYmJri8gcRYF1RRTIX3HyNad+Qo+ZwoRDb7KYtTFGBgYmeMaWui7qVpbbLtcWlxXXlJWQNpWVEBWR0JVGPpK1MrNcqKspvTNy58JFgcC/zGmRjqi42U7LecsMVVxMyC84AijHXhoyXlSVIbAAedDGTSyNssh2clppbrCSz6f2RGDJEnzu7FlsH/Sbr4UcRoRHz2mf+iciAJWDAKqQCeG3ZbvsJGh3Z+mLKyIC4Dia4ooowXo66IDQQqAmS1vnxUQu2It8ibdwMVMWlzaNdpmnaclcaBlj4MQTYPCZBcgAPhu1mQuReJH2KaF+b09XuPHypdTmsS3QmbwZPhAhfPrVJsTLrPcORPjpDBnCL7zOQgKCyiXEkX8kdBVlNa1UUAsU9WSlNaV1z1vaRK1eCg0g+5us1sFov9DS1Holp00i4LACruGoIeO4wokjsGkT4hlVWVufh89+9RHfdLK3JxLEG1Co5eM2cWcyDhwLuuf3pUn5TNG2Jqx2mlALQA7E4+dMgJvZ9lSBJfgpRtbMzEpTWVFcQtESUSD9o41lVOwWl1Xz58yxmL9XT9rSZsHq+c72348QcEInYW/vqCGPdGrPW2DjRuoqWBpl4LnZk4tjZjmmTHStvBFmfbCjznkOi1wO5bLFy0aFsInJEtsPZLajuoQ0a/9Z9yktgRFA2VJFSW+hirL4wp2WC6Pyo3Za6irDQtLKertXfT9aWAaCEbwYge8ZAfqtR0JOWYib22hypsaOczL8lJABRmeOAyMxixd2lgCDv5gjwMsSE64NE35DSNBQAm0bnEicNdASyohfWdOF1gu1NCVMc6x3LoyPtlkwQ11eXl0dr9NbzYcib4QV3FiJNMoI4BmBI+842qyQsZMZhSsYXJQs4yKS8jdjsJhlpFFiO+IgTLhMyZmAEVi82PY9iVkWBFlUVBZ3Eqhc4hKairL4UpFTkVY5b7PdKnrBDG0ZMfplUDF5bS0JReb/9kICy/hEygiwzxCwzIP8o6pPynf8UEY1gsvdYAOQWDxKbN8fsvS+fDQFemLZ4g+UD/z2EoqK0tC9orSymZmZMrWguphiUAoUpXNiLCMj56ipSoqIMAJiYvJ60rI2LuQ6BJ6jQGpxBAEel+B7Jxc6VTxD3TBx5Fdjtwj/nLSzs/NKe3tzcyNzXCka+V/L5WWagQGSvAH97Y/puDMyQuW2x9hENytX4uLigjs8phPr50AMLWSklWWRRHWslGVlNXWt9BR1LXVAQEVRWdwqx9ImPkpfXlJEICY2RkRMSlJETHKqtHKks8W8ec70l65H/sx1orYSQzfPwkKgRn9k23DOHCV1C+5gLn3SDIjhVG1tDQ0NNYgCky//t0hKSkrJj4iqKv1tb9xyv1gyRWvK1CnqU1UkFGUlFJW1rDTFx6CTVja1MtNRVJTV0VQW18mZa7kv3tBQVWwMCAhEpORFRMBCV8J0+4ypJPRnxqfqM2SGcjIWc0glllYCfX1t+gvi+nJy+hofiCr7eO5e7a8sJMW4NXahiPFCz0sSE/a3yknk5JSYqKgoKalPkdKUVpSQVrTGECYiKg7vQSRI6ynqaEoo7o60tI6ZpyavKsn/QrTIGIGIpJi8lqKVla7uFHUmpAvQmCEnA/Rz5861nCuYM3/+/NW4KE3F7QJcFsxfMGf+HF7YL5pqqDEzCCmMiFD1/EO8QENfm/FWlQNwGTkOv4rWFN2pU3V1puiZSsFd5NC96amwhSBZM9hDVtNSWUdOYuf2nZE2C9TkpaAE4W9kiSEaJPVkTa3nmpmZmgKw5YIFCxZFx8ac1JHLjT2xP3b1okWCqKhYkhNKU/eujordtz8+Pjf+4MF9TGJjcYmyWbRg0SLh31hfNfIbzNzv7tBfW+f+rDqulpaWViTWCzkR3jOxstouo6Upq6KiqGOlZKqI7Cmta4k7aVMrFRVxq53bbRZEWWggAkSUxATCPwuAUFBV1rE+fuH8+TMFuXHAtH///n0xeVogsO/g/oLzJwXRubkHC47vK5CbemF//P6Dx4/HH9x/8ODBXDx9EC/Zvz82Nnr16tWLFswfJRZCmccRIMMtsOLAWy/cvn3Hju3btxPq7Ta4s6bnLc2s5OR0VOQ0rSwtdeT0rBHEett15TDBL9TVEdfajRp2wsJwjqqoyBgxVTiQgE9EYlKamlbRFy+fP33y5OmTBScLjp/YH5MzRSln14G8vOMHcgU7DubnFxbEn5fVuZJfeLqg4Pjx4wcOxu2JiYnZFR0dvWNHZFR0dBQJWKxexZBCLLk74cNFi2xsduC10dE7d0ZHR24n/ELhbGFtZTNFWkcW6V5TRVxcRdMUTY4VPEcZZtCUlSX8Nqv1VckAiGFJhl5KVV1eRkpeRdNq4YVLl86cPnnm9Pnz5y/h8KrZlPN5+T/ickAQXXAaX/kX5HQv5Bfkxx8/ePDAgbgDBw6Awp5dkfhkkkVMVr8X9pghZ2JDDGxG+QwP3XpErBZYSuspKyvLqZjRLCON3lNHU0tCVkJru46KxMLtO60XRBkihYrRL7aOUZdHPqOEICUpJqmpY2V96eKVixcvXoAnnTxZUJB/3nTKSQCNyz0YLTheUHDm4sUz1+T0rl++cuXyZfA7mZd7MI6ZYFfMPtxH8/pnuAGa0/oC+AIveGDNKOzgnGf7dpuFo6jgG9ZWC6X1VDS1FOWUTE2lUYFphNdBA6q1U1dHwmz79si5BZaG8+doiDICUxdKiYiwP08iIiqppGO94MKFKwT/9Jkz58+cPl1wxVTrSn4ugjUmRlBw5sxpPHtFyfTamTOFhbieLgDL44iBfbyAQnRUDBfs4GJjw1wqyibKZkfUe4mGr8VwsgsCTyIycKvIyMgd1tvlVPR0dJS05OTkLM0UEcAIARVdHbOFmlrSOrsXxljuy0H1mSOPEGCoxzD0VAlkVHStFwAzJ5euXAKPa2Za106fPonIPi3Ih0Xg/JdUTK+cAfoLIAhGIAI5f54eFBYcj4fsZwRiKQ3Es8d0RUrYz264x/HHSXJzDzDJydmzZ09OzoHcA9GRplC4jpaOErIOWjczHRUlFSTThZZISoo5C3daR52OtNTXlocHIY1KivHw4UFicDqrBRfy4fpwEMbh0sUbc7Wun6ewLjggiMktOIMQua5l9tvVa5DrP//88zVcrl2/jvtr1+jhVQi86/LlixfIRmSoQibgnh8fj9ihy4nj+QWFhedhabgq3ZwsyIOAUYzNTiU5XT09TRVNWTkljDBmLFgQEyoqWhILMUQuuJofs4B+KRdlEDYQE+O0L6+hKqmuaG0ZdfUqAfkF15+A5eJ1U/Xrly7i8+OjBNY2O2KQXS9MMT2z7yA0zCv6vUDBJ5h+oWiUhRj4StQOGxth+MKRyKts2DMId4oElkS3UwhzqRUpdIq4rq6Wno4KEGvpKMvKKarQoY6OrrTp7shIqxMXL8Qt0pASk5dn0HkCZA55WeVIy/wTTAqY1vJP7Duuq3KcwEShkFlHsYp1YqrpiSh4eOwor1404u5RLJfaUAhbWs5FXTQzozLOwLEnUNXnzGWHdGUvGC2mllHqEso6mnAYFTiSjpaiIho4HT0tHVnNHJvdC2KvFF6Li9SXVFWVFxOVUhdjDGAL3MtIm9ksKCQ/jYH75hechEfH5Okq5e5DWYu1AQFKgQCuPuPEB4pnDBZxGYdA8b3FDCamEO5oht5UTvT0+Of/KnoQU9NFC+aii1NRUVbUgWgqa2pqacKpVGRzInctWnSp8Mq1goVmyPrUSFEgwJm0tcVEJWWkdawt9xVC/YgtfFGIHdi1R0tpzw6UqahoGwFXh1ZHqevtsGYJHY6w4EMZ6YxmvBe+P6TeSps/4totdWo7IbghWmiCSJAJrRfqYXDR0VHR1CQKOkykF+6MjlxwufDi5WvnI820qQ0UZZ5DEawvLyYjpwMjXwD+/bE7bHawjLYDhVJHCTV2B3mygOATB/WpTNvMJ8gLRnRODZ0h99dDuF+7Zq2qBrWofOfMdXp8/6qqymhQA6qopMwJMJtGWVpv32mpiVYa+lch/Hq6utJmu212Lii4Unjx0qXzcQt1psiAgSTLQ9RKS0kpmlpZmx4g/4+NtbFmoY9As1qoJceqq7X1AgFXTBesVp+6esGiRX9RPQnandEUPuxKCT8zO2uh2RigiuYfoqWlOVqUrSytdu7cnbNQF0WAjKClp2sqoZVnE7Ng78+FhciNV/L2LNRRl5EEB2rJ6SqjYrnQZm4kOdCJ/dE7FlmzwgjF75qitIPLIQsE8zmgq9SnrOaMYUVW4OxgOZ+GKIacb6j/2lHzXbWCPP27IuB/PwKg7GpRvJK7AL+y5sK5VpE5B3J+3GmGYV0WJlAWl82LjF4w/9qFi1evXrpy+VJODjSLFgJGkMJFRsV0IfBHXSkEg9ioHVE21qxZtF5oHa2rFcVc3WoREWD/XUhpCrrmHTZIg+gera0ptZgyX2dOI5wI3rP471mMG2LYf16SFoosiSITnejd1oticg6gtC001ZQWFxVV+TFu16I5l69cQpW5gl7nUtzu7WYqimBPGtDSs4LC58T+dLnwxP790UjO1pTe4NtWVoumqi9i3a/lfMF8y/msp5TTYjaxtoLiKUWSAZAeudjlHYjmS17pku+Fm8HIhaSE/zcKNpBjqIUxoKKsZWoVf+F45MLtu3fvhivtXmhplZN/PHrOiWsXr1y9Wph/PB+BsBuQLc1MzcwsmbtvX7Cg4OfLl+FA0YBmxeCzsJyrpTR3jpkZDkCAb4lBgOvQWFan3I0MyGVJ7q8lqI6CL9S70PvJ9d9Pw2yEpCqrMioIdM2sbE5cvnp69/btu3P27N6Zc9Im8vzpRatvQP0XY5FRomLyL1zJW8imIWK4E/4Tc+2nn36CAyHlLLLk1E/XuZZTlEj9VlZzVwv2ct3lIiWtRdaIamsoAKlbV3eqMMHP4ChQAtL4MBIYXLg+eb/MCHY5OXIbaenRbkS2IAbR+y9cuXIyLjJy586cnJw4dAJoUy7nR1NO325tbbP/0pWT0TQAwb3j8s5f+/nq5QuFJ2KjgQq1xJSBJw5WRIB8aO4qwaq5CFiQUdHiBydWeSCMwfuEj9ypza8wCBMmwywjwyueAkD6Q+cnHrLCY0wAeuCw5+TV69dORlpbR8ZZR52/dvViQSzmJmsrM1OUC1OrmAvXrp7/8WRu/NUbN3++XJifG0Pf09PTwXf1TM2Yc5jqmanIsTRjNTdDkMFVfyslFcQuETDjGgVG1YxVXM4SVJve1yvGQIkpnBcZOQ6oHHk+dToqLPso8nHMgkFTR9fM0mZfwYUr538sOH3+2rWLBfuRXCxNdcnLkHnp+4tsIqN37dkfEx1ps5AUijYW4PVYWTfj/ENPTm4uDflz52QIzs1lM4m1igrBt0SQmPL9wRSGV1hgRwnl+alaWly1ooKlSBclZSUh7BHcnPMoC8OZ74DMLK2so3JPnj5TEBdtQ7oHIgKoRyWbCVO3KQ+Za7wsOX2aMRJmiop4irJ9naCNGoW5cxbAq/gQ5xsFbc6DeP0zRqMbBk5wr6kuLFlodBRHu7/syN17K9DrUIT1THlnYHi5ckGa1uEZCGm876hYR8JoEQFZFWQqkm7BC77TmSJnOoO9iosArlH7QHSnaHEwWYbRVOFE/cNko8J3D4q8KP+/yqifptKnySHXed8vsccETOhHuFPS4dLRgheC4fkMqekUOdK1zlQerC41YTpa7x0FmV1OUYl0rjOFq66aypRw5IQ+oqioKPtf+Yd7bnRFe49ck7MGV6iVFUcTV9bU0gFgLRUt0hD1h+/dAMcz9JT05pgShVXDgncZ1tT1x9ooWUWxAYWfVNBEUwDPmcP1dmZE03TRhfOL5syALzFarGVgAcy5C7plfBYJmGsyF9PR4X1Nh3dvLd5GioojlKjqThEamfxJV28GubVwyWMB18zPIDBcKzxnhhwrZ3MtM94J3tUtjI6Jyys4r2mak3eaJp6TZwoOYq7NzT+OuRYDPobPM6dP5ufG7bA0nbEo/8K+HVYLaJ3EOnLn7j17DuzZyQSJkZaG+LUgSuULuTU6WhjaLlyg4NaImFCxt9puvRDq2xFzANPzgX0xMfvi0OTT4MS0Zrlg0erVbJ6KjcYsuG/fwYNx+MDoHFO54/n798VELap7JxjuXrR9Byjk6GnlHT+N1MDNs+fP0AJMXl5+Ps0QNPMW5J+8cCbKasGimD15OXviculbB9jq187o3bv3YITPEc7xRGvPbuoZdvALWww91a/dbM7PyfkRcvLkj3k/0gNeB7t24bvskoO3yz1wkGYugo6xdt/B/bSsSDNtTFScktzx2H0x0TtW9w0L/vPniRzM9acvWSrnnb9w8dKFM+cLacq/hA4XcpFWxArApaDgeP5xJPCTeCO8W3z8CVrPOBG/f19cTDQNGjRqkAlohU4oZJmd0QQ7bjcmF8rve2jZbA8JWNPXiOyOoUdxcXH8wswuvC8Tmmhj4uJPQI9ssomNltYriI0/uD9m75//Efx7+FQOrSlcjFa2uXbx8iUwOHO6oPAkpk9oveAkrSPhgN3nx0MpBw8ejI+PZzfxx8GCW47MJ2Pl5+bSx+8C7uhdO/dAo7tJs7jZk0cqz6MFlz204JKXl5uXlwebka3IJGSwXbvwY9GR0dH4wZi4A7kHOcmNJxeA+qAuNtsXzpVYlE+rODGn6J+IDHcXXigsPF14Scv0Sn5B/P79sWwBIJ+tANA6CicXzly4WFiYH88MEB8Pfz0Yn08LRsfzic/+OHwUm1oBMi5uT0z0rpiY6J3MCOQVu4kN8y4c0nO7yV/Y4hEkLzeHkcId3ieXQHOrIGwVCpCFQqs3+y9OkcvffxxqjWX/BeU/r0/EkTovW6oUFMbTEgWjSesA+2P3E6H97K1Gr1fE0vJKFJmXNH4wLo6WInfFxTH77yQTwKHYaik5/8KFkZEstiPJo3bRCvAutNRM9sTAaw4Q7njSNn0OiMfExpL786s63ErPfuHSyplCFbMz+48f3x9/6vV/2P9iOhUFpvH5+1SsTsR+CJSwRtEKRUxUTCy/0Bj9wbdjYmOIBFE4yNucjklGVhqjd8bFADMFBUV8ZDSLWOZe5Oi78NOkePLNg/H79/OQ95/AJT+f1oE418ez7CP3W8rxqz+nuP/FNPx4NQO6X0+FFqmiON68GeLBrABplOT8mfNsRY4LXvYKMjS/5MjMzZYaiWMsqMVGE92Yke+T68XnHtx/EP4XaQMLRUbGEPgD8J28k0h9tHrIrYBeonU3BmHv3r2xe9/L6tWrY2kvhhaaVz/m/5nU8KnzlzEV/bxPy+b61Z9+HiXXr1+/QfIbJzd//YUt77Flvl9v/HaT5Nfr3NrjVVp6BDuYuODMlWvXfr52/dr169dovRIzC5/SLp5Bjj5z5syFC2eQMAAV36ZPuf4rJzdwuXGTe99ff/0F8hO+OMERyc0FcvG/XsWkUHhK+P/Ihh/9/Nvvf/zx+x9zp9z4g8nvQvnjH+X33+j7N39/L7/9/ttv/E/xT/z2+03izd5H+A16gunkxs3fb96k+19uMNhMfiXgDP/vfy83b16Xm/r7rzd//fnaxUcj/1Dtz58wusEE+UoL/vh15Ic/BMzZgH0KXvDB+0NVMAMpkrMbrRDj6xcY6eaNm6TVm/xP0d2vDCTJL9ztLwz+Tf6tb47A5+3wC/sB9lr88C9/mInH/3b91xu//PzTqH8q+Pin67/8fP3a79YqhX+wH/8b7O/l99/4z/htRC83fr3+Cwj8cv3X60x+vS5UBOn5N2aqm7/fHC2AdpNjduMm/7bMTX9//7Jfb3LwuQe/0O0f+dJz/mA2++nRqH8qOPyIPPHGjT9M9W7+foO94Qcc+DdHLBBUHuSIAPwvHz5Br8GrbpDaRgzzM/N2euYX/AC3cs9MRZH26/tAA6GbQlWRjv7gXJJ09MvvP8vN+P36r/Rmj4Y/+MeaP12DWX79/dcpU29cpze78StC9lfmM4SbOLH3vcHokeLwsSw+r7LrNRattKHAbhDXI7sKF0kuXy5kt5cpatmbstzAez7Hm2UNxoiRv04xPRIe7BU3bigpXb9JSePK5Q//sebwo8v0vr/8kS+rd+M67PbzVSjpF+ahQu3wvkQfyCuWTz4XL166TNjYHggnly7imUsM+2UOOGG/fPEq8s5VnjBRJLpcFuJA/kzaZaoh7Vzj1UA3l+n+urp0/HVCf7Hw0fBf/jvuqUsskm/YyOr9hoxFoJkHQ9tC37/BmZ2ilN6ZkiDBoXtG4wJ9UdfBWo8LDPgVDu5VtsVyjcu1Fy8WCjsU5N0z9JDxvMyDvcYJ+xzmeYzKz9d+vT5FetH1i/Sqi6eG/+vf+57Ci/GtGzFyU3795TISLpd9WTaGVth3aaGGc4sLXJ2hrhTlMl/YMF24QFcGHmmfMwCzQyEzA3eM+0sXL9BmXSF1iIX042h3uN26kXe6xLRxmb2aGfDGJXXpyBtXoLufr53673/vO/z4MucSv+2XU4q9gaTK8P987adrV9n+K9McVx35Kh0rrMKxrG+JF+4BjciJQiJXgMKG6nYR5NCnk7+h5yV4KOy0a3rmJG0onj5DFZ7fS0L7QG8l5APjFl78OUpFLupnzqSXHw//zb+4fnSZc4nrF5UkzAp/opoM7BcZkv+W/BOFNCR8+CRBPvHeGpAzpwtPouGGnlF+z0PrtFl95gydNnCS7YPSc0xojDpDt2AmfIv3jnb5jKnclMJr9CQePRr+238y3kaoWA9tKqFk89NPF9mPEqb8whNCqEzJaK3JQwAQd3AYAiXctWSSd/x4HjfJoZGCes9fOk8buCcLaBMWnQ+bVNnwx8sF1mlcQtxf4H3wEhdAVyg3XL1ioyRtdvEilHYCTV7d8D/8m/e2E4S4MD7/vI2unHps4WWh6uNPkLZPsvMtMB4znMePnzhx/CD6fzoxhObOvIIf83LYaCWcEHdRp0yjIXVsBw+wc0jYJPNjAU0AMRgb9mD4QkeHFx7MzT8JogB+CVbilUEBVnj5go2utFbUhQJm+A/xf0AADOBuIFkYX3hx0ZQplov2wxo0oJ3Mp0klDu16DL7QoBaSNgvy89hGMJ3ZglErF2hz8nLYbIzBETx2U++PL8iuGGKD1zDAu1kXiqErDi+O2wMWaLIj6XWY62liPQ7TFZClr1y6EGM5RU5rUSFmrVhy0ti20fg/JIA4KCSfoLb2xvU4Sz1dU0vryAPQ2I8YnaDik+fZ6SLn6ZwLNpVDuFt6+OOPNM5zI1YOmyFPnn8vP+KVbIQf+S674X+ce8M8NmtiwDyQCwvn5R2MXGCmq6ViGnflcoEw9Lo/wP8XAshFp348Hk9zbv7xkyfjFprpqqiwBT0zOpfJ0pLbODCba2bJLwFzz1qacVvDbF+EbQxzt3q6OrpTaLFnihYtGOno6k3hFr5pLZSW2fS4NXN6c3ZOizW38wwxM9PT1dJUUtHSs44rpOTEznWI2fv4Q/x/JUD1YD+N54VMLdeunY9baKmnpaisoqWipMJv/uBARUUFR3hOawpbugJALU0VWsCaoqNCr5RjS3n0uzHcL+mJ8yIhLSEtTqt2bEGblsVkVbilL+KnpTeF7eDTm+G9dU2tIgsuFObzp2XERke9z///RODf/0Eo5zGXoPikPJKbA2Pn5cGzaSo/wC3/5OXwDnKSFhfI+NyIuzsnh1sS2r2Ti+XdfEjzy1/sGQgtDeUJhVbR8ul8LKQH5IXc4wfxEZSscnP272NBlwsg+Qf3tg3/59//bwSoszsVuyuOG1Fzc3LZwJvLuTS5aQEhp1OnzpynOfNkQe4BoWfTMgng72IrKQwo7jg6HCe2VBTJp6gYpCC897445KCDBw8Ad/zx/OPxXB6mjXk24++nUwowqe+Li/1v9f89gX8PD3efit2T+yMt9uRSwFEU02knebTgQQsnx2ml68z5i+dRC86cLDjPxeeeXdxO+qgTznbwC3I7Y2jt7sCeHFq7YtqF0Cx8kC0l0fhPs/1Btv7GhmvymtxcAGeLK/v2xJ7qHv4b/H9LgKdANs7NycnNO3CAW2CijEkV6Aw/fSNnn87Py8/LPbBnF62jcKtx2+mIW53jVuqIAkjgsisGmZV52h46KQ+ADxykcnf8QB5b/ENxOUjwubUsfKcgnoxwMC4m9tSjv4X/TwSIQt+pE/vwUXEH9tOCCUpVHp3IlV9w8nj8PooptgRICT6GYdkTF8MvETJP4lasuKrGQ971/vtc8YjbFxMdhzqHIkJ5o+D06Qun6QQ+SoHH2clUUH3Mnl0xe089/gf4/0yAKLzuPnUqNo6FaF4eLfbEsEoTHbUjKooWAKNjQC2X1iCPnwS7vLyckWCgcnBgj3AJFJ7DfYdCKe8k5X6q6AVUyI//iNu4XFpqQZGMpi9aMduFd4/ZGR25I2rvqbbX/wj/fxGghDT8uq/t1KkTsVFR5AuRdLZINDs3Dp+5P596HWp28o+jxQHe3cIkA9AHOOxcIFNYw3Uid6F3IDvkHMhlqecgLBfNlnCjonfQVisrxjvpvE06FSVq795TdX1A/5//AfJ/EeA4DA+/6G47d2rvqdV7Y1cviqLzo+IPHs+Nj8+nDgjRRkliF6yzg05P3M4tUDP/pwVFFg/b6QwZXgNRDCnMFxVFp0PuIHPiZscO7vzUHYtWx8au3ouPO9dG2P83esj/AwWI6OrAfHQoAAAAAElFTkSuQmCC");
      const pBytes = new Uint8Array(pBin.length);
      for (let i = 0; i < pBin.length; i++) pBytes[i] = pBin.charCodeAt(i);
      return new Response(pBytes.buffer, {
        status: 200,
        headers: corsHeaders({ "Content-Type": "image/png", "Cache-Control": "public, max-age=604800" })
      });
    }
    if ((url.pathname === "/icon-192.png" || url.pathname === "/icon-512.png" || url.pathname === "/favicon.ico") && request.method === "GET") {
      const bin = atob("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");
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new Response(bytes, {
        status: 200,
        headers: corsHeaders({ "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" })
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

    // Voice Narration & Deterministic R2 Audio Cache (v67: 100% ElevenLabs `KCQ1wApH6YWfIiTbVTjf` / Custom Family Voice on `eleven_flash_v2`, ZERO Deepgram!)
    if (url.pathname === "/api/free-tts" && request.method === "POST") {
      return handleElevenLabsOrCachedTTS(request, env, ctx);
    }
    if (url.pathname === "/api/tts" && request.method === "POST") {
      return handleElevenLabsOrCachedTTS(request, env, ctx);
    }
    if (url.pathname === "/api/kids/bake-pack-batch" && request.method === "POST") {
      return handleBakePackBatch(request, env, ctx);
    }
    if ((url.pathname === "/api/kids/offline-pack" || url.pathname === "/api/kids/admin/bake-offline-pack") && (request.method === "GET" || request.method === "POST")) {
      return handleOfflinePackManifest(request, env, ctx);
    }
    if ((url.pathname === "/api/clone-voice" || url.pathname === "/api/voice-clone") && request.method === "POST") {
      return handleCloneVoice(request, env, ctx);
    }

    // R2 Media Delivery
    if (url.pathname.startsWith("/api/kids/r2-media/") && (request.method === "GET" || request.method === "HEAD")) {
      return handleR2MediaGet(request, env, ctx);
    }
    if (url.pathname === "/api/kids/seed-core-art-r2" && request.method === "POST") {
      return handleSeedCoreArtR2(request, env);
    }
    if (url.pathname === "/r2-uploader" && request.method === "GET") {
      return handleR2BulkUploaderPage();
    }
    if (url.pathname === "/api/kids/admin/r2-library-status" && request.method === "GET") {
      return handleAdminR2LibraryStatus(request, env);
    }
    if (url.pathname === "/api/kids/admin/r2-upload-item" && request.method === "POST") {
      return handleAdminR2UploadItem(request, env, ctx);
    }

    // Checkpoint 2: Strict Closed-Catalog Orbie Finder
    if (url.pathname === "/api/kids/find-catalog-story" && request.method === "POST") {
      return handleFindCatalogStory(request, env);
    }

    // Step 1 (v42) Pay-Scale Spend Authorization & Crash-Safe Refunds
    if (url.pathname === "/api/kids/authorize-spend" && request.method === "POST") {
      return handleAuthorizeSpend(request, env);
    }
    if (url.pathname === "/api/kids/refund-spend" && request.method === "POST") {
      return handleRefundSpend(request, env);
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
    if (url.pathname === "/api/kids/recover-book-art" && request.method === "POST") {
      return handleRecoverBookArt(request, env);
    }
    if (url.pathname === "/api/kids/update-art-view" && request.method === "POST") {
      return handleUpdateArtView(request, env);
    }
    if (url.pathname === "/api/kids/save-painted-page" && request.method === "POST") {
      return handleSavePaintedPage(request, env);
    }
    if ((url.pathname === "/r" || url.pathname === "/r/" || url.pathname === "/parent-remote" || url.pathname.startsWith("/parent-remote/") || url.pathname.startsWith("/r/")) && request.method === "GET") {
      const tail = url.pathname.startsWith("/parent-remote")
        ? url.pathname.slice("/parent-remote".length).replace(/^\/+|\/+$/g, "")
        : url.pathname.slice(2).replace(/^\/+|\/+$/g, "");
      const segs = tail ? tail.split("/").map((s) => decodeURIComponent(s).trim()).filter(Boolean) : [];
      const forwardUrl = new URL(request.url);
      forwardUrl.pathname = "/api/kids/parent-remote";
      if (segs[segs.length - 1] === "manifest.json") {
        forwardUrl.searchParams.set("manifest", "1");
        if (segs[0] && segs[0] !== "manifest.json") forwardUrl.searchParams.set("pairId", segs[0]);
        if (segs.length >= 3 && segs[1] !== "manifest.json") forwardUrl.searchParams.set("k", segs[1]);
        return handleParentOrbieRemote(new Request(forwardUrl.toString(), request), env);
      }
      if (segs[0]) forwardUrl.searchParams.set("pairId", segs[0]);
      if (segs[1] && !forwardUrl.searchParams.get("k")) forwardUrl.searchParams.set("k", segs[1]);
      forwardUrl.searchParams.set("ui", "1");
      return handleParentOrbieRemote(new Request(forwardUrl.toString(), request), env);
    }
    if (url.pathname === "/api/kids/parent-remote" && (request.method === "GET" || request.method === "POST")) {
      return handleParentOrbieRemote(request, env);
    }
    if (url.pathname.startsWith("/p/") && request.method === "GET") {
      const shortReqId = decodeURIComponent(url.pathname.slice(3)).replace(/\/+$/, "").trim();
      if (shortReqId) {
        const forwardUrl = new URL(request.url);
        forwardUrl.pathname = "/api/kids/parent-unlock-request";
        forwardUrl.searchParams.set("requestId", shortReqId);
        forwardUrl.searchParams.set("mobile", "1");
        return handleParentUnlockRequest(new Request(forwardUrl.toString(), request), env);
      }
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
    if (url.pathname === "/api/kids/story-coauthor-turn" && request.method === "POST") {
      return handleStoryCoauthorTurn(request, env);
    }
    if (url.pathname === "/api/kids/admin/seed-free-vault" && request.method === "POST") {
      return handleAdminSeedFreeVault(request, env);
    }

    // Auth & Shared withYou Account Sync
    if (url.pathname.startsWith("/api/auth/") || url.pathname === "/api/account/sync") {
      return handleAuthRoutes(request, env, url.pathname);
    }

    // Single-Page Redraw Fix (1 free fix per paid book credit), Cloud My-Books Sync & Transparent R2 Cutout Upload
    if (url.pathname === "/api/kids/rename-book-character" && request.method === "POST") {
      return handleRenameBookCharacter(request, env);
    }
    if (url.pathname === "/api/kids/edit-page-characters" && request.method === "POST") {
      return handleEditPageCharactersOnly(request, env, ctx);
    }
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
    if (url.pathname === "/api/classic-book" && request.method === "GET") return handleClassicBookFull(request, env, ctx);
    if ((url.pathname === "/api/storybook-plates" || url.pathname === "/api/withyou-book-plates") && request.method === "GET") return handleStorybookPlates(request, env, ctx);
    if (url.pathname === "/api/kids/create-story" && request.method === "POST") return handleCreateCustomKidsStory(request, env);
    if (url.pathname === "/api/book-art" && request.method === "GET") return handleBookArtProxy(request, env, ctx);
    if (url.pathname === "/api/book-quiz" && request.method === "POST") return handleBookQuiz(request, env);
    if (url.pathname === "/api/kids/check-comprehension" && request.method === "POST") return handleCheckComprehension(request, env);
    if (url.pathname === "/api/kids/free-vault-status" && request.method === "GET") return handleFreeVaultStatus(request, env, url);
    if (url.pathname === "/api/book-eval" && request.method === "POST") return handleBookEval(request, env);
    if (url.pathname === "/api/book-qa" && request.method === "POST") return handleBookQa(request, env);
    if (url.pathname === "/api/pack-eval" && request.method === "POST") return handlePackEval(request, env);
    if (url.pathname === "/api/custom-deck" && (request.method === "GET" || request.method === "POST")) return handleCustomDeck(request, env);
    if (url.pathname === "/api/spelling-custom-word" && request.method === "POST") return handleSpellingCustomWord(request, env);
    if (url.pathname === "/api/kids/generate-illustration" && request.method === "POST") return handleLegacyGenerateIllustration(request, env);

    // Kid-Safe iOS / PWA Speech-to-Text Fallback
    if (url.pathname === "/api/kids/stt" && request.method === "POST") {
      return handleKidsSpeechToText(request, env);
    }

    // v51 Open-Ended Orbie Vector Sketch Tracer
    if (url.pathname === "/api/kids/orbie-sketch-strokes" && request.method === "POST") {
      return handleOrbieSketchStrokes(request, env);
    }

    // Orbie AI Brain
    if ((url.pathname === "/api/kids/orbie-brain" || url.pathname === "/api/orbie-chat") && request.method === "POST") {
      return handleOrbieBrain(request, env);
    }

    // v66b Self-Healing Network-First Service Worker & Manifest served directly by Worker so iPhone Home Screen icons never stick on stale sw.js!
    if (url.pathname === "/assets-vault.js") {
      return new Response("/* kidsDesk inline art vault ready */\n", {
        status: 200,
        headers: {
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "public, max-age=86400"
        }
      });
    }
    if (url.pathname === "/sw.js") {
      const swInline = "// === KIDSDESK v82 FAST OFFLINE BASE DESK + MODULAR \"PACK MY DESK\" SERVICE WORKER ===\nconst CACHE_NAME = \"kidsdesk-pwa-v168-stable\";\nconst BASE_SHELL_ASSETS = [\n  \"/\",\n  \"/index.html\",\n  \"/meet-josh.html\",\n  \"/orbie-calculator.html\",\n  \"/orbie-munch.html\",\n  \"/orbie-crossword.html\",\n  \"/orbie-clock.html\",\n  \"/orbie-map.html\",\n  \"/manifest.json\",\n  \"/icon-192.png\",\n  \"/icon-512.png\",\n  \"/parent-icon-192.png\",\n  \"/parent-icon-512.png\"\n];\n\nself.addEventListener(\"install\", (event) => {\n  event.waitUntil(\n    caches.open(CACHE_NAME).then((cache) =>\n      Promise.allSettled(\n        BASE_SHELL_ASSETS.map((assetUrl) =>\n          fetch(assetUrl, { cache: \"reload\", credentials: \"same-origin\" })\n            .then((res) => (res && res.status === 200 ? cache.put(assetUrl, res) : null))\n            .catch(() => null)\n        )\n      )\n    ).then(() => self.skipWaiting())\n  );\n});\n\nself.addEventListener(\"activate\", (event) => {\n  event.waitUntil(\n    caches.keys()\n      .then((keys) => Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : Promise.resolve()))))\n      .then(() => self.clients.claim())\n  );\n});\n\nself.addEventListener(\"message\", (event) => {\n  const msg = (event && event.data) || {};\n  if (msg.type === \"KD_SKIP_WAITING\") {\n    self.skipWaiting();\n    return;\n  }\n  if (msg.type === \"KD_PURGE_URLS\" && Array.isArray(msg.urls)) {\n    event.waitUntil(\n      caches.open(CACHE_NAME).then((cache) =>\n        Promise.allSettled(\n          msg.urls.map((rawUrl) => {\n            try {\n              const u = new URL(rawUrl, self.location.origin);\n              return Promise.all([\n                cache.delete(rawUrl),\n                u.pathname.startsWith(\"/api/\") ? Promise.resolve(false) : cache.delete(u.pathname, { ignoreSearch: true })\n              ]);\n            } catch (_e) {\n              return cache.delete(rawUrl);\n            }\n          })\n        )\n      )\n    );\n  }\n});\n\nasync function fetchWithTimeout(req, init, timeoutMs) {\n  const ctrl = new AbortController();\n  const tid = setTimeout(() => ctrl.abort(), timeoutMs);\n  try {\n    const res = await fetch(req, Object.assign({}, init || {}, { signal: ctrl.signal }));\n    clearTimeout(tid);\n    return res;\n  } catch (err) {\n    clearTimeout(tid);\n    throw err;\n  }\n}\n\nself.addEventListener(\"fetch\", (event) => {\n  const req = event.request;\n  if (req.method !== \"GET\") return;\n  const u = new URL(req.url);\n  if (u.origin !== self.location.origin) return;\n\n  const isMedia = u.pathname.startsWith(\"/api/kids/r2-media/\") || u.pathname === \"/api/book-art\";\n  if (u.pathname.startsWith(\"/api/\") && !isMedia) return;\n  if (u.pathname === \"/r\" || u.pathname.startsWith(\"/r/\") || u.pathname === \"/parent-remote\" || u.pathname.startsWith(\"/parent-remote/\") || u.pathname.startsWith(\"/p/\")) return;\n\n  const isDeskPath = u.pathname === \"/\" || u.pathname === \"/index.html\" || /^\\/(?:@[^\\/]+|(?:for|d|desk)\\/[^\\/]+)\\/?$/i.test(u.pathname);\n  const isHtmlNav = isDeskPath;\n  const isCatalogOrChunk = u.pathname === \"/catalog.json\" ||\n    u.pathname === \"/books/catalog-index.json\" ||\n    u.pathname.startsWith(\"/books/shelf-\") ||\n    u.pathname.startsWith(\"/packs/\");\n\n  event.respondWith((async () => {\n    const cache = await caches.open(CACHE_NAME);\n    const lookupCached = async () => {\n      if (isHtmlNav) {\n        return (await cache.match(\"/index.html\", { ignoreSearch: true })) ||\n          (await cache.match(\"/\", { ignoreSearch: true }));\n      }\n      const exactHit = await cache.match(req);\n      if (exactHit) return exactHit;\n      if (u.pathname.startsWith(\"/api/\")) return undefined;\n      return await cache.match(u.pathname, { ignoreSearch: true });\n    };\n\n    // 1) Instant 0ms offline response when device has Wi-Fi/Cellular turned off\n    if (self.navigator && self.navigator.onLine === false) {\n      const hit = await lookupCached();\n      if (hit) return hit;\n    }\n\n    // 2) R2 book art & static pack/book JSONs: Cache-First with background refresh on catalog indexes\n    if (isMedia || isCatalogOrChunk) {\n      const cachedHit = await lookupCached();\n      if (cachedHit) {\n        if (u.pathname === \"/catalog.json\" || u.pathname === \"/books/catalog-index.json\") {\n          event.waitUntil(\n            fetchWithTimeout(req, { cache: \"no-cache\", credentials: \"same-origin\" }, 4500)\n              .then((fresh) => {\n                if (fresh && fresh.status === 200) return cache.put(u.pathname, fresh.clone());\n              })\n              .catch(() => {})\n          );\n        }\n        return cachedHit;\n      }\n    }\n\n    // 3) Generous 15,000ms network window for full 13 MB HTML updates so mobile Wi-Fi/5G NEVER aborts into stale cached HTML!\n    try {\n      const netRes = await fetchWithTimeout(\n        req,\n        {\n          cache: isHtmlNav ? \"no-store\" : (isMedia ? \"default\" : \"no-cache\"),\n          credentials: \"same-origin\"\n        },\n        isHtmlNav ? 15000 : 8000\n      );\n      if (netRes && netRes.status === 200) {\n        const keyToStore = isHtmlNav ? \"/index.html\" : (isCatalogOrChunk ? u.pathname : req);\n        cache.put(keyToStore, netRes.clone()).catch(() => {});\n      }\n      return netRes;\n    } catch (_err) {\n      const hit = await lookupCached();\n      return hit || new Response(\"Offline\", { status: 503, headers: { \"Content-Type\": \"text/plain; charset=utf-8\" } });\n    }\n  })());\n});\n";
      return new Response(swInline, {
        status: 200,
        headers: {
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
        }
      });
    }

    // Static Cloudflare Pages Assets (/index.html, /books/*.json, /packs/*.json, /book-art/*.jpg, JS, CSS)
    const isDeskHtmlRoute = isPersonalizedDeskHtmlPathServer(url.pathname);
    const sharedKidNameServer = isDeskHtmlRoute ? extractSharedKidNameFromUrlServer(url) : "";
    if (env && env.ASSETS) {
      let assetFetchReq = request;
      if (isDeskHtmlRoute && url.pathname !== "/" && url.pathname !== "/index.html") {
        const indexUrl = new URL(request.url);
        indexUrl.pathname = "/index.html";
        assetFetchReq = new Request(indexUrl.toString(), request);
      }
      const assetRes = await env.ASSETS.fetch(assetFetchReq);
      if (assetRes && assetRes.status !== 404) {
        if (isDeskHtmlRoute) {
          const hdrs = new Headers(assetRes.headers);
          hdrs.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
          if (sharedKidNameServer) {
            hdrs.append("Set-Cookie", `kd_shared_name=${encodeURIComponent(sharedKidNameServer)}; Path=/; Max-Age=2592000; SameSite=Lax`);
          }
          const rawHtmlRes = new Response(assetRes.body, { status: assetRes.status, headers: hdrs });
          if (sharedKidNameServer && request.method === "GET" && typeof HTMLRewriter === "function") {
            const needBase = /^\/(?:for|d|desk)\//i.test(url.pathname || "");
            const injectTag = (needBase ? '<base href="/" />' : '') +
              `<script>window.__KD_SERVER_SHARED_NAME__=${JSON.stringify(sharedKidNameServer)};</script>`;
            return new HTMLRewriter()
              .on("head", {
                element(el) {
                  el.prepend(injectTag, { html: true });
                }
              })
              .transform(rawHtmlRes);
          }
          return rawHtmlRes;
        }
        return assetRes;
      }
    }
    // Resilient Edge Fallback for flat 5-file uploads if /books/*, /packs/*, /catalog.json, or /icon-*.png is missing from ASSETS
    if (/^\/(books\/[a-z0-9._-]+\.json|packs\/[a-z0-9._-]+\.json|book-art\/[a-z0-9._-]+\.(?:jpg|jpeg|png|webp)|catalog\.json|(?:parent-)?icon-(?:192|512)\.png|library-room-bg\.jpg|orbie-(?:calculator|munch|crossword|clock|map)\.html|meet-josh\.html|core-art\.bin)$/i.test(url.pathname)) {
      try {
        const ghUrl = "https://raw.githubusercontent.com/Drdirtjosh/kidsDesk/main" + url.pathname;
        const ghRes = await fetch(ghUrl, { cf: { cacheTtl: 86400, cacheEverything: true } });
        if (ghRes && ghRes.ok) {
          const lowerPath = url.pathname.toLowerCase();
          const ct = lowerPath.endsWith(".html")
            ? "text/html; charset=utf-8"
            : (lowerPath.endsWith(".json")
              ? "application/json; charset=utf-8"
              : (lowerPath.endsWith(".png") ? "image/png" : (lowerPath.endsWith(".webp") ? "image/webp" : "image/jpeg")));
          return new Response(ghRes.body, {
            status: 200,
            headers: Object.assign(corsHeaders(), { "Content-Type": ct, "Cache-Control": "public, max-age=86400" })
          });
        }
      } catch (_ghErr) {}
    }
    return new Response("Not Found", { status: 404, headers: corsHeaders() });
  }
};


// ============================================================================
// v51 OPEN-ENDED ORBIE VECTOR LINE-TRACER (/api/kids/orbie-sketch-strokes)
// ============================================================================
async function handleOrbieSketchStrokes(request, env) {
  const body = await request.json().catch(() => ({}));
  const subject = String(body.subject || "").replace(/\s+/g, " ").trim().slice(0, 80);
  if (!subject) return jsonResponse({ ok: false, error: "Tell Orbie what to draw!" }, 400);
  if (hasServerKidSafeViolation(subject) || /\b(?:bloody|gore|gory|handgun|shotgun|rifle|pistol|grenade|machete|chainsaw|suicide|decapitat\w*|tortur\w*)\b/i.test(subject)) {
    return jsonResponse({ ok: false, error: "Let's pick something friendly and kid-safe to draw!" }, 400);
  }
  const cap = await checkAndIncrementRateCap(env, request, body, "orbie_sketch_strokes_daily", 35, "daily");
  if (!cap.allowed) {
    return jsonResponse({ ok: false, error: "Orbie sketched lots of custom pictures today — pick from 160+ instant drawings anytime!" }, 429);
  }

  const sketchSchema = {
    type: "OBJECT",
    properties: {
      label: { type: "STRING" },
      strokes: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            closed: { type: "BOOLEAN" },
            pts: {
              type: "ARRAY",
              items: {
                type: "ARRAY",
                items: { type: "NUMBER" }
              }
            }
          },
          required: ["closed", "pts"]
        }
      }
    },
    required: ["label", "strokes"]
  };

  const parsed = await callGeminiJson(
    env,
    "You are Orbie drawing a cute, recognizable, kid-friendly coloring-book vector illustration on a 200x200 coordinate canvas (x: 12..188, y: 12..188, top-left is [0,0]). " +
    "Create 10 to 24 clean polylines forming closed, Paint-Bucket-fillable regions (main body, head, eyes, cheerful smile, limbs/wheels/wings, and signature details) for the requested subject. " +
    "Use smooth rounded shapes (8–18 [x,y] points per curved shape) centered nicely around [100,100]. Keep 100% G-rated and joyful. " +
    "Return JSON: { \"label\": \"friendly short name\", \"strokes\": [ { \"closed\": true, \"pts\": [[x,y], ...] } ] }",
    [{ text: `Draw kid-friendly coloring-book vector polylines for: "${subject}"` }],
    0.35,
    sketchSchema
  );

  if (parsed && Array.isArray(parsed.strokes) && parsed.strokes.length >= 2) {
    const cleanStrokes = parsed.strokes
      .map((st) => ({
        closed: Boolean(st && st.closed),
        pts: (Array.isArray(st && st.pts) ? st.pts : [])
          .filter((p) => Array.isArray(p) && p.length >= 2 && isFinite(p[0]) && isFinite(p[1]))
          .slice(0, 48)
          .map((p) => [Math.round(Math.max(4, Math.min(196, Number(p[0])))), Math.round(Math.max(4, Math.min(196, Number(p[1]))))])
      }))
      .filter((st) => st.pts.length >= 2)
      .slice(0, 36);

    if (cleanStrokes.length >= 2) {
      return jsonResponse({
        ok: true,
        label: String(parsed.label || subject).slice(0, 50),
        strokes: cleanStrokes
      });
    }
  }
  return jsonResponse({ ok: false, fallbackOffline: true }, 200);
}


async function handleStoryCoauthorTurn(request, env) {
  const body = await request.json().catch(() => ({}));
  const kidName = safeChildDisplayName(body.kidName, "Explorer");
  const orbName = safeCompanionOrbName(body.orbName);
  const styleSpec = resolveIllustrationStyleSpec(body.artStyle);
  const slotKind = String(body.slotKind || "story_twist").slice(0, 32);
  let rawIdea = String(body.kidIdea || "").replace(/\s+/g, " ").trim().slice(0, 160);
  if (!rawIdea || hasServerKidSafeViolation(rawIdea) || /\b(?:bloody|gore|gory|handgun|shotgun|rifle|pistol|grenade|machete|chainsaw|suicide|decapitat\w*|tortur\w*)\b/i.test(rawIdea)) {
    return jsonResponse({
      ok: true,
      cleanSlot: "",
      orbieLine: `Let's pick a friendly, kid-safe adventure idea for ${kidName}'s book!`
    });
  }
  const cap = await checkAndIncrementRateCap(env, request, body, "story_coauthor_turn", 30, "daily");
  const fallbackReply = `Ooh, ${rawIdea} is going to look amazing in ${kidName}'s ${styleSpec.label} book!`;
  if (!cap.allowed || !getGeminiKey(env)) {
    return jsonResponse({ ok: true, cleanSlot: rawIdea, orbieLine: fallbackReply });
  }
  const j = await callGeminiJson(
    env,
    `You are ${orbName} helping ${kidName} fill ONE bounded story slot (${slotKind}) for an all-ages ${styleSpec.label} children's book. ` +
    `STRICT RAILS: 1) Never allow copyrighted/trademarked characters (Marvel, Pokemon, Disney, Mario, etc.), weapons/violence, or extra non-custom human people (cousins, teachers, friends)—if mentioned, cheerfully translate them into a safe original storybook object, clue, or critter in 'cleanSlot' without scolding! ` +
    `2) Reply in 'orbieLine' with ONE warm, excited sentence under 22 words (never say 'Yay!'). ` +
    `Return JSON: { "cleanSlot": "concise 3-12 word paintable slot value", "orbieLine": "..." }`,
    [{ text: `Slot: ${slotKind}\nChild said: "${rawIdea}"` }],
    0.45
  );
  const cleanSlot = String((j && j.cleanSlot) || rawIdea).replace(/\s+/g, " ").trim().slice(0, 140) || rawIdea;
  const orbieLine = String((j && j.orbieLine) || fallbackReply).replace(/\byay!?\b/gi, "Awesome!").trim().slice(0, 180) || fallbackReply;
  return jsonResponse({ ok: true, cleanSlot, orbieLine });
}


// === KIDSDESK v77 NATIVE CLASSIC GUTENBERG & HISTORICAL BOOKPLATE ENGINE ===

function kdBytesToHex(bytes) {
  let out = "";
  for (let i = 0; i < bytes.length; i++) out += bytes[i].toString(16).padStart(2, "0");
  return out;
}

const KIDSDESK_FREE_FABLE_PLATES = {
  "free-three-little-pigs": ["https://www.gutenberg.org/files/15661/15661-h/images/075.jpg", "https://www.gutenberg.org/files/15661/15661-h/images/081.jpg", "https://www.gutenberg.org/files/15661/15661-h/images/086.jpg", "https://www.gutenberg.org/files/15661/15661-h/images/093.jpg", "https://www.gutenberg.org/files/15661/15661-h/images/099.jpg"],
  "free-goldilocks-three-bears": ["https://www.gutenberg.org/files/15661/15661-h/images/029.jpg", "https://www.gutenberg.org/files/15661/15661-h/images/037.jpg", "https://www.gutenberg.org/files/15661/15661-h/images/043.jpg", "https://www.gutenberg.org/files/15661/15661-h/images/051.jpg"],
  "free-little-red-hen": ["https://www.gutenberg.org/files/18736/18736-h/images/img04.jpg", "https://www.gutenberg.org/files/18736/18736-h/images/img12.jpg", "https://www.gutenberg.org/files/18736/18736-h/images/img22.jpg", "https://www.gutenberg.org/files/18736/18736-h/images/img30.jpg"],
  "free-jack-beanstalk": ["https://www.gutenberg.org/files/19993/19993-h/images/i004.jpg", "https://www.gutenberg.org/files/19993/19993-h/images/i045.jpg", "https://www.gutenberg.org/files/19993/19993-h/images/i052.jpg", "https://www.gutenberg.org/files/19993/19993-h/images/i058.jpg"],
  "free-billy-goats-gruff": ["https://www.gutenberg.org/files/30973/30973-h/images/i002.jpg", "https://www.gutenberg.org/files/30973/30973-h/images/i019.jpg", "https://www.gutenberg.org/files/30973/30973-h/images/i023.jpg", "https://www.gutenberg.org/files/30973/30973-h/images/i026.jpg"],
  "free-gingerbread-man": ["https://www.gutenberg.org/files/20776/20776-h/images/illus01.jpg", "https://www.gutenberg.org/files/20776/20776-h/images/illus04.jpg", "https://www.gutenberg.org/files/20776/20776-h/images/illus08.jpg", "https://www.gutenberg.org/files/20776/20776-h/images/illus12.jpg"]
};

async function handleStorybookPlates(request, env, ctx) {
  const url = new URL(request.url);
  const id = String(url.searchParams.get("id") || "").trim().toLowerCase();
  if (!id) return jsonResponse({ ok: false }, 400);
  const list = KIDSDESK_FREE_FABLE_PLATES[id];
  if (list && list.length) {
    const pagePhotos = list.map((rawU) => `/api/book-art?b=${encodeURIComponent(id)}&u=${encodeURIComponent(rawU)}`);
    return jsonResponse({ ok: true, bookId: id, pagePhotos });
  }
  const r2Bucket = env && (env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2);
  const r2Key = `books/fable-plates-v1/${id}.json`;
  if (r2Bucket) {
    try {
      const r2Hit = await r2Bucket.get(r2Key);
      if (r2Hit) {
        const txt = await r2Hit.text();
        return new Response(txt, {
          status: 200,
          headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=31536000, immutable", "Access-Control-Allow-Origin": "*" }
        });
      }
    } catch (_) {}
  }
  try {
    const up = await fetch(`https://alongwithyou.app/api/storybook-plates?id=${encodeURIComponent(id)}`, {
      headers: { "Accept": "application/json" }
    });
    if (up && up.ok && (up.headers.get("Content-Type") || "").toLowerCase().includes("json")) {
      const data = await up.json().catch(() => null);
      if (data && Array.isArray(data.pagePhotos) && data.pagePhotos.some(Boolean)) {
        const normalized = data.pagePhotos.map((u) => (typeof u === "string" && u.startsWith("/")) ? `https://alongwithyou.app${u}` : u);
        const payload = JSON.stringify({ ok: true, bookId: id, pagePhotos: normalized });
        if (r2Bucket && ctx && ctx.waitUntil) {
          ctx.waitUntil(r2Bucket.put(r2Key, payload, { httpMetadata: { contentType: "application/json" } }).catch(() => {}));
        }
        return new Response(payload, {
          status: 200,
          headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=31536000, immutable", "Access-Control-Allow-Origin": "*" }
        });
      }
    }
  } catch (_) {}
  return jsonResponse({ ok: false }, 404);
}

const CLASSIC_GUTENBERG_MAP = {
 "pd-the-raven": { id: 17192, altId: 1065, maxWordsPerPage: 110, pictureBook: true, titleCheck: "raven" },
 "pd-peter-rabbit": { id: 14838, maxWordsPerPage: 95, pictureBook: true, titleCheck: "peter rabbit" },
 "pd-benjamin-bunny": { id: 14407, maxWordsPerPage: 95, pictureBook: true, titleCheck: "benjamin bunny" },
 "pd-jemima-puddle-duck": { id: 14814, maxWordsPerPage: 95, pictureBook: true, titleCheck: "jemima" },
 "pd-mrs-tiggy-winkle": { id: 15137, maxWordsPerPage: 95, pictureBook: true, titleCheck: "tiggy" },
 "pd-velveteen-rabbit": { id: 11757, maxWordsPerPage: 155, titleCheck: "velveteen" },
 "pd-winnie-the-pooh": { id: 67098, maxWordsPerPage: 175, titleCheck: "winnie" },
 "pd-aesops-fables": { id: 19994, maxWordsPerPage: 165, titleCheck: "aesop" },
 "pd-mother-goose": { id: 10607, maxWordsPerPage: 115, pictureBook: true, titleCheck: "mother goose" },
 "pd-secret-garden": { id: 17396, altId: 113, maxWordsPerPage: 200, titleCheck: "secret garden" },
 "pd-wizard-of-oz": { id: 43936, altId: 55, maxWordsPerPage: 190, titleCheck: "wizard of oz" },
 "pd-alice-wonderland": { id: 19033, altId: 11, maxWordsPerPage: 185, titleCheck: "alice" },
 "pd-peter-pan": { id: 16, maxWordsPerPage: 195, titleCheck: "peter" },
 "pd-wind-in-the-willows": { id: 27805, altId: 289, maxWordsPerPage: 200, titleCheck: "wind in the willows" },
 "pd-anne-green-gables": { id: 45, maxWordsPerPage: 205, titleCheck: "anne of green gables" },
 "pd-little-princess": { id: 146, maxWordsPerPage: 200, titleCheck: "little princess" },
 "pd-jungle-book": { id: 35997, altId: 236, maxWordsPerPage: 200, titleCheck: "jungle book" },
 "pd-just-so-stories": { id: 2781, altId: 26223, maxWordsPerPage: 185, titleCheck: "just so" },
 "pd-black-beauty": { id: 271, maxWordsPerPage: 200, titleCheck: "black beauty" },
 "pd-christmas-carol": { id: 46, altId: 19337, maxWordsPerPage: 190, titleCheck: "christmas carol" },
 "pd-treasure-island": { id: 27780, altId: 120, maxWordsPerPage: 200, titleCheck: "treasure island" },
 "pd-tom-sawyer": { id: 74, maxWordsPerPage: 200, titleCheck: "tom sawyer" },
 "pd-little-women": { id: 37106, altId: 514, maxWordsPerPage: 210, titleCheck: "little women" },
 "pd-call-of-the-wild": { id: 215, maxWordsPerPage: 205, titleCheck: "call of the wild" },
 "pd-pride-and-prejudice": { id: 1342, maxWordsPerPage: 215, titleCheck: "pride and prejudice" },
 "pd-pinocchio": { id: 16865, maxWordsPerPage: 190, titleCheck: "pinocchio" },
 "pd-heidi": { id: 20781, maxWordsPerPage: 195, titleCheck: "heidi" },
 "pd-doctor-dolittle": { id: 501, maxWordsPerPage: 190, titleCheck: "dolittle" },
 "pd-grimms-fairy-tales": { id: 11027, maxWordsPerPage: 185, titleCheck: "grimm" },
 "pd-andersens-tales": { id: 27200, maxWordsPerPage: 190, titleCheck: "andersen" },
 "pd-owl-pussycat": { id: 13646, pictureBook: true, maxWordsPerPage: 95, titleCheck: "owl" },
 "pd-jabberwocky": { id: 12, maxWordsPerPage: 180, titleCheck: "looking-glass" }
};

function decodeClassicHtmlEntities(str) {
 return String(str || "")
  .replace(/&nbsp;/gi, " ")
  .replace(/&mdash;/gi, "—")
  .replace(/&ndash;/gi, "–")
  .replace(/&ldquo;/gi, "“")
  .replace(/&rdquo;/gi, "”")
  .replace(/&lsquo;/gi, "‘")
  .replace(/&rsquo;/gi, "’")
  .replace(/&hellip;/gi, "…")
  .replace(/&quot;/gi, '"')
  .replace(/&apos;/gi, "'")
  .replace(/&#39;/g, "'")
  .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => {
   const cp = parseInt(h, 16);
   return Number.isFinite(cp) && cp > 0 ? String.fromCodePoint(cp) : "";
  })
  .replace(/&#(\d+);/g, (_, d) => {
   const cp = parseInt(d, 10);
   return Number.isFinite(cp) && cp > 0 ? String.fromCodePoint(cp) : "";
  })
  .replace(/&amp;/gi, "&");
}

function isAuthenticBookIllustrationTag(imgTag, baseUrl) {
 const srcM = imgTag.match(/\bsrc\s*=\s*["']([^"']+)["']/i);
 if (!srcM || !srcM[1]) return null;
 const rawSrc = srcM[1].trim();
 if (!rawSrc || rawSrc.startsWith("data:")) return null;

 const wM = imgTag.match(/\bwidth\s*=\s*["']?(\d+)/i);
 const hM = imgTag.match(/\bheight\s*=\s*["']?(\d+)/i);
 if (wM && Number(wM[1]) > 0 && Number(wM[1]) < 95) return null;
 if (hM && Number(hM[1]) > 0 && Number(hM[1]) < 95) return null;

 const clsM = imgTag.match(/\bclass\s*=\s*["']([^"']+)["']/i);
 if (clsM && /\b(dropcap|initial|deco|ornament|logo|icon|rule|divider|fleuron|pagenum)\b/i.test(clsM[1])) {
  return null;
 }
 const altM = imgTag.match(/\balt\s*=\s*["']([^"']*)["']/i);
 if (altM) {
  const altClean = altM[1].trim();
  if (/^(?:decoration|ornament|divider|colophon|logo|publisher|title\s*page|drop\s*cap)$/i.test(altClean)) return null;
 }

 let resolvedUrl = "";
 try {
  resolvedUrl = new URL(rawSrc, baseUrl).toString();
 } catch (_) {
  return null;
 }
 let parsedU = null;
 try { parsedU = new URL(resolvedUrl); } catch (_) { return null; }
 if (!/^(?:www\.)?gutenberg\.org$/i.test(parsedU.hostname)) return null;

 const pathname = parsedU.pathname || "";
 if (!/\.(?:jpe?g|png|webp|gif)$/i.test(pathname)) return null;
 const fname = pathname.split("/").pop() || "";
 if (/^(?:cover|pg\d+\.cover|title|titlepage|tp|logo|colophon|emblem|deco|decor|decoration|ornament|fleuron|divider|rule|line|bar|hr|tail|tailpiece|head|headpiece|endpaper|spacer|blank|dot|bullet|initial|dropcap|drop|music|score)(?:[0-9._-]*)\.(?:jpe?g|png|webp|gif)$/i.test(fname)) {
  return null;
 }
 if (/(?:[_-]cover|[_-]deco|[_-]rule|[_-]line|[_-]logo|[_-]divider|[_-]ornament|[_-]dropcap|[_-]initial)\.(?:jpe?g|png|webp|gif)$/i.test(fname)) {
  return null;
 }
 return resolvedUrl;
}

const CLASSIC_BOILERPLATE_RX = /(?:Project\s+Gutenberg|gutenberg\.org|\d+-h\.htm|\d+-h\.zip|https?:\/\/|This eBook is for the use of anyone|eBook\s*#\d+|Online Distributed Proofreading|Transcriber['’]?s\s+Note|All rights reserved|Frederick\s+Warne)/i;
const CLASSIC_FRONT_HEAD_RX = /^(?:Title\s*:|Author\s*:|Illustrator\s*:|Release Date\s*:|Most recently updated\s*:|Language\s*:|Character set encoding\s*:|Credits\s*:|Produced by\b|Copyright\b|Published by\b|Printed (?:in|by)\b|Manufactured in\b|(?:18|19|20)\d{2}\.?$|[MDCLXVI]+\.?$|by$|Illustrated by\b|With Illustrations\b|Author of\s+["'“]|A FARMYARD TALE FOR\b|DEDICATED TO\b|TO MY\b|NEW YORK\b|LONDON\b|BOSTON\b|CHICAGO\b)/i;

function isNarrativeStoryParagraph(p) {
 const s = String(p || "").trim();
 if (s.length < 52) return false;
 if (CLASSIC_BOILERPLATE_RX.test(s) || CLASSIC_FRONT_HEAD_RX.test(s)) return false;
 if (/www\.gutenberg\.org|Project Gutenberg License/i.test(s)) return false;
 if (!/[a-z]{3}/.test(s)) return false;
 if (/(?:\.\s*\.|\s{3,})\s*(?:[IVXLCDM]+|\d+)\s*$/i.test(s)) return false;
 return /[.!?”"’']$/.test(s);
}

function parseGutenbergHtmlToPagesTocAndArt(rawHtml, baseUrl, bookId, spec = {}) {
 const maxWords = spec.maxWordsPerPage || 195;
 const isPictureBook = Boolean(spec.pictureBook);
 let html = String(rawHtml || "").replace(/\r\n/g, "\n");

 const startM = html.match(/\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[\s\S]*?\*\*\*|<div[^>]*id=["']pg-start-separator["'][^>]*>[\s\S]*?<\/div>/i);
 if (startM) html = html.slice(startM.index + startM[0].length);
 const endM = html.match(/\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK|END OF PROJECT GUTENBERG['’]?S|<div[^>]*id=["']pg-end-separator["']|FULL PROJECT GUTENBERG LICENSE/i);
 if (endM) html = html.slice(0, endM.index);

 html = html
  .replace(/<!--[\s\S]*?-->/g, "")
  .replace(/<(?:head|style|script|noscript|svg)\b[^>]*>[\s\S]*?<\/(?:head|style|script|noscript|svg)>/gi, "")
  .replace(/<span[^>]*class=["'][^"']*(?:pagenum|page-num|pb)[^"']*["'][^>]*>[\s\S]*?<\/span>/gi, "")
  .replace(/<a[^>]*\b(?:name|id)=["'](?:Page|pg)_?\d+["'][^>]*>\s*(?:\[?(?:Pg|Page)\.?\s*\d+\]?)?\s*<\/a>/gi, "")
  .replace(/<(?:table|div|ul|nav)[^>]*(?:class|id|summary)=["'][^"']*\b(?:toc|contents)\b[^"']*["'][^>]*>[\s\S]*?<\/(?:table|div|ul|nav)>/gi, "")
  .replace(/<(?:p|div|span|figcaption)[^>]*class=["'][^"']*\bcaption\b[^"']*["'][^>]*>[\s\S]*?<\/(?:p|div|span|figcaption)>/gi, "");

 html = html.replace(/<img\b[^>]*\balt=["']([A-Za-z])["'][^>]*>(?=[a-z])/gi, "$1");

 const imgLookup = [];
 html = html.replace(/<img\b[^>]*>/gi, tag => {
  const validUrl = isAuthenticBookIllustrationTag(tag, baseUrl);
  if (!validUrl) return "";
  const idx = imgLookup.length;
  imgLookup.push(`/api/book-art?b=${encodeURIComponent(bookId)}&u=${encodeURIComponent(validUrl)}`);
  return `\n\n@@WY_ART_${idx}@@\n\n`;
 });

 html = html
  .replace(/<br\s*\/?>/gi, "\n")
  .replace(/<\/?(?:p|div|h[1-6]|tr|td|li|blockquote|section|article|pre|hr|figure)\b[^>]*>/gi, "\n\n")
  .replace(/<[^>]+>/g, "");

 html = decodeClassicHtmlEntities(html)
  .replace(/\[(?:Pg|Page)\.?\s*[0-9IVXLCDM]+\]/gi, "")
  .replace(/\[Illustration(?::[^\]]*)?\]/gi, "");

 const rawBlocks = html
  .split(/\n\s*\n+/)
  .map(blk => blk.replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, " ").trim())
  .filter(Boolean);

 const chapterHeadRx = /^(?:CHAPTER|STAVE|STORY|PART|BOOK|ACT|FABLE)\s*(?:[IVXLCDM]+|\d+|ONE|TWO|THREE|FOUR|FIVE|SIX|SEVEN|EIGHT|NINE|TEN|ELEVEN|TWELVE)\b[:.\-—\s]*.*$/i;
 const chapterOneStartRx = /^(?:(?:CHAPTER|STAVE|STORY|FABLE)\s*(?:I|1|ONE)\b|PROLOGUE\b)/i;
 const adOrCreditRx = /(?:\bWords\s+by\b|\bMusic\s+by\b|\bDecorations\s+by\b|\bDrawings\s+by\b|\bAtlantic\s+Monthly\b|\bUniform\s+with\s+this\b|\bOther\s+Books\s+by\b|\bBy\s+the\s+Same\s+Author\b|\bPublished\s+by\b|\bDutton\b|\bMethuen\b|\bWhen\s+We\s+Were\s+Very\s+Young\b|\bFourteen\s+Songs\b|\bFraser-Simson\b)/i;

 let firstRealChapterBlockIdx = -1;
 if (!isPictureBook) {
  for (let scan = 0; scan < Math.min(rawBlocks.length, 440); scan++) {
   const sb = rawBlocks[scan];
   if (!sb || sb.startsWith("@@WY_ART_")) continue;
   const wc = sb.split(/\s+/).length;
   const looksLikeCh1 = (wc <= 22 && chapterOneStartRx.test(sb)) || (wc <= 10 && /^I\.\s+[A-Z]/.test(sb));
   if (!looksLikeCh1) continue;
   let hasProseRightAfter = false;
   let nonImgChecked = 0;
   for (let k = scan + 1; k < rawBlocks.length && nonImgChecked < 8; k++) {
    const nb = rawBlocks[k];
    if (!nb || nb.startsWith("@@WY_ART_")) continue;
    nonImgChecked++;
    if (chapterHeadRx.test(nb) || /^[IVXLCDM]+\.\s+[A-Z]/.test(nb)) break;
    if (isNarrativeStoryParagraph(nb) && !adOrCreditRx.test(nb)) { hasProseRightAfter = true; break; }
   }
   if (hasProseRightAfter) {
    firstRealChapterBlockIdx = scan;
    break;
   }
  }
 }

 const cleanStream = [];
 let inFront = true;
 let skippingTocList = false;
 let frontispieceUrl = "";
 const usedUrls = new Set();

 for (let i = 0; i < rawBlocks.length; i++) {
  const b = rawBlocks[i];
  const imgM = b.match(/^@@WY_ART_(\d+)@@$/);
  if (imgM) {
   const u = imgLookup[Number(imgM[1])] || "";
   if (!u || usedUrls.has(u)) continue;
   if (inFront) {
    frontispieceUrl = u;
   } else {
    usedUrls.add(u);
    cleanStream.push({ type: "img", url: u });
   }
   continue;
  }

  if (b.includes("@@WY_ART_")) {
   const subParts = b.split(/(@@WY_ART_\d+@@)/g).map(s => s.trim()).filter(Boolean);
   subParts.forEach(sp => {
    const m2 = sp.match(/^@@WY_ART_(\d+)@@$/);
    if (m2) {
     const u2 = imgLookup[Number(m2[1])] || "";
     if (u2 && !usedUrls.has(u2)) {
      if (inFront) frontispieceUrl = u2;
      else { usedUrls.add(u2); cleanStream.push({ type: "img", url: u2 }); }
     }
    } else if (!inFront) {
     cleanStream.push({ type: "text", text: sp.replace(/^--+\s*/, "") });
    }
   });
   continue;
  }

  if (inFront && firstRealChapterBlockIdx > 0 && i < firstRealChapterBlockIdx) {
   continue;
  }
  if (inFront && firstRealChapterBlockIdx === i) {
   inFront = false;
   cleanStream.push({ type: "text", text: b.replace(/^--+\s*/, "") });
   continue;
  }
  if (inFront && i < 360) {
   if (adOrCreditRx.test(b)) continue;
   if (CLASSIC_BOILERPLATE_RX.test(b) || CLASSIC_FRONT_HEAD_RX.test(b)) continue;
   if (/^(?:CONTENTS|TABLE OF CONTENTS|ILLUSTRATIONS|LIST OF ILLUSTRATIONS)\.?$/i.test(b)) {
    skippingTocList = true;
    continue;
   }
   let nextText = "";
   for (let k = i + 1; k < Math.min(rawBlocks.length, i + 6); k++) {
    if (!rawBlocks[k].startsWith("@@WY_ART_")) { nextText = rawBlocks[k]; break; }
   }
   const isChapHeading = (b.split(/\s+/).length <= 18 && chapterHeadRx.test(b)) || (b.split(/\s+/).length <= 10 && /^[IVXLCDM]+\.\s+[A-Z]/.test(b));
   if (isChapHeading) {
    if (isNarrativeStoryParagraph(nextText) || (!skippingTocList && nextText.length > 80)) {
     inFront = false;
     skippingTocList = false;
     if (frontispieceUrl && !usedUrls.has(frontispieceUrl)) {
      usedUrls.add(frontispieceUrl);
      cleanStream.push({ type: "img", url: frontispieceUrl });
      frontispieceUrl = "";
     }
     cleanStream.push({ type: "text", text: b });
    }
    continue;
   }
   if (skippingTocList && !isNarrativeStoryParagraph(b)) continue;
   if (b.length <= 78 && b === b.toUpperCase()) continue;
   if (!isNarrativeStoryParagraph(b) && i < 18 && b.length < 48) continue;

   inFront = false;
   skippingTocList = false;
   if (frontispieceUrl && !usedUrls.has(frontispieceUrl)) {
    usedUrls.add(frontispieceUrl);
    cleanStream.push({ type: "img", url: frontispieceUrl });
    frontispieceUrl = "";
   }
  }

  cleanStream.push({ type: "text", text: b.replace(/^--+\s*/, "") });
 }

 const pages = [];
 const pagePhotos = [];
 const toc = [];
 let curBuf = [];
 let curWords = 0;
 let curImg = "";

 const flushPage = () => {
  if (!curBuf.length) return;
  pages.push(curBuf.join("\n\n"));
  pagePhotos.push(curImg || "");
  curBuf = [];
  curWords = 0;
  curImg = "";
 };

 for (let i = 0; i < cleanStream.length; i++) {
  const item = cleanStream[i];
  if (item.type === "img") {
   if (isPictureBook) {
    if (curBuf.length > 0 && curImg) {
     flushPage();
     curImg = item.url;
    } else if (curBuf.length > 0 && !curImg) {
     curImg = item.url;
     if (curWords >= 16) flushPage();
    } else {
     curImg = item.url;
    }
   } else {
    if (curBuf.length > 0 && curImg) {
     flushPage();
    }
    curImg = item.url;
   }
   continue;
  }

  const p = item.text;
  if (!p) continue;
  const wCount = p.split(/\s+/).length;
  const isChap = !isPictureBook && ((wCount <= 18 && chapterHeadRx.test(p)) || (wCount <= 10 && /^[IVXLCDM]+\.\s+[A-Z]/.test(p)));

  if (isChap) {
   flushPage();
   toc.push({ title: p.slice(0, 72), page: pages.length });
   curBuf.push(p);
   curWords += wCount;
   continue;
  }

  if (curWords + wCount > maxWords && curBuf.length > 0) {
   flushPage();
  }
  if (wCount > maxWords * 1.45) {
   const sents = p.match(/[^.!?]+[.!?]+["'\u201d\u2019)]*|\S+/g) || [p];
   for (const s of sents) {
    const sw = s.trim().split(/\s+/).length;
    if (curWords + sw > maxWords && curBuf.length > 0) flushPage();
    curBuf.push(s.trim());
    curWords += sw;
   }
  } else {
   curBuf.push(p);
   curWords += wCount;
  }
 }
 flushPage();
 return { pages, toc, pagePhotos };
}

function parseGutenbergTextToPagesAndToc(rawText, maxWords = 195) {
 let txt = String(rawText || "").replace(/\r\n/g, "\n");
 const startRx = /\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^*]*\*\*\*[^\n]*\n?|\*\*\*\s*START OF (?:THE|THIS) PROJECT GUTENBERG EBOOK[^\n]*\n/i;
 const endRx = /\*\*\*\s*END OF (?:THE|THIS) PROJECT GUTENBERG EBOOK|END OF PROJECT GUTENBERG['’]?S/i;
 const sm = txt.match(startRx);
 if (sm) txt = txt.slice(sm.index + sm[0].length);
 const em = txt.match(endRx);
 if (em) txt = txt.slice(0, em.index);

 txt = txt.replace(/\[Illustration(?::[^\]]*)?\]/gi, "").trim();

 const rawSplit = txt.split(/\n\s*\n+/).map(p => p.replace(/\s*\n\s*/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
 const txChapOneRx = /^(?:(?:CHAPTER|STAVE|STORY|FABLE)\s*(?:I|1|ONE)\b|PROLOGUE\b)/i;
 let txFirstCh1 = -1;
 for (let s = 0; s < Math.min(rawSplit.length, 280); s++) {
  const sp = rawSplit[s];
  if (sp.split(/\s+/).length <= 22 && (txChapOneRx.test(sp) || /^I\.\s+[A-Z]/.test(sp))) {
   const nxt = rawSplit[s + 1] || "";
   const nxt2 = rawSplit[s + 2] || "";
   if ((isNarrativeStoryParagraph(nxt) || isNarrativeStoryParagraph(nxt2)) && !txChapOneRx.test(nxt)) {
    txFirstCh1 = s;
    break;
   }
  }
 }
 const rawParas = [];
 let inFront = true;
 for (let idxP = (txFirstCh1 > 0 ? txFirstCh1 : 0); idxP < rawSplit.length; idxP++) {
  const p = rawSplit[idxP];
  if (txFirstCh1 < 0 && idxP < 90 && inFront) {
   if (CLASSIC_BOILERPLATE_RX.test(p) || CLASSIC_FRONT_HEAD_RX.test(p)) continue;
   if (/^(?:CONTENTS|ILLUSTRATIONS|LIST OF ILLUSTRATIONS)\.?$/i.test(p)) continue;
   if (p.length <= 75 && p === p.toUpperCase() && !/^(?:CHAPTER|STAVE|PART|BOOK|ACT|FABLE|I\.|1\.)\b/.test(p)) continue;
   inFront = false;
  }
  rawParas.push(p.replace(/^--+\s*/, ""));
 }
 const chapterHeadRx = /^(?:CHAPTER|STAVE|STORY|PART|BOOK|ACT|FABLE)\s*(?:[IVXLCDM]+|\d+|ONE|TWO|THREE|FOUR|FIVE|SIX|SEVEN|EIGHT|NINE|TEN|ELEVEN|TWELVE)\b[:.\-—\s]*.*$/i;

 const pages = [];
 const toc = [];
 let curBuf = [];
 let curWords = 0;

 const flushPage = () => {
  if (!curBuf.length) return;
  pages.push(curBuf.join("\n\n"));
  curBuf = [];
  curWords = 0;
 };

 for (let i = 0; i < rawParas.length; i++) {
  const p = rawParas[i];
  if (i < 12 && /^contents\.?$/i.test(p)) continue;
  const wCount = p.split(/\s+/).length;
  const isChap = (wCount <= 18 && chapterHeadRx.test(p)) || (wCount <= 10 && /^[IVXLCDM]+\.\s+[A-Z]/.test(p));
  if (isChap) {
   flushPage();
   toc.push({ title: p.slice(0, 72), page: pages.length });
   curBuf.push(p);
   curWords += wCount;
   continue;
  }
  if (curWords + wCount > maxWords && curBuf.length > 0) flushPage();
  if (wCount > maxWords * 1.45) {
   const sents = p.match(/[^.!?]+[.!?]+["'\u201d\u2019)]*|\S+/g) || [p];
   for (const s of sents) {
    const sw = s.trim().split(/\s+/).length;
    if (curWords + sw > maxWords && curBuf.length > 0) flushPage();
    curBuf.push(s.trim());
    curWords += sw;
   }
  } else {
   curBuf.push(p);
   curWords += wCount;
  }
 }
 flushPage();
 return { pages, toc, pagePhotos: pages.map(() => "") };
}

async function handleBookArtProxy(request, env, ctx) {
 const url = new URL(request.url);
 const rawTarget = String(url.searchParams.get("u") || "").trim();
 if (!rawTarget) return new Response("Missing image URL", { status: 400 });

 let targetUrl = null;
 try { targetUrl = new URL(rawTarget); } catch (_) { return new Response("Invalid image URL", { status: 400 }); }
 if (!/^(?:www\.)?gutenberg\.org$/i.test(targetUrl.hostname) || !/\.(?:jpe?g|png|webp|gif)$/i.test(targetUrl.pathname)) {
  return new Response("Forbidden image host", { status: 403 });
 }

 const cache = caches.default;
 const cacheUrl = new URL(request.url);
 cacheUrl.pathname = "/book-art-cache/v1";
 const cacheKey = new Request(cacheUrl.toString(), { method: "GET" });

 const edgeHit = await cache.match(cacheKey);
 if (edgeHit) return edgeHit;

 // Clean image-only proxy (removed accidental JSON classic-book paste that referenced undefined bookId/r2Key)

 const ext = (targetUrl.pathname.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
 const hashBuf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(targetUrl.toString()));
 const hashHex = kdBytesToHex(new Uint8Array(hashBuf)).slice(0, 36);
 const r2Key = `book-art/v1/${hashHex}.${ext}`;

 if ((env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2)) {
  try {
   const r2Obj = await (env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2).get(r2Key);
   if (r2Obj) {
    const mime = r2Obj.httpMetadata?.contentType || (ext === "png" ? "image/png" : (ext === "gif" ? "image/gif" : "image/jpeg"));
    const resp = new Response(r2Obj.body, {
     status: 200,
     headers: {
      "Content-Type": mime,
      "Cache-Control": "public, max-age=31536000, immutable",
      "Access-Control-Allow-Origin": "*"
     }
    });
    if (ctx?.waitUntil) ctx.waitUntil(cache.put(cacheKey, resp.clone()).catch(() => {}));
    return resp;
   }
  } catch (_) {}
 }

 try {
  const bookParam = String(url.searchParams.get("b") || "").trim();
  const mirrorCandidates = [
   `https://alongwithyou.app/api/book-art?b=${encodeURIComponent(bookParam)}&u=${encodeURIComponent(targetUrl.toString())}`,
   targetUrl.toString().replace(/^https?:\/\/(?:www\.)?gutenberg\.org\//i, "https://gutenberg.pglaf.org/"),
   targetUrl.toString()
  ];
  let upstream = null;
  for (const mUrl of mirrorCandidates) {
   try {
    const rTry = await fetch(mUrl, {
     headers: { "User-Agent": "Mozilla/5.0 (compatible; withYou-Library/1.0; +https://alongwithyou.app)" }
    });
    const ctTry = String(rTry.headers.get("Content-Type") || "").toLowerCase();
    if (rTry.ok && (!ctTry || ctTry.startsWith("image/"))) {
     upstream = rTry;
     break;
    }
   } catch (_) {}
  }
  if (!upstream) return new Response("Upstream plate not found", { status: 404 });
    const cType = String(upstream.headers.get("Content-Type") || "").toLowerCase();
  if (cType && !cType.startsWith("image/")) return new Response("Not an image", { status: 404 });

  const imgBytes = await upstream.arrayBuffer();
  if (!imgBytes || imgBytes.byteLength < 1800) {
   return new Response("Skipped tiny decorative graphic", { status: 404 });
  }
  const finalMime = cType.startsWith("image/") ? cType : (ext === "png" ? "image/png" : "image/jpeg");
  const outHeaders = {
   "Content-Type": finalMime,
   "Cache-Control": "public, max-age=31536000, immutable",
   "Access-Control-Allow-Origin": "*"
  };
  const outResp = new Response(imgBytes, { status: 200, headers: outHeaders });
  if ((env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2)) {
   const saveR2 = (env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2).put(r2Key, imgBytes, { httpMetadata: { contentType: finalMime } }).catch(() => {});
   if (ctx?.waitUntil) ctx.waitUntil(saveR2);
  }
  if (ctx?.waitUntil) ctx.waitUntil(cache.put(cacheKey, outResp.clone()).catch(() => {}));
  return outResp;
 } catch (_) {
  return new Response("Image fetch error", { status: 502 });
 }
}

async function handleClassicBookFull(request, env, ctx) {
 const url = new URL(request.url);
 const bookId = String(url.searchParams.get("id") || "").trim();
 const spec = CLASSIC_GUTENBERG_MAP[bookId];
 if (!spec) return jsonResponse({ error: "Unknown classic book ID." }, 404);

 const r2Key = `books/classics-v6/${bookId}.json`;
 const cache = caches.default;
 const cacheUrl = new URL(request.url);
 cacheUrl.pathname = `/classic-book-cache/v6/${bookId}`;
 cacheUrl.search = "";
 const cacheKey = new Request(cacheUrl.toString(), { method: "GET" });

 if ((env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2)) {
  try {
   const r2Obj = await (env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2).get(r2Key);
   if (r2Obj) {
    const txt = await r2Obj.text();
    return new Response(txt, {
     status: 200,
     headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=31536000, immutable", "Access-Control-Allow-Origin": "*" }
    });
   }
  } catch (_) {}
 }

 const edgeHit = await cache.match(cacheKey);
 if (edgeHit) return edgeHit;

 const candidateIds = [spec.id, ...(spec.altId ? [spec.altId] : [])];
 const titleNeedle = String(spec.titleCheck || "").toLowerCase();
 let parsed = null;

 for (const gid of candidateIds) {
  const htmlCandidates = [
   { url: `https://www.gutenberg.org/files/${gid}/${gid}-h/${gid}-h.htm`, base: `https://www.gutenberg.org/files/${gid}/${gid}-h/` },
   { url: `https://www.gutenberg.org/files/${gid}/${gid}-h/${gid}-h.html`, base: `https://www.gutenberg.org/files/${gid}/${gid}-h/` },
   { url: `https://www.gutenberg.org/cache/epub/${gid}/pg${gid}-images.html`, base: `https://www.gutenberg.org/cache/epub/${gid}/` }
  ];
  for (const cand of htmlCandidates) {
   try {
    const r = await fetch(cand.url, { headers: { "User-Agent": "withYou-Library/1.0 (https://alongwithyou.app)" } });
    if (r.ok) {
     const rawH = await r.text();
     if (rawH && rawH.length > 3000) {
      if (titleNeedle && !rawH.slice(0, 12000).toLowerCase().includes(titleNeedle)) continue;
      const attempt = parseGutenbergHtmlToPagesTocAndArt(rawH, cand.base, bookId, spec);
      if (attempt && Array.isArray(attempt.pages) && attempt.pages.length >= 4) {
       parsed = attempt;
       break;
      }
     }
    }
   } catch (_) {}
  }
  if (parsed) break;
 }

 if (!parsed) {
  let rawBookText = "";
  for (const gid of candidateIds) {
   const urlsToTry = [
    `https://www.gutenberg.org/cache/epub/${gid}/pg${gid}.txt`,
    `https://www.gutenberg.org/files/${gid}/${gid}-0.txt`,
    `https://www.gutenberg.org/files/${gid}/${gid}.txt`
   ];
   for (const u of urlsToTry) {
    try {
     const r = await fetch(u, { headers: { "User-Agent": "withYou-Library/1.0 (https://alongwithyou.app)" } });
     if (r.ok) {
      const t = await r.text();
      if (t && t.length > 2500) {
       if (titleNeedle && !t.slice(0, 8000).toLowerCase().includes(titleNeedle)) continue;
       rawBookText = t;
       break;
      }
     }
    } catch (_) {}
   }
   if (rawBookText) break;
  }
  if (!rawBookText) {
   return jsonResponse({ error: "Classic text archive temporarily busy — try again in a moment." }, 502);
  }
  parsed = parseGutenbergTextToPagesAndToc(rawBookText, spec.maxWordsPerPage || 195);
 }

 if (!parsed || !parsed.pages.length) {
  return jsonResponse({ error: "Could not format classic pages." }, 502);
 }

 const pagePhotos = Array.isArray(parsed.pagePhotos) ? parsed.pagePhotos : parsed.pages.map(() => "");
 const plateCount = pagePhotos.filter(Boolean).length;
 const payloadStr = JSON.stringify({
  ok: true,
  bookId,
  totalPages: parsed.pages.length,
  plateCount,
  toc: parsed.toc,
  pages: parsed.pages,
  pagePhotos
 });

 const resp = new Response(payloadStr, {
  status: 200,
  headers: {
   "Content-Type": "application/json",
   "Cache-Control": "public, max-age=31536000, immutable",
   "Access-Control-Allow-Origin": "*"
  }
 });

 const tasks = [cache.put(cacheKey, resp.clone()).catch(() => {})];
 if ((env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2)) {
  tasks.push((env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2).put(r2Key, payloadStr, {
   httpMetadata: { contentType: "application/json", cacheControl: "public, max-age=31536000, immutable" }
  }).catch(() => {}));
 }
 if (ctx?.waitUntil) ctx.waitUntil(Promise.all(tasks));
 else await Promise.all(tasks);
 return resp;
}


function handleR2BulkUploaderPage() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>kidsDesk R2 Library Art Uploader</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
  body { margin: 0; padding: 24px 16px 60px; background: #0f172a; color: #f8fafc; }
  .wrap { max-width: 760px; margin: 0 auto; }
  .card { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 20px; margin-bottom: 18px; box-shadow: 0 10px 28px rgba(0,0,0,0.3); }
  h1 { margin: 0 0 6px; font-size: 24px; color: #fde68a; }
  h2 { margin: 0 0 10px; font-size: 17px; color: #93c5fd; }
  p { margin: 6px 0 12px; color: #cbd5e1; line-height: 1.45; font-size: 14px; }
  .badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; background: #334155; color: #e2e8f0; }
  .badge.ok { background: #065f46; color: #a7f3d0; }
  .badge.warn { background: #78350f; color: #fde68a; }
  .row { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; margin-top: 10px; }
  input[type="email"], input[type="password"], input[type="text"] {
    background: #0f172a; border: 1px solid #475569; color: #fff; padding: 10px 12px; border-radius: 10px; font-size: 14px; flex: 1; min-width: 180px;
  }
  button {
    background: #2563eb; color: #fff; border: none; padding: 10px 16px; border-radius: 10px; font-weight: 700; font-size: 14px; cursor: pointer;
  }
  button.secondary { background: #475569; }
  button.green { background: #059669; }
  button:disabled { opacity: 0.5; cursor: not-allowed; }
  .dropzone {
    border: 2px dashed #60a5fa; border-radius: 14px; padding: 30px 18px; text-align: center;
    background: rgba(37, 99, 235, 0.08); cursor: pointer; transition: 0.15s; margin-top: 10px;
  }
  .dropzone.drag { background: rgba(52, 211, 153, 0.16); border-color: #34d399; }
  .bar-bg { width: 100%; height: 14px; background: #0f172a; border-radius: 999px; overflow: hidden; margin-top: 12px; border: 1px solid #334155; }
  .bar-fill { height: 100%; width: 0%; background: linear-gradient(90deg, #34d399, #3b82f6); transition: width 0.15s; }
  #logBox {
    margin-top: 12px; background: #090d16; border: 1px solid #334155; border-radius: 10px; padding: 12px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; color: #a7f3d0;
    max-height: 240px; overflow-y: auto; white-space: pre-wrap;
  }
  label.chk { display: inline-flex; align-items: center; gap: 7px; font-size: 13px; color: #e2e8f0; cursor: pointer; }
</style>
</head>
<body>
<div class="wrap">
  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
      <h1>kidsDesk Cloudflare R2 Art Uploader</h1>
      <a href="/" style="color:#93c5fd;text-decoration:none;font-size:14px;font-weight:600;">&larr; Back to kidsDesk</a>
    </div>
    <p>Drop your <b>kidsdesk-r2-all-books-complete.zip</b> (or any individual batch <code>.zip</code> / story images) below to unpack &amp; stream every WebP straight into your live Cloudflare R2 bucket.</p>
    <div class="row">
      <span id="authBadge" class="badge warn">Checking Creator Login...</span>
      <span id="r2Badge" class="badge">Checking R2 Bucket...</span>
    </div>
    <div id="loginPanel" style="display:none;margin-top:14px;padding-top:14px;border-top:1px solid #334155;">
      <h2>Sign In as Creator (joshtheworstdad@gmail.com)</h2>
      <div class="row">
        <input type="email" id="emIn" value="joshtheworstdad@gmail.com" placeholder="Creator Email"/>
        <input type="password" id="pwIn" placeholder="Your kidsDesk / withYou Password"/>
        <button id="loginBtn">Sign In</button>
      </div>
    </div>
  </div>

  <div class="card">
    <h2>1. Upload Anthology Story Zips (or Single-Book Pages)</h2>
    <div class="row" style="margin-bottom:8px;">
      <label class="chk"><input type="checkbox" id="skipExistingChk" checked/> Skip pages already in R2 (fast resume)</label>
      <input type="text" id="storyOverrideIn" placeholder="Optional single-book ID for loose images (e.g. story-04-02)" style="max-width:360px;"/>
    </div>
    <div id="dropZone" class="dropzone">
      <div style="font-size:32px;margin-bottom:6px;">📦</div>
      <div style="font-weight:700;font-size:16px;color:#f8fafc;">Tap to Choose or Drag &amp; Drop <code>.zip</code> or Image Files Here</div>
      <div style="font-size:13px;color:#94a3b8;margin-top:4px;">Supports <code>kidsdesk-r2-all-books-complete.zip</code>, the 14 batch zips, or 6 loose pages for <code>story-04-02</code></div>
      <input type="file" id="fileIn" multiple accept=".zip,image/*" style="display:none;"/>
    </div>
    <div class="bar-bg"><div id="barFill" class="bar-fill"></div></div>
    <div id="progText" style="font-size:13px;color:#cbd5e1;margin-top:8px;">Waiting for files...</div>
    <div id="logBox">Ready.</div>
  </div>

  <div class="card">
    <h2>2. Dr. Dirt 17 Storybooks &amp; Core Desk Art</h2>
    <p>All 17 Dr. Dirt illustrated storybooks (including the 10 newly illustrated Hero Edition books) are already baked into <code>v166</code> and work immediately! Tap below anytime to pre-seed all 209 core &amp; Dr. Dirt plates into R2 permanently.</p>
    <button id="seedCoreBtn" class="green">Seed All 209 Core &amp; Dr. Dirt Plates into R2</button>
  </div>
</div>

<script>
(function(){
  const AUTH_KEY = "withYou_kidsDesk_auth_v1";
  const WY_KEY = "withyou_public_v14";
  let bearerTok = "";
  let userEmail = "";

  function log(msg) {
    const b = document.getElementById("logBox");
    b.textContent += "\\n" + msg;
    b.scrollTop = b.scrollHeight;
  }

  function loadStoredAuth() {
    try {
      const a = JSON.parse(localStorage.getItem(AUTH_KEY) || "null");
      if (a && a.token) {
        bearerTok = a.token;
        userEmail = (a.user && a.user.email) || "";
        return;
      }
    } catch (_) {}
    try {
      const w = JSON.parse(localStorage.getItem(WY_KEY) || "null");
      if (w && w.authToken) {
        bearerTok = w.authToken;
        userEmail = (w.user && w.user.email) || "";
      }
    } catch (_) {}
  }

  function authHeaders(extra) {
    const h = Object.assign({}, extra || {});
    if (bearerTok) h["Authorization"] = "Bearer " + bearerTok;
    if (userEmail) h["X-KidsDesk-Email"] = userEmail;
    return h;
  }

  async function checkStatus() {
    loadStoredAuth();
    const authBadge = document.getElementById("authBadge");
    const r2Badge = document.getElementById("r2Badge");
    const loginPanel = document.getElementById("loginPanel");
    try {
      const r = await fetch("/api/kids/admin/r2-library-status", { headers: authHeaders() });
      const j = await r.json().catch(() => null);
      if (r.ok && j && j.ok) {
        authBadge.className = "badge ok";
        authBadge.textContent = "Signed in: " + (j.email || "Creator");
        loginPanel.style.display = "none";
        if (j.r2Bound) {
          r2Badge.className = "badge ok";
          r2Badge.textContent = "R2 Bucket Connected (" + j.anthologyCount + " anthology files currently in R2)";
        } else {
          r2Badge.className = "badge warn";
          r2Badge.textContent = "R2 Not Bound Yet — Bind KIDSDESK_R2 in Cloudflare Worker Settings";
        }
      } else {
        authBadge.className = "badge warn";
        authBadge.textContent = "Creator Sign-In Needed";
        loginPanel.style.display = "block";
      }
    } catch (e) {
      authBadge.textContent = "Connection error";
    }
  }

  document.getElementById("loginBtn").addEventListener("click", async () => {
    const email = document.getElementById("emIn").value.trim();
    const password = document.getElementById("pwIn").value;
    if (!email || !password) return;
    document.getElementById("loginBtn").disabled = true;
    try {
      const r = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const j = await r.json().catch(() => null);
      if (r.ok && j && j.token) {
        bearerTok = j.token;
        userEmail = (j.user && j.user.email) || email;
        localStorage.setItem(AUTH_KEY, JSON.stringify({ token: bearerTok, user: j.user || { email: userEmail, isAdmin: true } }));
        log("Signed in as " + userEmail);
        await checkStatus();
      } else {
        alert((j && j.error) || "Sign-in failed. Check password.");
      }
    } finally {
      document.getElementById("loginBtn").disabled = false;
    }
  });

  // Low-memory Central Directory ZIP reader using native DecompressionStream('deflate-raw')
  async function parseZipCentralDirectory(blob) {
    const size = blob.size;
    const tailLen = Math.min(size, 131072);
    const tailBuf = await blob.slice(size - tailLen, size).arrayBuffer();
    const tv = new DataView(tailBuf);
    let eocdPos = -1;
    for (let i = tailLen - 22; i >= 0; i--) {
      if (tv.getUint32(i, true) === 0x06054b50) { eocdPos = i; break; }
    }
    if (eocdPos < 0) throw new Error("Invalid ZIP (EOCD not found)");
    const cdSize = tv.getUint32(eocdPos + 12, true);
    const cdOffset = tv.getUint32(eocdPos + 16, true);
    const cdBuf = await blob.slice(cdOffset, cdOffset + cdSize).arrayBuffer();
    const cv = new DataView(cdBuf);
    const dec = new TextDecoder("utf-8");
    const entries = [];
    let p = 0;
    while (p + 46 <= cdBuf.byteLength) {
      if (cv.getUint32(p, true) !== 0x02014b50) break;
      const method = cv.getUint16(p + 10, true);
      const compSize = cv.getUint32(p + 20, true);
      const uncompSize = cv.getUint32(p + 24, true);
      const nameLen = cv.getUint16(p + 28, true);
      const extraLen = cv.getUint16(p + 30, true);
      const commentLen = cv.getUint16(p + 32, true);
      const localHdrOff = cv.getUint32(p + 42, true);
      const name = dec.decode(new Uint8Array(cdBuf, p + 46, nameLen));
      if (!name.endsWith("/") && compSize > 0) {
        entries.push({ name, method, compSize, uncompSize, localHdrOff });
      }
      p += 46 + nameLen + extraLen + commentLen;
    }
    return entries;
  }

  async function extractZipEntryBytes(blob, entry) {
    const lhBuf = await blob.slice(entry.localHdrOff, entry.localHdrOff + 30).arrayBuffer();
    const lv = new DataView(lhBuf);
    if (lv.getUint32(0, true) !== 0x04034b50) throw new Error("Bad local header for " + entry.name);
    const nLen = lv.getUint16(26, true);
    const eLen = lv.getUint16(28, true);
    const dataStart = entry.localHdrOff + 30 + nLen + eLen;
    const compBlob = blob.slice(dataStart, dataStart + entry.compSize);
    if (entry.method === 0) return { buf: await compBlob.arrayBuffer(), rawDeflate: false };
    if (entry.method === 8) {
      try {
        const ds = new DecompressionStream("deflate-raw");
        const stream = compBlob.stream().pipeThrough(ds);
        return { buf: await new Response(stream).arrayBuffer(), rawDeflate: false };
      } catch (_) {
        return { buf: await compBlob.arrayBuffer(), rawDeflate: true };
      }
    }
    throw new Error("Unsupported zip compression method " + entry.method);
  }

  async function convertImageFileToWebpBuffer(file) {
    if (file.name.toLowerCase().endsWith(".webp")) return await file.arrayBuffer();
    const bmp = await createImageBitmap(file);
    const c = document.createElement("canvas");
    c.width = 864; c.height = 1152;
    const ctx = c.getContext("2d");
    ctx.drawImage(bmp, 0, 0, 864, 1152);
    const b = await new Promise(res => c.toBlob(res, "image/webp", 0.85));
    return await b.arrayBuffer();
  }

  async function uploadSingleKey(r2Key, payload, skipExisting) {
    const isObj = payload && typeof payload === "object" && !(payload instanceof ArrayBuffer) && ("buf" in payload);
    const arrayBuf = isObj ? payload.buf : payload;
    const isRawDeflate = Boolean(isObj && payload.rawDeflate);
    if (skipExisting && r2Key.endsWith(".webp")) {
      try {
        const hr = await fetch("/api/kids/r2-media/" + r2Key, { method: "HEAD", cache: "no-store" });
        if (hr.ok) return "skipped";
      } catch (_) {}
    }
    const ct = r2Key.endsWith(".json") ? "application/json" : (r2Key.endsWith(".png") ? "image/png" : (r2Key.endsWith(".jpg") || r2Key.endsWith(".jpeg") ? "image/jpeg" : "image/webp"));
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const r = await fetch("/api/kids/admin/r2-upload-item", {
          method: "POST",
          headers: authHeaders(Object.assign({ "Content-Type": ct, "X-R2-Key": r2Key }, isRawDeflate ? { "X-R2-Encoding": "deflate-raw" } : {})),
          body: arrayBuf
        });
        if (r.ok) return "uploaded";
        const errJ = await r.json().catch(() => ({}));
        if (r.status === 403) throw new Error(errJ.error || "Creator sign-in required");
        if (attempt === 3) throw new Error(errJ.error || ("HTTP " + r.status));
      } catch (e) {
        if (attempt === 3 || String(e.message || "").includes("sign-in")) throw e;
        await new Promise(rs => setTimeout(rs, 600 * attempt));
      }
    }
  }

  async function handleFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const skipExisting = document.getElementById("skipExistingChk").checked;
    const storyOverride = document.getElementById("storyOverrideIn").value.trim().toLowerCase();
    const progText = document.getElementById("progText");
    const barFill = document.getElementById("barFill");

    const tasks = [];
    const looseImages = [];

    for (const f of files) {
      if (f.name.toLowerCase().endsWith(".zip")) {
        log("Indexing " + f.name + " (" + (f.size / 1048576).toFixed(2) + " MB)...");
        const entries = await parseZipCentralDirectory(f);
        log("Found " + entries.length + " files in " + f.name);
        let looseIdx = 1;
        for (const ent of entries) {
          let clean = ent.name.replace(/^\\/+/, "");
          if (clean.includes("__MACOSX") || clean.split("/").pop().startsWith(".")) continue;
          if (clean.startsWith("anthology/") || clean.startsWith("core-art/") || clean.startsWith("book-art/")) {
            tasks.push({ key: clean, getBytes: () => extractZipEntryBytes(f, ent) });
          } else if (storyOverride && /^story-\\d+-\\d+$/.test(storyOverride) && /\\.(webp|png|jpe?g)$/i.test(clean)) {
            const pNum = looseIdx++;
            tasks.push({
              key: "anthology/" + storyOverride + "/page_" + pNum + ".webp",
              getBytes: async () => {
                const rawObj = await extractZipEntryBytes(f, ent);
                if (clean.toLowerCase().endsWith(".webp")) return rawObj;
                const tmpFile = new File([rawObj.buf], clean);
                return await convertImageFileToWebpBuffer(tmpFile);
              }
            });
          }
        }
      } else if (/\\.(webp|png|jpe?g)$/i.test(f.name)) {
        looseImages.push(f);
      }
    }

    if (looseImages.length) {
      if (!storyOverride || !/^story-\\d+-\\d+$/.test(storyOverride)) {
        alert("For loose image files, type the Story ID first (for example: story-04-02 for The Case of the Missing Nothing).");
        return;
      }
      looseImages.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
      looseImages.forEach((imgFile, idx) => {
        tasks.push({
          key: "anthology/" + storyOverride + "/page_" + (idx + 1) + ".webp",
          getBytes: () => convertImageFileToWebpBuffer(imgFile)
        });
      });
    }

    if (!tasks.length) {
      log("No matching anthology/* or core-art/* files found in selection.");
      return;
    }

    let done = 0, uploaded = 0, skipped = 0, failed = 0;
    const total = tasks.length;
    barFill.style.width = "0%";
    progText.textContent = "Uploading 0 / " + total + "...";

    let cursor = 0;
    const CONCURRENCY = 8;
    async function workerLoop() {
      while (cursor < total) {
        const idx = cursor++;
        const t = tasks[idx];
        try {
          const buf = await t.getBytes();
          const res = await uploadSingleKey(t.key, buf, skipExisting);
          if (res === "skipped") skipped++; else uploaded++;
        } catch (err) {
          failed++;
          log("ERROR on " + t.key + ": " + (err.message || err));
          if (String(err.message || "").includes("sign-in")) { cursor = total; break; }
        }
        done++;
        const pct = ((done / total) * 100).toFixed(1);
        barFill.style.width = pct + "%";
        progText.textContent = "Processed " + done + " / " + total + " (" + uploaded + " uploaded, " + skipped + " already in R2, " + failed + " failed)";
      }
    }

    const t0 = Date.now();
    await Promise.all(Array.from({ length: CONCURRENCY }, () => workerLoop()));
    const secs = ((Date.now() - t0) / 1000).toFixed(1);
    log("COMPLETE in " + secs + "s! Uploaded: " + uploaded + ", Skipped (already in R2): " + skipped + ", Failed: " + failed);
    await checkStatus();
  }

  const dz = document.getElementById("dropZone");
  const fi = document.getElementById("fileIn");
  dz.addEventListener("click", () => fi.click());
  fi.addEventListener("change", () => { if (fi.files.length) handleFiles(fi.files); fi.value = ""; });
  dz.addEventListener("dragover", e => { e.preventDefault(); dz.classList.add("drag"); });
  dz.addEventListener("dragleave", () => dz.classList.remove("drag"));
  dz.addEventListener("drop", e => {
    e.preventDefault();
    dz.classList.remove("drag");
    if (e.dataTransfer && e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
  });

  document.getElementById("seedCoreBtn").addEventListener("click", async () => {
    const btn = document.getElementById("seedCoreBtn");
    btn.disabled = true;
    try {
      let round = 0, totalSeeded = 0;
      while (round < 15) {
        const r = await fetch("/api/kids/seed-core-art-r2", { method: "POST" });
        const j = await r.json().catch(() => null);
        if (!j || !j.ok) { log("Seed error: " + JSON.stringify(j)); break; }
        if (!j.r2Bound) { log("R2 bucket is not bound yet on this Worker."); break; }
        totalSeeded += (j.seeded || 0);
        log("Core & Dr. Dirt seed batch " + (round + 1) + ": wrote " + j.seeded + " plates (" + j.remaining + " remaining)");
        if (!j.remaining || j.remaining <= 0) break;
        round++;
      }
      log("All Core & Dr. Dirt plates verified in R2! (Newly seeded this run: " + totalSeeded + ")");
      await checkStatus();
    } finally {
      btn.disabled = false;
    }
  });

  checkStatus();
})();
</script>
</body>
</html>`;
  return new Response(html, {
    status: 200,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
  });
}

async function handleAdminR2LibraryStatus(request, env) {
  const acc = await resolveVerifiedAccount(request, { adminPassword: request.headers.get("X-Admin-Password") || "" }, env);
  if (!acc || (!acc.isRawAdmin && !isMasterCreatorEmail(acc.email))) {
    return jsonResponse({ ok: false, error: "Creator login required" }, 403);
  }
  const r2 = getR2(env);
  let anthologyCount = 0;
  if (r2 && typeof r2.list === "function") {
    try {
      let cursor = undefined;
      for (let page = 0; page < 5; page++) {
        const listed = await r2.list({ prefix: "anthology/", limit: 1000, cursor });
        anthologyCount += (listed && Array.isArray(listed.objects)) ? listed.objects.length : 0;
        if (!listed || !listed.truncated || !listed.cursor) break;
        cursor = listed.cursor;
      }
    } catch (_) {}
  }
  return jsonResponse({ ok: true, email: acc.email, r2Bound: Boolean(r2), anthologyCount });
}

async function handleAdminR2UploadItem(request, env, ctx) {
  const acc = await resolveVerifiedAccount(request, { adminPassword: request.headers.get("X-Admin-Password") || "" }, env);
  if (!acc || (!acc.isRawAdmin && !isMasterCreatorEmail(acc.email))) {
    return jsonResponse({ ok: false, error: "Creator sign-in required (joshtheworstdad@gmail.com)" }, 403);
  }
  const r2 = getR2(env);
  if (!r2) {
    return jsonResponse({ ok: false, error: "KIDSDESK_R2 bucket is not bound in Cloudflare Worker settings yet." }, 500);
  }
  const rawKey = String(request.headers.get("X-R2-Key") || "").trim().replace(/^\/+/, "");
  if (
    !rawKey ||
    rawKey.includes("..") ||
    !/^(anthology|core-art|book-art|free-vault)\/[A-Za-z0-9._\/-]+$/.test(rawKey)
  ) {
    return jsonResponse({ ok: false, error: "Invalid R2 key: " + rawKey }, 400);
  }
  let buf = await request.arrayBuffer();
  if (!buf || buf.byteLength < 8) {
    return jsonResponse({ ok: false, error: "Empty file payload" }, 400);
  }
  if (String(request.headers.get("X-R2-Encoding") || "").toLowerCase() === "deflate-raw") {
    const ds = new DecompressionStream("deflate-raw");
    buf = await new Response(new Blob([buf]).stream().pipeThrough(ds)).arrayBuffer();
  }
  const ct = inferR2MediaContentType(rawKey, request.headers.get("Content-Type") || "");
  await r2.put(rawKey, buf, {
    httpMetadata: { contentType: ct, cacheControl: "public, max-age=31536000, immutable" }
  });
  const edgeCache = (typeof caches !== "undefined" && caches && caches.default) ? caches.default : null;
  if (edgeCache) {
    const reqUrl = new URL(request.url);
    const cacheReq = new Request(reqUrl.origin + "/api/kids/r2-media/" + rawKey, { method: "GET" });
    const delTask = edgeCache.delete(cacheReq).catch(() => {});
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(delTask);
    else await delTask;
  }
  return jsonResponse({ ok: true, key: rawKey, bytes: buf.byteLength });
}

