/*
 * CRSCore: the single source of truth for Express Entry CRS scoring on this site.
 *
 * Plain JavaScript on purpose (no TypeScript, no imports): it is loaded as a global
 * (`window.CRSCore`) by every calculator page and `require`d by the unit tests.
 *
 * All point tables are copied from IRCC's "CRS criteria" page
 * (https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/check-score/crs-criteria.html)
 * and test conversions from IRCC's "Language test results" page
 * (https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/express-entry/documents/language-test.html).
 * If IRCC changes a table, change it HERE and nowhere else.
 *
 * Conventions
 *   S  = applicant WITHOUT a spouse/partner coming to Canada, M = WITH a spouse/partner.
 *   edu codes: 0 less than secondary, 1 secondary, 2 one-year, 3 two-year, 4 bachelor's / 3+ yr,
 *              5 two or more credentials (one 3+ yr), 6 master's / professional, 7 doctoral.
 *   CLB values are Canadian Language Benchmark levels (NCLC for French). Below 4 scores 0.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CRSCore = factory();
})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var RULE_CHANGE_DATE = "2026-11-03";

  // ---------------------------------------------------------------- tables
  var AGE_S = { 18: 99, 19: 105, 30: 105, 31: 99, 32: 94, 33: 88, 34: 83, 35: 77, 36: 72, 37: 66, 38: 61, 39: 55, 40: 50, 41: 39, 42: 28, 43: 17, 44: 6 };
  var AGE_M = { 18: 90, 19: 95, 30: 95, 31: 90, 32: 85, 33: 80, 34: 75, 35: 70, 36: 65, 37: 60, 38: 55, 39: 50, 40: 45, 41: 35, 42: 25, 43: 15, 44: 5 };
  var EDU_S = [0, 30, 90, 98, 120, 128, 135, 150];
  var EDU_M = [0, 28, 84, 91, 112, 119, 126, 140];
  var L1_S = { 4: 6, 5: 6, 6: 9, 7: 17, 8: 23, 9: 31, 10: 34 };
  var L1_M = { 4: 6, 5: 6, 6: 8, 7: 16, 8: 22, 9: 29, 10: 32 };
  var CWE_S = [0, 40, 53, 64, 72, 80];
  var CWE_M = [0, 35, 46, 56, 63, 70];
  var SP_EDU = [0, 2, 6, 7, 8, 9, 10, 10];
  var SP_CWE = [0, 5, 7, 8, 9, 10];
  var HW_WORK = { "2x": 70, "1.5to2x": 40, "1.3to1.5x": 20 };
  var HW_OFFER = { "2x": 100, "1.5to2x": 70, "1.3to1.5x": 50 };

  // ---------------------------------------------------------------- helpers
  function num(v) {
    var n = typeof v === "number" ? v : v === true ? 1 : v === false ? 0 : parseFloat(v);
    return isFinite(n) ? n : 0;
  }
  function clampInt(v, lo, hi) {
    var n = Math.floor(num(v));
    return n < lo ? lo : n > hi ? hi : n;
  }
  /** Accepts 17, "17", "17u", "45p", "45+" and returns an integer age. */
  function parseAge(v) {
    var n = parseInt(String(v), 10);
    return isFinite(n) ? n : 0;
  }

  // ---------------------------------------------------------------- core factors
  function agePoints(age, spouse) {
    var a = parseAge(age);
    if (a >= 20 && a <= 29) return spouse ? 100 : 110;
    return (spouse ? AGE_M : AGE_S)[a] || 0;
  }
  function eduPoints(code, spouse) {
    return (spouse ? EDU_M : EDU_S)[clampInt(code, 0, 7)] || 0;
  }
  function l1Ability(clb, spouse) {
    var c = Math.floor(num(clb));
    if (c < 4) return 0;
    return (spouse ? L1_M : L1_S)[Math.min(c, 10)];
  }
  function l2Ability(clb) {
    var c = Math.floor(num(clb));
    return c >= 9 ? 6 : c >= 7 ? 3 : c >= 5 ? 1 : 0;
  }
  function l1Points(clbs, spouse) {
    var t = 0;
    for (var i = 0; i < 4; i++) t += l1Ability(clbs && clbs[i], spouse);
    return t;
  }
  function l2Points(clbs, spouse) {
    if (!clbs) return 0;
    var t = 0;
    for (var i = 0; i < 4; i++) t += l2Ability(clbs[i]);
    return Math.min(t, spouse ? 22 : 24);
  }
  /** Canadian work experience length points (years 0..5+). */
  function cwePoints(years, spouse) {
    return (spouse ? CWE_M : CWE_S)[clampInt(years, 0, 5)] || 0;
  }

  // ---------------------------------------------------------------- spouse
  function spouseLangAbility(clb) {
    var c = Math.floor(num(clb));
    return c >= 9 ? 5 : c >= 7 ? 3 : c >= 5 ? 1 : 0;
  }
  function spousePoints(sp) {
    if (!sp) return { edu: 0, lang: 0, cwe: 0, total: 0 };
    var edu = SP_EDU[clampInt(sp.edu, 0, 7)] || 0;
    var lang = 0;
    if (sp.clb) for (var i = 0; i < 4; i++) lang += spouseLangAbility(sp.clb[i]);
    lang = Math.min(lang, 20);
    var cwe = SP_CWE[clampInt(sp.cwe, 0, 5)] || 0;
    return { edu: edu, lang: lang, cwe: cwe, total: Math.min(edu + lang + cwe, 40) };
  }

  // ---------------------------------------------------------------- skill transferability
  /** Education tier: 0 none, 1 one-year / two-year / bachelor's, 2 two+ credentials / master's / doctoral. */
  function eduTier(code) {
    var c = clampInt(code, 0, 7);
    return c >= 5 ? 2 : c >= 2 ? 1 : 0;
  }
  /**
   * @param o.edu     education code 0..7
   * @param o.clbMin  LOWEST of the four first-language abilities
   * @param o.cwe     years of Canadian work experience 0..5
   * @param o.fw      foreign work experience: 0 none, 1 = 1-2 years, 2 = 3+ years
   * @param o.trades  has a Canadian certificate of qualification (trades)
   */
  function transferability(o) {
    var t = eduTier(o.edu);
    var clb = Math.floor(num(o.clbMin));
    var cwe = clampInt(o.cwe, 0, 5);
    var fw = clampInt(o.fw, 0, 2);
    var lang = clb >= 9 ? 2 : clb >= 7 ? 1 : 0; // 0 below CLB 7, 1 = CLB 7-8, 2 = CLB 9+
    var cweBand = cwe >= 2 ? 2 : cwe === 1 ? 1 : 0; // 0 none, 1 = 1 year, 2 = 2+ years

    // Education + language: tier 1 -> 13 / 25, tier 2 -> 25 / 50
    var eduLang = lang === 0 || t === 0 ? 0 : t === 1 ? (lang === 2 ? 25 : 13) : lang === 2 ? 50 : 25;
    // Education + Canadian work experience: tier 1 -> 13 / 25, tier 2 -> 25 / 50
    var eduCwe = cweBand === 0 || t === 0 ? 0 : t === 1 ? (cweBand === 2 ? 25 : 13) : cweBand === 2 ? 50 : 25;
    var eduBlock = Math.min(eduLang + eduCwe, 50);

    // Foreign work + language: 1-2 yrs -> 13 / 25, 3+ yrs -> 25 / 50
    var fwLang = lang === 0 || fw === 0 ? 0 : fw === 1 ? (lang === 2 ? 25 : 13) : lang === 2 ? 50 : 25;
    // Foreign work + Canadian work experience: 1-2 yrs -> 13 / 25, 3+ yrs -> 25 / 50
    var fwCwe = cweBand === 0 || fw === 0 ? 0 : fw === 1 ? (cweBand === 2 ? 25 : 13) : cweBand === 2 ? 50 : 25;
    var foreignBlock = Math.min(fwLang + fwCwe, 50);

    // Certificate of qualification: CLB 5-6 -> 25, CLB 7+ -> 50
    var tradesBlock = o.trades ? (clb >= 7 ? 50 : clb >= 5 ? 25 : 0) : 0;

    return {
      eduBlock: eduBlock,
      foreignBlock: foreignBlock,
      tradesBlock: tradesBlock,
      total: Math.min(eduBlock + foreignBlock + tradesBlock, 100),
    };
  }

  // ---------------------------------------------------------------- additional points
  /** Each argument is already a points value: pnp 0/600, study 0/15/30, french 0/25/50, sibling 0/15. */
  function additionalPoints(o) {
    var pnp = num(o.pnp) ? 600 : 0;
    var sum = pnp + num(o.study) + num(o.french) + num(o.sibling);
    return Math.min(sum, 600);
  }
  /** French bonus: NCLC 7+ in all four abilities; 50 if English CLB 5+ in all four, otherwise 25. */
  function frenchBonus(frenchAll7, englishMinClb) {
    if (!frenchAll7) return 0;
    return num(englishMinClb) >= 5 ? 50 : 25;
  }

  // ---------------------------------------------------------------- labour market integration (from 3 Nov 2026)
  function labourMarket(o) {
    var cwe = cwePoints(o.cwe, o.spouse);
    var hw = o.hwMonths12 ? HW_WORK[o.hwTier] || 0 : 0;
    var max = o.spouse ? 140 : 150;
    var work = Math.min(cwe + hw, max);
    var offer = HW_OFFER[o.offerTier] || 0;
    return { work: work, offer: offer, cweLength: cwe, highWage: hw, total: Math.max(work, offer) };
  }

  // ---------------------------------------------------------------- full score
  /**
   * @param i {object}
   *   rules        "old" (before 3 Nov 2026) or "new" (from 3 Nov 2026). Default: by today's date in Toronto.
   *   age          age in years (17 or under -> 0 points)
   *   spouse       true when a spouse/partner is coming to Canada
   *   edu          0..7
   *   clb          [speaking, listening, reading, writing] first official language (CLB/NCLC)
   *   l2           same shape, second official language, or null
   *   cwe          Canadian work experience in years, 0..5
   *   fw           foreign work experience: 0 none, 1 = 1-2 years, 2 = 3+ years
   *   trades       true if certificate of qualification
   *   sp           { edu, clb:[4]|null, cwe } spouse factors
   *   pnp, study, french, sibling   additional points (see additionalPoints)
   *   hwMonths12, hwTier, offerTier  high-wage inputs (new rules only)
   */
  function score(i) {
    var rules = i.rules || defaultRules();
    var isNew = rules === "new";
    var sp = !!i.spouse;
    var clb = i.clb || [0, 0, 0, 0];
    var clbMin = Math.min(num(clb[0]), num(clb[1]), num(clb[2]), num(clb[3]));

    var age = agePoints(i.age, sp);
    var edu = eduPoints(i.edu, sp);
    var l1 = l1Points(clb, sp);
    var l2 = l2Points(i.l2, sp);
    var cweLen = cwePoints(i.cwe, sp);
    var A = age + edu + l1 + l2 + (isNew ? 0 : cweLen);

    var spouse = sp ? spousePoints(i.sp) : { edu: 0, lang: 0, cwe: 0, total: 0 };
    var B = spouse.total;

    var tr = transferability({ edu: i.edu, clbMin: clbMin, cwe: i.cwe, fw: i.fw, trades: i.trades });
    var C = tr.total;

    var D = additionalPoints(i);

    var lmi = { work: 0, offer: 0, cweLength: cweLen, highWage: 0, total: 0 };
    if (isNew) lmi = labourMarket({ cwe: i.cwe, spouse: sp, hwMonths12: i.hwMonths12, hwTier: i.hwTier, offerTier: i.offerTier });

    // Old rules: 1,200 maximum. From 3 Nov 2026 IRCC's section maximums add up to 1,270
    // (570 core single / 530 + 40 with spouse, 100 transferability, 600 additional).
    var total = Math.min(A + B + C + D + lmi.total, rules === "new" ? 1270 : 1200);
    return {
      rules: rules,
      total: total,
      A: A,
      B: B,
      C: C,
      D: D,
      L: lmi.total,
      parts: { age: age, edu: edu, l1: l1, l2: l2, cwe: isNew ? 0 : cweLen },
      spouse: spouse,
      transfer: tr,
      lmi: lmi,
    };
  }

  function torontoToday() {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    } catch (e) {
      return new Date().toISOString().slice(0, 10);
    }
  }
  function defaultRules() {
    return torontoToday() >= RULE_CHANGE_DATE ? "new" : "old";
  }

  // ---------------------------------------------------------------- language test conversion (IRCC)
  // Each list is [level, minimum score], highest level first. Below the last entry = below level 4.
  var IELTS = {
    speaking: [[10, 7.5], [9, 7.0], [8, 6.5], [7, 6.0], [6, 5.5], [5, 5.0], [4, 4.0]],
    listening: [[10, 8.5], [9, 8.0], [8, 7.5], [7, 6.0], [6, 5.5], [5, 5.0], [4, 4.5]],
    reading: [[10, 8.0], [9, 7.0], [8, 6.5], [7, 6.0], [6, 5.0], [5, 4.0], [4, 3.5]],
    writing: [[10, 7.5], [9, 7.0], [8, 6.5], [7, 6.0], [6, 5.5], [5, 5.0], [4, 4.0]],
  };
  var TEF = {
    speaking: [[10, 393], [9, 371], [8, 349], [7, 310], [6, 271], [5, 226], [4, 181]],
    listening: [[10, 316], [9, 298], [8, 280], [7, 249], [6, 217], [5, 181], [4, 145]],
    reading: [[10, 263], [9, 248], [8, 233], [7, 207], [6, 181], [5, 151], [4, 121]],
    writing: [[10, 393], [9, 371], [8, 349], [7, 310], [6, 271], [5, 226], [4, 181]],
  };
  var TCF = {
    speaking: [[10, 16], [9, 14], [8, 12], [7, 10], [6, 7], [5, 6], [4, 4]],
    listening: [[10, 549], [9, 523], [8, 503], [7, 458], [6, 398], [5, 369], [4, 331]],
    reading: [[10, 549], [9, 524], [8, 499], [7, 453], [6, 406], [5, 375], [4, 342]],
    writing: [[10, 16], [9, 14], [8, 12], [7, 10], [6, 7], [5, 6], [4, 4]],
  };
  function fromTable(table, skill, value) {
    var rows = table[skill];
    var v = num(value);
    for (var k = 0; k < rows.length; k++) if (v >= rows[k][1]) return rows[k][0];
    return 3; // below level 4
  }
  /**
   * Convert a test result to a CLB/NCLC level (3 means "below 4").
   * test: "ielts" | "celpip" | "tef" | "tcf"; skill: "speaking" | "listening" | "reading" | "writing".
   */
  function testToClb(test, skill, value) {
    if (test === "celpip") {
      var c = Math.floor(num(value));
      return c < 4 ? 3 : Math.min(c, 12);
    }
    var t = test === "tef" ? TEF : test === "tcf" ? TCF : IELTS;
    return fromTable(t, skill, value);
  }

  /**
   * Score the shared "family" calculator form (fsw, healthcare, fst, alberta, ontario, cec, bc, ...).
   * Reads the common element ids from the document and returns the engine result plus the raw codes.
   * Option values are codes (CLB level, education 0-7, years of experience), never points.
   */
  function formScore(doc, rulesOverride) {
    doc = doc || document;
    var g = function (id) { var e = doc.getElementById(id); return e ? e.value : ""; };
    var n = function (id) { return parseInt(g(id), 10) || 0; };
    var married = g("marital") === "married";
    var clb = [n("l1s"), n("l1l"), n("l1r"), n("l1w")];
    var spL = n("spouseLang");
    var cwe = n("canExp"), fw = n("forExp");
    var r = score({
      rules: rulesOverride || defaultRules(),
      age: g("age"),
      spouse: married,
      edu: n("education"),
      clb: clb,
      l2: null,
      cwe: cwe,
      fw: fw,
      trades: g("tradeCert") === "yes",
      sp: married ? { edu: n("spouseEdu"), clb: spL >= 4 ? [spL, spL, spL, spL] : null, cwe: n("spouseExp") } : null,
      pnp: num(g("pnp")) > 0,
      sibling: n("sibling"),
      french: n("frenchLang"),
      study: n("canadianEdu")
    });
    return { r: r, clb: clb, married: married, cwe: cwe, fw: fw, cwePts: cwePoints(cwe, married) };
  }

  /** Read the test-score inputs (langTest select + ls/rs/ws/ss number inputs) into [speaking, listening, reading, writing] CLB. */
  function clbFromTestForm(doc) {
    doc = doc || document;
    var g = function (id) { var e = doc.getElementById(id); return e ? e.value : ""; };
    var t = g("langTest") || "ielts";
    return [testToClb(t, "speaking", g("ss")), testToClb(t, "listening", g("ls")), testToClb(t, "reading", g("rs")), testToClb(t, "writing", g("ws"))];
  }

  return {
    clbFromTestForm: clbFromTestForm,
    CONVERSION: { ielts: IELTS, tef: TEF, tcf: TCF },
    formScore: formScore,
    RULE_CHANGE_DATE: RULE_CHANGE_DATE,
    defaultRules: defaultRules,
    torontoToday: torontoToday,
    parseAge: parseAge,
    agePoints: agePoints,
    eduPoints: eduPoints,
    l1Ability: l1Ability,
    l2Ability: l2Ability,
    l1Points: l1Points,
    l2Points: l2Points,
    cwePoints: cwePoints,
    spousePoints: spousePoints,
    transferability: transferability,
    additionalPoints: additionalPoints,
    frenchBonus: frenchBonus,
    labourMarket: labourMarket,
    score: score,
    testToClb: testToClb,
    HW_WORK: HW_WORK,
    HW_OFFER: HW_OFFER,
  };
});
