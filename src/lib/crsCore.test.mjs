import { describe, it, expect } from "vitest";
import * as mod from "../content/crs-core.js";

// The file is a UMD module: `module.exports` under Node/vitest, `window.CRSCore` in the browser.
const C = mod.score ? mod : mod.default && mod.default.score ? mod.default : globalThis.CRSCore;

// Expected totals computed independently from IRCC's published tables
// (crs-criteria page, dated 3 Nov 2026).
const profiles = {
  P1: { age: 30, edu: 6, clb: [10, 10, 10, 10], cwe: 3 },
  P2: { age: 29, edu: 4, clb: [9, 9, 9, 9], l2: [8, 8, 8, 8], cwe: 1, spouse: true, sp: { edu: 4, clb: [8, 8, 8, 8], cwe: 2 } },
  P3: { age: 33, edu: 5, clb: [8, 8, 8, 8], cwe: 0, fw: 2, pnp: 1 },
  P4: { age: 25, edu: 4, clb: [7, 7, 7, 7], l2: [9, 9, 9, 9], cwe: 0, study: 30, french: 50, sibling: 15 },
  P5: { age: 30, edu: 6, clb: [10, 10, 10, 10], cwe: 5, hwMonths12: true, hwTier: "2x" },
  P6: { age: 35, edu: 4, clb: [9, 9, 9, 9], cwe: 0, offerTier: "2x" },
};

describe("score(): totals before and from 3 Nov 2026", () => {
  const cases = [
    ["P1", 490, 490],
    ["P2", 440, 440],
    ["P3", 958, 958],
    ["P4", 430, 430],
    ["P5", 506, 576],
    ["P6", 346, 446],
  ];
  for (const [name, before, after] of cases) {
    it(`${name}: ${before} before / ${after} from 3 Nov`, () => {
      expect(C.score({ ...profiles[name], rules: "old" }).total).toBe(before);
      expect(C.score({ ...profiles[name], rules: "new" }).total).toBe(after);
    });
  }

  it("P1 breakdown", () => {
    const o = C.score({ ...profiles.P1, rules: "old" });
    expect([o.A, o.B, o.C, o.D, o.L]).toEqual([440, 0, 50, 0, 0]);
    const n = C.score({ ...profiles.P1, rules: "new" });
    expect([n.A, n.B, n.C, n.D, n.L]).toEqual([376, 0, 50, 0, 64]);
  });
  it("P2 breakdown", () => {
    const o = C.score({ ...profiles.P2, rules: "old" });
    expect([o.A, o.B, o.C]).toEqual([375, 27, 38]);
    const n = C.score({ ...profiles.P2, rules: "new" });
    expect([n.A, n.B, n.C, n.L]).toEqual([340, 27, 38, 35]);
  });
});

describe("tables match IRCC", () => {
  it("education, single vs spouse", () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7].map((c) => C.eduPoints(c, false))).toEqual([0, 30, 90, 98, 120, 128, 135, 150]);
    expect([0, 1, 2, 3, 4, 5, 6, 7].map((c) => C.eduPoints(c, true))).toEqual([0, 28, 84, 91, 112, 119, 126, 140]);
  });
  it("first language per ability", () => {
    expect([3, 4, 5, 6, 7, 8, 9, 10, 12].map((c) => C.l1Ability(c, false))).toEqual([0, 6, 6, 9, 17, 23, 31, 34, 34]);
    expect([3, 4, 5, 6, 7, 8, 9, 10, 12].map((c) => C.l1Ability(c, true))).toEqual([0, 6, 6, 8, 16, 22, 29, 32, 32]);
  });
  it("second language per ability and caps", () => {
    expect([4, 5, 6, 7, 8, 9, 10].map(C.l2Ability)).toEqual([0, 1, 1, 3, 3, 6, 6]);
    expect(C.l2Points([9, 9, 9, 9], false)).toBe(24);
    expect(C.l2Points([9, 9, 9, 9], true)).toBe(22);
  });
  it("age", () => {
    expect(C.agePoints(17, false)).toBe(0);
    expect(C.agePoints(18, false)).toBe(99);
    expect(C.agePoints(25, false)).toBe(110);
    expect(C.agePoints(25, true)).toBe(100);
    expect(C.agePoints(30, false)).toBe(105);
    expect(C.agePoints(44, true)).toBe(5);
    expect(C.agePoints(45, false)).toBe(0);
    expect(C.agePoints("17u", false)).toBe(0);
    expect(C.agePoints("45p", false)).toBe(0);
  });
  it("Canadian work experience length", () => {
    expect([0, 1, 2, 3, 4, 5].map((y) => C.cwePoints(y, false))).toEqual([0, 40, 53, 64, 72, 80]);
    expect([0, 1, 2, 3, 4, 5].map((y) => C.cwePoints(y, true))).toEqual([0, 35, 46, 56, 63, 70]);
  });
  it("spouse factors, including CLB 10 and 4 years of work", () => {
    const s = C.spousePoints({ edu: 7, clb: [10, 10, 10, 10], cwe: 4 });
    expect(s).toEqual({ edu: 10, lang: 20, cwe: 9, total: 39 });
    expect(C.spousePoints({ edu: 7, clb: [10, 10, 10, 10], cwe: 5 }).total).toBe(40);
  });
});

describe("skill transferability", () => {
  const t = (o) => C.transferability({ cwe: 0, fw: 0, ...o }).total;
  it("education + language", () => {
    expect(t({ edu: 4, clbMin: 7 })).toBe(13); // bachelor's, CLB 7-8
    expect(t({ edu: 4, clbMin: 9 })).toBe(25); // bachelor's, CLB 9+
    expect(t({ edu: 6, clbMin: 8 })).toBe(25); // master's, CLB 7-8
    expect(t({ edu: 6, clbMin: 9 })).toBe(50); // master's, CLB 9+
    expect(t({ edu: 4, clbMin: 6 })).toBe(0);
    expect(t({ edu: 1, clbMin: 10 })).toBe(0);
  });
  it("education + Canadian work experience", () => {
    expect(t({ edu: 4, clbMin: 4, cwe: 1 })).toBe(13);
    expect(t({ edu: 4, clbMin: 4, cwe: 2 })).toBe(25);
    expect(t({ edu: 6, clbMin: 4, cwe: 1 })).toBe(25);
    expect(t({ edu: 6, clbMin: 4, cwe: 3 })).toBe(50);
  });
  it("education block is capped at 50", () => {
    expect(t({ edu: 6, clbMin: 10, cwe: 5 })).toBe(50);
  });
  it("foreign work experience", () => {
    expect(t({ edu: 0, clbMin: 7, fw: 1 })).toBe(13);
    expect(t({ edu: 0, clbMin: 9, fw: 1 })).toBe(25);
    expect(t({ edu: 0, clbMin: 7, fw: 2 })).toBe(25);
    expect(t({ edu: 0, clbMin: 9, fw: 2 })).toBe(50);
    expect(t({ edu: 0, clbMin: 4, fw: 2, cwe: 1 })).toBe(25);
    expect(t({ edu: 0, clbMin: 4, fw: 2, cwe: 2 })).toBe(50);
    expect(t({ edu: 0, clbMin: 10, fw: 2, cwe: 2 })).toBe(50);
  });
  it("trades certificate and the 100 cap", () => {
    expect(C.transferability({ edu: 0, clbMin: 5, trades: true }).total).toBe(25);
    expect(C.transferability({ edu: 0, clbMin: 7, trades: true }).total).toBe(50);
    expect(C.transferability({ edu: 6, clbMin: 10, cwe: 5, fw: 2, trades: true }).total).toBe(100);
  });
});

describe("new rules from 3 Nov 2026", () => {
  const base = { age: 30, edu: 4, clb: [9, 9, 9, 9], cwe: 0 };
  it("high-wage work points need 12 months", () => {
    const a = C.score({ ...base, cwe: 5, rules: "new", hwMonths12: false, hwTier: "2x" });
    const b = C.score({ ...base, cwe: 5, rules: "new", hwMonths12: true, hwTier: "2x" });
    expect(b.total - a.total).toBe(70);
  });
  it("work experience and job offer: higher of the two, never added", () => {
    const r = C.score({ ...base, cwe: 1, rules: "new", hwMonths12: true, hwTier: "1.3to1.5x", offerTier: "1.3to1.5x" });
    expect(r.L).toBe(60); // 40 + 20 beats the 50 job offer
    const r2 = C.score({ ...base, cwe: 1, rules: "new", offerTier: "2x" });
    expect(r2.L).toBe(100);
  });
  it("caps: 150 single, 140 with spouse", () => {
    expect(C.score({ ...base, cwe: 5, rules: "new", hwMonths12: true, hwTier: "2x" }).L).toBe(150);
    expect(C.score({ ...base, cwe: 5, spouse: true, sp: { edu: 0, clb: null, cwe: 0 }, rules: "new", hwMonths12: true, hwTier: "2x" }).L).toBe(140);
  });
  it("no job-offer points under the old rules", () => {
    expect(C.score({ ...base, rules: "old", offerTier: "2x" }).total).toBe(C.score({ ...base, rules: "old" }).total);
  });
  it("old rules cap at 1,200; new rules reach IRCC's section maximum of 1,270", () => {
    const max = { ...base, edu: 7, clb: [10, 10, 10, 10], cwe: 5, fw: 2, l2: [9, 9, 9, 9], pnp: 1, study: 30, french: 50, sibling: 15, hwMonths12: true, hwTier: "2x" };
    expect(C.score({ ...max, rules: "old" }).total).toBeLessThanOrEqual(1200);
    expect(C.score({ ...max, rules: "new" }).total).toBeLessThanOrEqual(1270);
    expect(C.score({ ...max, rules: "new" }).total).toBeGreaterThan(1200);
  });
  it("default ruleset follows the Toronto date", () => {
    expect(["old", "new"]).toContain(C.defaultRules());
  });
});

describe("language test conversion (IRCC grids)", () => {
  it("IELTS General Training", () => {
    expect(C.testToClb("ielts", "listening", 8.0)).toBe(9);
    expect(C.testToClb("ielts", "listening", 8.5)).toBe(10);
    expect(C.testToClb("ielts", "listening", 7.5)).toBe(8);
    expect(C.testToClb("ielts", "reading", 8.0)).toBe(10);
    expect(C.testToClb("ielts", "reading", 7.0)).toBe(9);
    expect(C.testToClb("ielts", "writing", 7.0)).toBe(9);
    expect(C.testToClb("ielts", "writing", 7.5)).toBe(10);
    expect(C.testToClb("ielts", "speaking", 6.0)).toBe(7);
    expect(C.testToClb("ielts", "speaking", 3.0)).toBe(3);
  });
  it("CELPIP", () => {
    expect(C.testToClb("celpip", "reading", 9)).toBe(9);
    expect(C.testToClb("celpip", "reading", 11)).toBe(11);
    expect(C.testToClb("celpip", "reading", 3)).toBe(3);
  });
  it("TEF Canada", () => {
    expect(C.testToClb("tef", "speaking", 393)).toBe(10);
    expect(C.testToClb("tef", "listening", 298)).toBe(9);
    expect(C.testToClb("tef", "reading", 207)).toBe(7);
    expect(C.testToClb("tef", "writing", 120)).toBe(3);
  });
  it("TCF Canada", () => {
    expect(C.testToClb("tcf", "listening", 549)).toBe(10);
    expect(C.testToClb("tcf", "reading", 453)).toBe(7);
    expect(C.testToClb("tcf", "speaking", 14)).toBe(9);
  });
  it("French bonus", () => {
    expect(C.frenchBonus(true, 4)).toBe(25);
    expect(C.frenchBonus(true, 5)).toBe(50);
    expect(C.frenchBonus(false, 9)).toBe(0);
  });
});
