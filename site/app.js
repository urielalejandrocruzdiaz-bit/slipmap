import { SLIPS, INDEX } from "./slips.js";
import { MAKERS, build } from "./items.js";
import { Model, level } from "./model.js";

const LENGTH = 12;
const TX = {
  en: {cls: "For teachers", other: "Español", h1: "Same score. Different mistakes.", lead: "Two students get 7 out of 12. One loses minus signs. The other cancels things that can’t be cancelled. They need different help, and a score can’t tell you that. Twelve questions here can.", start: "Find my slips", mins: "Algebra, no calculator, about eight minutes. No account.",
    how: [["Every wrong answer means something", "Each wrong option is what you get if you follow one particular false rule."], ["The questions follow you", "After each answer, the page works out how likely each slip is and picks the question that will tell it the most."], ["Nothing leaves your device", "There is no server. Your result lives in this browser, and in the link you decide to share."]],
    q: (i, n) => `Question ${i} of ${n}`, dunno: "I don’t know this one", map: "Your slip map", none: "No slips found. Your wrong answers, if you had any, don’t follow a pattern.", some: (n) => (n === 1 ? "One false rule explains most of your mistakes. Start with it." : `${n} false rules explain most of your mistakes. Start with the first.`), maybe: "Nothing certain, but a few to watch.", score: (a, b) => `You got ${a} of ${b} right.`, lv: ["No sign of it", "Maybe", "Slippery"], fixed: "Fixed",
    you: "What you chose", ruleh: "The false rule", testh: "Where it breaks", fixh: "What to do instead", practice: "Practise this one", pn: (a, b) => `${a} of ${b} in a row`, right: "Right.", wrong: "That’s the slip again. Look at where it breaks, then try new numbers.", wrong2: "Not that one. Try new numbers.", nxt: "Next", done: "Three in a row. This sign is off your map.", back: "Back to my map", redo: "Start again with new questions",
    share: "Send it to your teacher", sharep: "Your teacher sees the map, not your answers. Use a first name or a nickname.", nick: "Name", copy: "Copy my link", copied: "Copied. Paste it to your teacher.", cant: "Copy it from here:",
    ch: "What should I teach tomorrow?", cp: "Ask each student to do the twelve questions and send you their link. Paste all the links here, in any format. The map is drawn in this browser and is not sent anywhere.", paste: "Student links", draw: "Draw the class map", demo: "See an example class", demon: "Example class. These students are invented.", first: (s, n, t) => `Start with “${s}”. ${n} of ${t} students slip there.`, zero: "Nobody in this group has a clear slip.", nolinks: "There are no Slipmap links in that text.", count: "Slippery", student: "Student", scan: "Put this on the board so the class can start", keyl: ["No sign", "Maybe", "Slippery", "Fixed after practice"], plan: "In class, five minutes", planp: "Write this on the board and ask who agrees. Then try it with the numbers."},
  es: {cls: "Para docentes", other: "English", h1: "Misma calificación. Errores distintos.", lead: "Dos estudiantes sacan 7 de 12. A una se le pierden los signos menos. El otro cancela lo que no se puede cancelar. Necesitan ayudas distintas, y la calificación no lo dice. Estas doce preguntas sí.", start: "Encontrar mis resbalones", mins: "Álgebra, sin calculadora, unos ocho minutos. Sin cuenta.",
    how: [["Cada respuesta equivocada dice algo", "Cada opción falsa es lo que sale si sigues una regla falsa en particular."], ["Las preguntas te siguen", "Después de cada respuesta, la página calcula qué tan probable es cada resbalón y elige la pregunta que más le va a decir."], ["Nada sale de tu dispositivo", "No hay servidor. Tu resultado vive en este navegador y en el enlace que tú decidas compartir."]],
    q: (i, n) => `Pregunta ${i} de ${n}`, dunno: "Esta no la sé", map: "Tu mapa de resbalones", none: "No encontré resbalones. Si fallaste alguna, tus errores no siguen un patrón.", some: (n) => (n === 1 ? "Una regla falsa explica casi todos tus errores. Empieza por ella." : `${n} reglas falsas explican casi todos tus errores. Empieza por la primera.`), maybe: "Nada seguro, pero hay algunas que conviene vigilar.", score: (a, b) => `Acertaste ${a} de ${b}.`, lv: ["Sin señales", "Tal vez", "Resbaloso"], fixed: "Arreglado",
    you: "Lo que elegiste", ruleh: "La regla falsa", testh: "Dónde se rompe", fixh: "Qué hacer en su lugar", practice: "Practicar esta", pn: (a, b) => `${a} de ${b} seguidas`, right: "Bien.", wrong: "Otra vez el mismo resbalón. Mira dónde se rompe y prueba con otros números.", wrong2: "Esa no. Prueba con otros números.", nxt: "Siguiente", done: "Tres seguidas. Esta señal ya salió de tu mapa.", back: "Volver a mi mapa", redo: "Empezar con preguntas nuevas",
    share: "Mándaselo a tu profe", sharep: "Tu profe ve el mapa, no tus respuestas. Usa tu nombre de pila o un apodo.", nick: "Nombre", copy: "Copiar mi enlace", copied: "Copiado. Pégaselo a tu profe.", cant: "Cópialo de aquí:",
    ch: "¿Qué enseño mañana?", cp: "Pide a cada estudiante que conteste las doce preguntas y te mande su enlace. Pega aquí todos los enlaces, como vengan. El mapa se dibuja en este navegador y no se envía a ningún lado.", paste: "Enlaces de estudiantes", draw: "Dibujar el mapa del grupo", demo: "Ver un grupo de ejemplo", demon: "Grupo de ejemplo. Estos estudiantes son inventados.", first: (s, n, t) => `Empieza por “${s}”. ${n} de ${t} estudiantes resbalan ahí.`, zero: "Nadie de este grupo tiene un resbalón claro.", nolinks: "En ese texto no hay enlaces de Slipmap.", count: "Resbaloso", student: "Estudiante", scan: "Proyecta esto para que el grupo empiece", keyl: ["Sin señales", "Tal vez", "Resbaloso", "Arreglado con práctica"], plan: "En clase, cinco minutos", planp: "Escribe esto en el pizarrón y pregunta quién está de acuerdo. Después pruébenlo con los números."},
};
const el = (tag, props = {}, ...kids) => {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) key.startsWith("on") ? node.addEventListener(key.slice(2), value) : key in node && key !== "list" ? (node[key] = value) : node.setAttribute(key, value);
  node.append(...kids.flat().filter((kid) => kid !== null && kid !== undefined && kid !== false));
  return node;
};
const svg = (slip, cls) => {
  const box = el("div");
  box.innerHTML = `<svg class="sign ${cls}" viewBox="0 0 34 34" aria-hidden="true"><rect class="plate" x="5.400" y="5.400" width="23.200" height="23.200" rx="2.600" transform="rotate(45 17 17)"/><path transform="translate(17 17) scale(.52) translate(-17 -17)" d="${slip.icon}"/></svg>`;
  return box.firstChild;
};
const tex = (code) => { const span = el("span"); window.katex.render(code, span, {throwOnError: false}); return span; };
const rich = (text) => { const span = el("span", {textContent: text}); window.renderMathInElement(span, {delimiters: [{left: "\\(", right: "\\)", display: false}]}); return span; };

class App {
  constructor() {
    this.main = document.querySelector("#main");
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem("slipmap") || "{}"); } catch { /* private mode: nothing is kept */ }
    this.lang = saved.lang || ((navigator.language || "en").startsWith("es") ? "es" : "en");
    this.run = saved.run?.done ? saved.run : null;
    this.name = saved.name || "";
    document.querySelector("#lang").addEventListener("click", () => { this.lang = this.lang === "en" ? "es" : "en"; this.keep(); this.route(); });
    addEventListener("hashchange", () => this.route());
    addEventListener("keydown", (event) => { const n = "1234".indexOf(event.key); if (n >= 0 && !/INPUT|TEXTAREA/.test(event.target.tagName)) document.querySelectorAll(".opt:not(:disabled)")[n]?.click(); });
    this.route();
  }
  get t() { return TX[this.lang]; }
  keep() { try { localStorage.setItem("slipmap", JSON.stringify({lang: this.lang, run: this.run, name: this.name})); } catch { /* see the constructor */ } }
  show(...nodes) { this.main.replaceChildren(...nodes.flat().filter(Boolean)); }
  route() {
    document.documentElement.lang = this.lang;
    document.querySelector("#nav-class").textContent = this.t.cls;
    document.querySelector("#lang").textContent = this.t.other;
    const hash = location.hash.slice(1);
    if (hash === "class") return this.teacher();
    if (hash.startsWith("r=")) return this.teacher(location.href);
    if (hash === "quiz" && this.run && !this.run.done) return this.question();
    if (hash === "map" && this.run?.done) return this.result();
    this.home();
  }
  go(hash) { if (location.hash.slice(1) === hash) this.route(); else location.hash = hash; scrollTo(0, 0); this.main.focus({preventScroll: true}); }

  home() {
    const t = this.t;
    this.show(el("section", {className: "home"}, el("div", {}, el("h1", {textContent: t.h1}), el("p", {className: "lead", textContent: t.lead}), el("div", {className: "row"}, el("button", {className: "btn", textContent: t.start, onclick: () => this.begin()}), this.run?.done && el("button", {className: "btn two", textContent: t.map, onclick: () => this.go("map")})), el("p", {className: "note", style: "margin-top:16px", textContent: t.mins})), el("div", {className: "signs"}, SLIPS.map((s) => svg(s, "l2")))), el("section", {className: "how"}, t.how.map(([a, b]) => el("div", {}, el("h3", {textContent: a}), el("p", {textContent: b})))));
  }

  // ----- the twelve questions -----
  begin() { this.run = {p: new Model().p, asked: [], log: [], fixed: [], done: false}; this.pick(); this.go("quiz"); }
  pick() { const maker = new Model(this.run.p).next(this.run.asked); this.item = build(maker, 1 + Math.floor(Math.random() * 1e6)); }
  question() {
    const t = this.t, n = this.run.log.length;
    if (!this.item) this.pick();
    this.show(el("section", {className: "quiz"}, el("p", {className: "note", style: "margin-bottom:6px", textContent: t.q(n + 1, LENGTH)}), el("div", {className: "bar"}, el("i", {style: `width:${(100 * n) / LENGTH}%`})), this.ask(this.item, (option) => this.answer(option)), el("button", {className: "skip", textContent: t.dunno, onclick: () => this.answer(null)})));
  }
  /** The stem and its four options. */
  ask(item, choose) {
    const box = el("div", {}, el("p", {className: "stem", textContent: item.q[this.lang]}), item.m ? el("div", {className: "math"}, tex(item.m)) : null);
    box.append(el("div", {className: "opts"}, item.options.map((option, i) => el("button", {className: "opt", type: "button", onclick: (event) => choose(option, event.currentTarget)}, el("kbd", {textContent: i + 1, ariaHidden: "true"}), tex(option.t)))));
    return box;
  }
  answer(option) {
    const model = new Model(this.run.p), item = this.item;
    // "I don't know" says nothing about any slip, so it changes nothing.
    if (option) model.see(item.w.map((w) => w.slip), option.slip ?? null);
    this.run.p = model.p;
    this.run.asked.push(item.id);
    this.run.log.push({id: item.id, seed: item.seed, t: option?.t ?? null, slip: option?.slip ?? null, ok: Boolean(option && !option.slip)});
    this.item = null;
    if (this.run.log.length >= LENGTH) { this.run.done = true; this.keep(); this.go("map"); } else { this.pick(); this.question(); scrollTo(0, 0); }
  }

  // ----- the map -----
  state(i) { return this.run.fixed.includes(SLIPS[i].id) ? "ok" : `l${level(this.run.p[i])}`; }
  result() {
    const t = this.t, order = SLIPS.map((s, i) => i).sort((a, b) => this.run.p[b] - this.run.p[a]);
    const open = order.filter((i) => !this.run.fixed.includes(SLIPS[i].id));
    const sure = open.filter((i) => level(this.run.p[i]) === 2), maybe = open.filter((i) => level(this.run.p[i]) === 1);
    const list = sure.length ? sure : maybe.slice(0, 2);
    this.show(el("h1", {textContent: t.map}), el("p", {className: "lead", textContent: `${t.score(this.run.log.filter((q) => q.ok).length, LENGTH)} ${sure.length ? t.some(sure.length) : maybe.length ? t.maybe : t.none}`}),
      el("div", {className: "map"}, order.map((i) => { const s = SLIPS[i], state = this.state(i), hit = list.includes(i); return el(hit ? "button" : "div", hit ? {type: "button", onclick: () => document.querySelector(`#slip-${s.id}`).scrollIntoView({behavior: "smooth", block: "start"})} : {}, svg(s, state), s[this.lang].name, el("small", {textContent: state === "ok" ? t.fixed : t.lv[level(this.run.p[i])]})); })),
      list.map((i) => this.card(i)), this.share(), el("p", {style: "margin-top:34px"}, el("button", {className: "btn two", textContent: t.redo, onclick: () => this.begin()})));
  }
  card(i) {
    const t = this.t, s = SLIPS[i], x = s[this.lang], seen = this.run.log.find((q) => q.slip === s.id);
    const rows = el("dl");
    const add = (label, ...value) => rows.append(el("div", {}, el("dt", {textContent: label}), el("dd", {}, ...value)));
    if (seen) { const item = build(MAKERS.find((m) => m.id === seen.id), seen.seed); rows.append(el("div", {className: "you"}, el("dt", {textContent: t.you}), el("dd", {}, item.m ? tex(item.m) : item.q[this.lang], " → ", tex(seen.t)))); }
    add(t.ruleh, x.rule); add(t.testh, rich(x.test)); add(t.fixh, rich(x.fix));
    const room = el("div", {className: "pr"}, el("button", {className: "btn", textContent: t.practice, onclick: () => this.practise(s, room)}));
    return el("article", {className: "slip", id: `slip-${s.id}`}, svg(s, this.state(i)), el("div", {}, el("h2", {textContent: x.name}), rows, room));
  }
  practise(slip, room, streak = 0, last = "") {
    const t = this.t, pool = MAKERS.filter((m) => Model.offers()[m.id].includes(slip.id) && m.id !== last);
    const maker = pool[Math.floor(Math.random() * pool.length)], item = build(maker, 1 + Math.floor(Math.random() * 1e6)), said = el("div", {role: "status"});
    room.replaceChildren(el("p", {className: "note", textContent: t.pn(streak, 3)}), this.ask(item, (option, button) => {
      const good = !option.slip;
      room.querySelectorAll(".opt").forEach((b, k) => { b.disabled = true; if (item.options[k] === item.a) b.classList.add("right"); });
      if (!good) button.classList.add("wrong");
      const now = good ? streak + 1 : 0;
      if (now >= 3) { this.run.fixed.push(slip.id); this.keep(); said.replaceChildren(el("p", {style: "margin:18px 0 12px;font-weight:700", textContent: t.done}), el("button", {className: "btn", textContent: t.back, onclick: () => { this.result(); scrollTo(0, 0); }})); return; }
      said.replaceChildren(el("p", {style: "margin:18px 0 12px;font-weight:700", textContent: good ? t.right : option.slip === slip.id ? t.wrong : t.wrong2}), el("button", {className: "btn", textContent: t.nxt, onclick: () => this.practise(slip, room, now, maker.id)}));
      said.querySelector("button").focus();
    }), said);
  }

  // ----- sharing: the link holds the name and one digit pair per slip -----
  code() { return `${encodeURIComponent(this.name || "?")}.${this.run.p.map((p) => Math.round(p * 99).toString().padStart(2, "0")).join("")}.${SLIPS.map((s) => (this.run.fixed.includes(s.id) ? 1 : 0)).join("")}`; }
  share() {
    const t = this.t, said = el("p", {role: "status", style: "margin:14px 0 0"}), nick = el("input", {id: "nick", maxLength: 24, value: this.name, autocomplete: "off", oninput: (event) => { this.name = event.target.value.trim(); this.keep(); }});
    return el("section", {className: "share"}, el("h2", {textContent: t.share}), el("p", {textContent: t.sharep}), el("div", {className: "row"}, el("label", {htmlFor: "nick", textContent: t.nick}), nick, el("button", {className: "btn", textContent: t.copy, onclick: async () => { const link = `${location.href.split("#")[0]}#r=${this.code()}`; try { await navigator.clipboard.writeText(link); said.textContent = t.copied; } catch { said.replaceChildren(t.cant, el("textarea", {readOnly: true, rows: 2, value: link})); } }})), said);
  }
  static read(text) {
    const out = new Map();
    for (const m of text.matchAll(/#r=([^\s.]{1,120})\.(\d{16})\.([01]{8})/g)) { let name = m[1]; try { name = decodeURIComponent(m[1]); } catch { /* keep it as it came */ } out.set(`${name}|${m[2]}`, {name: name.slice(0, 24), p: m[2].match(/../g).map((d) => d / 99), fixed: [...m[3]].map(Number)}); }
    return [...out.values()];
  }

  // ----- the class map -----
  teacher(text = "") {
    const t = this.t, out = el("div"), area = el("textarea", {id: "links", rows: 5, value: text}), err = el("p", {role: "status", style: "font-weight:700"});
    const draw = (list, demo) => { err.textContent = list.length ? "" : t.nolinks; out.replaceChildren(...(list.length ? this.heat(list, demo) : [])); };
    const base = location.href.split("#")[0], qr = el("div", {style: "width:190px;background:#fff;padding:12px;border-radius:8px"});
    if (window.qrcode && location.protocol.startsWith("http")) { const code = window.qrcode(0, "M"); code.addData(base); code.make(); qr.innerHTML = code.createSvgTag({scalable: true, margin: 0}); }
    this.show(el("h1", {textContent: t.ch}), el("p", {className: "lead", textContent: t.cp}), el("label", {htmlFor: "links", style: "font-weight:700", textContent: t.paste}), area, el("div", {className: "row", style: "margin:14px 0"}, el("button", {className: "btn", textContent: t.draw, onclick: () => draw(App.read(area.value))}), el("button", {className: "btn two", textContent: t.demo, onclick: () => draw(App.demo(), true)})), err, out, qr.innerHTML ? el("section", {style: "margin-top:46px"}, el("h3", {textContent: t.scan}), qr) : null);
    if (text) draw(App.read(text));
  }
  static demo() {
    const names = ["Ana", "Beto", "Carla", "Diego", "Elena", "Fer", "Gael", "Hugo", "Inés", "Julián", "Karla", "Leo"], rows = ["91000200", "02000010", "20001200", "21000001", "00020010", "20000100", "00210000", "20100002", "00000000", "22000000", "01000210", "20010000"];
    return names.map((name, i) => ({name, p: [...rows[i]].map((d) => ({0: 0.08, 1: 0.42, 2: 0.86, 9: 0.93})[d]), fixed: SLIPS.map((s, k) => (i === 3 && k === 0 ? 1 : 0))}));
  }
  heat(list, demo) {
    const t = this.t, count = SLIPS.map((s, i) => list.filter((k) => level(k.p[i]) === 2 && !k.fixed[i]).length), order = SLIPS.map((s, i) => i).sort((a, b) => count[b] - count[a]), top = order[0], x = SLIPS[top][this.lang];
    const weight = (k) => k.p.reduce((sum, p, i) => sum + (k.fixed[i] ? 0 : level(p)), 0), rows = [...list].sort((a, b) => weight(b) - weight(a));
    return [demo && el("p", {className: "note", textContent: t.demon}), el("h2", {style: "margin-top:26px", textContent: count[top] ? t.first(x.name, count[top], list.length) : t.zero}),
      el("div", {className: "heat"}, el("table", {}, el("thead", {}, el("tr", {}, el("th", {textContent: t.student, scope: "col", style: "text-align:left"}), order.map((i) => el("th", {scope: "col"}, svg(SLIPS[i], count[i] ? "l2" : "l0"), SLIPS[i][this.lang].name)))), el("tbody", {}, rows.map((k) => el("tr", {}, el("th", {scope: "row", textContent: k.name}), order.map((i) => { const lv = level(k.p[i]), gone = k.fixed[i]; return el("td", {className: gone ? "gone" : `l${lv}`, title: `${SLIPS[i][this.lang].name}: ${gone ? t.fixed : t.lv[lv]}`, textContent: gone ? "✓" : lv === 2 ? "!" : lv === 1 ? "?" : ""}); })))), el("tfoot", {}, el("tr", {}, el("th", {textContent: t.count, scope: "row"}), order.map((i) => el("td", {textContent: count[i]})))))),
      el("div", {className: "key"}, ["#dde1da", "#ffe9a3", "#ffc60b", "#bfe3cb"].map((c, i) => el("span", {style: `--k:${c}`, textContent: t.keyl[i]}))),
      count[top] ? el("article", {className: "slip", style: "margin-top:34px"}, svg(SLIPS[top], "l2"), el("div", {}, el("h2", {textContent: t.plan}), el("p", {textContent: t.planp}), el("p", {className: "you"}, rich(x.test)), el("p", {}, rich(x.fix)))) : null].filter(Boolean);
  }
}
window.app = new App();
