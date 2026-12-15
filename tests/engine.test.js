"use strict";
const { test } = require("node:test");
const assert = require("node:assert");
const { normalize, matchIntent, reply } = require("../src/engine");

test("normalize unifies Arabic letter forms and digits", () => {
  assert.equal(normalize("الإسعارُ ١٢٣"), "الاسعار 123");
  assert.equal(normalize("مواعيــد الدوام"), "مواعيد الدوام");
});

test("matches hours intent despite spelling variants", () => {
  assert.equal(matchIntent("متى تفتحون؟").intent, "hours");
  assert.equal(matchIntent("ما مواعيد الدوام").intent, "hours");
});

test("matches delivery and prices intents", () => {
  assert.equal(matchIntent("هل يوجد توصيل داخل ذمار").intent, "delivery");
  assert.equal(matchIntent("بكم هذا الدواء").intent, "prices");
});

test("suffix of a longer word does not trigger an intent", () => {
  // «عندكم» contains «كم» but is not asking about price
  assert.equal(matchIntent("عندكم فيتامين د؟").intent, null);
  assert.equal(matchIntent("كم الاسعار؟").intent, "prices");
  assert.equal(matchIntent("وين موقعكم؟").intent, "location");
});

test("unknown question falls back to WhatsApp handoff", async () => {
  const r = await reply("ما رأيك في مباراة الأمس؟");
  assert.equal(r.intent, "handoff");
  assert.match(r.reply, /wa\.me/);
});
