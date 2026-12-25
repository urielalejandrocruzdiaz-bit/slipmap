// What we believe about a student: for each slip, the chance that they have it.
import { SLIPS, INDEX } from "./slips.js";
import { MAKERS } from "./items.js";

export const PRIOR = 0.25;
// How often each answer turns up, with and without the slip, when the slip is one of the options.
const HAS = {right: 0.3, slip: 0.6, other: 0.05};
const NOT = {right: 0.8, slip: 0.06, other: 0.07};

/** Bayes' rule for one slip after one answer. kind: "right", "slip" (this slip's option) or "other". */
export const update = (p, kind) => (p * HAS[kind]) / (p * HAS[kind] + (1 - p) * NOT[kind]);
const entropy = (p) => (p <= 0 || p >= 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p));

export class Model {
  constructor(beliefs) { this.p = beliefs ? [...beliefs] : SLIPS.map(() => PRIOR); }
  /** Take in an answer. offered: the slips behind the three wrong options. chosen: a slip id, or null when right. */
  see(offered, chosen) {
    for (const id of offered) {
      const i = INDEX[id];
      this.p[i] = update(this.p[i], chosen === null ? "right" : chosen === id ? "slip" : "other");
    }
  }
  /** How many bits we expect to learn from a question that offers these slips. */
  gain(offered) {
    return offered.reduce((sum, id) => {
      const p = this.p[INDEX[id]];
      let after = 0;
      for (const [kind, n] of [["right", 1], ["slip", 1], ["other", 2]]) after += n * (p * HAS[kind] + (1 - p) * NOT[kind]) * entropy(update(p, kind));
      return sum + entropy(p) - after;
    }, 0);
  }
  /** The most useful question not asked yet. jitter keeps two students from getting the same list. */
  next(asked, random = Math.random) {
    const offers = Model.offers();
    return MAKERS.filter((m) => !asked.includes(m.id)).map((m) => ({m, g: this.gain(offers[m.id]) * (0.85 + 0.3 * random())})).sort((a, b) => b.g - a.g)[0]?.m;
  }
  static offers() {
    return (Model.cache ||= Object.fromEntries(MAKERS.map((m) => [m.id, m.make({int: (a) => a + 1, pick: (l) => l[0]}).w.map((w) => w.slip)])));
  }
}
export const level = (p) => (p >= 0.6 ? 2 : p >= 0.32 ? 1 : 0);
