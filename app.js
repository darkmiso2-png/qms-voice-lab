// ============================================================================
// QMS Voice Lab — Normalization Engine (strictly per qms_tts_tz.md) + Web Audio
// ============================================================================

const VOICES_CATALOG = [
  // === СБЕР SALUTESPEECH (Коммерческие голоса 24 кГц) ===
  {
    id: "sber_may",
    name: "Марфа",
    gender: "female",
    genderLabel: "Жен.",
    role: "Гостеприимный QSR",
    desc: "Тёплый, мягкий и приветливый • May",
    native: true,
    sber: true,
    yandex: false,
    topRu: false,
    offline: false,
    engine: "SaluteSpeech",
  },
  {
    id: "sber_nec",
    name: "Наталья",
    gender: "female",
    genderLabel: "Жен.",
    role: "Классический диктор",
    desc: "Чистая дикция для шумного зала • Nec",
    native: true,
    sber: true,
    yandex: false,
    topRu: false,
    offline: false,
    engine: "SaluteSpeech",
  },
  {
    id: "sber_bys",
    name: "Борис",
    gender: "male",
    genderLabel: "Муж.",
    role: "Тёплый уверенный",
    desc: "Приятный и спокойный мужской • Bys",
    native: true,
    sber: true,
    yandex: false,
    topRu: false,
    offline: false,
    engine: "SaluteSpeech",
  },
  // === YANDEX SPEECHKIT v3 (Коммерческие QSR голоса для РФ и СНГ) ===
  {
    id: "ya_marina",
    name: "Марина",
    gender: "female",
    genderLabel: "Жен.",
    role: "Гостеприимный QSR",
    desc: "Мягкий, современный • friendly",
    native: true,
    yandex: true,
    topRu: false,
    offline: false,
    engine: "Yandex v3",
  },
  {
    id: "ya_masha",
    name: "Маша",
    gender: "female",
    genderLabel: "Жен.",
    role: "Улыбчивый и живой",
    desc: "Дружелюбная подача • friendly",
    native: true,
    yandex: true,
    topRu: false,
    offline: false,
    engine: "Yandex v3",
  },
  {
    id: "ya_dasha",
    name: "Даша",
    gender: "female",
    genderLabel: "Жен.",
    role: "Тёплый душевный",
    desc: "Естественный мягкий тон • friendly",
    native: true,
    yandex: true,
    topRu: false,
    offline: false,
    engine: "Yandex v3",
  },
  {
    id: "ya_lera",
    name: "Лера",
    gender: "female",
    genderLabel: "Жен.",
    role: "Светлый энергичный",
    desc: "Бодрый приветливый • friendly",
    native: true,
    yandex: true,
    topRu: false,
    offline: false,
    engine: "Yandex v3",
  },
  {
    id: "ya_alena",
    name: "Алёна",
    gender: "female",
    genderLabel: "Жен.",
    role: "Тёплый дикторский",
    desc: "Эталонная дикция в шуме • good",
    native: true,
    yandex: true,
    topRu: false,
    offline: false,
    engine: "Yandex v3",
  },
  {
    id: "ya_jane",
    name: "Джейн",
    gender: "female",
    genderLabel: "Жен.",
    role: "Бархатистый добрый",
    desc: "Выразительный и спокойный • good",
    native: true,
    yandex: true,
    topRu: false,
    offline: false,
    engine: "Yandex v3",
  },
  {
    id: "ya_alexander",
    name: "Александр",
    gender: "male",
    genderLabel: "Муж.",
    role: "Тёплый мужской",
    desc: "Располагающий дружелюбный • good",
    native: true,
    yandex: true,
    topRu: false,
    offline: false,
    engine: "Yandex v3",
  },
  {
    id: "ya_kirill",
    name: "Кирилл",
    gender: "male",
    genderLabel: "Муж.",
    role: "Уверенный диктор",
    desc: "Чёткий и спокойный в шуме • good",
    native: true,
    yandex: true,
    topRu: false,
    offline: false,
    engine: "Yandex v3",
  },
  // === ПРОТОТИПЫ (Edge Neural / Silero v5 / Piper / Multilingual) ===
  {
    id: "svetlana",
    name: "Светлана",
    gender: "female",
    genderLabel: "Жен.",
    role: "Гостеприимный QSR",
    desc: "Мягкий, чистый русский • РФ и СНГ",
    native: true,
    yandex: false,
    topRu: true,
    offline: false,
    engine: "Edge Neural",
  },
  {
    id: "silero_xenia",
    name: "Ксения",
    gender: "female",
    genderLabel: "Жен.",
    role: "Тёплый и живой",
    desc: "Естественный русский • без акцента",
    native: true,
    topRu: true,
    offline: true,
    engine: "Silero v5",
  },
  {
    id: "silero_baya",
    name: "Бая",
    gender: "female",
    genderLabel: "Жен.",
    role: "Звонкий и приветливый",
    desc: "Бодрый гостеприимный тон для зала",
    native: true,
    topRu: true,
    offline: true,
    engine: "Silero v5",
  },
  {
    id: "silero_kseniya",
    name: "Ксения диктор",
    gender: "female",
    genderLabel: "Жен.",
    role: "Спокойный диктор",
    desc: "Ровная чёткая артикуляция цифр",
    native: true,
    topRu: true,
    offline: true,
    engine: "Silero v5",
  },
  {
    id: "silero_aidar",
    name: "Айдар",
    gender: "male",
    genderLabel: "Муж.",
    role: "Тёплый мужской",
    desc: "Дружелюбный, понятный в РФ и СНГ",
    native: true,
    topRu: true,
    offline: true,
    engine: "Silero v5",
  },
  {
    id: "silero_eugene",
    name: "Евгений",
    gender: "male",
    genderLabel: "Муж.",
    role: "Уверенный анонс",
    desc: "Глубокий голос, пробивает шум зала",
    native: true,
    topRu: true,
    offline: true,
    engine: "Silero v5",
  },
  {
    id: "irina",
    name: "Ирина",
    gender: "female",
    genderLabel: "Жен.",
    role: "Лёгкий оффлайн",
    desc: "Компактный русский • Piper ONNX",
    native: true,
    topRu: false,
    offline: true,
    engine: "Piper ONNX",
  },
  {
    id: "dmitri_piper",
    name: "Дмитрий",
    gender: "male",
    genderLabel: "Муж.",
    role: "Спокойный оффлайн",
    desc: "Компактный мужской • Piper ONNX",
    native: true,
    topRu: false,
    offline: true,
    engine: "Piper ONNX",
  },
  {
    id: "ava",
    name: "Ава",
    gender: "female",
    genderLabel: "Жен.",
    role: "Мягкий (мультияз.)",
    desc: "Лёгкий международный акцент",
    native: false,
    topRu: false,
    offline: false,
    engine: "Multilingual v2",
  },
  {
    id: "emma",
    name: "Эмма",
    gender: "female",
    genderLabel: "Жен.",
    role: "Бодрый (мультияз.)",
    desc: "Лёгкий международный акцент",
    native: false,
    topRu: false,
    offline: false,
    engine: "Multilingual v2",
  },
  {
    id: "andrew",
    name: "Эндрю",
    gender: "male",
    genderLabel: "Муж.",
    role: "Тёплый (мультияз.)",
    desc: "Лёгкий международный акцент",
    native: false,
    topRu: false,
    offline: false,
    engine: "Multilingual v2",
  },
  {
    id: "brian",
    name: "Брайан",
    gender: "male",
    genderLabel: "Муж.",
    role: "Диктор (мультияз.)",
    desc: "Лёгкий международный акцент",
    native: false,
    topRu: false,
    offline: false,
    engine: "Multilingual v2",
  },
];

const SAMPLE_LABELS = {
  prefix_zakaz: "Заказ",
  prefix_zakaz_ya: "Заказ Я",
  prefix_ya: "Я",
  suffix_gotov: "готов",
  "0": "ноль",
  "00": "ноль ноль",
  "1": "один",
  "2": "два",
  "3": "три",
  "4": "четыре",
  "5": "пять",
  "6": "шесть",
  "7": "семь",
  "8": "восемь",
  "9": "девять",
  "10": "десять",
  "11": "одиннадцать",
  "12": "двенадцать",
  "13": "тринадцать",
  "14": "четырнадцать",
  "15": "пятнадцать",
  "16": "шестнадцать",
  "17": "семнадцать",
  "18": "восемнадцать",
  "19": "девятнадцать",
  "20": "двадцать",
  "30": "тридцать",
  "40": "сорок",
  "50": "пятьдесят",
  "60": "шестьдесят",
  "70": "семьдесят",
  "80": "восемьдесят",
  "90": "девяносто",
  "100": "сто",
  "200": "двести",
  "300": "триста",
  "400": "четыреста",
  "500": "пятьсот",
  "600": "шестьсот",
  "700": "семьсот",
  "800": "восемьсот",
  "900": "девятьсот",
  "1_f": "одна",
  "2_f": "две",
  "1000_1": "тысяча",
  "1000_2": "тысячи",
  "1000_5": "тысяч",
};

const ALL_SAMPLE_KEYS = [
  "prefix_zakaz", "prefix_zakaz_ya", "prefix_ya", "suffix_gotov",
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
  "10", "11", "12", "13", "14", "15", "16", "17", "18", "19",
  "20", "30", "40", "50", "60", "70", "80", "90",
  "100", "200", "300", "400", "500", "600", "700", "800", "900",
  "1_f", "2_f", "1000_1", "1000_2", "1000_5", "00",
];

const PRESETS = [
  { label: "XXX", items: ["348", "105", "500", "201", "999"] },
  { label: "XXXX", items: ["4512", "1405", "1001", "2045", "1200", "1000", "2000", "3000"] },
  { label: "XXXXX", items: ["12555", "20518", "15042", "32005", "24508", "14500", "12000", "21000"] },
  { label: "Я + …", items: ["Я348", "Я999", "Я1001", "Я1200", "Я1000", "Я12555", "Я32005", "Я12000"] },
];

const DEFAULT_CFG = {
  rate: 1.0,
  pauseZakazYa: 120,
  pauseAfterYa: 220,
  pauseGroup: 150,
  pauseWord: 20,
  pauseGotov: 200,
  useDoubleZero: true,
  useMergedZakazYa: true,
};

// Private Voting via Google Forms (write-only POST; results stay strictly in owner's private Google Sheet)
const VOTE_CONFIG = {
  actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfa5dFtKihPeAf5ynzPCrKgtuElrxSlEEQpdVh4h-qLZDFVMA/formResponse",
  fields: {
    voice: "entry.1919044733",
    name: "entry.1027418487",
    comment: "entry.1851334434",
  },
};

const VOTE_STORAGE_KEY = "qms_voice_lab_vote_v1";

// State
let currentVoice = "sber_may";
let voiceFilter = "commercial";
let selectedVoteVoiceId = null;
let submittedVote = loadSavedVote();
let compareRunning = false;
let compareAbort = false;
let audioCtx = null;
const bufferCache = new Map();
let activeSources = [];
let activeTimers = [];
let ambientNodes = null;
let history = [];

// DOM refs
const $ = (id) => document.getElementById(id);
const voiceCardsGrid = $("voiceCardsGrid");
const compareAllBtn = $("compareAllBtn");
const activeVoiceBadge = $("activeVoiceBadge");
const boardScreen = $("boardScreen");
const boardStatus = $("boardStatus");
const boardNumber = $("boardNumber");
const boardSpoken = $("boardSpoken");
const ruleBadge = $("ruleBadge");
const orderForm = $("orderForm");
const orderInput = $("orderInput");
const yaToggle = $("yaToggle");
const clearBtn = $("clearBtn");
const playBtn = $("playBtn");
const randomBtn = $("randomBtn");
const downloadBtn = $("downloadBtn");
const formFeedback = $("formFeedback");
const durationChip = $("durationChip");
const timelineEl = $("timeline");
const presetsContainer = $("presetsContainer");
const historyList = $("historyList");
const cacheStatus = $("cacheStatus");
const samplesGrid = $("samplesGrid");
const voteIdle = $("voteIdle");
const voteForm = $("voteForm");
const voteDone = $("voteDone");
const voteChosenName = $("voteChosenName");
const voteDoneName = $("voteDoneName");
const voteUserName = $("voteUserName");
const voteComment = $("voteComment");
const voteSubmitBtn = $("voteSubmitBtn");
const voteCancelBtn = $("voteCancelBtn");
const voteChangeBtn = $("voteChangeBtn");

function loadSavedVote() {
  try {
    const raw = localStorage.getItem(VOTE_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveLocalVote(data) {
  try {
    if (data) localStorage.setItem(VOTE_STORAGE_KEY, JSON.stringify(data));
    else localStorage.removeItem(VOTE_STORAGE_KEY);
  } catch {}
}

const controls = {
  rate: $("rateSlider"),
  pauseZakazYa: $("pauseZakazYa"),
  pauseAfterYa: $("pauseAfterYa"),
  pauseGroup: $("pauseGroup"),
  pauseWord: $("pauseWord"),
  pauseGotov: $("pauseGotov"),
  useDoubleZero: $("useDoubleZero"),
  useMergedZakazYa: $("useMergedZakazYa"),
  ambientToggle: $("ambientToggle"),
  ambientLevel: $("ambientLevel"),
};

function getVoiceMeta(id) {
  return VOICES_CATALOG.find((v) => v.id === id) || VOICES_CATALOG[0];
}

function getFilteredVoices() {
  if (voiceFilter === "sber") return VOICES_CATALOG.filter((v) => v.sber);
  if (voiceFilter === "yandex") return VOICES_CATALOG.filter((v) => v.yandex);
  if (voiceFilter === "commercial") return VOICES_CATALOG.filter((v) => v.yandex || v.sber);
  if (voiceFilter === "top_ru") return VOICES_CATALOG.filter((v) => v.topRu);
  if (voiceFilter === "female") return VOICES_CATALOG.filter((v) => v.gender === "female");
  if (voiceFilter === "male") return VOICES_CATALOG.filter((v) => v.gender === "male");
  return VOICES_CATALOG;
}

// ============================================================================
// Normalization Logic (100% deterministic per qms_tts_tz.md)
// ============================================================================

function parseOrderInput(raw) {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, "");
  if (!cleaned) return { error: "Введите номер заказа (например, 348, 12555 или Я12555)" };

  let hasYa = false;
  let digits = cleaned;
  if (digits.startsWith("Я")) {
    hasYa = true;
    digits = digits.slice(1);
  }

  if (!/^\d+$/.test(digits)) {
    return { error: "Допускается только префикс «Я» и цифры 0–9" };
  }
  if (digits.startsWith("0")) {
    return { error: "По ТЗ ведущих нулей нет — номер начинается с 1–9" };
  }
  if (digits.length < 3 || digits.length > 5) {
    return { error: "Допустимая длина номера: от 3 до 5 цифр (100–99999)" };
  }

  return {
    canonical: (hasYa ? "Я" : "") + digits,
    hasYa,
    digits,
    num: parseInt(digits, 10),
  };
}

function tokensFor2Digits(str2, { useDoubleZero, feminine = false } = {}) {
  const n = parseInt(str2, 10);
  if (str2 === "00") return useDoubleZero ? ["00"] : ["0", "0"];
  if (str2.startsWith("0")) return ["0", str2[1]];
  if (n < 20) {
    if (feminine && n === 1) return ["1_f"];
    if (feminine && n === 2) return ["2_f"];
    return [String(n)];
  }
  const tens = Math.floor(n / 10) * 10;
  const unit = n % 10;
  if (unit === 0) return [String(tens)];
  if (feminine && unit === 1) return [String(tens), "1_f"];
  if (feminine && unit === 2) return [String(tens), "2_f"];
  return [String(tens), String(unit)];
}

function tokensFor3Digits(str3, { useDoubleZero } = {}) {
  if (str3 === "000") return useDoubleZero ? ["00", "0"] : ["0", "0", "0"];
  if (str3.startsWith("00")) return useDoubleZero ? ["00", str3[2]] : ["0", "0", str3[2]];
  if (str3.startsWith("0")) return ["0", ...tokensFor2Digits(str3.slice(1), { useDoubleZero })];
  const n = parseInt(str3, 10);
  const hundreds = Math.floor(n / 100) * 100;
  const rem = n % 100;
  if (rem === 0) return [String(hundreds)];
  if (rem < 20) return [String(hundreds), String(rem)];
  const tens = Math.floor(rem / 10) * 10;
  const unit = rem % 10;
  return unit === 0 ? [String(hundreds), String(tens)] : [String(hundreds), String(tens), String(unit)];
}

function thousandWordKey(k) {
  const mod100 = k % 100;
  const mod10 = k % 10;
  if (mod100 >= 11 && mod100 <= 14) return "1000_5";
  if (mod10 === 1) return "1000_1";
  if (mod10 >= 2 && mod10 <= 4) return "1000_2";
  return "1000_5";
}

function buildPlan(parsed, cfg) {
  const { hasYa, digits, num } = parsed;
  const steps = [];
  const textParts = [];
  let rule = "";

  const pushClips = (keys) => {
    keys.forEach((key, idx) => {
      if (idx > 0 && cfg.pauseWord > 0) {
        steps.push({ type: "pause", ms: cfg.pauseWord, kind: "word" });
      }
      steps.push({ type: "clip", key, label: SAMPLE_LABELS[key] });
    });
    return keys.map((k) => SAMPLE_LABELS[k]).join(" ");
  };

  if (hasYa) {
    if (cfg.useMergedZakazYa) {
      steps.push({ type: "clip", key: "prefix_zakaz_ya", label: "Заказ Я" });
    } else {
      steps.push({ type: "clip", key: "prefix_zakaz", label: "Заказ" });
      if (cfg.pauseZakazYa > 0) steps.push({ type: "pause", ms: cfg.pauseZakazYa, kind: "zakaz-ya" });
      steps.push({ type: "clip", key: "prefix_ya", label: "Я" });
    }
    if (cfg.pauseAfterYa > 0) steps.push({ type: "pause", ms: cfg.pauseAfterYa, kind: "after-ya" });
    textParts.push("Заказ Я —");
  } else {
    steps.push({ type: "clip", key: "prefix_zakaz", label: "Заказ" });
    if (cfg.pauseWord > 0) steps.push({ type: "pause", ms: cfg.pauseWord, kind: "word" });
    textParts.push("Заказ");
  }

  const prefixLabel = hasYa ? "Я + " : "";

  if (digits.length === 3) {
    rule = `Формат ${prefixLabel}XXX • целиком`;
    textParts.push(pushClips(tokensFor3Digits(digits, { useDoubleZero: cfg.useDoubleZero })));
  } else if (digits.length === 4) {
    if (num % 1000 === 0) {
      const k = num / 1000;
      rule = `Формат ${prefixLabel}XXXX • ровная тысяча`;
      if (k === 1) {
        textParts.push(pushClips(["1000_1"]));
      } else {
        const countKey = k === 2 ? "2_f" : String(k);
        textParts.push(pushClips([countKey, thousandWordKey(k)]));
      }
    } else {
      rule = `Формат ${prefixLabel}XXXX • схема 2 + 2`;
      const p1 = pushClips(tokensFor2Digits(digits.slice(0, 2), { useDoubleZero: cfg.useDoubleZero }));
      steps.push({ type: "pause", ms: cfg.pauseGroup, kind: "group" });
      const p2 = pushClips(tokensFor2Digits(digits.slice(2, 4), { useDoubleZero: cfg.useDoubleZero }));
      textParts.push(`${p1}, ${p2}`);
    }
  } else if (digits.length === 5) {
    if (num % 1000 === 0) {
      const k = num / 1000;
      rule = `Формат ${prefixLabel}XXXXX • ровные тысячи`;
      const countKeys = tokensFor2Digits(String(k), { useDoubleZero: cfg.useDoubleZero, feminine: true });
      textParts.push(pushClips([...countKeys, thousandWordKey(k)]));
    } else {
      rule = `Формат ${prefixLabel}XXXXX • схема 2 + 3`;
      const p1 = pushClips(tokensFor2Digits(digits.slice(0, 2), { useDoubleZero: cfg.useDoubleZero }));
      steps.push({ type: "pause", ms: cfg.pauseGroup, kind: "group" });
      const p2 = pushClips(tokensFor3Digits(digits.slice(2, 5), { useDoubleZero: cfg.useDoubleZero }));
      textParts.push(`${p1}, ${p2}`);
    }
  }

  if (cfg.pauseGotov > 0) steps.push({ type: "pause", ms: cfg.pauseGotov, kind: "gotov" });
  steps.push({ type: "clip", key: "suffix_gotov", label: "готов" });

  return { steps, spokenText: `${textParts.join(" ")} — готов`, rule };
}

// ============================================================================
// Audio Engine (Web Audio API)
// ============================================================================

function getAudioCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

const AUDIO_VER = "7";

async function loadClip(voice, key) {
  const cacheKey = `${voice}/${key}`;
  if (bufferCache.has(cacheKey)) return bufferCache.get(cacheKey);
  const res = await fetch(`audio/${voice}/${key}.mp3?v=${AUDIO_VER}`);
  if (!res.ok) throw new Error(`Не найден файл audio/${voice}/${key}.wav`);
  const arr = await res.arrayBuffer();
  const ctx = getAudioCtx();
  const decoded = await ctx.decodeAudioData(arr);
  bufferCache.set(cacheKey, decoded);
  return decoded;
}

async function preloadVoice(voice) {
  const meta = getVoiceMeta(voice);
  cacheStatus.textContent = `Загрузка: ${meta.name}…`;
  try {
    let okCount = 0;
    const batchSize = 10;
    for (let i = 0; i < ALL_SAMPLE_KEYS.length; i += batchSize) {
      const slice = ALL_SAMPLE_KEYS.slice(i, i + batchSize);
      await Promise.all(
        slice.map(async (k) => {
          const cacheKey = `${voice}/${k}`;
          if (bufferCache.has(cacheKey)) {
            okCount++;
            return;
          }
          const res = await fetch(`audio/${voice}/${k}.mp3?v=${AUDIO_VER}`);
          if (res.ok) {
            const arr = await res.arrayBuffer();
            if (audioCtx) {
              const decoded = await audioCtx.decodeAudioData(arr);
              bufferCache.set(cacheKey, decoded);
            }
            okCount++;
          }
        })
      );
    }
    cacheStatus.textContent = `${meta.name}: ${okCount}/${ALL_SAMPLE_KEYS.length} готовы`;
  } catch {
    cacheStatus.textContent = "Ошибка загрузки аудио";
  }
}

function stopPlayback(keepCompare = false) {
  if (!keepCompare && compareRunning) {
    compareAbort = true;
    compareRunning = false;
    updateCompareBtn();
  }
  activeSources.forEach((src) => {
    try { src.stop(); } catch {}
  });
  activeSources = [];
  activeTimers.forEach((id) => clearTimeout(id));
  activeTimers = [];
  boardScreen.classList.remove("playing");
  boardStatus.textContent = "ГОТОВ К ВЫДАЧЕ";
  document.querySelectorAll(".timeline .active").forEach((el) => el.classList.remove("active"));
  document.querySelectorAll(".voice-card.speaking").forEach((el) => el.classList.remove("speaking"));
}

async function playSingleClip(key) {
  stopPlayback();
  const ctx = getAudioCtx();
  const buf = await loadClip(currentVoice, key);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.playbackRate.value = getCfg().rate;
  src.connect(ctx.destination);
  src.start();
  activeSources.push(src);
}

function playPlan(parsed, plan, { voiceOverride = null, keepCompare = false } = {}) {
  return new Promise(async (resolve) => {
    stopPlayback(keepCompare);
    const voiceId = voiceOverride || currentVoice;
    const meta = getVoiceMeta(voiceId);
    const cfg = getCfg();
    const ctx = getAudioCtx();

    const clipSteps = plan.steps.filter((s) => s.type === "clip");
    const buffers = await Promise.all(clipSteps.map((s) => loadClip(voiceId, s.key)));
    const bufMap = new Map();
    clipSteps.forEach((s, i) => bufMap.set(s.key, buffers[i]));

    const startAt = ctx.currentTime + 0.03;
    let cursor = startAt;
    const timelineNodes = Array.from(timelineEl.children);

    boardScreen.classList.add("playing");
    boardStatus.textContent = `ОБЪЯВЛЯЕТ: ${meta.name.toUpperCase()}`;
    activeVoiceBadge.textContent = `${meta.name} • ${meta.role}`;

    const activeCard = voiceCardsGrid.querySelector(`.voice-card[data-voice="${voiceId}"]`);
    if (activeCard) activeCard.classList.add("speaking");

    plan.steps.forEach((step, idx) => {
      const node = timelineNodes[idx];
      const delayMs = Math.max(0, (cursor - ctx.currentTime) * 1000);

      if (step.type === "pause") {
        const durSec = step.ms / 1000;
        if (node) {
          activeTimers.push(setTimeout(() => node.classList.add("active"), delayMs));
          activeTimers.push(setTimeout(() => node.classList.remove("active"), delayMs + step.ms));
        }
        cursor += durSec;
      } else {
        const buf = bufMap.get(step.key);
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = cfg.rate;
        src.connect(ctx.destination);
        src.start(cursor);
        activeSources.push(src);

        const durMs = (buf.duration / cfg.rate) * 1000;
        if (node) {
          activeTimers.push(setTimeout(() => node.classList.add("active"), delayMs));
          activeTimers.push(setTimeout(() => node.classList.remove("active"), delayMs + durMs));
        }
        cursor += buf.duration / cfg.rate;
      }
    });

    const totalSec = cursor - startAt;
    durationChip.textContent = `Длительность: ${totalSec.toFixed(2)} с`;

    const finishMs = Math.max(0, (cursor - ctx.currentTime) * 1000 + 80);
    activeTimers.push(
      setTimeout(() => {
        boardScreen.classList.remove("playing");
        boardStatus.textContent = "ГОТОВ К ВЫДАЧЕ";
        if (activeCard) activeCard.classList.remove("speaking");
        resolve();
      }, finishMs)
    );

    pushHistory(parsed.canonical, plan.spokenText, voiceId);
  });
}

async function runCompareAll() {
  if (compareRunning) {
    stopPlayback(false);
    return;
  }
  const res = renderPreview();
  if (!res) return;

  const list = getFilteredVoices();
  compareRunning = true;
  compareAbort = false;
  updateCompareBtn();

  for (const voice of list) {
    if (compareAbort) break;
    selectVoice(voice.id, { play: false });
    await playPlan(res.parsed, res.plan, { voiceOverride: voice.id, keepCompare: true });
    if (compareAbort) break;
    await new Promise((r) => {
      const t = setTimeout(r, 450);
      activeTimers.push(t);
    });
  }

  compareRunning = false;
  updateCompareBtn();
}

function updateCompareBtn() {
  compareAllBtn.classList.toggle("running", compareRunning);
  compareAllBtn.innerHTML = compareRunning
    ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12"></rect></svg><span>Остановить сравнение</span>`
    : `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg><span>Сравнить все подряд</span>`;
}

// Offline WAV export
async function exportPlanWav(parsed, plan) {
  const cfg = getCfg();
  const clipSteps = plan.steps.filter((s) => s.type === "clip");
  const buffers = await Promise.all(clipSteps.map((s) => loadClip(currentVoice, s.key)));
  const bufMap = new Map();
  clipSteps.forEach((s, i) => bufMap.set(s.key, buffers[i]));

  let totalSec = 0.05;
  for (const step of plan.steps) {
    if (step.type === "pause") totalSec += step.ms / 1000;
    else totalSec += bufMap.get(step.key).duration / cfg.rate;
  }
  totalSec += 0.1;

  const sampleRate = 24000;
  const offline = new OfflineAudioContext(1, Math.ceil(totalSec * sampleRate), sampleRate);
  let cursor = 0.05;
  for (const step of plan.steps) {
    if (step.type === "pause") {
      cursor += step.ms / 1000;
    } else {
      const buf = bufMap.get(step.key);
      const src = offline.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = cfg.rate;
      src.connect(offline.destination);
      src.start(cursor);
      cursor += buf.duration / cfg.rate;
    }
  }

  const rendered = await offline.startRendering();
  const wavBlob = encodeWav(rendered.getChannelData(0), sampleRate);
  const url = URL.createObjectURL(wavBlob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `qms_${currentVoice}_${parsed.canonical}.wav`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function encodeWav(samples, sampleRate) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, samples.length * 2, true);
  let offset = 44;
  for (let i = 0; i < samples.length; i++, offset += 2) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  return new Blob([buffer], { type: "audio/wav" });
}

// ============================================================================
// Ambient QSR Lobby Noise Simulator
// ============================================================================

function toggleAmbient(on) {
  if (!on) {
    if (ambientNodes) {
      try { ambientNodes.src.stop(); } catch {}
      ambientNodes.gain.disconnect();
      ambientNodes = null;
    }
    return;
  }
  const ctx = getAudioCtx();
  const len = ctx.sampleRate * 4;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
    b6 = white * 0.115926;
  }

  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 620;
  filter.Q.value = 0.55;

  const gain = ctx.createGain();
  gain.gain.value = (Number(controls.ambientLevel.value) / 100) * 0.9;

  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start();
  ambientNodes = { src, gain };
}

// ============================================================================
// UI Rendering & Bindings
// ============================================================================

function getCfg() {
  return {
    rate: Number(controls.rate.value),
    pauseZakazYa: Number(controls.pauseZakazYa.value),
    pauseAfterYa: Number(controls.pauseAfterYa.value),
    pauseGroup: Number(controls.pauseGroup.value),
    pauseWord: Number(controls.pauseWord.value),
    pauseGotov: Number(controls.pauseGotov.value),
    useDoubleZero: controls.useDoubleZero.checked,
    useMergedZakazYa: controls.useMergedZakazYa.checked,
  };
}

function syncSliderOutputs() {
  $("rateVal").textContent = `${Number(controls.rate.value).toFixed(2)}×`;
  $("pauseZakazYaVal").textContent = `${controls.pauseZakazYa.value} мс`;
  $("pauseAfterYaVal").textContent = `${controls.pauseAfterYa.value} мс`;
  $("pauseGroupVal").textContent = `${controls.pauseGroup.value} мс`;
  $("pauseWordVal").textContent = `${controls.pauseWord.value} мс`;
  $("pauseGotovVal").textContent = `${controls.pauseGotov.value} мс`;
  $("ambientLevelVal").textContent = `${controls.ambientLevel.value}%`;
}

function selectVoice(voiceId, { play = true } = {}) {
  currentVoice = voiceId;
  const meta = getVoiceMeta(voiceId);
  activeVoiceBadge.textContent = `${meta.name} • ${meta.role}`;
  document.querySelectorAll(".voice-card").forEach((c) => {
    c.classList.toggle("active", c.dataset.voice === voiceId);
  });
  preloadVoice(voiceId);
  if (play) {
    const res = renderPreview();
    if (res) playPlan(res.parsed, res.plan);
  }
}

function renderVoiceCards() {
  voiceCardsGrid.innerHTML = "";
  const list = getFilteredVoices();
  list.forEach((v) => {
    const isSubmitted = submittedVote && submittedVote.voiceId === v.id;
    const isSelected = !submittedVote && selectedVoteVoiceId === v.id;

    const card = document.createElement("div");
    card.className = `voice-card${v.id === currentVoice ? " active" : ""}${isSubmitted ? " voted-pick" : ""}`;
    card.dataset.voice = v.id;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");

    const tags = [];
    if (v.yandex || v.sber) tags.push(`<span class="vc-tag native">Коммерческий</span>`);
    else if (v.native) tags.push(`<span class="vc-tag native">Нативный РФ</span>`);
    if (v.offline) tags.push(`<span class="vc-tag offline">Оффлайн</span>`);
    tags.push(`<span class="vc-tag">${v.engine}</span>`);

    const voteBtnClass = isSubmitted ? "vc-vote-btn submitted" : isSelected ? "vc-vote-btn selected" : "vc-vote-btn";
    const voteBtnText = isSubmitted ? "✓ Ваш голос" : isSelected ? "★ Выбран" : "☆ Выбрать лучшим";

    card.innerHTML = `
      <div class="vc-top">
        <span class="vc-name"><span class="vc-dot"></span>${v.name}</span>
        <span class="vc-gender">${v.genderLabel}</span>
      </div>
      <div class="vc-role">${v.role}</div>
      <div class="vc-meta">${v.desc}</div>
      <div class="vc-badges">${tags.join("")}</div>
      <button type="button" class="${voteBtnClass}" data-vote-id="${v.id}">${voteBtnText}</button>
    `;

    card.addEventListener("click", () => selectVoice(v.id, { play: true }));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectVoice(v.id, { play: true });
      }
    });

    const voteBtn = card.querySelector(".vc-vote-btn");
    voteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      pickVoiceForVote(v.id);
    });

    voiceCardsGrid.appendChild(card);
  });
}

function pickVoiceForVote(voiceId) {
  if (submittedVote) {
    submittedVote = null;
    saveLocalVote(null);
  }
  selectedVoteVoiceId = selectedVoteVoiceId === voiceId ? null : voiceId;
  renderVoiceCards();
  renderVoteBar();
}

function renderVoteBar() {
  if (submittedVote) {
    voteIdle.classList.add("hidden");
    voteForm.classList.add("hidden");
    voteDone.classList.remove("hidden");
    voteDoneName.textContent = submittedVote.label;
    return;
  }
  if (selectedVoteVoiceId) {
    const meta = getVoiceMeta(selectedVoteVoiceId);
    voteIdle.classList.add("hidden");
    voteDone.classList.add("hidden");
    voteForm.classList.remove("hidden");
    voteChosenName.textContent = `${meta.name} (${meta.engine})`;
    return;
  }
  voteForm.classList.add("hidden");
  voteDone.classList.add("hidden");
  voteIdle.classList.remove("hidden");
}

async function submitVote(e) {
  e.preventDefault();
  if (!selectedVoteVoiceId) return;
  const meta = getVoiceMeta(selectedVoteVoiceId);
  const voiceLabel = `${meta.name} (${meta.engine})`;
  const userName = voteUserName.value.trim();
  const comment = voteComment.value.trim();

  voteSubmitBtn.disabled = true;
  voteSubmitBtn.textContent = "Отправка…";

  try {
    if (VOTE_CONFIG.actionUrl && VOTE_CONFIG.fields.voice) {
      const params = new URLSearchParams();
      params.append(VOTE_CONFIG.fields.voice, voiceLabel);
      if (VOTE_CONFIG.fields.name) params.append(VOTE_CONFIG.fields.name, userName || "Аноним");
      if (VOTE_CONFIG.fields.comment) params.append(VOTE_CONFIG.fields.comment, comment);
      await fetch(VOTE_CONFIG.actionUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });
    }
    submittedVote = { voiceId: meta.id, label: voiceLabel, at: Date.now() };
    saveLocalVote(submittedVote);
    selectedVoteVoiceId = null;
    renderVoiceCards();
    renderVoteBar();
  } catch {
    alert("Не удалось отправить голос. Попробуйте ещё раз.");
  } finally {
    voteSubmitBtn.disabled = false;
    voteSubmitBtn.textContent = "Отправить голос";
  }
}

function renderPreview() {
  const parsed = parseOrderInput(orderInput.value);
  yaToggle.setAttribute("aria-pressed", orderInput.value.trim().toUpperCase().startsWith("Я") ? "true" : "false");

  if (parsed.error) {
    formFeedback.textContent = parsed.error;
    playBtn.disabled = true;
    downloadBtn.disabled = true;
    return null;
  }

  formFeedback.textContent = "";
  playBtn.disabled = false;
  downloadBtn.disabled = false;

  const plan = buildPlan(parsed, getCfg());
  boardNumber.textContent = parsed.canonical;
  boardSpoken.textContent = plan.spokenText;
  ruleBadge.textContent = plan.rule;

  document.querySelectorAll(".preset-chip").forEach((chip) => {
    chip.classList.toggle("selected", chip.dataset.order === parsed.canonical);
  });

  timelineEl.innerHTML = "";
  plan.steps.forEach((step) => {
    if (step.type === "pause") {
      const span = document.createElement("span");
      span.className = "tok-pause";
      span.textContent = `${step.ms} мс`;
      timelineEl.appendChild(span);
    } else {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tok-clip";
      btn.innerHTML = `<strong>${step.label}</strong><code>${step.key}.wav</code>`;
      btn.addEventListener("click", () => playSingleClip(step.key));
      timelineEl.appendChild(btn);
    }
  });

  return { parsed, plan };
}

function pushHistory(numStr, spoken, voiceId) {
  const vMeta = getVoiceMeta(voiceId);
  const key = `${numStr}|${voiceId}`;
  history = [{ key, numStr, spoken, voiceId, voiceName: vMeta.name }, ...history.filter((h) => h.key !== key)].slice(0, 6);
  historyList.innerHTML = "";
  history.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "history-item";
    btn.innerHTML = `
      <span class="history-num">${item.numStr}</span>
      <span class="history-voice">${item.voiceName}</span>
      <span class="history-text">${item.spoken}</span>
    `;
    btn.addEventListener("click", () => {
      orderInput.value = item.numStr;
      selectVoice(item.voiceId, { play: true });
    });
    historyList.appendChild(btn);
  });
}

function renderPresets() {
  presetsContainer.innerHTML = "";
  PRESETS.forEach((group) => {
    const row = document.createElement("div");
    row.className = "preset-row";
    const lbl = document.createElement("span");
    lbl.className = "preset-row-label";
    lbl.textContent = group.label;
    row.appendChild(lbl);

    group.items.forEach((order) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-chip";
      btn.dataset.order = order;
      btn.textContent = order;
      btn.addEventListener("click", () => {
        orderInput.value = order;
        const res = renderPreview();
        if (res) playPlan(res.parsed, res.plan);
      });
      row.appendChild(btn);
    });
    presetsContainer.appendChild(row);
  });
}

function renderSamplesBank() {
  samplesGrid.innerHTML = "";
  ALL_SAMPLE_KEYS.forEach((key) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sample-tile";
    btn.innerHTML = `<strong>${SAMPLE_LABELS[key]}</strong><code>${key}.wav</code>`;
    btn.addEventListener("click", () => playSingleClip(key));
    samplesGrid.appendChild(btn);
  });
}

function pickRandomOrder() {
  const modes = [
    () => String(100 + Math.floor(Math.random() * 900)),
    () => String(1000 + Math.floor(Math.random() * 9000)),
    () => String(10000 + Math.floor(Math.random() * 90000)),
    () => String((1 + Math.floor(Math.random() * 9)) * 1000),
    () => String((10 + Math.floor(Math.random() * 90)) * 1000),
  ];
  const digits = modes[Math.floor(Math.random() * modes.length)]();
  return (Math.random() < 0.45 ? "Я" : "") + digits;
}

// Event Listeners
document.querySelectorAll(".filter-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    voiceFilter = pill.dataset.filter;
    document.querySelectorAll(".filter-pill").forEach((p) => p.classList.toggle("active", p === pill));
    renderVoiceCards();
  });
});

compareAllBtn.addEventListener("click", runCompareAll);

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const res = renderPreview();
  if (res) playPlan(res.parsed, res.plan);
});

orderInput.addEventListener("input", () => {
  orderInput.value = orderInput.value.replace(/^я/, "Я");
  renderPreview();
});

yaToggle.addEventListener("click", () => {
  const val = orderInput.value.trim();
  orderInput.value = val.toUpperCase().startsWith("Я") ? val.slice(1) : "Я" + val;
  renderPreview();
  orderInput.focus();
});

clearBtn.addEventListener("click", () => {
  orderInput.value = "";
  renderPreview();
  orderInput.focus();
});

randomBtn.addEventListener("click", () => {
  orderInput.value = pickRandomOrder();
  const res = renderPreview();
  if (res) playPlan(res.parsed, res.plan);
});

downloadBtn.addEventListener("click", async () => {
  const res = renderPreview();
  if (!res) return;
  downloadBtn.disabled = true;
  try {
    await exportPlanWav(res.parsed, res.plan);
  } finally {
    downloadBtn.disabled = false;
  }
});

Object.values(controls).forEach((el) => {
  el.addEventListener("input", () => {
    syncSliderOutputs();
    if (el === controls.ambientToggle) {
      toggleAmbient(el.checked);
    } else if (el === controls.ambientLevel && ambientNodes) {
      ambientNodes.gain.gain.value = (Number(el.value) / 100) * 0.9;
    } else {
      renderPreview();
    }
  });
});

$("resetControlsBtn").addEventListener("click", () => {
  controls.rate.value = DEFAULT_CFG.rate;
  controls.pauseZakazYa.value = DEFAULT_CFG.pauseZakazYa;
  controls.pauseAfterYa.value = DEFAULT_CFG.pauseAfterYa;
  controls.pauseGroup.value = DEFAULT_CFG.pauseGroup;
  controls.pauseWord.value = DEFAULT_CFG.pauseWord;
  controls.pauseGotov.value = DEFAULT_CFG.pauseGotov;
  controls.useDoubleZero.checked = DEFAULT_CFG.useDoubleZero;
  controls.useMergedZakazYa.checked = DEFAULT_CFG.useMergedZakazYa;
  syncSliderOutputs();
  renderPreview();
});

// Voting listeners
voteForm.addEventListener("submit", submitVote);
voteCancelBtn.addEventListener("click", () => {
  selectedVoteVoiceId = null;
  renderVoiceCards();
  renderVoteBar();
});
voteChangeBtn.addEventListener("click", () => {
  const prevId = submittedVote ? submittedVote.voiceId : null;
  submittedVote = null;
  saveLocalVote(null);
  selectedVoteVoiceId = prevId;
  renderVoiceCards();
  renderVoteBar();
});

// Init
syncSliderOutputs();
renderVoiceCards();
renderVoteBar();
renderPresets();
renderSamplesBank();
selectVoice(currentVoice, { play: false });
renderPreview();
