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
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-KidsDesk-Email, X-Creator-Pin"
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
  const effectiveModel = (options.modelId === ELEVENLABS_ENGLISH_FLASH_MODEL)
    ? ELEVENLABS_ENGLISH_FLASH_MODEL
    : ELEVENLABS_ENGLISH_TURBO_MODEL;
  const normText = text.toLowerCase().replace(/\s+/g, " ").trim();
  const dictWord = normalizeDictionaryWordKey(normText);
  const hash = await sha256Hex(`v74-${effectiveModel}|${requestedVoice}|${normText}`);

  const r2DictWordKey = dictWord ? `orbie-offline-packs/words-v74/${requestedVoice}/${dictWord}.mp3` : "";
  const r2PackPhraseKey = `orbie-offline-packs/phrases-v74/${requestedVoice}/${hash}.mp3`;
  const r2LegacyAudioKey = "";
  const r2WordsKey = `tts/v74/el/${requestedVoice}/${hash}.words.json`;

  const edgeCache = getEdgeCacheObj();
  const cacheUrl = new URL(requestOriginUrl || "https://thekidsdesk.cryptobotman.workers.dev/");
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
    const requestedModel = (options.modelId === ELEVENLABS_ENGLISH_FLASH_MODEL)
      ? ELEVENLABS_ENGLISH_FLASH_MODEL
      : ELEVENLABS_ENGLISH_TURBO_MODEL;
    const modelsToTry = requestedModel === ELEVENLABS_ENGLISH_FLASH_MODEL
      ? [ELEVENLABS_ENGLISH_FLASH_MODEL, ELEVENLABS_ENGLISH_TURBO_MODEL]
      : [ELEVENLABS_ENGLISH_TURBO_MODEL, ELEVENLABS_ENGLISH_FLASH_MODEL];

    for (let mi = 0; mi < modelsToTry.length; mi++) {
      const modelId = modelsToTry[mi];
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
          })
        });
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
      } catch (_) {}
    }
  }

  // Server-to-server upstream ElevenLabs cache-through proxy when this Worker lacks its own ELEVENLABS_API_KEY
  // (Prevents 2-hop browser 503 failovers AND caches returned Orbie audio into local R2 & Edge Cache permanently!)
  if (!elApiKey && !wgTripped) {
    const originHost = (() => { try { return new URL(requestOriginUrl || "").hostname.toLowerCase(); } catch (_) { return ""; } })();
    const upstreams = [
      "https://alongwithyou.app/api/tts",
      "https://can-help-studio.pages.dev/api/tts"
    ].filter((u) => !originHost || u.indexOf(originHost) === -1);
    for (let ui = 0; ui < upstreams.length; ui++) {
      const uCtrl = new AbortController();
      const uTid = setTimeout(() => uCtrl.abort(), 5200);
      try {
        const uResp = await fetch(upstreams[ui], {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text,
            voiceId: requestedVoice,
            modelId: options.modelId || ELEVENLABS_ENGLISH_TURBO_MODEL,
            cachePhrase: true
          }),
          signal: uCtrl.signal
        });
        clearTimeout(uTid);
        if (uResp.ok && (uResp.headers.get("content-type") || "").toLowerCase().includes("audio")) {
          const audioBuf = await uResp.arrayBuffer();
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
        }
      } catch (_) {
        clearTimeout(uTid);
      }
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
    dailyUncachedCap: 420
  });
  if (!res.ok || !res.buf) {
    return jsonResponse({ error: res.error || "TTS service unavailable.", fallback: false }, res.status || 503);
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

let _geminiBillingCooldownUntil = 0;
async function callGeminiJson(env, systemInstruction, userParts, temperature = 0.4, responseSchema = null, fastVoiceOpts = null) {
  const apiKey = getGeminiKey(env);
  if (!apiKey) return null;
  if (Date.now() < _geminiBillingCooldownUntil) return null;
  if (await isKidsDeskWalletGuardTripped(env)) return null;
  bumpKidsDeskHqMetrics(env, { geminiCalls: 1, geminiTextCalls: 1 }).catch(() => {});
  const isFast = Boolean(fastVoiceOpts && fastVoiceOpts.fast);
  const textModels = isFast ? ["gemini-2.5-flash-lite", "gemini-2.5-flash"] : ["gemini-2.5-flash", "gemini-2.5-flash-lite"];

  for (const modelId of textModels) {
    const is25 = modelId.startsWith("gemini-2.5");
    const genCfg = {
      temperature,
      maxOutputTokens: (fastVoiceOpts && fastVoiceOpts.maxTokens) ? fastVoiceOpts.maxTokens : 4096,
      responseMimeType: "application/json"
    };
    if (responseSchema) genCfg.responseSchema = responseSchema;
    if (is25) genCfg.thinkingConfig = { thinkingBudget: 0 };

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const gemCtrl = new AbortController();
    const gemTimeoutMs = isFast ? 3800 : 12000;
    const gemTid = setTimeout(() => gemCtrl.abort(), gemTimeoutMs);
    let resp = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: "user", parts: userParts }],
        generationConfig: genCfg
      }),
      signal: gemCtrl.signal
    }).catch(() => null);
    clearTimeout(gemTid);

    // Fast-fail immediately to Cloudflare Workers AI Llama when Google Cloud Billing / API key returns 401, 403, or 429!
    if (resp && (resp.status === 401 || resp.status === 403 || resp.status === 429)) {
      if (resp.status === 401 || resp.status === 403) {
        _geminiBillingCooldownUntil = Date.now() + 60000;
      }
      return null;
    }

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
    _lastGeminiImageDiag = { code: "missing_key", status: 503, detail: "Our storybook illustrator is resting right now — please try again shortly." };
    return null;
  }
  if (await isKidsDeskWalletGuardTripped(env)) {
    _lastGeminiImageDiag = { code: "wallet_guard", status: 429, detail: "Daily AI safety spend cap reached — try again tomorrow." };
    return null;
  }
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

  const imageModels = [
    "gemini-2.5-flash-image",
    "gemini-2.0-flash-preview-image-generation"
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
        break;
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
      detail: "Our storybook illustrator is temporarily offline — showing instant Storybook Art."
    };
  } else if (sawQuota429) {
    _lastGeminiImageDiag = {
      code: "quota_or_billing",
      status: 429,
      detail: "Our storybook illustrator is busy right now — showing instant Storybook Art."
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
  const acc = await resolveVerifiedAccount(request, body, env);
  if (!acc.isCreator) {
    const sp = await verifySpendPassToken(env, body.spendPassToken, ["book_session", "sibling_create", "char_change"]);
    if (!sp.valid) {
      body.photos = [];
      body = null;
      return jsonResponse({ ok: false, error: sp.error || "Please unlock your Custom Book or Custom Sibling session first." }, 402);
    }
  }
  const cap = await checkAndIncrementRateCap(env, request, body, "photo_to_dna_scan", 8, "daily");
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

function resolveIllustrationStyleSpec(rawStyle) {
  const key = String(rawStyle || "watercolor").trim().toLowerCase();
  return ILLUSTRATION_STYLE_SPECS[key] || ILLUSTRATION_STYLE_SPECS.watercolor;
}

const HEIRLOOM_STORYBOOK_STYLE_LOCK = ILLUSTRATION_STYLE_SPECS.watercolor.pageStyleLock;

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
  let dnaPrompt = String(dna.anatomicalPrompt || dna.promptBlock || "").trim();
  if (!dnaPrompt) return jsonResponse({ ok: false, error: "Missing CharacterDNA blueprint." }, 400);
  // Strip any legacy watercolor-only craftsmanship tail so the chosen artStyle leads cleanly
  dnaPrompt = dnaPrompt.replace(/7\.\s*Art Craftsmanship Lock:[\s\S]*$/i, "").trim();

  const adjustmentNotes = String(body.adjustmentNotes || "").replace(/\s+/g, " ").trim().slice(0, 320);
  if (adjustmentNotes && hasServerKidSafeViolation(adjustmentNotes)) {
    return jsonResponse({ ok: false, error: "Let's use friendly, kid-safe storybook words for character details!" }, 400);
  }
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
    ? ("Update the attached children's picture-book character portrait while keeping the exact same child's core identity on a PLAIN SOLID CREAM-IVORY BACKDROP (#F5F2EB) (ONE single standing full-body child figure, ZERO scenery, ZERO props, ZERO text/letters). " +
       "Visual Art Medium: " + styleSpec.anchorStyleClause + " " +
       "APPLY THESE EXACT ADJUSTMENTS CLEARLY: " + adjustmentNotes + ". Updated character blueprint: " + dnaPrompt)
    : ("Full-body children's picture-book character anchor illustration of ONE single standing child figure (strictly NOT a multi-angle turnaround sheet, strictly ONE single figure) " +
       "on a PLAIN SOLID CREAM-IVORY BACKDROP (#F5F2EB) with ZERO scenery, ZERO background props, ZERO furniture, and ZERO text/letters anywhere. " +
       "Visual Art Medium: " + styleSpec.anchorStyleClause + " " + dnaPrompt);

  const img = await callGeminiMultimodalImage(env, anchorPrompt, prevRef ? [prevRef] : [], "1:1");
  if (!img) {
    const hasKey = Boolean(getGeminiKey(env));
    const code = hasKey ? (_lastGeminiImageDiag.code || "image_unavailable") : "missing_key";
    const msg = !hasKey
      ? "Our storybook illustrator is resting right now — showing instant Storybook Portrait."
      : (_lastGeminiImageDiag.detail || "Our storybook illustrator is busy — showing instant Storybook Portrait.");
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
    storyFormatLabel, storyVibe, storySetting, storyCompanion, storyProp, storyAbout, fullStoryIdea,
    artStyle, customSibling, writingStyle
  } = planOpts;
  const styleSpec = resolveIllustrationStyleSpec(artStyle);
  const isMangaStyle = (styleSpec.id === "manga_bw" || styleSpec.id === "manga_color");
  const isAnimeStyle = (styleSpec.id === "anime_storybook" || styleSpec.id === "anime_cel" || styleSpec.id === "anime_kodomo");
  const useRhyming = !isComic && !isAnimeStyle && ((styleSpec.id === "storybook") || (writingStyle === "rhyming") || (/\b(rhym(?:e|es|ing))\b/i.test(String(storyAbout || "")) && !/\b(no|not|without|non)[\s-]+rhym/i.test(String(storyAbout || ""))));

  const fullCreativeBrief = [
    `Book Style & Format: ${styleSpec.label} — ${storyFormatLabel} (${storyVibe})`,
    `Hero: ${heroName} (age ${heroAge}, grade ${heroGrade})`,
    `Floating Companion Orb: ${orbName} (smooth glowing floating helper sphere)`,
    `Where & Sky Atmosphere: ${storySetting}`,
    `Who Joins ${heroName} & ${orbName}: ${storyCompanion}`,
    storyProp ? `Signature Pocket Item / Gear Carried by ${heroName}: ${storyProp}` : "",
    `Story Spark & Heart: ${storyAbout}`,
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
              storyBeat: { type: "STRING" },
              manpu: { type: "STRING" }
            },
            required: ["speakerRole", "dialogue", "storyBeat"]
          }
        }
      },
      required: ["title", "panels"]
    };
    const mangaAuthorNote = isMangaStyle
      ? `AUTHENTIC ALL-AGES JAPANESE MANGA PACING: Structure the ${panelCount} panels using classic 4-beat Kishotenketsu flow (Ki setup -> Sho bond -> 1 quiet atmospheric Ma reaction panel starting with "... " -> Ten surprising discovery/twist without forced scary villains -> Ketsu warm payoff). Write natural English dialogue (STRICTLY ZERO cringey/broken romaji like 'kawaii desu' or 'senpai'). Set optional 'manpu' emotion icon to "none" on most panels and use "sparkle" (wonder), "sweat" (awkward uh-oh), or "idea" (aha!) on at most 2 panels total. `
      : `Build a lively Sunday-comic story arc across all ${panelCount} panels (vivid arrival -> curious discovery or funny complication -> clever teamwork action -> joyful earned payoff). Set 'manpu' to "none". `;
    const comicAuthorJson = await callGeminiJson(
      env,
      `You are a master children's ${isMangaStyle ? "manga" : "comic book"} writer crafting an original, warm, kid-safe ${panelCount}-panel adventure for ${heroName} (age ${heroAge}). ` +
      (cleanFriendShort ? `Refer to their companion naturally by name as "${cleanFriendShort}" (never include parenthetical labels in dialogue). ` : "") +
      (storyProp ? `Weave ${heroName}'s signature item (${storyProp}) naturally into the action! ` : "") +
      `Honor EVERY detail of the child's setting, sky mood, companions, gear, and story spark below! ` +
      mangaAuthorNote +
      `Write natural, punchy, expressive spoken dialogue (8–18 words per panel, never dry labels, and NEVER include 'Speaker:' prefixes inside dialogue). ` +
      `Assign speakerRole strictly from "hero" | "friend" | "orbie". ` +
      `Return JSON: { "title": "Exciting Title", "panels": [ { "speakerRole": "hero", "dialogue": "...", "storyBeat": "1-sentence visual action description", "manpu": "none" } ] }`,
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
    let arcRule = `1. Write exactly 5 rich illustrated story pages with a genuine arc (Page 1: Vivid arrival & curiosity; Page 2: Unexpected twist, mystery, or funny challenge; Page 3: Exploring & testing a clever idea; Page 4: Big teamwork breakthrough; Page 5: Warm, earned celebration & heart).\n`;
    let storyStyleCraftRule = "";
    if (useRhyming) {
      storyStyleCraftRule = `2. RHYMING STORYBOOK MODE: Write each page as TWO bouncy, musical 4-line rhyming stanzas (8 lines per page, AABB or ABCB storybook meter, separated by \\n\\n). Place character names (${heroName}, ${orbName}${cleanFriendShort ? ", " + cleanFriendShort : ""}) strictly inside the MIDDLE of lines rather than forcing awkward end-rhymes!\n`;
    } else if (styleSpec.id === "anime_storybook") {
      arcRule = `1. AUTHENTIC 4-BEAT KISHOTENKETSU + QUIET MA PAUSE (5 PAGES, ZERO FORCED VILLAINS): Page 1 (Ki - Introduction): Gentle sensory arrival in the world; Page 2 (Sho - Bond): Deepening friendship and noticing small wonders with ${storyProp || "their gear"}; Page 3 (Ma - Quiet Breathing Page): One calm, atmospheric sensory pause (rain tapping leaves, wind across grass, lantern glow, a quiet moment before discovery—keep Page 3 to 25–42 peaceful sensory words); Page 4 (Ten - Unexpected Discovery/Perspective Shift): A wondrous surprise or realization (relying on contrast and curiosity rather than an angry bad guy); Page 5 (Ketsu - Harmony): Warm reconciliation and comfort.\n`;
      storyStyleCraftRule = `2. NATURAL ENGLISH ANIME STORYBOOK PROSE: Write warm, evocative English prose (2 short paragraphs per page separated by \\n\\n; STRICTLY NO rhyming couplets and STRICTLY ZERO gratuitous/broken Japanese romaji like 'kawaii' or 'senpai').\n`;
    } else if (styleSpec.id === "anime_cel") {
      arcRule = `1. AUTHENTIC 5-SCENE ANIME EPISODE ARC: Page 1: Cinematic episode opening & goal; Page 2: Energetic exploration using ${storyProp || "their gear"}; Page 3: Brief atmospheric Ma hush/suspense beat right before the turning point; Page 4: Dynamic teamwork breakthrough (Ten twist); Page 5: Earned victory & warm closing horizon beat hinting at future adventures.\n`;
      storyStyleCraftRule = `2. CRISP ANIME EPISODE PROSE: Write 2 vivid, energetic prose paragraphs per page (50–75 words per page, natural English dialogue, STRICTLY NO rhyming and ZERO broken romaji).\n`;
    } else if (styleSpec.id === "anime_kodomo") {
      storyStyleCraftRule = `2. EARLY-READER KODOMO MODE (AGES 3–7): Write 2 short, cheerful, crystal-clear paragraphs per page (30–48 simple read-aloud words per page, gentle repetition, playful English sound words, STRICTLY NO rhyming couplets and ZERO romaji).\n`;
    } else if (styleSpec.id === "colored_pencil") {
      storyStyleCraftRule = `2. COZY SENSORY PROSE MODE: Write 2 gentle, tactile, sensory picture-book paragraphs per page separated by \\n\\n (approx 50–75 words per page, STRICTLY NO rhyming).\n`;
    } else {
      storyStyleCraftRule = `2. PICTURE-BOOK STORY PROSE MODE (STRICTLY NO RHYMING): Write each page as TWO warm, vivid, natural picture-book prose paragraphs separated by \\n\\n (approx 55–85 words per page, natural expressive sentences and dialogue — strictly DO NOT write rhyming couplets or poems!).\n`;
    }
    const storyAuthorJson = await callGeminiJson(
      env,
      `You are a beloved master children's author writing a 5-spread illustrated book in ${styleSpec.label} style for ${heroName} (age ${heroAge}, grade ${heroGrade}). ` +
      (cleanFriendShort ? `Refer to their companion naturally as "${cleanFriendShort}" (never print parenthetical form labels like "Boy —" inside the story text). ` : "") +
      (storyProp ? `Include ${heroName}'s signature pocket item (${storyProp}) meaningfully in the story! ` : "") +
      `Honor 100% of the child's chosen setting, sky atmosphere, companions, gear, and story spark! ` +
      `LITERARY CRAFT RULES:\n` +
      arcRule +
      storyStyleCraftRule +
      `3. Never lecture or sound preachy; weave heart naturally through action, wonder, and warmth. Never include plant/soil diagnostic lectures.\n` +
      `Return JSON: { "title": "Memorable Book Title", "pages": ["Page 1...", "Page 2...", "Page 3...", "Page 4...", "Page 5..."] }`,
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
    const place = String(storySetting || "the sunny shore").replace(/\s*\([^)]*\)/g, "").trim() || "the sunny shore";
    const plotLow = String(storyAbout || "a clever new invention")
      .replace(/\s*[\u2014\u2013\-]+\s*tone:\s*[A-Za-z0-9,\s'\-]+$/i, "")
      .trim()
      .replace(/[.!?]+$/, "");
    bookTitle = `${heroName} and the Great ${place} Surprise`;
    pages = useRhyming ? [
      `Out at ${place} where the bright morning shone,\nYoung ${heroName} had big plans they couldn't tackle alone.\nBeside them ${pal} carried gear in a stack,\nWhile ${orbName} floated cheering right over their back!\n\nThey laid out their sketches for ${plotLow.toLowerCase()},\nWith gizmos and widgets arranged on display.\nEvery bolt had a purpose, every wheel had a spin,\nAnd ${heroName} grinned wide as the fun could begin!`,
      `Then whoosh came a rumble nobody had planned,\nA sudden commotion swept right cross the land!\nThe crowd looked around with a gasp and a shout,\nWondering how they would ever get out.\n\n"Hold steady!" called ${heroName}, taking aim with a smile,\nWhile ${pal} tightened gears in miraculous style.\nBright ${orbName} lit up like a lantern of blue,\n"Our wacky creation knows just what to do!"`,
      `First ${heroName} flipped switches that wiggled and whirred,\nThe silliest clatter that anyone heard!\nSprings bounced like kangaroos, pulleys went ping,\nAs ${pal} held the lever and steadied the wing.\n\nAt first it rolled sideways and puffed out a bubble,\nWhich looked for a second like double the trouble!\nYet ${heroName} spotted why one little gear slipped,\nAnd anchored the latch right before the frame tipped.`,
      `With one final click the contraption took flight,\nTurning chaos around into pure, cheering delight!\nThe silly design that had looked like a joke\nSaved everything smoothly in one clever stroke!\n\nHigh-fives echoed loudly as ${pal} gave a cheer,\nAnd ${orbName} spun loops in the warm, breezy air.\nEveryone gathered to marvel and see\nHow bold imagination had set the day free!`,
      `As golden light settled all over ${place},\nA proud, happy grin shone on ${heroName}'s bright face.\nWith ${pal} right beside them and ${orbName} aglow,\nThey packed up their toolkit and got set to go.\n\nFor even the goofiest, wildest idea\nCan rescue the moment when teammates stay near.\nAnd ${heroName} headed homeward already inspired\nFor tomorrow's next project whenever required!`
    ] : [
      `Bright morning sunlight sparkled across ${place} as ${heroName} arrived with an armful of colorful plans for ${plotLow.toLowerCase()}. Right beside them, ${pal} helped carry the gear while ${orbName} floated overhead in a warm sky-blue glow.\n\nTogether they spread their sketches out and checked every detail with care. ${heroName} grinned excitedly—everything was ready for their big adventure to begin!`,
      `Suddenly a surprising rumble echoed across ${place}! An unexpected challenge blocked the path ahead, and everyone nearby paused and wondered how to get past it.\n\n"Stay calm, team—we can solve this together!" ${heroName} called out cheerfully. ${pal} stepped right in to help while ${orbName} shone like a bright little lantern to light up the clue.`,
      `At first, ${heroName}'s bold idea wobbled sideways in a funny twist, sending a harmless puff of sparkles into the air! For a moment it looked like things might tip right over.\n\nInstead of giving up, ${heroName} knelt down and spotted the exact latch that had slipped loose. With ${pal} holding the frame steady, they clicked the final piece cleanly into place.`,
      `On the very next try, everything worked wonderfully! Their clever teamwork solved the problem in one smooth motion and opened the path across ${place} again.\n\nHappy cheers rang out as ${pal} celebrated and ${orbName} spun joyful loops through the warm breeze. Everyone gathered around to see how patience and imagination had saved the day.`,
      `As golden afternoon light settled over ${place}, ${heroName} and ${pal} packed up their gear with proud, happy smiles.\n\nWith ${orbName} humming softly beside them on the walk home, ${heroName} was already dreaming up an even bigger adventure for tomorrow!`
    ];
  }
  if (isComic && !rawPanels.length) {
    const pal = cleanFriendShort || orbName;
    const place = String(storySetting || "Adventure Bay").replace(/\s*\([^)]*\)/g, "").trim() || "Adventure Bay";
    const plotLow = String(storyAbout || "our wild new invention")
      .replace(/\s*[\u2014\u2013\-]+\s*tone:\s*[A-Za-z0-9,\s'\-]+$/i, "")
      .trim()
      .replace(/[.!?]+$/, "");
    bookTitle = `${heroName}'s Big ${place} Adventure!`;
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

  const hasCompanion = Boolean((customSibling && customSibling.name) || (storyCompanion && !/^just\s+/i.test(storyCompanion.trim())));
  const customSibDesc = (customSibling && customSibling.name)
    ? `${heroName}'s custom ${customSibling.role || "sibling"} named "${customSibling.name}" (DISTINCT child character with their own dedicated Reference Image 2 blueprint: ${String(customSibling.dnaPrompt || "").slice(0, 260)})`
    : "";
  const directorSys =
    `You are a master children's picture-book Art Director staging cohesive ${styleSpec.label} illustrations (${styleSpec.directorCraftNote}) across ${isComic ? panelCount + " square comic panels" : pages.length + " hardcover spreads"}.\n` +
    `MANDATORY ART-DIRECTION RULES:\n` +
    `1. COMPANION CONSISTENCY LOCK: ${customSibDesc ? `The second child in the story is ${customSibDesc}; summarize their distinct appearance & outfit in 'companionVisualBlueprint' (25–40 words) so they NEVER get confused with or drawn identical to ${heroName}.` : (hasCompanion ? `Create ONE specific 25–40 word 'companionVisualBlueprint' describing the exact non-human pet/creature species, breed, colors, and features of "${storyCompanion}" so they look 100% identical in every scene where they appear.` : `No extra companion besides ${heroName} and ${orbName}; set companionVisualBlueprint to "".`)}\n` +
    `2. WORLD PALETTE LOCK: Create ONE 20–35 word 'worldVisualPalette' locking the architectural/botanical look and color harmony of "${storySetting}".\n` +
    `3. DISTINCT CAMERA & ACTIVE POSES: Give every single ${isComic ? "panel" : "page"} a DIFFERENT cameraAngle (rotate wide establishing vista, low-angle wonder shot, dynamic medium action shot, cozy close-up discovery, golden celebration view) and an active heroActionPose (crouching, climbing, pointing, peering, balancing, cheering — NEVER repeat poses back-to-back, and NEVER use the phrase 'character sheet').\n` +
    `4. RICH ENVIRONMENTAL & SIGNATURE PROP STAGING: In 'sceneStaging', describe concrete foreground, midground, and background story props matching that beat` + (storyProp ? `, keeping ${heroName}'s signature item (${storyProp}) visually consistent whenever held or visible` : ``) + `.` + (isAnimeStyle || isMangaStyle ? ` On quiet Ma beats, frame wide atmospheric negative space (rain, clouds, lantern light, calm horizon). Never wrap any kimono right-over-left (always left-over-right y-shape).` : ``) + `\n` +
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
        manpu: pan.manpu || "none",
        mouthAnchor: (dirScenes[i] && dirScenes[i].mouthAnchor) || { x: pan.speakerRole === "orbie" ? 0.50 : (pan.speakerRole === "friend" ? 0.66 : 0.36), y: pan.speakerRole === "orbie" ? 0.42 : 0.64 }
      }))
    : pages.map((pg, i) => Object.assign({}, dirScenes[i] || {}, { text: pg }));

  return { bookTitle, pages, sceneCards, companionVisualBlueprint, worldVisualPalette, writingStyle: useRhyming ? "rhyming" : "prose" };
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
    .slice(0, 440);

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
      .slice(0, 420);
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

  const orbieRefLabel = orbieRefIdx ? `matching Reference Image ${orbieRefIdx}` : "smooth sky-blue helper orb";
  const orbieShapeLock = sc.orbiePresent !== false
    ? ` Floating nearby is ${orbName} (${orbieRefLabel}): a smooth round glossy sky-blue floating sphere with a soft pale-gold outer glow halo, rosy cheeks, tiny nose dot, and happy black-ink smile — strictly NO arms, NO legs, and strictly NO planetary/Saturn rings.`
    : "";

  const storyBeatExcerpt = String(pageText || sc.storyBeat || sc.dialogue || "").replace(/\s+/g, " ").trim().slice(0, 260);

  if (isComic) {
    return (
      `${styleSpec.pageStyleLock} ` +
      `1:1 square comic panel illustration starring ${heroName}, ${heroRefPhrase} (${conciseHeroReminder}).` +
      longHairReminder +
      companionClause +
      orbieShapeLock +
      ` World & Palette: ${worldVisualPalette}.` +
      ` Scene Staging: ${sc.sceneStaging || storyBeatExcerpt}.` +
      ` Camera Angle: ${sc.cameraAngle || "dynamic medium storybook angle"}.` +
      ` ${heroName}'s Action Pose & Expression: ${sc.heroActionPose || "exploring actively"} with ${sc.expression || "bright expressive wonder"}.` +
      ` Lighting: ${sc.settingLighting || "warm golden storybook light"}.` +
      ` CRITICAL COMIC PANEL FRAMING LOCK: Use a medium-wide anime/manga camera shot showing full faces, expressive eyes, hair, and upper-to-full bodies clearly centered in the middle-to-lower 80% of the 1:1 frame with generous sky/environment margin above the top of their hair (NEVER crop off foreheads or chins), and paint ZERO text, ZERO letters, and ZERO speech bubbles inside the artwork.`
    );
  }

  return (
    `${styleSpec.pageStyleLock} ` +
    `Full-bleed 3:4 vertical hardcover storybook page illustration starring ${heroName}, ${heroRefPhrase} (${conciseHeroReminder}).` +
    longHairReminder +
    companionClause +
    orbieShapeLock +
    ` World & Palette: ${worldVisualPalette}.` +
    ` Scene Staging: ${sc.sceneStaging || storyBeatExcerpt}.` +
    ` Story Moment: "${storyBeatExcerpt}".` +
    ` Camera Angle: ${sc.cameraAngle || "warm wide picture-book composition"}.` +
    ` ${heroName}'s Action Pose & Expression: ${sc.heroActionPose || "interacting naturally with the scene"} with ${sc.expression || "warm expressive emotion"}.` +
    ` Lighting & Atmosphere: ${sc.settingLighting || "warm storybook light"}.` +
    ` Paint ZERO text, ZERO letters, ZERO page numbers, and ZERO borders inside the illustration.`
  );
}

async function paintSingleWaveItem(env, jobId, idx, stateObj) {
  const {
    isComic, includeColoring, heroName, orbName, dna, dnaPrompt,
    heroAnchorUrl, companionVisualBlueprint, worldVisualPalette, pages, sceneCards,
    artStyle, customSibling
  } = stateObj;

  const sc = sceneCards[idx] || {};
  const heroRef = await loadR2ImageAsBase64Ref(env, heroAnchorUrl);
  const siblingRef = (customSibling && customSibling.siblingAnchorUrl && sc.companionPresent !== false)
    ? await loadR2ImageAsBase64Ref(env, customSibling.siblingAnchorUrl)
    : null;
  const orbieRef = (sc.orbiePresent !== false && (_memOrbieAnchorRef || getR2(env))) ? await ensureIsolatedOrbieAnchorRef(env) : null;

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
    orbieRefIdx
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
  const pageArtSpecs = isComic ? [{ kind: "comic", artStyle: resolveIllustrationStyleSpec(stateObj.artStyle).id, panels: builtItems }] : builtItems;

  return {
    id: bookId,
    title: bookTitle,
    author: heroName,
    desc: includeColoring ? "Full-Color + Matching Coloring Edition" : "Full-Color Illustrated Book",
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
  const payM = String(stateObj.paymentMethod || "approved");
  const isFreeComp = /^(promo_|creator_bypass|hq_admin_comp)/.test(payM);
  const amt = isFreeComp ? 0.00 : (includeColoring ? 6.99 : 4.99);
  const net = isFreeComp ? 0.00 : (includeColoring ? 5.60 : 3.97);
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
  const acc = await resolveVerifiedAccount(request, body, env);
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
      if (verifiedBookClaims.tier !== "tier2_699" && planObj.includeColoring) {
        planObj.includeColoring = false;
      }
      const unitCapKey = `kd_sp_units:${verifiedBookClaims.jti}`;
      const paintedSoFar = Number((await kv.get(unitCapKey)) || "0");
      if (paintedSoFar >= 24) {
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

  if (!getGeminiKey(env)) {
    return jsonResponse({ ok: false, error: "Our custom storybook illustrator is temporarily offline — no extra credits were charged.", fallbackPreview: true }, 503);
  }

  const jobId = String(body.jobId || ("bjob_" + Date.now().toString(36))).slice(0, 48);
  const ownerEmail = cap.email || "guest";
  const heroName = String(body.heroName || "Leo").slice(0, 24);
  const friendName = String(body.friendName || "").slice(0, 40);
  const combinedBookInputs = [heroName, friendName, body.storySetting, body.storyCompanion, body.storyAbout, body.storyIdea].map(x => String(x || "")).join(" ");
  if (hasServerKidSafeViolation(combinedBookInputs)) {
    return jsonResponse({ ok: false, error: "Let's keep all character names and story ideas friendly and kid-safe!" }, 400);
  }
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
    // Ensure clean #F5F2EB HeroAnchor.png (in chosen artStyle) + optional SiblingAnchor.png + isolated ringless OrbieAnchor.png
    const cleanHeroDnaPrompt = dnaPrompt.replace(/7\.\s*Art Craftsmanship Lock:[\s\S]*$/i, "").trim();
    let heroAnchorUrl = String(body.heroAnchorUrl || "");
    let heroRef = await loadR2ImageAsBase64Ref(env, heroAnchorUrl);
    if (!heroRef) {
      const ancGen = await callGeminiMultimodalImage(
        env,
        "Full-body children's picture-book character anchor illustration of ONE single standing child figure (strictly NOT a multi-angle turnaround sheet, strictly ONE single figure) on a PLAIN SOLID CREAM-IVORY BACKDROP (#F5F2EB) with zero scenery, zero props, and zero text. Visual Art Medium: " + styleSpec.anchorStyleClause + " " + cleanHeroDnaPrompt,
        [],
        "1:1"
      );
      if (ancGen) {
        heroRef = ancGen;
        heroAnchorUrl = await storeImageInR2OrDataUrl(env, `books/${jobId}/hero_anchor_${artStyle}.png`, ancGen);
      }
    }
    if (customSibling) {
      let sibRef = await loadR2ImageAsBase64Ref(env, customSibling.siblingAnchorUrl);
      if (!sibRef) {
        const sibGen = await callGeminiMultimodalImage(
          env,
          "Full-body children's picture-book character anchor illustration of ONE single standing child figure (strictly NOT a multi-angle turnaround sheet, strictly ONE single figure) on a PLAIN SOLID CREAM-IVORY BACKDROP (#F5F2EB) with zero scenery, zero props, and zero text. Visual Art Medium: " + styleSpec.anchorStyleClause + " " + customSibling.dnaPrompt,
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
            storyFormatLabel, storyVibe, storySetting, storyCompanion: effectiveCompanionLabel, storyProp, storyAbout, fullStoryIdea,
      artStyle, customSibling, writingStyle: String(body.writingStyle || "prose").slice(0, 36)
    });

    const waveState = {
      __waveState: true,
      ownerEmail,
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
  const TTL_90D = 60 * 60 * 24 * 90;

  function escHtml(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  if (request.method === "GET") {
    const pairId = String(url.searchParams.get("pairId") || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
    const keyParam = String(url.searchParams.get("k") || "").trim();
    const wantUi = url.searchParams.get("ui") === "1";
    if (!pairId) return jsonResponse({ ok: false, error: "Missing pairId." }, 400);

    const rec = await kv.get(`kd_parent_remote:${pairId}`, "json").catch(() => null);
    if (!rec) {
      if (wantUi) {
        return new Response(
          `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Orbie Parent Remote</title></head><body style="font-family:system-ui,-apple-system,sans-serif;background:#132a1e;color:#fff9eb;padding:32px;text-align:center;"><h2>Remote Link Expired or Not Found</h2><p>Open <strong>Parent Desk Controls</strong> on your child's kidsDesk and scan the Parent Remote QR code again.</p></body></html>`,
          { status: 404, headers: { "Content-Type": "text/html; charset=utf-8" } }
        );
      }
      return jsonResponse({ ok: false, error: "Remote pair not found." }, 404);
    }

    // Kid's desk polling uses deviceToken; parent's phone uses remoteKey `k`!
    const devTok = String(url.searchParams.get("d") || "").trim();
    const isParentAuth = Boolean(keyParam && rec.remoteKey && keyParam === rec.remoteKey);
    const isDeviceAuth = Boolean(devTok && rec.deviceToken && devTok === rec.deviceToken);
    if (!isParentAuth && !isDeviceAuth) {
      if (wantUi) {
        return new Response(
          `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Unauthorized</title></head><body style="font-family:system-ui,sans-serif;background:#132a1e;color:#fff9eb;padding:32px;text-align:center;"><h2>Invalid Parent Remote Key</h2><p>Please scan the full Parent Remote QR code inside Parent Desk Controls (4-digit PIN required).</p></body></html>`,
          { status: 403, headers: { "Content-Type": "text/html; charset=utf-8" } }
        );
      }
      return jsonResponse({ ok: false, error: "Unauthorized remote key." }, 403);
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
        sleepLockedUntil: rec.sleepLockedUntil || 0
      });
    }

    const kidName = escHtml(rec.kidName || "Your Child");
    const orbName = escHtml(rec.companionName || "Orbie");
    const sch = rec.schedule || { enabled: false, bedtimeHHMM: "20:00", wakeHHMM: "06:30", offerBedtimeStory: true, fiveMinWarning: true };

    const mobileHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1"/>
<title>${orbName} Parent Remote — ${kidName}</title>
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
</style>
</head>
<body>
  <div class="wrap">
    <div class="hdr">
      <div class="orb-dot">&#128302;</div>
      <div>
        <h1>Speak Through ${orbName}</h1>
        <p>${kidName}&rsquo;s Desk Remote &bull; $0 Free Voice (0 Voice Credits)</p>
      </div>
    </div>

    <div id="liveStatusBox" class="status-pill">&#128994; Connected to ${kidName}&rsquo;s Desk. Ready to speak!</div>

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

  function refreshStatus() {
    fetch("/api/kids/parent-remote?pairId=" + encodeURIComponent(pairId) + "&k=" + encodeURIComponent(rKey))
      .then(function(r){ return r.json(); })
      .then(function(d){
        if (!d || !d.ok) return;
        var cmd = d.activeCommand;
        var ds = d.deskStatus || {};
        if (cmd && cmd.status === "acknowledged") {
          stBox.textContent = "✅ " + (d.kidName || "Child") + " heard Orbie & tapped 'Okay, Orbie!' (" + (cmd.ackLabel || "Confirmed") + ")";
        } else if (cmd && cmd.status === "pending") {
          stBox.textContent = "🔊 Waiting for desk to speak: \"" + String(cmd.message || cmd.kind || "").slice(0, 68) + "\"...";
        } else if (ds.detail) {
          stBox.textContent = ds.detail;
        }
      }).catch(function(){});
  }
  setInterval(refreshStatus, 2600);
})();
</script>
</body>
</html>`;
    return new Response(mobileHtml, {
      status: 200,
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
    });
  }

  // POST actions
  const body = await request.json().catch(() => ({}));
  const action = String(body.action || "").trim();

  if (action === "pair") {
    const existingPair = String(body.pairId || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
    let rec = existingPair ? (await kv.get(`kd_parent_remote:${existingPair}`, "json").catch(() => null)) : null;
    const reqDevTok = String(body.deviceToken || "").trim();
    if (!rec || (rec.deviceToken && reqDevTok !== rec.deviceToken)) {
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
      rec.kidName = String(body.kidName || rec.kidName || "Leo").trim().slice(0, 40) || "Leo";
      rec.companionName = String(body.companionName || rec.companionName || "Orbie").trim().slice(0, 24) || "Orbie";
      if (body.schedule && typeof body.schedule === "object") {
        rec.schedule = Object.assign({}, rec.schedule || {}, body.schedule);
      }
      rec.updatedAt = Date.now();
    }
    await kv.put(`kd_parent_remote:${rec.pairId}`, JSON.stringify(rec), { expirationTtl: TTL_90D });
    const remoteUrl = `${url.origin}/r/${encodeURIComponent(rec.pairId)}?k=${encodeURIComponent(rec.remoteKey)}`;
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
  const rec = await kv.get(`kd_parent_remote:${pairId}`, "json").catch(() => null);
  if (!rec) return jsonResponse({ ok: false, error: "Parent Remote session not found." }, 404);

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
    await kv.put(`kd_parent_remote:${pairId}`, JSON.stringify(rec), { expirationTtl: TTL_90D });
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
    await kv.put(`kd_parent_remote:${pairId}`, JSON.stringify(rec), { expirationTtl: TTL_90D });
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
    await kv.put(`kd_parent_remote:${pairId}`, JSON.stringify(rec), { expirationTtl: TTL_90D });
    return jsonResponse({ ok: true, schedule: rec.schedule });
  }

  if (action === "wake_desk") {
    const cmdId = "cmd_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
    rec.sleepLockedUntil = 0;
    rec.activeCommand = {
      cmdId,
      kind: "wake_desk",
      createdAt: Date.now(),
      status: "pending"
    };
    rec.deskStatus = { state: "awake", detail: "☀️ Desk unlocked & woken up by parent!", updatedAt: Date.now() };
    rec.updatedAt = Date.now();
    await kv.put(`kd_parent_remote:${pairId}`, JSON.stringify(rec), { expirationTtl: TTL_90D });
    return jsonResponse({ ok: true, command: rec.activeCommand });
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
    if (typeof body.sleepLockedUntil === "number") {
      rec.sleepLockedUntil = body.sleepLockedUntil;
    }
    rec.updatedAt = Date.now();
    await kv.put(`kd_parent_remote:${pairId}`, JSON.stringify(rec), { expirationTtl: TTL_90D });
    return jsonResponse({ ok: true });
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

  // Glitch 1 Fix: Persist verified Square purchase straight onto user:<email> in WITHYOU_KV so cloud sync never overwrites it!
  try {
    const buyerEmail = String(record.email || (await resolveVerifiedEmail(request, body, env)) || "").trim().toLowerCase();
    if (buyerEmail) {
      const uRec = await getEdgeKV(env).get(`user:${buyerEmail}`, "json").catch(() => null);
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
        } else if (record.itemType === "lesson_pack" && record.itemId) {
          const pidClean = String(record.itemId).trim().toLowerCase();
          pBooks.add("kd-pack-" + pidClean);
          uRec.profile.unlockedKidsPacks = Array.from(new Set([...(uRec.profile.unlockedKidsPacks || []), pidClean]));
        } else if (record.itemType === "parent_uploader" || record.itemId === "kd-parent-book-uploader") {
          pBooks.add("kd-parent-book-uploader");
          uRec.profile.kidsParentUploaderUnlocked = true;
        } else if (record.itemId === "tier2_699") {
          pBooks.add("kids-twin-coloring-pass");
          uRec.profile.kidsTwinColoringPasses = Number(uRec.profile.kidsTwinColoringPasses || 0) + 1;
          uRec.profile.bonusKidsImageCredits = Number(uRec.profile.bonusKidsImageCredits || 0) + 24;
          uRec.profile.kidsParentUploaderUnlocked = true;
        } else if (record.itemId === "tier1_499" || record.itemType === "paid_custom_book") {
          pBooks.add("kids-book-pass");
          uRec.profile.kidsBookPasses = Number(uRec.profile.kidsBookPasses || 0) + 1;
          uRec.profile.bonusKidsImageCredits = Number(uRec.profile.bonusKidsImageCredits || 0) + 12;
          uRec.profile.kidsParentUploaderUnlocked = true;
        }
        uRec.profile.purchasedBooks = Array.from(pBooks);
        uRec.profile.kidsDeskEntitlements = kde;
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
  if (hasServerKidSafeViolation(`${k1} ${k2} ${sk} ${body.worldName || ""}`)) {
    return jsonResponse({ ok: false, error: "Let's keep character names friendly and kid-safe!" }, 400);
  }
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
    const wantFreeRhyme = (body.writingStyle === "rhyming");
    const freeSys = wantFreeRhyme
      ? `You are a beloved children's picture-book author writing a 4-page hardcover storybook set in ${world} starring ${k1}${k2 ? " and " + k2 : ""}${sk ? " with " + sk : ""} and floating helper orb ${orbName}. Write each page as TWO bouncy, musical 4-line rhyming stanzas (8 lines per page, AABB or ABCB storybook meter separated by \n\n, placing character names mid-line so rhymes ring clean and natural) with a real discovery arc and warm humor. Return JSON: { "title": "...", "pages": ["page1", "page2", "page3", "page4"] }`
      : `You are a beloved children's picture-book author writing a 4-page hardcover storybook set in ${world} starring ${k1}${k2 ? " and " + k2 : ""}${sk ? " with " + sk : ""} and floating helper orb ${orbName}. Write each page as TWO warm, vivid, natural picture-book prose paragraphs separated by \n\n (approx 45–70 words per page, natural expressive sentences — strictly NO rhyming couplets or verse!) with a real discovery arc and warm humor. Return JSON: { "title": "...", "pages": ["page1", "page2", "page3", "page4"] }`;
    const j = await callGeminiJson(
      env,
      freeSys,
      [{ text: `Create a 4-page ${wantFreeRhyme ? "rhyming" : "natural prose"} storybook in ${world}.` }],
      0.62
    );
    if (j && Array.isArray(j.pages) && j.pages.length >= 4) return jsonResponse({ ok: true, title: j.title, isVerse: wantFreeRhyme, pages: j.pages.slice(0, 4) });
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
  const cap = await checkAndIncrementRateCap(env, request, body, "kids_stt", 400, "daily");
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
        if (/^(?:thank you(?: for watching)?|thanks(?: for watching)?|subtitles by.*|bye(?:-bye)?|you|\[.*\]|\(.*\))$/i.test(wTx)) {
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
    if (/^(?:thank you(?: for watching)?|thanks(?: for watching)?|subtitles by.*|bye(?:-bye)?|you|\[.*\]|\(.*\))$/i.test(tx)) {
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
        if (/^(?:thank you(?: for watching)?|thanks(?: for watching)?|subtitles by.*|bye(?:-bye)?|you|\[.*\]|\(.*\))$/i.test(wTx)) {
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
  const orbName = String(body.orbName || body.sidekickName || "Orbie").trim().slice(0, 24) || "Orbie";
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
    `3) Do not include the child's name so answers cache cleanly across families.`;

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
async function handleRedrawSinglePage(request, env) {
  const body = await request.json().catch(() => ({}));
  const bookId = String(body.bookId || "").trim();
  const pageIndex = Math.max(0, Number(body.pageIndex || 0));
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
  if (redrawJti) {
    await kv.put(`kd_sp_completed:${redrawJti}`, "1", { expirationTtl: 86400 * 2 }).catch(() => {});
  }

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

async function saveCloudIdentityByEmail(env, rawEmail, kidDeskProfile, kidOrbFace) {
  const email = String(rawEmail || "").trim().toLowerCase();
  if (!email || (!kidDeskProfile && !kidOrbFace)) return null;
  const existing = (await loadCloudIdentityByEmail(env, email)) || {};
  const merged = {
    kidDeskProfile: kidDeskProfile ? sanitizeServerKidDeskProfile(existing.kidDeskProfile, kidDeskProfile) : existing.kidDeskProfile,
    kidOrbFace: kidOrbFace ? sanitizeServerKidOrbFace(existing.kidOrbFace, kidOrbFace) : existing.kidOrbFace,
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
          if (prof.kidDeskProfile || prof.kidOrbFace) {
            await saveCloudIdentityByEmail(env, row.email, prof.kidDeskProfile, prof.kidOrbFace);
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
            if (uRec.profile.kidDeskProfile || uRec.profile.kidOrbFace) {
              await saveCloudIdentityByEmail(env, uEmail, uRec.profile.kidDeskProfile, uRec.profile.kidOrbFace);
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
async function handleBookQuiz(request, env) {
  const body = await request.json().catch(() => ({}));
  const cap = await checkAndIncrementRateCap(env, request, body, "book_quiz", 65, "daily");
  if (!cap.allowed || !getGeminiKey(env)) return jsonResponse({ ok: false }, 503);

  const rawTitle = String(body.title || "Storybook").replace(/^\s*\[(?:TEST|SAMPLE|DRAFT)\]\s*/i, "").trim().slice(0, 100) || "Storybook";
  const text = String(body.text || "").slice(0, 12000);
  const pageCount = Math.max(1, Math.min(60, Number(body.pageCount || 6) || 6));
  const childAge = Math.max(3, Math.min(16, Number(body.childAge || 8) || 8));
  const childGrade = String(body.childGrade !== undefined ? body.childGrade : "").trim().slice(0, 12);
  const readNumber = Math.max(1, Math.min(20, Number(body.readNumber || 1) || 1));
  const prevQs = Array.isArray(body.previousQuestions)
    ? body.previousQuestions.map((s) => String(s || "").trim().slice(0, 160)).filter(Boolean).slice(0, 20)
    : [];

  let targetCount = 6;
  if (childAge <= 6 || pageCount <= 4) {
    targetCount = 5;
  } else if (childAge <= 9 || pageCount <= 8) {
    targetCount = Math.min(8, Math.max(6, pageCount));
  } else {
    targetCount = Math.min(10, Math.max(8, Math.min(10, pageCount)));
  }
  const mcChoiceCount = childAge <= 6 ? 3 : 4;
  const tfTarget = Math.max(2, Math.round(targetCount * 0.3));

  const depthDirective = readNumber >= 2
    ? `RE-READ DEEPENER (Read #${readNumber}): The child has ALREADY read this book before. Do NOT repeat or paraphrase ANY question in PREVIOUS_QUESTIONS. Go noticeably DEEPER than a first read: focus on character motives ("why"), subtle clues across pages, cause-and-effect consequences, what a key word or phrase meant in context, and how the lesson connects to real life—while keeping language clear for a ${childAge}-year-old.`
    : `FIRST READ: Build a smooth story arc from opening events -> middle turning point -> character feelings/motives -> how it resolved -> big takeaway, calibrated naturally for a ${childAge}-year-old${childGrade ? " (grade " + childGrade + ")" : ""}.`;

  const sys = [
    `You are a warm, perceptive human reading partner crafting ${targetCount} reading comprehension questions strictly from the provided [Page N] story text.`,
    "NEVER mention question numbers, totals, or 'Question 1' anywhere. NEVER repeat the book title inside every question.",
    depthDirective,
    `Create EXACTLY ${targetCount} questions ordered sequentially through the story, mixing Multiple Choice (kind='mc') and True/False (kind='tf', include about ${tfTarget} True/False questions spread naturally across the set).`,
    "RULES FOR MULTIPLE CHOICE (kind='mc'):",
    `- Provide EXACTLY ${mcChoiceCount} choices grounded in plausible story ideas/events (each choice concise, clear, 3-11 words). NEVER use silly unrelated joke choices like spaceships or penguins unless those are actually in the book.`,
    `- Set correctIndex to the 0-based index (0..${mcChoiceCount - 1}) of the single genuinely correct choice.`,
    "RULES FOR TRUE/FALSE (kind='tf'):",
    "- Phrase 'q' as a clear, natural true-or-false statement or 'True or false: ...' question about what happened or why in the story.",
    "- Set choices to EXACTLY ['True', 'False'] and correctIndex to 0 (if True) or 1 (if False). Mix both True and False correct answers naturally.",
    "FOR EVERY QUESTION INCLUDE:",
    "- kind: 'mc' or 'tf'",
    "- q: 1 warm, clear, natural spoken question or True/False statement (under 22 words).",
    "- choices: array of strings",
    "- correctIndex: 0-based integer index into choices",
    "- pageIndex: exact 0-based page integer matching the [Page N] tag where the answer clue lives ([Page 1] -> 0, [Page 2] -> 1).",
    "- highlightWords: 3-5 exact content words appearing verbatim on that page.",
    "- hint: 1 gentle Socratic clue pointing to what happened on that page without giving away the answer (under 20 words).",
    "- explainOneSentence: 1 warm, plain-English sentence explaining what really happened on that page (under 22 words).",
    "- echoComplete: 1 warm, natural spoken praise sentence confirming what happened in the story (under 22 words).",
    "- accept: 5-8 key story words or short everyday phrases capturing the right idea if the child answers in their own words."
  ].join("\n");

  const quizSchema = {
    type: "OBJECT",
    properties: {
      questions: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            kind: { type: "STRING" },
            q: { type: "STRING" },
            choices: { type: "ARRAY", items: { type: "STRING" } },
            correctIndex: { type: "INTEGER" },
            pageIndex: { type: "INTEGER" },
            highlightWords: { type: "ARRAY", items: { type: "STRING" } },
            hint: { type: "STRING" },
            explainOneSentence: { type: "STRING" },
            echoComplete: { type: "STRING" },
            accept: { type: "ARRAY", items: { type: "STRING" } }
          },
          required: ["kind", "q", "choices", "correctIndex", "pageIndex", "highlightWords", "hint", "explainOneSentence", "echoComplete", "accept"]
        }
      }
    },
    required: ["questions"]
  };

  const userPayload = `Title: ${rawTitle}\nChild Age: ${childAge}\nRead Number: ${readNumber}\n` +
    (prevQs.length ? `PREVIOUS_QUESTIONS (DO NOT REPEAT):\n- ${prevQs.join("\n- ")}\n` : "") +
    `Story Pages:\n${text}`;

  const j = await callGeminiJson(env, sys, [{ text: userPayload }], 0.35, quizSchema);
  const rawList = (j && Array.isArray(j.questions)) ? j.questions : [];
  if (rawList.length < 3) {
    return jsonResponse({ ok: false }, 502);
  }

  const maxPageIdx = Math.max(0, pageCount - 1);
  const cleanQuestions = rawList.slice(0, 12).map((item, idx) => {
    const isTf = String(item.kind || "").toLowerCase() === "tf" ||
      (Array.isArray(item.choices) && item.choices.length === 2 && /^true$/i.test(String(item.choices[0] || "").trim()));
    let choices = isTf
      ? ["True", "False"]
      : (Array.isArray(item.choices) ? item.choices.map((c) => String(c || "").trim()).filter(Boolean).slice(0, mcChoiceCount) : []);
    if (!isTf && choices.length < 2) {
      choices = ["Yes, right away", "Not at first", "At the very end"].slice(0, mcChoiceCount);
    }
    let cIdx = Number(item.correctIndex || 0);
    if (!Number.isFinite(cIdx) || cIdx < 0 || cIdx >= choices.length) cIdx = 0;
    let pIdx = Number(item.pageIndex);
    if (!Number.isFinite(pIdx)) pIdx = Math.min(maxPageIdx, Math.floor((idx / Math.max(1, rawList.length)) * pageCount));
    pIdx = Math.max(0, Math.min(maxPageIdx, Math.round(pIdx)));

    return {
      kind: isTf ? "tf" : "mc",
      q: String(item.q || "").replace(/\[(?:TEST|SAMPLE|DRAFT)\]\s*/gi, "").replace(/\bQuestion\s*\d+[:.)\s-]*/gi, "").trim(),
      choices,
      correctIndex: cIdx,
      pageIndex: pIdx,
      highlightWords: Array.isArray(item.highlightWords) ? item.highlightWords.map((w) => String(w || "").trim()).filter(Boolean).slice(0, 6) : [],
      hint: String(item.hint || "").trim().slice(0, 180),
      explainOneSentence: String(item.explainOneSentence || "").trim().slice(0, 200),
      echoComplete: String(item.echoComplete || "").trim().slice(0, 200),
      accept: Array.isArray(item.accept) ? item.accept.map((w) => String(w || "").trim()).filter(Boolean).slice(0, 10) : []
    };
  }).filter((q) => q.q.length >= 6);

  const quizCompat = {
    sprout: cleanQuestions,
    explorer: cleanQuestions,
    scholar: cleanQuestions,
    _liveAgeTuned: true,
    _childAge: childAge,
    _readNumber: readNumber
  };
  return jsonResponse({
    ok: cleanQuestions.length >= 3,
    readNumber,
    childAge,
    questions: cleanQuestions,
    quiz: quizCompat
  });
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
  if (!isCorrect) {
    fb = fb.replace(/^(?:ooh[,\s]+|oh[,\s]+|aw[,\s]+)?(?:super\s+close|very\s+close|so\s+close|close\s+one|close|almost(?:\s+there)?|nearly)[!.,\s—–-]*/i, "Not quite—");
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
  const img = await callGeminiMultimodalImage(env, "Warm hand-inked watercolor children's picture-book illustration, zero text: " + prompt, []);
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

function mjCheckCreatorPin(request, env) {
  const expected = String((env && env.CREATOR_PIN) || "1234").trim();
  const provided = String(request.headers.get("X-Creator-Pin") || "").trim();
  return Boolean(provided && provided === expected);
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
      if (!mjCheckCreatorPin(request, env)) return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
      const requests = await mjLoadList(env, MJ_REQ_KEY);
      const ideas = await mjLoadList(env, MJ_IDEA_KEY);
      return jsonResponse({ ok: true, kvConnected: Boolean(getKV(env)), requests, ideas });
    }
    if (url.pathname === "/api/creator-wipe-photos" && request.method === "POST") {
      if (!mjCheckCreatorPin(request, env)) return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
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
      if (!mjCheckCreatorPin(request, env)) return jsonResponse({ ok: false, error: "Unauthorized" }, 401);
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
        version: "v51",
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
    if (url.pathname.startsWith("/api/kids/r2-media/") && request.method === "GET") {
      return handleR2MediaGet(request, env);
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
    if (url.pathname === "/api/kids/update-art-view" && request.method === "POST") {
      return handleUpdateArtView(request, env);
    }
    if (url.pathname === "/api/kids/save-painted-page" && request.method === "POST") {
      return handleSavePaintedPage(request, env);
    }
    if (url.pathname.startsWith("/r/") && request.method === "GET") {
      const shortPairId = decodeURIComponent(url.pathname.slice(3)).replace(/\/+$/, "").trim();
      if (shortPairId) {
        const forwardUrl = new URL(request.url);
        forwardUrl.pathname = "/api/kids/parent-remote";
        forwardUrl.searchParams.set("pairId", shortPairId);
        forwardUrl.searchParams.set("ui", "1");
        return handleParentOrbieRemote(new Request(forwardUrl.toString(), request), env);
      }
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
    if (url.pathname === "/api/storybook-plates" && request.method === "GET") return handleStorybookPlates(request);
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
      const swInline = "// === KIDSDESK v82 FAST OFFLINE BASE DESK + MODULAR \"PACK MY DESK\" SERVICE WORKER ===\nconst CACHE_NAME = \"kidsdesk-pwa-v90-namelink\";\nconst BASE_SHELL_ASSETS = [\n  \"/\",\n  \"/index.html\",\n  \"/meet-josh.html\",\n  \"/orbie-calculator.html\",\n  \"/manifest.json\",\n  \"/icon-192.png\",\n  \"/icon-512.png\",\n  \"/catalog.json\",\n  \"/books/catalog-index.json\"\n];\n\nself.addEventListener(\"install\", (event) => {\n  event.waitUntil(\n    caches.open(CACHE_NAME).then((cache) =>\n      Promise.allSettled(\n        BASE_SHELL_ASSETS.map((assetUrl) =>\n          fetch(assetUrl, { cache: \"reload\", credentials: \"same-origin\" })\n            .then((res) => (res && res.status === 200 ? cache.put(assetUrl, res) : null))\n            .catch(() => null)\n        )\n      )\n    ).then(() => self.skipWaiting())\n  );\n});\n\nself.addEventListener(\"activate\", (event) => {\n  event.waitUntil(\n    caches.keys()\n      .then((keys) => Promise.all(keys.map((k) => (k !== CACHE_NAME ? caches.delete(k) : Promise.resolve()))))\n      .then(() => self.clients.claim())\n  );\n});\n\nself.addEventListener(\"message\", (event) => {\n  const msg = (event && event.data) || {};\n  if (msg.type === \"KD_SKIP_WAITING\") {\n    self.skipWaiting();\n    return;\n  }\n  if (msg.type === \"KD_PURGE_URLS\" && Array.isArray(msg.urls)) {\n    event.waitUntil(\n      caches.open(CACHE_NAME).then((cache) =>\n        Promise.allSettled(\n          msg.urls.map((rawUrl) => {\n            try {\n              const u = new URL(rawUrl, self.location.origin);\n              return Promise.all([\n                cache.delete(rawUrl),\n                cache.delete(u.pathname, { ignoreSearch: true })\n              ]);\n            } catch (_e) {\n              return cache.delete(rawUrl);\n            }\n          })\n        )\n      )\n    );\n  }\n});\n\nasync function fetchWithTimeout(req, init, timeoutMs) {\n  const ctrl = new AbortController();\n  const tid = setTimeout(() => ctrl.abort(), timeoutMs);\n  try {\n    const res = await fetch(req, Object.assign({}, init || {}, { signal: ctrl.signal }));\n    clearTimeout(tid);\n    return res;\n  } catch (err) {\n    clearTimeout(tid);\n    throw err;\n  }\n}\n\nself.addEventListener(\"fetch\", (event) => {\n  const req = event.request;\n  if (req.method !== \"GET\") return;\n  const u = new URL(req.url);\n  if (u.origin !== self.location.origin) return;\n\n  const isMedia = u.pathname.startsWith(\"/api/kids/r2-media/\") || u.pathname === \"/api/book-art\";\n  if (u.pathname.startsWith(\"/api/\") && !isMedia) return;\n\n  const isHtmlNav = req.mode === \"navigate\" || u.pathname === \"/\" || u.pathname === \"/index.html\";\n  const isCatalogOrChunk = u.pathname === \"/catalog.json\" ||\n    u.pathname === \"/books/catalog-index.json\" ||\n    u.pathname.startsWith(\"/books/shelf-\") ||\n    u.pathname.startsWith(\"/packs/\");\n\n  event.respondWith((async () => {\n    const cache = await caches.open(CACHE_NAME);\n    const lookupCached = async () => {\n      if (isHtmlNav) {\n        return (await cache.match(\"/index.html\", { ignoreSearch: true })) ||\n          (await cache.match(\"/\", { ignoreSearch: true }));\n      }\n      return (await cache.match(req)) || (await cache.match(u.pathname, { ignoreSearch: true }));\n    };\n\n    // 1) Instant 0ms offline response when device has Wi-Fi/Cellular turned off\n    if (self.navigator && self.navigator.onLine === false) {\n      const hit = await lookupCached();\n      if (hit) return hit;\n    }\n\n    // 2) R2 book art & static pack/book JSONs: Cache-First with background refresh on catalog indexes\n    if (isMedia || isCatalogOrChunk) {\n      const cachedHit = await lookupCached();\n      if (cachedHit) {\n        if (u.pathname === \"/catalog.json\" || u.pathname === \"/books/catalog-index.json\") {\n          event.waitUntil(\n            fetchWithTimeout(req, { cache: \"no-cache\", credentials: \"same-origin\" }, 4500)\n              .then((fresh) => {\n                if (fresh && fresh.status === 200) return cache.put(u.pathname, fresh.clone());\n              })\n              .catch(() => {})\n          );\n        }\n        return cachedHit;\n      }\n    }\n\n    // 3) Generous 15,000ms network window for full 13 MB HTML updates so mobile Wi-Fi/5G NEVER aborts into stale cached HTML!\n    try {\n      const netRes = await fetchWithTimeout(\n        req,\n        {\n          cache: isHtmlNav ? \"no-store\" : (isMedia ? \"default\" : \"no-cache\"),\n          credentials: \"same-origin\"\n        },\n        isHtmlNav ? 15000 : 8000\n      );\n      if (netRes && netRes.status === 200) {\n        if (isHtmlNav && /[?&](name|kid|n)=/i.test(u.search || \"\")) {\n          const existingShell = await cache.match(\"/index.html\", { ignoreSearch: true });\n          if (!existingShell) cache.put(\"/index.html\", netRes.clone()).catch(() => {});\n        } else {\n          const keyToStore = isHtmlNav ? \"/index.html\" : (isCatalogOrChunk ? u.pathname : req);\n          cache.put(keyToStore, netRes.clone()).catch(() => {});\n        }\n      }\n      return netRes;\n    } catch (_err) {\n      const hit = await lookupCached();\n      return hit || new Response(\"Offline\", { status: 503, headers: { \"Content-Type\": \"text/plain; charset=utf-8\" } });\n    }\n  })());\n});\n";
      return new Response(swInline, {
        status: 200,
        headers: {
          "Content-Type": "application/javascript; charset=utf-8",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
        }
      });
    }
    if (url.pathname === "/manifest.json") {
      const mfInline = JSON.stringify({
        name: "withYou \u2014 kidsDesk",
        short_name: "kidsDesk",
        start_url: "/",
        scope: "/",
        display: "fullscreen",
        orientation: "any",
        background_color: "#d7ba93",
        theme_color: "#ead8b8",
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any maskable" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any maskable" }
        ]
      });
      return new Response(mfInline, {
        status: 200,
        headers: {
          "Content-Type": "application/manifest+json; charset=utf-8",
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
        }
      });
    }

    // v90 Dynamic Personalized Name Tag Open Graph Image (/api/og-nametag.png?name=Maya)
    if ((url.pathname === "/api/og-nametag.png" || url.pathname === "/og-nametag.png") && (request.method === "GET" || request.method === "HEAD")) {
      return handleOgNameTagPngRequest(request, url, ctx);
    }

    // v90 Instant Link Preview Card for iMessage, SMS/RCS, WhatsApp, Messenger, Slack & Discord (avoids 13 MB HTML crawl timeout!)
    const isRootHtmlRoute = (url.pathname === "/" || url.pathname === "/index.html") && (request.method === "GET" || request.method === "HEAD");
    if (isRootHtmlRoute && isSocialLinkPreviewBot(request.headers.get("User-Agent") || "")) {
      const cleanPreviewName = extractKidsDeskNameFromUrl(url);
      const ogMeta = buildKidsDeskOgMetaPayload(url, cleanPreviewName);
      const botHtml = buildFastBotOgPreviewHtml(ogMeta);
      const botHeaders = {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-cache, max-age=0"
      };
      return new Response(request.method === "HEAD" ? null : botHtml, { status: 200, headers: botHeaders });
    }

    // Static Cloudflare Pages Assets (/index.html, /books/*.json, /packs/*.json, /book-art/*.jpg, JS, CSS)
    if (env && env.ASSETS) {
      const assetRes = await env.ASSETS.fetch(request);
      if (assetRes && assetRes.status !== 404) {
        if (url.pathname === "/" || url.pathname === "/index.html") {
          const hdrs = new Headers(assetRes.headers);
          hdrs.set("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0");
          const baseHtmlRes = new Response(assetRes.body, { status: assetRes.status, headers: hdrs });
          if (typeof HTMLRewriter !== "undefined" && request.method === "GET") {
            const cleanBrowserName = extractKidsDeskNameFromUrl(url);
            const ogMeta = buildKidsDeskOgMetaPayload(url, cleanBrowserName);
            const ogTagsHtml =
              '<meta property="og:type" content="website" />' +
              '<meta property="og:site_name" content="kidsDesk" />' +
              '<meta property="og:title" content="' + escapeHtmlAttr(ogMeta.title) + '" />' +
              '<meta property="og:description" content="' + escapeHtmlAttr(ogMeta.desc) + '" />' +
              '<meta property="og:url" content="' + escapeHtmlAttr(ogMeta.pageUrl) + '" />' +
              '<meta property="og:image" content="' + escapeHtmlAttr(ogMeta.img) + '" />' +
              '<meta property="og:image:secure_url" content="' + escapeHtmlAttr(ogMeta.img) + '" />' +
              '<meta property="og:image:type" content="image/png" />' +
              '<meta property="og:image:width" content="680" />' +
              '<meta property="og:image:height" content="356" />' +
              '<meta property="og:image:alt" content="' + escapeHtmlAttr(ogMeta.alt) + '" />' +
              '<meta name="twitter:card" content="summary_large_image" />' +
              '<meta name="twitter:title" content="' + escapeHtmlAttr(ogMeta.title) + '" />' +
              '<meta name="twitter:description" content="' + escapeHtmlAttr(ogMeta.desc) + '" />' +
              '<meta name="twitter:image" content="' + escapeHtmlAttr(ogMeta.img) + '" />';
            let rewriter = new HTMLRewriter().on("head", {
              element(el) { el.prepend(ogTagsHtml, { html: true }); }
            });
            if (ogMeta.hasCustomName) {
              rewriter = rewriter.on('meta[name="apple-mobile-web-app-title"]', {
                element(el) { el.setAttribute("content", ogMeta.appTitle); }
              });
            }
            return rewriter.transform(baseHtmlRes);
          }
          return baseHtmlRes;
        }
        return assetRes;
      }
    }
    // Resilient Edge Fallback for flat 5-file uploads if /books/*, /packs/*, /catalog.json, or /icon-*.png is missing from ASSETS
    if (/^\/(books\/[a-z0-9._-]+\.json|packs\/[a-z0-9._-]+\.json|book-art\/[a-z0-9._-]+\.(?:jpg|jpeg|png|webp)|catalog\.json|icon-(?:192|512)\.png|library-room-bg\.jpg)$/i.test(url.pathname)) {
      try {
        const ghUrl = "https://raw.githubusercontent.com/Drdirtjosh/kidsDesk/main" + url.pathname;
        const ghRes = await fetch(ghUrl, { cf: { cacheTtl: 86400, cacheEverything: true } });
        if (ghRes && ghRes.ok) {
          const lowerPath = url.pathname.toLowerCase();
          const ct = lowerPath.endsWith(".json")
            ? "application/json; charset=utf-8"
            : (lowerPath.endsWith(".png") ? "image/png" : (lowerPath.endsWith(".webp") ? "image/webp" : "image/jpeg"));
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
  const kidName = String(body.kidName || "Explorer").trim().slice(0, 26) || "Explorer";
  const orbName = String(body.orbName || "Orbie").trim().slice(0, 24) || "Orbie";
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

async function handleStorybookPlates(request) {
  const url = new URL(request.url);
  const id = String(url.searchParams.get("id") || "").trim().toLowerCase();
  const list = KIDSDESK_FREE_FABLE_PLATES[id];
  if (!list) return jsonResponse({ ok: false }, 404);
  const pagePhotos = list.map((rawU) => `/api/book-art?b=${encodeURIComponent(id)}&u=${encodeURIComponent(rawU)}`);
  return jsonResponse({ ok: true, bookId: id, pagePhotos });
}

const CLASSIC_GUTENBERG_MAP = {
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

 try {
  const wyClassic = await fetch(`https://alongwithyou.app/api/classic-book?id=${encodeURIComponent(bookId)}`, {
   headers: { "Accept": "application/json" }
  });
  if (wyClassic && wyClassic.ok && (wyClassic.headers.get("Content-Type") || "").includes("json")) {
   const wyJson = await wyClassic.text();
   if (wyJson && wyJson.length > 200 && wyJson.includes('"pages"')) {
    const outWy = new Response(wyJson, {
     status: 200,
     headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=31536000, immutable", "Access-Control-Allow-Origin": "*" }
    });
    if ((env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2) && ctx?.waitUntil) {
     ctx.waitUntil((env.KIDSDESK_MEDIA || env.WITHYOU_AUDIO || env.R2).put(r2Key, wyJson, { httpMetadata: { contentType: "application/json" } }).catch(() => {}));
    }
    if (ctx?.waitUntil) ctx.waitUntil(cache.put(cacheKey, outWy.clone()).catch(() => {}));
    return outWy;
   }
  }
 } catch (_) {}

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

// === KIDSDESK v90 ULTRA-FAST (<2ms CPU) DYNAMIC NAME-TAG OPEN GRAPH PREVIEW & PNG ENGINE ===
const KD_OG_W = 680;
const KD_OG_H = 356;
const KD_OG_PLTE_B64 = "//79/vz3/vv0/Pv1/fnv/fjs/ffr/ffp/fbn/PXl+/Tj+/Pi+vLg+fHe+fDd+O/c+O/b9+7a9+3Z9+7V9uzW9uvW9evV9erU9OrT9OnT9OnR8+jQ8+fP8ujP8ubN8eXL8OTK8OPI7+LH7uPL7+HG7uHF7uDE7d/C7N7B7N2/6+DC69y96tu86tq66dm56Ni36Ne22uPN0s+8cerkVM3H4bqJ5rR747J24rF037B04K5y3q5z3K1y3axw26xx2qtx26pu2apw2Klv1qlw2Khz2Kht1adu2KZr1qZr1KZu06Vs0qVt1KNq06Fm0aJpz6Nrz6Fpz59lz5tgxa+CzKFqy51myJxly5lhyphexZljxJdhyJVcx5Naw5Zgw5NdxZFYw5FZw45Wv6Fvv5Jdvo9awI1WwIxUvI1Yq7iysZhtf6yqQ7u3OqurMp2gLpCXv4tTvYtUvIpUvYlRuopWuolTuohSu4dPuIdRuYRNtohUtoZRtYVQtoNNtIZStIRQsIdWsoNQtYJMsoJOs4BKsX9LsX5JsIFOsH5KrX9Nrn1JrXxIrHxJqntJq3pHqXlHp3dGn3pOmnJHjXBLeXBSgGRBgFYvfVEqe1czW1o+dkwncUgkbkYjOkszMkYvMkYuMUYuMUYtJIWNHmtlIVA3IE82IE81G05GIE41IE01H000H0w0H0szHkkyHUgxHUcwHEcwHEYwakMhZT8fXkElYT0eTkArMUUtK0IrIz0nIzwnIzwmHEUvHEQuIjwmVjkcUjIXG0QuG0MtG0ItGkIsG0EuGkEsGUEsGkAsGkArGUArFz81GT8rGD8rGD8qGT4qGD4qGD0qGD0pGDwpFz0pFzwoFzoxFzsoFzooFjsoFjonFjknFjgmFTglFTclEzIiES0g5dm82M6yysSovLmer66UoaSKk5mAho52eINsanhiXG5YT2NOQVhEM046JkMwGDgmKko1OFZARmFMVG1XY3hicYRuf495jZqEm6aPqbGat72mxsix1NS84t/I8OvT/vbe";
const KD_OG_BG_SCANLINES_B64 = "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";
const KD_OG_SERIF_ATLAS_META = {"ascent":80,"capH":53,"glyphs":{" ":[19,0,0,0,0,0],"!":[28,-1,-54,30,56,0],"\"":[38,-1,-54,40,55,840],"#":[41,-1,-54,43,55,1940],"$":[41,-1,-58,43,65,3123],"%":[67,-1,-55,69,57,4521],"&":[59,-1,-55,61,57,6488],"'":[21,-1,-54,23,55,8227],"(":[30,-1,-59,32,71,8860],")":[30,-1,-59,32,71,9996],"*":[37,-1,-58,39,59,11132],"+":[41,-1,-44,43,45,12283],",":[22,-1,-12,24,25,13251],"-":[23,-1,-25,25,26,13551],".":[22,-1,-13,24,15,13876],"/":[21,-1,-58,24,68,14056],"0":[41,-1,-55,43,57,14872],"1":[41,-1,-54,43,55,16098],"2":[41,-1,-55,43,56,17281],"3":[41,-1,-55,43,57,18485],"4":[41,-1,-54,43,55,19711],"5":[41,-1,-54,43,56,20894],"6":[41,-1,-55,43,57,22098],"7":[41,-1,-54,43,55,23324],"8":[41,-1,-55,43,57,24507],"9":[41,-1,-55,43,57,25733],":":[22,-1,-42,25,44,26959],";":[22,-1,-42,25,55,27509],"<":[41,-1,-47,43,48,28197],"=":[41,-1,-38,43,39,29229],">":[41,-1,-47,43,48,30068],"?":[41,-1,-55,43,57,31100],"@":[68,-1,-54,70,65,32326],"A":[56,-1,-54,58,55,34601],"B":[50,-1,-54,52,55,36196],"C":[49,-1,-55,51,57,37626],"D":[57,-1,-54,59,55,39080],"E":[48,-1,-54,50,55,40703],"F":[46,-1,-54,48,55,42078],"G":[57,-1,-55,59,57,43398],"H":[61,-1,-54,63,55,45080],"I":[30,-1,-54,32,55,46813],"J":[29,-3,-54,33,73,47693],"K":[54,-1,-54,57,55,48898],"L":[48,-1,-54,50,55,50466],"M":[70,-1,-54,72,55,51841],"N":[58,-1,-54,60,55,53821],"O":[58,-1,-55,60,57,55471],"P":[47,-1,-54,49,55,57181],"Q":[58,-1,-55,60,74,58529],"R":[52,-1,-54,55,55,60749],"S":[43,-1,-55,45,57,62262],"T":[48,-1,-54,50,55,63545],"U":[55,-1,-54,57,56,64920],"V":[52,-1,-54,54,55,66516],"W":[79,-1,-54,81,55,68001],"X":[54,-1,-54,56,55,70229],"Y":[51,-1,-54,54,55,71769],"Z":[49,-1,-54,51,55,73254],"[":[31,-1,-58,33,68,74657],"\\":[21,-1,-58,24,68,75779],"]":[31,-1,-58,33,68,76595],"^":[41,-1,-55,43,56,77717],"_":[34,-2,-1,38,13,78921],"`":[25,-1,-58,27,59,79168],"a":[44,-1,-42,46,44,79965],"b":[48,-1,-58,50,60,80977],"c":[39,-1,-42,41,44,82477],"d":[48,-1,-58,50,60,83379],"e":[42,-1,-42,44,44,84879],"f":[30,-1,-59,38,60,85847],"g":[41,-1,-44,44,63,86987],"h":[49,-1,-58,51,59,88373],"i":[26,-1,-59,28,60,89878],"j":[26,-3,-59,30,78,90718],"k":[47,-1,-58,50,59,91888],"l":[26,-1,-58,28,59,93363],"m":[73,-1,-42,75,43,94189],"n":[49,-1,-42,51,43,95802],"o":[45,-1,-42,47,44,96899],"p":[48,-1,-42,50,61,97933],"q":[48,-1,-42,50,61,99458],"r":[39,-1,-42,41,43,100983],"s":[36,-1,-42,38,44,101865],"t":[30,-1,-51,32,53,102701],"u":[49,-1,-41,51,43,103549],"v":[45,-1,-41,47,42,104646],"w":[63,-2,-41,67,42,105633],"x":[48,-1,-41,50,42,107040],"y":[43,-1,-41,45,60,108090],"z":[39,-1,-41,41,42,109440],"{":[33,-1,-58,35,68,110301],"|":[41,-1,-58,43,77,111491],"}":[33,-1,-58,35,68,113147],"~":[41,-1,-35,43,36,114337],"\u2019":[21,-1,-54,23,55,115111],"\u2018":[21,-1,-54,23,55,115744],"\u02bb":[21,-1,-54,23,55,116377],"\u2022":[30,-1,-40,32,41,117010],"\u2014":[74,-2,-23,78,24,117666]}};
const KD_OG_SERIF_ATLAS_B64 = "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";
const KD_OG_SANS_ATLAS_META = {"ascent":22,"capH":16,"glyphs":{" ":[4,0,0,0,0,0],"!":[8,-1,-17,10,18,0],"\"":[10,-1,-17,12,18,90],"#":[19,-1,-17,21,18,198],"$":[14,-1,-19,16,23,387],"%":[22,-1,-17,24,19,571],"&":[17,-1,-17,19,19,799],"'":[7,-1,-17,9,18,980],"(":[8,-1,-17,10,22,1061],")":[8,-1,-17,10,22,1171],"*":[11,-1,-17,13,18,1281],"+":[14,-1,-12,16,13,1398],",":[8,-1,-4,10,9,1502],"-":[13,-1,-8,15,9,1547],".":[8,-1,-4,10,5,1615],"/":[11,-1,-16,13,20,1640],"0":[15,-1,-17,17,19,1770],"1":[8,-1,-17,10,18,1932],"2":[13,-1,-17,15,18,2022],"3":[13,-1,-17,15,19,2157],"4":[14,-1,-17,16,18,2300],"5":[13,-1,-17,15,19,2444],"6":[13,-1,-17,15,19,2587],"7":[12,-1,-17,14,18,2730],"8":[13,-1,-17,15,19,2856],"9":[13,-1,-17,15,18,2999],":":[8,-1,-13,10,14,3134],";":[8,-1,-13,10,18,3204],"<":[14,-1,-13,16,14,3294],"=":[14,-1,-10,16,11,3406],">":[14,-1,-13,16,14,3494],"?":[12,-1,-17,14,18,3606],"@":[19,-1,-15,21,21,3732],"A":[15,-1,-17,17,18,3953],"B":[15,-1,-17,17,18,4106],"C":[16,-1,-17,18,19,4259],"D":[16,-1,-17,18,18,4430],"E":[12,-1,-17,15,18,4592],"F":[12,-1,-17,14,18,4727],"G":[17,-1,-17,19,19,4853],"H":[15,-1,-17,17,18,5034],"I":[6,-1,-17,8,18,5187],"J":[8,-1,-17,10,18,5259],"K":[14,-1,-17,17,18,5349],"L":[11,-1,-17,14,18,5502],"M":[19,-1,-17,21,18,5628],"N":[16,-1,-17,18,18,5817],"O":[18,-1,-17,20,19,5979],"P":[14,-1,-17,16,18,6169],"Q":[18,-1,-17,20,20,6313],"R":[14,-1,-17,16,18,6513],"S":[14,-1,-17,16,19,6657],"T":[11,-1,-17,14,18,6809],"U":[15,-1,-17,17,19,6935],"V":[15,-1,-17,17,18,7097],"W":[21,-1,-17,24,18,7250],"X":[14,-1,-17,16,18,7466],"Y":[14,-1,-17,16,18,7610],"Z":[12,-1,-17,14,18,7754],"[":[9,-1,-17,11,22,7880],"\\":[11,-1,-16,13,20,8001],"]":[9,-1,-17,11,22,8131],"^":[14,-1,-17,16,18,8252],"_":[14,-1,-1,16,5,8396],"`":[8,-1,-19,10,20,8436],"a":[12,-1,-13,14,15,8536],"b":[14,-1,-17,16,19,8641],"c":[13,-1,-13,15,15,8793],"d":[14,-1,-17,16,19,8906],"e":[13,-1,-13,15,15,9058],"f":[9,-1,-17,11,18,9171],"g":[14,-1,-13,16,19,9270],"h":[12,-1,-17,14,18,9422],"i":[5,-1,-17,7,18,9548],"j":[5,-3,-17,9,23,9611],"k":[12,-1,-17,14,18,9715],"l":[5,-1,-17,7,18,9841],"m":[19,-1,-13,21,14,9904],"n":[12,-1,-13,14,14,10051],"o":[14,-1,-13,16,15,10149],"p":[14,-1,-13,16,19,10269],"q":[14,-1,-13,16,19,10421],"r":[8,-1,-13,10,14,10573],"s":[11,-1,-13,13,15,10643],"t":[9,-1,-16,11,18,10741],"u":[12,-1,-13,14,15,10840],"v":[12,-1,-13,14,14,10945],"w":[19,-1,-13,21,14,11043],"x":[12,-1,-13,14,14,11190],"y":[12,-1,-13,15,19,11288],"z":[10,-1,-13,12,14,11431],"{":[8,-1,-17,10,22,11515],"|":[8,-1,-19,10,24,11625],"}":[8,-1,-17,10,22,11745],"~":[14,-1,-9,16,10,11855],"\u2019":[8,-1,-17,10,18,11935],"\u2018":[8,-1,-17,10,18,12025],"\u02bb":[13,-1,-17,15,18,12115],"\u2022":[14,-1,-11,16,12,12250],"\u2014":[21,-1,-8,23,9,12346]}};
const KD_OG_SANS_ATLAS_B64 = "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";

const KD_LINK_BAD_WORDS = /\b(fuck|shit|bitch|asshole|bastard|dick|cock|pussy|cunt|slut|whore|nigger|nigga|faggot|fag|retard|porn|sex|nude|naked|penis|vagina|boobs|kill|murder|suicide|rape|nazi|hitler)\b/i;

function sanitizeKidsDeskLinkName(rawInput) {
  if (!rawInput) return "";
  let s = String(rawInput || "")
    .replace(/[\u0000-\u001F\u007F<>`"\\]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  s = s.replace(/[^A-Za-z0-9 '\u2019\u02BB.\-&!]/g, "").replace(/\s+/g, " ").trim();
  if (!s) return "";
  if (KD_LINK_BAD_WORDS.test(s)) return "";
  if (typeof hasServerKidSafeViolation === "function" && hasServerKidSafeViolation(s)) return "";
  if (s.length > 16) s = s.slice(0, 16).trim();
  if (s === s.toLowerCase() && /[a-z]/.test(s)) {
    s = s.replace(/(^|[\s\-'])([a-z])/g, (_, p1, p2) => p1 + p2.toUpperCase());
  }
  return s;
}

function extractKidsDeskNameFromUrl(urlObj) {
  if (!urlObj || !urlObj.searchParams) return "";
  const raw = urlObj.searchParams.get("name") || urlObj.searchParams.get("kid") || urlObj.searchParams.get("n") || "";
  return sanitizeKidsDeskLinkName(raw);
}

function escapeHtmlAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function makePossessiveKidLabel(kidName) {
  if (!kidName) return "Your";
  return kidName + (/s$/i.test(kidName) ? "\u2019" : "\u2019s");
}

function makePossessiveDeskTitle(kidName) {
  if (!kidName) return "kidsDesk";
  return makePossessiveKidLabel(kidName) + " Desk \u2014 kidsDesk";
}

function isSocialLinkPreviewBot(userAgent) {
  if (!userAgent) return false;
  return /(Facebot|facebookexternalhit|Twitterbot|WhatsApp|Slackbot|Discordbot|TelegramBot|LinkedInBot|Pinterest|Snapchat|Google-PageRenderer|LinkPreview|vkShare|Applebot|Embedly|Iframely|SkypeUriPreview|Signal|redditbot|Quora Link Preview)/i.test(String(userAgent));
}

let _kdOgAssetsPromise = null;
function getDecodedOgAssets() {
  if (_kdOgAssetsPromise) return _kdOgAssetsPromise;
  _kdOgAssetsPromise = (async () => {
    function b64ToBytes(b64) {
      const bin = atob(b64);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      return arr;
    }
    async function inflateB64(b64) {
      const comp = b64ToBytes(b64);
      const ds = new DecompressionStream("deflate");
      const w = ds.writable.getWriter();
      w.write(comp);
      w.close();
      const chunks = [];
      const r = ds.readable.getReader();
      let total = 0;
      while (true) {
        const { done, value } = await r.read();
        if (done) break;
        chunks.push(value);
        total += value.length;
      }
      const out = new Uint8Array(total);
      let pos = 0;
      for (const c of chunks) { out.set(c, pos); pos += c.length; }
      return out;
    }
    const plteBytes = b64ToBytes(KD_OG_PLTE_B64);
    const [bgScanlines, serifBytes, sansBytes] = await Promise.all([
      inflateB64(KD_OG_BG_SCANLINES_B64),
      inflateB64(KD_OG_SERIF_ATLAS_B64),
      inflateB64(KD_OG_SANS_ATLAS_B64)
    ]);
    return { plteBytes, bgScanlines, serifBytes, sansBytes };
  })();
  return _kdOgAssetsPromise;
}

let _kdCrcTable = null;
function kdCrc32(buf) {
  if (!_kdCrcTable) {
    _kdCrcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      _kdCrcTable[n] = c >>> 0;
    }
  }
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < buf.length; i++) {
    crc = _kdCrcTable[(crc ^ buf[i]) & 0xFF] ^ (crc >>> 8);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function kdPngChunk(typeStr, dataBytes) {
  const len = dataBytes.length;
  const out = new Uint8Array(12 + len);
  const dv = new DataView(out.buffer);
  dv.setUint32(0, len, false);
  for (let i = 0; i < 4; i++) out[4 + i] = typeStr.charCodeAt(i);
  out.set(dataBytes, 8);
  dv.setUint32(8 + len, kdCrc32(out.subarray(4, 8 + len)), false);
  return out;
}

function kdStampIndexedText(scanlines, W, H, text, cx, cyVal, meta, bytes, maxW, baseScale, rampBaseIdx) {
  const rowStride = W + 1;
  let scale = baseScale;
  let totalW = 0;
  for (const ch of text) {
    const g0 = meta.glyphs[ch] || meta.glyphs["?"];
    if (g0) totalW += g0[0] * scale;
  }
  if (totalW > maxW && totalW > 0) {
    scale = scale * (maxW / totalW);
    totalW = maxW;
  }
  let penX = cx - totalW * 0.5;
  const baselineY = cyVal + (meta.capH * 0.5) * scale;

  for (const ch of text) {
    const gl = meta.glyphs[ch] || meta.glyphs[" "];
    if (!gl) continue;
    const [adv, gx0, gy0, gw, gh, offset] = gl;
    if (gw > 0 && gh > 0) {
      const dstX0 = penX + gx0 * scale;
      const dstY0 = baselineY + gy0 * scale;
      const ix0 = Math.max(0, Math.floor(dstX0));
      const iy0 = Math.max(0, Math.floor(dstY0));
      const ix1 = Math.min(W, Math.ceil(dstX0 + gw * scale));
      const iy1 = Math.min(H, Math.ceil(dstY0 + gh * scale));
      const invScale = 1 / scale;
      for (let py = iy0; py < iy1; py++) {
        const srcY = (py + 0.5 - dstY0) * invScale;
        if (srcY < -0.4 || srcY >= gh + 0.4) continue;
        const cyC = srcY < 0 ? 0 : (srcY > gh - 1 ? gh - 1 : srcY);
        const y0 = cyC | 0, y1 = y0 + 1 < gh ? y0 + 1 : y0;
        const ty = cyC - y0;
        const rowBase = py * rowStride + 1;
        for (let px = ix0; px < ix1; px++) {
          const srcX = (px + 0.5 - dstX0) * invScale;
          if (srcX < -0.4 || srcX >= gw + 0.4) continue;
          const cxC = srcX < 0 ? 0 : (srcX > gw - 1 ? gw - 1 : srcX);
          const x0 = cxC | 0, x1 = x0 + 1 < gw ? x0 + 1 : x0;
          const tx = cxC - x0;

          const i00 = y0 * gw + x0, i10 = y0 * gw + x1;
          const i01 = y1 * gw + x0, i11 = y1 * gw + x1;
          const b00 = bytes[offset + (i00 >> 1)], b10 = bytes[offset + (i10 >> 1)];
          const b01 = bytes[offset + (i01 >> 1)], b11 = bytes[offset + (i11 >> 1)];
          const a00 = (i00 & 1) ? (b00 & 15) : (b00 >> 4);
          const a10 = (i10 & 1) ? (b10 & 15) : (b10 >> 4);
          const a01 = (i01 & 1) ? (b01 & 15) : (b01 >> 4);
          const a11 = (i11 & 1) ? (b11 & 15) : (b11 >> 4);
          const aTop = a00 + (a10 - a00) * tx;
          const aBot = a01 + (a11 - a01) * tx;
          const nib = Math.round(aTop + (aBot - aTop) * ty);
          if (nib >= 2) {
            const targetIdx = rampBaseIdx + (nib > 15 ? 15 : nib - 1);
            const cur = scanlines[rowBase + px];
            if (cur < rampBaseIdx || targetIdx > cur) {
              scanlines[rowBase + px] = targetIdx;
            }
          }
        }
      }
    }
    penX += adv * scale;
  }
}

async function renderKidsDeskNameTagOgPng(rawName) {
  const kidName = sanitizeKidsDeskLinkName(rawName) || "Leo";
  const { plteBytes, bgScanlines, serifBytes, sansBytes } = await getDecodedOgAssets();
  const scanlines = bgScanlines.slice();

  // Stamp kid's name across the Name Tag Tent (ramp indices 224..239)
  kdStampIndexedText(scanlines, KD_OG_W, KD_OG_H, kidName, 402, 207, KD_OG_SERIF_ATLAS_META, serifBytes, 324, 1.0, 224);

  // Stamp bottom callout pill invitation (ramp indices 240..255)
  const subLabel = "Tap to open " + makePossessiveKidLabel(kidName) + " desk with Orbie!";
  kdStampIndexedText(scanlines, KD_OG_W, KD_OG_H, subLabel, KD_OG_W * 0.5, 321, KD_OG_SANS_ATLAS_META, sansBytes, 404, 0.92, 240);

  const cs = new CompressionStream("deflate");
  const writer = cs.writable.getWriter();
  writer.write(scanlines);
  writer.close();
  const parts = [];
  const reader = cs.readable.getReader();
  let idatLen = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value);
    idatLen += value.length;
  }
  const idat = new Uint8Array(idatLen);
  let pos = 0;
  for (const p of parts) { idat.set(p, pos); pos += p.length; }

  const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = new Uint8Array(13);
  const dv = new DataView(ihdr.buffer);
  dv.setUint32(0, KD_OG_W, false);
  dv.setUint32(4, KD_OG_H, false);
  ihdr[8] = 8; // 8-bit
  ihdr[9] = 3; // Indexed-color (PLTE)
  const cIhdr = kdPngChunk("IHDR", ihdr);
  const cPlte = kdPngChunk("PLTE", plteBytes);
  const cIdat = kdPngChunk("IDAT", idat);
  const cIend = kdPngChunk("IEND", new Uint8Array(0));
  const out = new Uint8Array(sig.length + cIhdr.length + cPlte.length + cIdat.length + cIend.length);
  let off = 0;
  for (const b of [sig, cIhdr, cPlte, cIdat, cIend]) { out.set(b, off); off += b.length; }
  return out;
}

function buildKidsDeskOgMetaPayload(urlObj, cleanName) {
  const origin = urlObj.origin;
  if (cleanName) {
    const title = makePossessiveDeskTitle(cleanName);
    const poss = makePossessiveKidLabel(cleanName);
    const desc = "Tap to open " + poss + " personalized wooden desk with Orbie \u2014 stories, drawing, games & voice learning!";
    const img = origin + "/api/og-nametag.png?name=" + encodeURIComponent(cleanName) + "&v=90";
    const pageUrl = origin + "/?name=" + encodeURIComponent(cleanName);
    const alt = poss + " Name Tag on kidsDesk with Orbie";
    const appTitle = poss + " Desk";
    return { title, desc, img, pageUrl, alt, appTitle, hasCustomName: true };
  }
  return {
    title: "kidsDesk \u2014 Personalized Wooden Desk with Orbie",
    desc: "Stories, drawing, talking calculator, spelling blocks, and voice-guided learning with Orbie!",
    img: origin + "/api/og-nametag.png?name=kidsDesk&v=90",
    pageUrl: origin + "/",
    alt: "kidsDesk wooden school desk with Orbie",
    appTitle: "kidsDesk",
    hasCustomName: false
  };
}

function buildFastBotOgPreviewHtml(meta) {
  const t = escapeHtmlAttr(meta.title);
  const d = escapeHtmlAttr(meta.desc);
  const img = escapeHtmlAttr(meta.img);
  const u = escapeHtmlAttr(meta.pageUrl);
  const alt = escapeHtmlAttr(meta.alt);
  const origin = new URL(meta.pageUrl).origin;
  return "<!DOCTYPE html><html lang=\"en\"><head>" +
    "<meta charset=\"UTF-8\" />" +
    "<title>" + t + "</title>" +
    "<meta name=\"description\" content=\"" + d + "\" />" +
    "<meta property=\"og:type\" content=\"website\" />" +
    "<meta property=\"og:site_name\" content=\"kidsDesk\" />" +
    "<meta property=\"og:title\" content=\"" + t + "\" />" +
    "<meta property=\"og:description\" content=\"" + d + "\" />" +
    "<meta property=\"og:url\" content=\"" + u + "\" />" +
    "<meta property=\"og:image\" content=\"" + img + "\" />" +
    "<meta property=\"og:image:secure_url\" content=\"" + img + "\" />" +
    "<meta property=\"og:image:type\" content=\"image/png\" />" +
    "<meta property=\"og:image:width\" content=\"680\" />" +
    "<meta property=\"og:image:height\" content=\"356\" />" +
    "<meta property=\"og:image:alt\" content=\"" + alt + "\" />" +
    "<meta name=\"twitter:card\" content=\"summary_large_image\" />" +
    "<meta name=\"twitter:title\" content=\"" + t + "\" />" +
    "<meta name=\"twitter:description\" content=\"" + d + "\" />" +
    "<meta name=\"twitter:image\" content=\"" + img + "\" />" +
    "<link rel=\"icon\" type=\"image/png\" href=\"" + escapeHtmlAttr(origin + "/icon-192.png") + "\" />" +
    "<link rel=\"apple-touch-icon\" href=\"" + escapeHtmlAttr(origin + "/icon-512.png") + "\" />" +
    "</head><body><h1>" + t + "</h1><p>" + d + "</p></body></html>";
}

async function handleOgNameTagPngRequest(request, url, ctx) {
  const cleanName = extractKidsDeskNameFromUrl(url) || "kidsDesk";
  const cache = (typeof caches !== "undefined" && caches.default) ? caches.default : null;
  const cacheKeyUrl = new URL(request.url);
  cacheKeyUrl.pathname = "/__kd_og_nametag_cache_v90/" + encodeURIComponent(cleanName) + ".png";
  cacheKeyUrl.search = "";
  const cacheReq = new Request(cacheKeyUrl.toString(), { method: "GET" });

  if (cache) {
    try {
      const hit = await cache.match(cacheReq);
      if (hit) {
        if (request.method === "HEAD") {
          return new Response(null, { status: 200, headers: hit.headers });
        }
        return hit;
      }
    } catch (_ce) {}
  }

  const pngBytes = await renderKidsDeskNameTagOgPng(cleanName);
  const headers = {
    "Content-Type": "image/png",
    "Content-Length": String(pngBytes.byteLength),
    "Cache-Control": "public, max-age=604800, s-maxage=604800",
    "Access-Control-Allow-Origin": "*"
  };
  const fullRes = new Response(pngBytes, { status: 200, headers });
  if (cache) {
    const putPromise = cache.put(cacheReq, fullRes.clone()).catch(() => {});
    if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(putPromise);
  }
  if (request.method === "HEAD") {
    return new Response(null, { status: 200, headers });
  }
  return fullRes;
}

