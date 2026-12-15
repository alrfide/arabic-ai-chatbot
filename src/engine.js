"use strict";
/**
 * Arabic chatbot engine — محرك الشات بوت العربي
 * Rule-based intent matching over an editable knowledge base, with Arabic
 * text normalization (diacritics, ة/ه, ي/ى, hamza forms) so real customer
 * typing still matches. Optional AI fallback: if OPENAI_API_KEY is set in
 * the environment, unmatched questions go to the model with the business
 * knowledge as context; otherwise a polite handoff reply is returned.
 */
const fs = require("fs");
const path = require("path");

const kbPath = path.join(__dirname, "..", "data", "knowledge.json");
let KB = JSON.parse(fs.readFileSync(kbPath, "utf8"));

function reloadKnowledge() {
  KB = JSON.parse(fs.readFileSync(kbPath, "utf8"));
  return KB;
}

/** Normalize Arabic for matching: strip diacritics/tatweel, unify letters. */
function normalize(text) {
  return String(text || "")
    .replace(/[ً-ٰٟ]/g, "")        // diacritics
    .replace(/ـ/g, "")                    // tatweel
    .replace(/[إأآا]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/** Strip a leading و/ال so «الاسعار» and «اسعار» meet. */
function stem(word) {
  let w = word;
  if (w.startsWith("و") && w.length > 3) w = w.slice(1);
  if (w.startsWith("ال") && w.length > 4) w = w.slice(2);
  return w;
}

/**
 * Word-level matching, not raw substring: a keyword word matches a token
 * when equal after stemming, or when the token extends it («تفتحون» ⊃
 * «تفتح», «موقعكم» ⊃ «موقع»). Substring matching misfired on «عندكم»
 * containing «كم» (prices) — suffixes must not trigger an intent.
 */
function keywordMatches(tokens, nkw) {
  const words = nkw.split(" ").map(stem);
  for (let i = 0; i + words.length <= tokens.length; i++) {
    const ok = words.every((w, j) => {
      const t = stem(tokens[i + j]);
      return t === w || (w.length >= 3 && t.startsWith(w));
    });
    if (ok) return true;
  }
  return false;
}

function scoreIntent(normalized, intent) {
  const tokens = normalized.split(" ").filter(Boolean);
  let score = 0;
  for (const kw of intent.keywords) {
    const nkw = normalize(kw);
    if (nkw && keywordMatches(tokens, nkw)) score += nkw.split(" ").length;
  }
  return score;
}

/** Returns { intent, reply, confidence } for a customer message. */
function matchIntent(message) {
  const normalized = normalize(message);
  let best = null;
  let bestScore = 0;
  for (const intent of KB.intents) {
    const s = scoreIntent(normalized, intent);
    if (s > bestScore) { best = intent; bestScore = s; }
  }
  if (!best) return { intent: null, reply: null, confidence: 0 };
  return { intent: best.name, reply: best.reply, confidence: bestScore };
}

async function aiFallback(message) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) return null;
  const context = KB.intents.map((i) => `- ${i.name}: ${i.reply}`).join("\n");
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        { role: "system", content:
          `أنت مساعد خدمة عملاء ل${KB.business.name}. أجب بالعربية بإيجاز واعتماداً على هذه المعلومات فقط:\n${context}\nإن لم تعرف، اعتذر واقترح التواصل عبر واتساب ${KB.business.whatsapp}.` },
        { role: "user", content: message },
      ],
      temperature: 0.3,
    }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.choices?.[0]?.message?.content?.trim() || null;
}

/** Full reply pipeline: intents first, AI fallback second, handoff last. */
async function reply(message) {
  const hit = matchIntent(message);
  if (hit.reply) return { ...hit, source: "knowledge" };
  try {
    const ai = await aiFallback(message);
    if (ai) return { intent: "ai", reply: ai, confidence: 0, source: "ai" };
  } catch (_) { /* fall through to handoff */ }
  return {
    intent: "handoff",
    reply: `شكراً لرسالتك. لم أجد إجابة جاهزة لسؤالك، لكن فريقنا يرد عليك سريعاً عبر واتساب: https://wa.me/${KB.business.whatsapp}`,
    confidence: 0,
    source: "handoff",
  };
}

module.exports = { normalize, matchIntent, reply, reloadKnowledge, getKB: () => KB };
