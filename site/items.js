// Question makers. Each returns a stem, the right answer and three wrong ones, each tagged with the slip that produces it.
// v is the option's value, as a number or as a function of x, so that tests can check every option.
const T = (en, es) => ({en, es});
const F = (a, b) => { const g = (p, q) => (q ? g(q, p % q) : Math.abs(p)); const d = g(a, b) || 1; let n = a / d, m = b / d; if (m < 0) { n = -n; m = -m; } return m === 1 ? `${n}` : `${n < 0 ? "-" : ""}\\frac{${Math.abs(n)}}{${m}}`; };
const S = (n) => (n < 0 ? `${n}` : `+${n}`);
const o = (t, v, slip) => ({t, v, slip});
const solve = T("Solve", "Resuelve"), simp = T("Simplify", "Simplifica"), calc = T("Work out", "Calcula"), expand = T("Expand", "Desarrolla");

export const MAKERS = [
  {id: "root-sum", make: (r) => { const [a, b, c] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]); return {q: calc, m: `\\sqrt{${a * a}+${b * b}}`, truth: Math.sqrt(a * a + b * b), a: o(`${c}`, c), w: [o(`${a + b}`, a + b, "linear"), o(`${c * c}`, c * c, "half"), o(`${a + b * b}`, a + b * b, "order")]}; }},
  {id: "square-binomial", make: (r) => { const a = r.int(2, 5), b = r.int(2, 7); return {q: expand, m: `(${a}x-${b})^2`, truth: (x) => (a * x - b) ** 2, a: o(`${a * a}x^2-${2 * a * b}x+${b * b}`, (x) => a * a * x * x - 2 * a * b * x + b * b), w: [o(`${a * a}x^2+${b * b}`, (x) => a * a * x * x + b * b, "linear"), o(`${a * a}x^2+${2 * a * b}x+${b * b}`, (x) => a * a * x * x + 2 * a * b * x + b * b, "sign"), o(`${a}x^2-${2 * a * b}x+${b * b}`, (x) => a * x * x - 2 * a * b * x + b * b, "order")]}; }},
  {id: "log-sum", make: (r) => { const [b, p] = r.pick([[2, 3], [2, 4], [3, 2], [5, 2]]); const n = b ** p; return {q: calc, m: `\\log_{${b}}(${n - b}+${b})`, truth: Math.log(n) / Math.log(b), a: o(`${p}`, p), w: [o(`\\log_{${b}}${n - b}+1`, Math.log(n - b) / Math.log(b) + 1, "linear"), o(`${n}`, n, "half"), o(`\\frac{${n}}{${b}}`, n / b, "inverse")]}; }},
  {id: "fraction-sum", make: (r) => { const a = r.int(2, 6); const b = r.int(a + 1, 9); return {q: calc, m: `\\frac{1}{${a}}+\\frac{1}{${b}}`, truth: 1 / a + 1 / b, a: o(F(a + b, a * b), (a + b) / (a * b)), w: [o(F(1, a + b), 1 / (a + b), "linear"), o(`${a + b}`, a + b, "half"), o(F(a * b, a + b), (a * b) / (a + b), "inverse")]}; }},
  {id: "distribute-minus", make: (r) => { const a = r.int(8, 15), b = r.int(2, 5), c = r.int(2, 6); return {q: simp, m: `${a}-${b}(x-${c})`, truth: (x) => a - b * (x - c), a: o(`${a + b * c}-${b}x`, (x) => a + b * c - b * x), w: [o(`${a - b * c}-${b}x`.replace(/^0-/, "-"), (x) => a - b * c - b * x, "sign"), o(`${a - b}x-${(a - b) * c}`, (x) => (a - b) * (x - c), "order"), o(`${a - c}-${b}x`.replace(/^0-/, "-"), (x) => a - c - b * x, "half")]}; }, ok: (i) => i.w.every((w) => w.t[0] !== "0" && !/^1x/.test(w.t))},
  {id: "linear-eq", make: (r) => { const a = r.int(2, 4), x = r.int(2, 6), c = r.int(1, 5), d = a * x + c; return {q: solve, m: `${d}-${a}x=${c}`, truth: x, a: o(`x=${x}`, x), w: [o(`x=-${x}`, -x, "sign"), o(`x=${a * x}`, a * x, "half"), o(`x=${F(d + c, a)}`, (d + c) / a, "inverse")]}; }},
  {id: "ineq", make: (r) => { const a = r.int(2, 5), x = r.int(2, 6), b = r.int(1, 7); const c = b + a * x; return {q: solve, m: `${b}-${a}x<${c}`, truth: -x, a: o(`x>-${x}`, -x + 0.1), w: [o(`x<-${x}`, -x, "flip"), o(`x>${x}`, x, "sign"), o(`x>-${a * x}`, -a * x, "half")]}; }},
  {id: "ineq-frac", make: (r) => { const a = r.int(2, 5), k = r.int(2, 6); return {q: solve, m: `-\\frac{x}{${a}}\\ge ${k}`, truth: -a * k, a: o(`x\\le -${a * k}`, -a * k), w: [o(`x\\ge -${a * k}`, -a * k + 0.1, "flip"), o(`x\\le ${a * k}`, a * k, "sign"), o(`x\\le ${F(-k, a)}`, -k / a, "inverse")]}; }},
  {id: "ineq-both", make: (r) => { const c = r.int(4, 7), a = r.int(1, 3), x = r.int(2, 5), b = r.int(1, 6); const d = b + (c - a) * x; return {q: solve, m: `${a === 1 ? "" : a}x+${d}>${c}x+${b}`, truth: x, a: o(`x<${x}`, x), w: [o(`x>${x}`, x + 0.1, "flip"), o(`x<${F(d + b, c - a)}`, (d + b) / (c - a), "sign"), o(`x<${(c - a) * x}`, (c - a) * x, "half")]}; }},
  {id: "square-eq", make: (r) => { const n = r.int(3, 9), k = r.int(2, 9); return {q: solve, m: `x^2+${k}=${n * n + k}`, truth: n, a: o(`x=${n},\\ x=-${n}`, n), w: [o(`x=${n}`, n + 0.1, "lost"), o(`x=${n * n}`, n * n, "half"), o(`x=\\sqrt{${n * n + 2 * k}}`, Math.sqrt(n * n + 2 * k), "inverse")]}; }},
  {id: "abs", make: (r) => { const n = r.int(2, 6), k = r.int(3, 9); const c = n + k; return {q: solve, m: `|x-${n}|=${k}`, truth: c, a: o(`x=${c},\\ x=${n - k}`, c + n - k), w: [o(`x=${c}`, c, "lost"), o(`x=${c},\\ x=-${c}`, 0, "sign"), o(`x=${k - n},\\ x=-${c}`, k - n - c, "inverse")]}; }, ok: (i) => !/x=0/.test(i.w[2].t) && !/x=0/.test(i.a.t)},
  {id: "divide-x", make: (r) => { const a = r.int(2, 9); return {q: solve, m: `x^2=${a}x`, truth: a, a: o(`x=0,\\ x=${a}`, a), w: [o(`x=${a}`, a + 0.1, "lost"), o(`x=${a},\\ x=-${a}`, 0, "linear"), o(`x=\\sqrt{${a}}`, Math.sqrt(a), "order")]}; }, ok: (i) => ![4, 9].includes(i.truth)},
  {id: "square-area", make: (r) => { const s = r.int(5, 12); return {q: T(`A square has an area of ${s * s} cm². How long is its perimeter?`, `Un cuadrado tiene un área de ${s * s} cm². ¿Cuánto mide su perímetro?`), m: "", truth: 4 * s, a: o(`${4 * s}\\text{ cm}`, 4 * s), w: [o(`${s}\\text{ cm}`, s, "half"), o(`${F(s * s, 4)}\\text{ cm}`, (s * s) / 4, "inverse"), o(`${4 * s * s}\\text{ cm}`, 4 * s * s, "order")]}; }, ok: (i) => i.a.v % 2 === 0},
  {id: "discount", make: (r) => { const p = r.pick([10, 20, 25, 50]), f = r.pick([80, 120, 160, 200, 240]); const s = f * (1 - p / 100); return {q: T(`A jacket costs $${s} after a ${p}% discount. What did it cost before?`, `Una chamarra cuesta $${s} después de un descuento de ${p}%. ¿Cuánto costaba antes?`), m: "", truth: f, a: o(`\\$${f}`, f), w: [o(`\\$${s * (1 + p / 100)}`, s * (1 + p / 100), "inverse"), o(`\\$${f - s}`, f - s, "half"), o(`\\$${s * (1 - p / 100)}`, s * (1 - p / 100), "sign")]}; }},
  {id: "neg-exp", make: (r) => { const b = r.int(2, 5), e = r.int(2, 3); return {q: calc, m: `${b}^{-${e}}`, truth: b ** -e, a: o(F(1, b ** e), b ** -e), w: [o(`-${b ** e}`, -(b ** e), "inverse"), o(`${b ** e}`, b ** e, "sign"), o(`-${b * e}`, -b * e, "order")]}; }, ok: (i) => i.w[0].v !== i.w[2].v},
  {id: "inverse-fn", make: (r) => { const a = r.int(2, 6), b = r.int(1, 8); return {q: T("Find the inverse of", "Encuentra la inversa de"), m: `f(x)=${a}x+${b}`, truth: (x) => (x - b) / a, a: o(`f^{-1}(x)=\\frac{x-${b}}{${a}}`, (x) => (x - b) / a), w: [o(`f^{-1}(x)=\\frac{1}{${a}x+${b}}`, (x) => 1 / (a * x + b), "inverse"), o(`f^{-1}(x)=\\frac{x+${b}}{${a}}`, (x) => (x + b) / a, "sign"), o(`f^{-1}(x)=\\frac{x}{${a}}-${b}`, (x) => x / a - b, "order")]}; }},
  {id: "perp", make: (r) => { const a = r.int(2, 6), b = r.int(1, 7); return {q: T("What is the slope of a line perpendicular to this one?", "¿Qué pendiente tiene una recta perpendicular a esta?"), m: `y=${a}x+${b}`, truth: -1 / a, a: o(F(-1, a), -1 / a), w: [o(`-${a}`, -a, "inverse"), o(F(1, a), 1 / a, "sign"), o(`${a}`, a, "half")]}; }},
  {id: "log-eq", make: (r) => { const [b, p] = r.pick([[2, 3], [3, 2], [2, 5], [5, 2], [4, 3]]); const c = r.int(1, 4); return {q: solve, m: `\\log_{${b}}(x+${c})=${p}`, truth: b ** p - c, a: o(`x=${b ** p - c}`, b ** p - c), w: [o(`x=${p ** b - c}`, p ** b - c, "inverse"), o(`x=${b ** p}`, b ** p, "half"), o(`x=${b ** p + c}`, b ** p + c, "sign")]}; }, ok: (i) => i.w[0].v < 1100},
  {id: "cancel-sum", make: (r) => { const a = r.int(2, 5), k = r.int(2, 5); return {q: simp, m: `\\frac{${a}x+${a * k}}{${a}}`, truth: (x) => x + k, a: o(`x+${k}`, (x) => x + k), w: [o(`x+${a * k}`, (x) => x + a * k, "cancel"), o(`${a}x+${k}`, (x) => a * x + k, "linear"), o(`${k + 1}x`, (x) => (k + 1) * x, "order")]}; }},
  {id: "cancel-quad", make: (r) => { const a = r.int(2, 6); let b = r.int(1, 7); if (b === a) b += 1; return {q: simp, m: `\\frac{x^2-${a * a}}{x^2+${a + b}x+${a * b}}`, truth: (x) => (x - a) / (x + b), a: o(`\\frac{x-${a}}{x+${b}}`, (x) => (x - a) / (x + b)), w: [o(`-\\frac{${a * a}}{${a + b}x+${a * b}}`, (x) => -(a * a) / ((a + b) * x + a * b), "cancel"), o(`\\frac{x+${a}}{x+${b}}`, (x) => (x + a) / (x + b), "sign"), o(`\\frac{x-${a}}{x+${a + b}}`, (x) => (x - a) / (x + a + b), "half")]}; }},
  {id: "cancel-num", make: (r) => { const a = r.int(3, 9), b = r.int(2, 8); return {q: calc, m: `\\frac{${a}+${a * b}}{${a}}`, truth: 1 + b, a: o(`${1 + b}`, 1 + b), w: [o(`${a * b}`, a * b, "cancel"), o(`${a + b}`, a + b, "order"), o(`${a + a * b}`, a + a * b, "half")]}; }},
  {id: "cancel-x", make: (r) => { const a = r.int(2, 7), b = r.int(a + 1, 9); return {q: T("Which one equals this fraction for every x where it exists?", "¿Cuál es igual a esta fracción para toda x donde existe?"), m: `\\frac{x+${a}}{x+${b}}`, truth: (x) => (x + a) / (x + b), a: o(`1-\\frac{${b - a}}{x+${b}}`, (x) => 1 - (b - a) / (x + b)), w: [o(F(a, b), a / b, "cancel"), o(`1+\\frac{${a}}{${b}}`, 1 + a / b, "linear"), o(`1+\\frac{${b - a}}{x+${b}}`, (x) => 1 + (b - a) / (x + b), "sign")]}; }},
  {id: "neg-square", make: (r) => { const a = r.int(2, 6), b = r.int(2, 4), c = r.int(2, 5); return {q: calc, m: `-${a}^2+${b}\\cdot ${c}`, truth: -(a * a) + b * c, a: o(`${-(a * a) + b * c}`, -(a * a) + b * c), w: [o(`${a * a + b * c}`, a * a + b * c, "order"), o(`${-(a * a) - b * c}`, -(a * a) - b * c, "sign"), o(`${-(a * a)}`, -(a * a), "half")]}; }},
  {id: "order-mix", make: (r) => { const a = r.int(12, 20), b = r.int(2, 5), c = r.int(2, 4); return {q: calc, m: `${a}-${b}\\cdot ${c}^2`, truth: a - b * c * c, a: o(`${a - b * c * c}`, a - b * c * c), w: [o(`${(a - b) * c * c}`, (a - b) * c * c, "order"), o(`${a + b * c * c}`, a + b * c * c, "sign"), o(`${b * c * c}`, b * c * c, "half")]}; }},
  {id: "even-power", make: (r) => { const a = r.int(2, 6), n = r.int(2, 5); return {q: solve, m: `(x-${a})^2=${n * n}`, truth: a + n, a: o(`x=${a + n},\\ x=${a - n}`, 2 * a), w: [o(`x=${a + n}`, a + n, "lost"), o(`x=${n},\\ x=-${n}`, 0, "half"), o(`x=\\sqrt{${n * n + a * a}}`, Math.sqrt(n * n + a * a), "linear")]}; }, ok: (i) => i.a.v !== 0},
  {id: "power-sum", make: (r) => { const b = r.int(2, 3), n = r.int(2, 4); return {q: calc, m: `${b}^{${n}}+${b}^{${n}}`, truth: 2 * b ** n, a: o(`${2 * b ** n}`, 2 * b ** n), w: [o(`${b}^{${2 * n}}`, b ** (2 * n), "linear"), o(`${b ** n}`, b ** n, "half"), o(`${(2 * b) ** n}`, (2 * b) ** n, "order")]}; }},
];

// A small seeded generator, so that a question can be rebuilt from its id and seed.
export class Rand {
  constructor(seed) { this.s = seed >>> 0 || 1; }
  next() { this.s = (this.s + 0x6d2b79f5) >>> 0; let t = this.s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  int(a, b) { return a + Math.floor(this.next() * (b - a + 1)); }
  pick(list) { return list[Math.floor(this.next() * list.length)]; }
  shuffle(list) { const out = [...list]; for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(this.next() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; }
}
const at = (v) => (typeof v === "function" ? [0.37, 2.9, 11.3].map(v) : [v, v, v]);
export const same = (a, b) => at(a).every((n, i) => Math.abs(n - at(b)[i]) < 1e-9);
/** Build a question. Tries new numbers until all four options are different. */
export function build(maker, seed) {
  for (let k = 0; k < 400; k++) {
    const r = new Rand(seed * 401 + k);
    const item = maker.make(r);
    if (maker.ok && !maker.ok(item)) continue;
    const all = [item.a, ...item.w];
    if (all.some((p, i) => all.some((q, j) => j > i && (p.t === q.t || same(p.v, q.v))))) continue;
    return {...item, id: maker.id, seed, options: r.shuffle(all)};
  }
  throw new Error(`No valid numbers for ${maker.id}`);
}
