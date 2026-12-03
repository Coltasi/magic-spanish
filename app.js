/* Magic Spanish: daily trainer. Plain JS, no build step. State lives in localStorage on the device. */
"use strict";

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const escH = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const dayKey = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const addDays = (key, n) => { const [y, m, d] = key.split("-").map(Number); return dayKey(new Date(y, m - 1, d + n)); };
const daysBetween = (a, b) => { const [y1, m1, d1] = a.split("-").map(Number), [y2, m2, d2] = b.split("-").map(Number); return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / 864e5); };

/* ---------- state ---------- */
const KEY = "magic-spanish-v1";
const DEFAULT = () => ({
  v: 1, current: 1, passed: [], cards: {}, notes: {}, lessonHist: {},
  streak: { count: 0, last: null, best: 0, shields: 0 }, days: {}, badges: {},
  numRun: 0, numBest: 0, phrasesKnown: {}, vosRight: 0, gram: 0, gramDone: [],
  settings: { minutes: 12, strict: true, slow: false }
});
let S;
function load() {
  try { S = Object.assign(DEFAULT(), JSON.parse(localStorage.getItem(KEY) || "{}")); S.settings = Object.assign(DEFAULT().settings, S.settings); }
  catch (e) { S = DEFAULT(); }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
load();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });

const lesson = n => LESSONS.find(l => l.n === n) || LESSONS[0];
const cardId = (n, es) => n + ":" + es;
const introduced = () => Object.keys(S.cards).length;

/* ---------- audio: the phone's Spain Spanish voice ---------- */
let VOICE = null;
function pickVoice() {
  try {
    const vs = speechSynthesis.getVoices();
    VOICE = vs.find(v => /^es[-_]ES/i.test(v.lang) && /mónica|monica|jorge|lucía|lucia|enrique|google/i.test(v.name)) || vs.find(v => /^es[-_]ES/i.test(v.lang)) || vs.find(v => /^es/i.test(v.lang)) || null;
  } catch (e) { VOICE = null; }
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function say(text, slow) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, ". "));
    u.lang = "es-ES"; if (VOICE) u.voice = VOICE;
    u.rate = (slow || S.settings.slow) ? 0.7 : 0.95;
    speechSynthesis.speak(u);
  } catch (e) { }
}
const canSpeak = () => "speechSynthesis" in window;

/* ---------- answer checking ---------- */
const stripAcc = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC");
const norm = s => s.toLowerCase().replace(/[¿?¡!.,;:"“”]/g, " ").replace(/\s+/g, " ").trim();
function grade(input, item) {
  const accepted = [item.a].concat(item.alt || []);
  const n = norm(input);
  if (!n) return null;
  if (accepted.some(a => norm(a) === n)) return "right";
  if (accepted.some(a => stripAcc(norm(a)) === stripAcc(n).replace(/ñ/g, "n"))) return S.settings.strict ? "accent" : "right-accent";
  return "wrong";
}

/* ---------- conjugation table (pretérito indefinido, regular -ar) ---------- */
const PERSONS = [["yo", "é"], ["tú", "aste"], ["él, ella, usted", "ó"], ["nosotros", "amos"], ["vosotros", "asteis"], ["ellos, ustedes", "aron"]];
function conjTable(stem, hit) {
  return `<p class="stemnote">Stem <b>${escH(stem)}-</b> + ending. Tap to hear.</p><div class="conj2">` +
    PERSONS.map(([p, e], i) => `<div class="cr ${i === hit ? "hit" : ""}" data-say="${escH(p.split(",")[0] + " " + stem + e)}" role="button" tabindex="0"><span class="pn">${escH(p)}</span><span class="vf">${escH(stem)}<b>${e}</b></span></div>`).join("") + `</div>`;
}
function personOf(answer) {
  const a = norm(answer);
  if (/asteis\b/.test(a)) return 4; if (/aron\b/.test(a)) return 5; if (/amos\b/.test(a)) return 3;
  if (/aste\b/.test(a)) return 1; if (/[a-z]é\b/.test(a)) return 0; if (/[a-z]ó\b/.test(a)) return 2; return 0;
}

/* ---------- SRS ---------- */
const INTERVALS = [1, 2, 4, 7, 14, 30, 60, 120];
function schedule(id, ok) {
  const c = S.cards[id]; if (!c) return;
  const today = dayKey();
  if (ok) { c.box = Math.min(c.box + 1, INTERVALS.length - 1); c.due = addDays(today, INTERVALS[c.box]); }
  else { c.box = 0; c.lapses = (c.lapses || 0) + 1; c.due = addDays(today, 1); }
  c.seen = today;
}
function dueCards(limit) {
  const today = dayKey();
  return Object.entries(S.cards).filter(([, c]) => c.due <= today).sort((a, b) => a[1].due < b[1].due ? -1 : 1).slice(0, limit).map(([id]) => id);
}
function cardData(id) {
  const n = +id.split(":")[0], es = id.slice(id.indexOf(":") + 1);
  const w = lesson(n).words.find(x => x[0] === es);
  return w ? { n, es: w[0], en: w[1] } : null;
}

/* ---------- numbers engine ---------- */
const U = "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve".split(" ");
const T = { 3: "treinta", 4: "cuarenta", 5: "cincuenta", 6: "sesenta", 7: "setenta", 8: "ochenta", 9: "noventa" };
const H = { 1: "ciento", 2: "doscientos", 3: "trescientos", 4: "cuatrocientos", 5: "quinientos", 6: "seiscientos", 7: "setecientos", 8: "ochocientos", 9: "novecientos" };
function es(n) {
  if (n < 30) return U[n];
  if (n < 100) return T[Math.floor(n / 10)] + (n % 10 ? " y " + U[n % 10] : "");
  if (n === 100) return "cien";
  if (n < 1000) return H[Math.floor(n / 100)] + (n % 100 ? " " + es(n % 100) : "");
  const k = Math.floor(n / 1000), r = n % 1000;
  return (k === 1 ? "mil" : es(k) + " mil") + (r ? " " + es(r) : "");
}
const un = w => w.replace(/uno$/, "un").replace(/veintiun$/, "veintiún");
const HOURS = ["", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce"];
function timeEs(h, m) {
  let hh = h, sep = " y ", mm = m;
  if (m > 30) { hh = h % 12 + 1; sep = " menos "; mm = 60 - m; }
  return (hh === 1 ? "la" : "las") + " " + HOURS[hh] + (mm === 0 ? "" : sep + (mm === 15 ? "cuarto" : mm === 30 ? "media" : es(mm)));
}
function makeQ(mode) {
  if (mode === "small") { const n = Math.random() < .4 ? rnd(11, 29) : rnd(0, 100); return { digits: String(n), words: es(n), accept: [String(n)] }; }
  if (mode === "big") { const r = Math.random(); const n = r < .3 ? rnd(1950, 2030) : r < .6 ? rnd(101, 999) : rnd(1000, 9999); return { digits: n >= 1000 && r >= .3 ? n.toLocaleString("es-ES", { useGrouping: "always" }) : String(n), words: es(n), accept: [String(n)], note: r < .3 ? "a year" : "" }; }
  if (mode === "price") {
    const e = rnd(1, 60), c = [0, 0, 50, 20, 95, 75, 30][rnd(0, 6)]; const ew = un(es(e)) + (e === 1 ? " euro" : " euros");
    return { digits: e + (c ? "," + String(c).padStart(2, "0") : "") + " €", words: c ? ew + " con " + es(c) : ew, accept: c ? [e + "," + String(c).padStart(2, "0"), e + "." + String(c).padStart(2, "0"), e + "," + (c % 10 ? c : c / 10), e + "." + (c % 10 ? c : c / 10)] : [String(e), e + ",00", e + ".00"] };
  }
  const h = rnd(1, 12), m = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55][rnd(0, 11)]; const w = timeEs(h, m), mm = String(m).padStart(2, "0");
  return { digits: h + ":" + mm, words: w, speak: (w.startsWith("la ") ? "Es " : "Son ") + w, accept: [h + ":" + mm, (h + 12) % 24 + ":" + mm, h + "." + mm, (h + 12) % 24 + "." + mm] };
}
const NMODES = ["small", "price", "time", "big"];
function numberResult(ok) {
  S.numRun = ok ? S.numRun + 1 : 0; S.numBest = Math.max(S.numBest, S.numRun);
  if (S.numRun >= 20) award("n20");
  save();
}

/* Numbers drill widget, used by the tab and by the session warm-up */
function numbersDrill(host, opts) {
  let mode = opts.mode || "small", step = 0, right = 0, n = 0;
  const KINDS = ["listen", "read", "say"];
  const clean = s => s.replace(/\s|€|h/g, "").replace(/^0+(?=\d)/, "");
  function next(fromClick) {
    if (opts.limit && n >= opts.limit) { opts.onDone && opts.onDone(right, n); return; }
    const q = makeQ(mode); let answered = false;
    let kind = KINDS[step++ % 3]; if (kind === "listen" && !canSpeak()) kind = "read";
    const ph = mode === "time" ? "e.g. 9:40" : mode === "price" ? "e.g. 23,40" : "digits";
    const speakQ = slow => say(q.speak || q.words, slow);
    const body = host.querySelector(".nbody"), act = host.querySelector(".nact"), score = host.querySelector(".nscore");
    host.querySelector(".nfb").innerHTML = "";
    if (kind === "listen") {
      body.innerHTML = `<p class="small">Listen and type the number</p>
        <div class="row" style="gap:12px"><button class="btn primary" data-play style="font-size:var(--t-sub)">🔊 Play</button><button class="btn" data-slow>Slower</button></div>
        <form autocomplete="off"><input class="field numin" inputmode="decimal" placeholder="${ph}" aria-label="Type the number you heard"></form>`;
      body.querySelector("[data-play]").onclick = () => speakQ(false); body.querySelector("[data-slow]").onclick = () => speakQ(true);
      if (fromClick) speakQ(false);
    } else if (kind === "read") {
      body.innerHTML = `<p class="small">Read it and type the number</p><div class="word" style="font-size:var(--t-sub)">${escH(q.words)}</div>
        <form autocomplete="off"><input class="field numin" inputmode="decimal" placeholder="${ph}" aria-label="Type the number"></form>`;
    } else {
      body.innerHTML = `<p class="small">Say it out loud${q.note ? " (" + q.note + ")" : ""}</p><div class="word" style="font-size:52px">${escH(q.digits)}</div>`;
      act.innerHTML = `<button class="btn primary" data-reveal>Show and hear the answer</button>`;
      act.querySelector("[data-reveal]").onclick = () => {
        host.querySelector(".nfb").innerHTML = `<div class="answer good"><div class="word" style="font-size:var(--t-sub)">${escH(q.speak || q.words)}</div><p class="small">Did you say it right?</p></div>`;
        speakQ(false);
        act.innerHTML = `<div class="row"><button class="btn" data-no>Not quite</button><button class="btn primary" data-yes>I got it</button></div>`;
        act.querySelector("[data-no]").onclick = () => { n++; numberResult(false); tally(); next(true); };
        act.querySelector("[data-yes]").onclick = () => { n++; right++; numberResult(true); tally(); next(true); };
      };
      return;
    }
    act.innerHTML = `<button class="btn primary" data-go-check>Check</button>`;
    const inp = body.querySelector("input"), btn = act.querySelector("[data-go-check]");
    const check = () => {
      if (answered) { next(true); return; }
      const a = clean(inp.value); if (!a) return; answered = true; n++;
      const ok = q.accept.map(clean).includes(a); if (ok) right++;
      numberResult(ok);
      inp.readOnly = true; inp.style.borderColor = ok ? "var(--ok)" : "var(--red)";
      host.querySelector(".nfb").innerHTML = `<div class="answer ${ok ? "good" : ""}"><div class="word" style="font-size:var(--t-sub)">${escH(q.digits)}</div><p>${escH(q.speak || q.words)}</p></div>`;
      if (kind === "read") speakQ(false);
      tally(); btn.textContent = "Next";
    };
    body.querySelector("form").onsubmit = e => { e.preventDefault(); check(); };
    btn.onclick = check;
    if (kind !== "listen") inp.focus({ preventScroll: true });
  }
  function tally() { const s = host.querySelector(".nscore"); if (s) s.textContent = `${right} of ${n} right`; }
  return { start: fromClick => next(fromClick), setMode: m => { mode = m; step = right = n = 0; tally(); host.querySelector(".nscore").textContent = ""; next(true); } };
}

/* ---------- streaks and badges ---------- */
let newlyAwarded = [];
function award(id) { if (!S.badges[id]) { S.badges[id] = dayKey(); newlyAwarded.push(id); } }
function liveStreak() {
  const st = S.streak, today = dayKey();
  if (!st.last) return 0;
  const gap = daysBetween(st.last, today);
  if (gap <= 1) return st.count;
  if (gap === 2 && st.shields > 0) return st.count;
  return 0;
}
function completeDay() {
  const st = S.streak, today = dayKey();
  if (st.last === today) return false;
  const gap = st.last ? daysBetween(st.last, today) : 99;
  if (gap === 1) st.count++;
  else if (gap === 2 && st.shields > 0) { st.shields--; st.count++; }
  else st.count = 1;
  st.last = today; S.days[today] = true;
  st.best = Math.max(st.best, st.count);
  if (st.count % 7 === 0) st.shields = Math.min(2, st.shields + 1);
  [3, 7, 14, 30, 100].forEach(k => { if (st.count >= k) award("s" + k); });
  return true;
}
function checkWordBadges() { const w = introduced(); if (w >= 25) award("w25"); if (w >= 50) award("w50"); }
function nextMilestone(c) { return [3, 7, 14, 30, 50, 100, 200, 365].find(k => k > c) || c + 100; }

/* ---------- lesson progress ---------- */
function lessonStatus(n) {
  const L = lesson(n), intro = L.words.filter(w => S.cards[cardId(n, w[0])]).length;
  const h = S.lessonHist[n] || [], acc = h.length ? h.reduce((a, b) => a + b, 0) / h.length : 0;
  return { intro, total: L.words.length, acc, tries: h.length, passed: S.passed.includes(n) };
}
function recordPractice(n, ok) {
  const h = S.lessonHist[n] = S.lessonHist[n] || []; h.push(ok ? 1 : 0); if (h.length > 20) h.shift();
}
function maybePass(n) {
  const st = lessonStatus(n);
  if (!st.passed && st.intro === st.total && st.tries >= 10 && st.acc >= 0.85) {
    S.passed.push(n); award("l" + n);
    if (S.current === n && LESSONS.some(l => l.n === n + 1)) S.current = n + 1;
    return true;
  }
  return false;
}

/* ---------- grammar ---------- */
const gramUnit = () => GRAMMAR[Math.min(S.gram || 0, GRAMMAR.length - 1)];
function finishGrammar() {
  const s = SESSION; if (!s || s.gDone || !s.gT) return; s.gDone = true;
  const g = gramUnit(); s.gPassed = s.gR >= Math.min(4, s.gT);
  s.gTitle = g.t;
  if (s.gPassed) { if (!S.gramDone.includes(g.id)) S.gramDone.push(g.id); if (S.gram < GRAMMAR.length - 1) S.gram++; }
  save();
}

/* ---------- session builder ---------- */
const SECTION_INFO = {
  numbers: { title: "Números", icon: "🔢", what: n => "Warm up with 5 numbers. You'll hear some, read some and say some out loud." },
  listen: { title: "Escuchar", icon: "👂", what: n => "Listen to Marta and Roberto. Tap Siguiente for each line, then answer their question." },
  words: { title: "Lección", icon: "📖", what: n => n ? `The idea of today's lesson, then ${n} new words. Hear each one and type it once.` : "The idea of today's lesson again. You've met all its words, so practice and review do the rest." },
  grammar: { title: "Gramática", icon: "📐", what: n => `Today: ${gramUnit().t}. A short explanation, then ${n} quick exercises. Get 4 right and tomorrow brings the next topic.` },
  practice: { title: "Practicar", icon: "💬", what: n => `${n} short exercises. Type the Spanish, then check.` },
  review: { title: "Repaso", icon: "🔁", what: n => `${n} words from earlier days. See the English, type the Spanish.` }
};
function todayDone() { const t = S.today; return t && t.date === dayKey() ? t.done : []; }
function markSectionDone(k) { if (!S.today || S.today.date !== dayKey()) S.today = { date: dayKey(), done: [] }; if (!S.today.done.includes(k)) S.today.done.push(k); save(); }
function planFor(L) {
  const m = S.settings.minutes;
  const practiceN = m <= 8 ? 6 : m >= 15 ? 10 : 8, reviewN = m <= 8 ? 10 : m >= 15 ? 20 : 15;
  const newWords = L.words.filter(w => !S.cards[cardId(L.n, w[0])]).slice(0, 5);
  const due = dueCards(reviewN);
  return [
    { k: "words", n: newWords.length, min: Math.max(1, Math.ceil(newWords.length * 0.6)) },
    { k: "listen", n: L.chat.length, min: 2 },
    { k: "grammar", n: gramUnit().drill.length, min: 3 },
    { k: "practice", n: practiceN, min: 4 },
    { k: "review", n: due.length, min: Math.max(1, Math.ceil(due.length * 0.25)), skip: !due.length }
  ].filter(x => !x.skip);
}
function buildSession(only) {
  const L = lesson(S.current), plan = planFor(L);
  const practiceN = (plan.find(x => x.k === "practice") || {}).n || 8;
  const newWords = L.words.filter(w => !S.cards[cardId(L.n, w[0])]).slice(0, 5);
  let pool = shuffle(L.practice);
  const prev = LESSONS.filter(l => l.n < L.n);
  if (prev.length) pool = pool.slice(0, practiceN - 2).concat(shuffle(prev.flatMap(l => l.practice.map(p => Object.assign({ from: l.n }, p)))).slice(0, 2));
  const done = only ? [] : todayDone();
  let secs = only ? [only] : plan.map(x => x.k).filter(k => !done.includes(k));
  if (!secs.length) secs = plan.map(x => x.k);
  const steps = [];
  secs.forEach(k => {
    const info = plan.find(x => x.k === k), idx = plan.findIndex(x => x.k === k);
    const sec = { k, title: SECTION_INFO[k].title, idx: idx + 1, of: plan.length };
    const add = st => steps.push(Object.assign(st, { sec }));
    if (!only) add({ k: "intro", n: info ? info.n : 0, min: info ? info.min : 0 });
    if (k === "numbers") add({ k: "numbers" });
    if (k === "grammar") { const g = gramUnit(); add({ k: "grule", g }); shuffle(g.drill).forEach(p => add({ k: "practice", p, g })); }
    if (k === "listen") add({ k: "listen" });
    if (k === "words") { const parts = Math.ceil(L.rules.length / 2); for (let r = 0; r < parts; r++) add({ k: "rules", part: r, parts }); newWords.forEach(w => add({ k: "word", w })); }
    if (k === "practice") pool.slice(0, practiceN).forEach(p => add({ k: "practice", p }));
    if (k === "review") { const due = dueCards(S.settings.minutes <= 8 ? 10 : S.settings.minutes >= 15 ? 20 : 15); due.forEach(id => add({ k: "review", id })); if (!due.length) add({ k: "nodue" }); }
  });
  return { L, steps, i: 0, right: 0, total: 0, gR: 0, gT: 0, full: !only, lapsed: new Set(), resumed: done.length > 0 };
}
/* ---------- screens ---------- */
const scr = $("#screen"), bar = $("#tabbar");
let SESSION = null;

function setTab(id) { bar.hidden = !id; bar.querySelectorAll("button").forEach(b => b.setAttribute("aria-current", b.dataset.go === id ? "page" : "false")); }
function render(html, tab) { speechSynthesis && speechSynthesis.cancel && speechSynthesis.cancel(); scr.innerHTML = html; setTab(tab); window.scrollTo(0, 0); const au = scr.querySelector("[data-autosay]"); if (au) setTimeout(() => say(au.dataset.say), 250); }
function go(id) {
  if (id === "today") return showToday();
  if (id === "cards") return showCards();
  if (id === "numbers") return showNumbers();
  if (id === "path") return showPath();
  if (id === "start") return startSession();
  if (id === "pick") return showPick();
  if (id === "pick-l" || id === "pick-g") return showPick(id.slice(5));
  if (id.startsWith("test-")) { const [, kind, lv] = id.split("-"); return startTest(kind, +lv); }
  if (id.startsWith("lesson-")) { S.current = +id.slice(7); save(); return showToday(); }
  if (id.startsWith("gram-")) { S.gram = +id.slice(5); save(); return showToday(); }
  if (id.startsWith("only-")) return startSession(id.slice(5));
  showToday();
}
function route() { const h = location.hash.slice(1) || "today"; go(["today", "cards", "numbers", "path"].includes(h) ? h : "today"); }
window.addEventListener("hashchange", () => { if (!SESSION) route(); });
document.addEventListener("click", e => {
  const g = e.target.closest("[data-go]"); if (g) { e.preventDefault(); const id = g.dataset.go; if (["today", "cards", "numbers", "path"].includes(id)) { SESSION = null; if (location.hash !== "#" + id) location.hash = id; else go(id); } else go(id); return; }
  const t = e.target.closest("[data-say]"); if (t) say(t.dataset.say);
  const k = e.target.closest("[data-key]"); if (k) { const inp = scr.querySelector("input.answerin"); if (inp && !inp.readOnly) { const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + k.dataset.key + inp.value.slice(inp.selectionEnd ?? s); inp.focus(); inp.setSelectionRange(s + 1, s + 1); } }
});
document.addEventListener("keydown", e => { const t = e.target.closest && e.target.closest(".cr[data-say]"); if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); say(t.dataset.say); } });

/* Hoy */
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const hoyDate = (d = new Date()) => `${DIAS[d.getDay()].replace(/^./, c => c.toUpperCase())}, ${d.getDate()} de ${MESES[d.getMonth()]}`;
function showToday() {
  SESSION = null;
  const L = lesson(S.current), plan = planFor(L), done = todayDone(), streak = liveStreak();
  const finished = S.streak.last === dayKey();
  const left = plan.filter(x => !done.includes(x.k)), mins = left.reduce((a, x) => a + x.min, 0);
  const nextK = left.length ? left[0].k : null;
  const label = x => x.k === "words" ? (x.n ? `the idea + ${x.n} new words` : "the idea, revisited") : x.k === "grammar" ? escH(gramUnit().t) : x.k === "practice" ? `${x.n} exercises` : x.k === "review" ? `${x.n} ${x.n === 1 ? "word" : "words"} to review` : x.k === "listen" ? "a short conversation" : "5 numbers";
  render(`
  <header class="hoyhead"><div><h1 class="hoyt">Magic <em>Spanish</em></h1><p class="hdate">${hoyDate()}</p></div><span class="pill">${streak} 🔥</span></header>
  <button class="strip" data-go="pick" aria-label="Choose a lesson">
    <span class="striptxt"><span class="stripl">Lección ${L.n}</span><b>${escH(L.title)}</b></span>
    <span class="chg">Cambiar ›</span>
  </button>
  <div class="planhead"><h2>${finished ? "Hecho hoy ✓" : "Tu plan de hoy"}</h2><span class="small">${finished ? "See you tomorrow" : `${plan.length} pasos · ${mins} min`}</span></div>
  <ol class="plan">${plan.map((x, i) => {
    const d = done.includes(x.k) || finished, now = !finished && x.k === nextK;
    return `<li class="${d ? "done" : ""} ${now ? "now" : ""}"><span class="num">${d ? "✓" : i + 1}</span><span class="pt"><b>${SECTION_INFO[x.k].title}</b><span>${label(x)}</span></span><span class="pm">${x.min} min</span></li>`;
  }).join("")}</ol>
  ${finished
      ? `<button class="btn big" data-go="start">Otra vez <span>· extra</span></button>`
      : `<button class="btn primary big" data-go="start">${done.length ? "Continuar" : "Empezar"} <span>· ${plan.findIndex(x => x.k === nextK) + 1} de ${plan.length}</span></button>`}
  <details class="extra"><summary>Practise just one part</summary><div class="chips">${plan.map(x => `<button data-go="only-${x.k}">${SECTION_INFO[x.k].title}</button>`).join("")}</div></details>`, "today");
}

/* Session runner */
function startSession(only) { SESSION = buildSession(only); newlyAwarded = []; runStep(); }
function topbar() {
  const s = SESSION, pct = Math.round(100 * s.i / Math.max(1, s.steps.length));
  const st = s.steps[s.i], sec = st && st.sec;
  return `<div class="topbar"><div class="bar"><i style="width:${pct}%"></i></div><button class="x" data-go="today" aria-label="Quit session">✕</button></div>${sec && s.full ? `<p class="steplabel">Paso ${sec.idx} de ${sec.of} · ${escH(sec.title)}</p>` : s.quiz ? `<p class="steplabel">Prueba · ${escH(s.quiz.title)} · ${s.i + 1} de ${s.steps.length}</p>` : ""}`;
}
function nextStep() {
  const s = SESSION, cur = s.steps[s.i], nxt = s.steps[s.i + 1];
  const leaving = cur && cur.sec && (!nxt || nxt.sec.k !== cur.sec.k);
  if (leaving && cur.sec.k === "grammar") finishGrammar();
  if (s.full && leaving) markSectionDone(cur.sec.k);
  s.i++; save(); runStep();
}
function runStep() {
  const s = SESSION; if (!s) return showToday();
  if (s.i >= s.steps.length) return s.quiz ? finishTest() : finishSession();
  const st = s.steps[s.i];
  ({ intro: stepIntro, grule: stepGRule, numbers: stepNumbers, listen: stepListen, rules: stepRules, word: stepWord, practice: stepPractice, review: stepReview, nodue: stepNoDue })[st.k](st);
}
function stepIntro(st) {
  const sec = st.sec, info = SECTION_INFO[sec.k];
  render(`${topbar()}<div class="intro"><div class="introicon" aria-hidden="true">${info.icon}</div>
    <p class="small">About ${st.min} min</p><h1>${escH(info.title)}</h1><p class="introwhat">${escH(info.what(st.n))}</p></div>
    <div class="spacer"></div><button class="btn primary big" id="cont">Vamos</button>`);
  $("#cont").onclick = nextStep;
}
function stepNumbers() {
  const mode = NMODES[daysBetween("2026-01-05", dayKey()) % NMODES.length];
  render(`${topbar()}<div><p class="small">Warm-up · 1 minute</p><h2>Números</h2></div><div class="nbody"></div><div class="nact"></div><div class="nfb"></div><div class="spacer"></div><p class="small nscore"></p>`);
  numbersDrill(scr, { mode, limit: 5, onDone: (r, n) => { SESSION.right += r; SESSION.total += n; nextStep(); } }).start(false);
}
function stepListen() {
  const L = SESSION.L, chat = L.chat, g = L.gap;
  render(`${topbar()}<div><p class="small">Escuchar · tap a line to hear it, hold for English</p></div><div class="chat" id="chat"></div><div id="chatact"></div>`);
  const box = $("#chat"), act = $("#chatact"); let k = 0;
  function bubble(c) {
    const d = document.createElement("button"); d.className = "bub " + c[0]; d.type = "button";
    d.innerHTML = `<span class="who">${c[0] === "m" ? "Marta" : "Roberto"}</span><span class="es">${escH(c[1])}</span><span class="en">${escH(c[2])}</span>`;
    d.onclick = () => say(c[1]);
    let t; d.onpointerdown = () => { t = setTimeout(() => d.classList.add("show-en"), 350); }; d.onpointerup = d.onpointerleave = () => { clearTimeout(t); d.classList.remove("show-en"); };
    box.appendChild(d); requestAnimationFrame(() => d.classList.add("in")); d.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  function line(fromClick) {
    if (k < chat.length) {
      bubble(chat[k]); if (fromClick) say(chat[k][1]); k++;
      act.innerHTML = `<button class="btn primary big" id="nl">${k < chat.length ? "Siguiente" : "Tu turno"}</button>`; $("#nl").onclick = () => line(true); return;
    }
    const d = document.createElement("div"); d.className = "bub m in"; d.innerHTML = `<span class="who">Marta</span><span class="es">${escH(g.q)}</span>`; box.appendChild(d); say(g.q);
    const me = document.createElement("form"); me.className = "bub me in"; me.autocomplete = "off";
    me.innerHTML = `<span class="es">${escH(g.before)} <input id="gap" aria-label="Missing word" placeholder="______" autocapitalize="off" autocorrect="off" spellcheck="false"> ${escH(g.after)}</span>`;
    box.appendChild(me); me.scrollIntoView({ block: "nearest" }); $("#gap").focus({ preventScroll: true });
    act.innerHTML = `<div class="keys">${"áéíóúñ".split("").map(c => `<button type="button" data-gapkey="${c}">${c}</button>`).join("")}</div><button class="btn primary big" id="chk">Comprobar</button>`;
    act.querySelectorAll("[data-gapkey]").forEach(b => b.onclick = () => { const i = $("#gap"); i.value += b.dataset.gapkey; i.focus(); });
    const full = `${g.before} ${g.answer} ${g.after}`;
    const check = () => {
      const i = $("#gap"), r = grade(i.value, { a: g.answer }); if (!r) return;
      const ok = r === "right" || r === "right-accent"; SESSION.total++; if (ok) SESSION.right++;
      i.classList.add(ok ? "ok" : "bad"); i.readOnly = true; say(full);
      act.innerHTML = (ok ? `<p class="win">¡Perfecto!</p>` : `<p class="feedback">${r === "accent" ? "Almost. Watch the accent:" : escH(g.hint)} <b>${escH(g.answer)}</b></p>`) + `<button class="btn primary big" id="cont">Continuar</button>`;
      $("#cont").onclick = nextStep;
    };
    me.onsubmit = e => { e.preventDefault(); check(); }; $("#chk").onclick = check;
  }
  line(false);
}
function stepGRule(st) {
  const g = st.g;
  render(`${topbar()}<div><p class="small">Gramática · ${escH(g.t)}</p><h2 class="lead">${escH(g.en)}</h2></div>
  <div class="gtable">${g.rows.map(r => `<button class="gr" data-say="${escH(r[0].split(" · ")[0])}"><b>${escH(r[0])}</b><span>${escH(r[1])}</span></button>`).join("")}</div>
  <div class="gex">${g.ex.map(x => `<button class="ex" data-say="${escH(x[1])}"><span class="small">${escH(x[0])}</span><b>${escH(x[1])}</b></button>`).join("")}</div>
  <div class="spacer"></div><button class="btn primary big" id="cont">Practicar</button>`);
  $("#cont").onclick = nextStep;
}
let pickTab = "l";
function showPick(tab) {
  SESSION = null; if (tab) pickTab = tab;
  const gi = Math.min(S.gram || 0, GRAMMAR.length - 1);
  const head = (t, en, test) => `<div class="lvh"><div><b>${escH(t)}</b><span>${escH(en)}</span></div><button class="lvtest" data-go="${test}">Prueba ›</button></div>`;
  const lessonsHtml = LESSON_LEVELS.map(v => head(v.t, v.en, "test-L-" + v.n) + `<div class="picklist grid">${LESSONS.filter(l => l.n >= v.from && l.n <= v.to).map(l => { const st = lessonStatus(l.n); return `<button class="pk ${l.n === S.current ? "on" : ""}" data-go="lesson-${l.n}"><span class="num">${st.passed ? "✓" : l.n}</span><span class="pt"><b>${escH(l.title)}</b></span></button>`; }).join("")}</div>`).join("");
  const gramHtml = GRAM_LEVELS.map(v => head(v.t, v.en, "test-G-" + v.lv) + `<div class="picklist grid">${GRAMMAR.map((g, i) => [g, i]).filter(([g]) => g.lv === v.lv).map(([g, i]) => `<button class="pk ${i === gi ? "on" : ""}" data-go="gram-${i}"><span class="num">${S.gramDone.includes(g.id) ? "✓" : i + 1}</span><span class="pt"><b>${escH(g.t)}</b></span></button>`).join("")}</div>`).join("");
  render(`<div class="pickhead"><h2>Elige qué estudiar</h2><button class="x" data-go="today" aria-label="Back">✕</button></div>
  <div class="seg"><button data-go="pick-l" aria-pressed="${pickTab === "l"}">Lecciones</button><button data-go="pick-g" aria-pressed="${pickTab === "g"}">Gramática</button></div>
  <p class="small">Too easy? Tap <b>Prueba</b> on a level: 10 questions, get 8 right and you skip the whole level.</p>
  ${pickTab === "l" ? lessonsHtml : gramHtml}`, "today");
}

/* ---------- level tests ---------- */
function startTest(kind, lv) {
  let items, title, L = lesson(S.current);
  if (kind === "L") {
    const v = LESSON_LEVELS.find(x => x.n === lv), ls = LESSONS.filter(l => l.n >= v.from && l.n <= v.to);
    const pools = ls.map(l => shuffle(l.practice.filter(p => p.t !== "cognate")).map(p => Object.assign({ from: l.n }, p)));
    items = []; for (let r = 0; items.length < 10 && r < 6; r++) shuffle(pools).forEach(pl => { if (pl[r] && items.length < 10) items.push({ k: "practice", p: pl[r], q: true }); });
    title = v.t;
  } else {
    const v = GRAM_LEVELS.find(x => x.lv === lv), us = shuffle(GRAMMAR.filter(g => g.lv === lv));
    items = []; for (let r = 0; items.length < 10 && r < 5; r++) us.forEach(g => { const d = shuffle(g.drill)[0]; if (items.length < 10 && !items.some(x => x.p === d)) items.push({ k: "practice", p: d, g, q: true }); });
    title = "Gramática · " + v.t;
  }
  SESSION = { L, steps: shuffle(items), i: 0, right: 0, total: 0, gR: 0, gT: 0, full: false, quiz: { kind, lv, title }, lapsed: new Set() };
  newlyAwarded = []; runStep();
}
function finishTest() {
  const s = SESSION, q = s.quiz, pass = s.right >= Math.ceil(s.total * 0.8);
  let next = null, msg;
  if (q.kind === "L") {
    const v = LESSON_LEVELS.find(x => x.n === q.lv), nv = LESSON_LEVELS.find(x => x.n === q.lv + 1);
    if (pass) { for (let n = v.from; n <= v.to; n++) if (!S.passed.includes(n)) S.passed.push(n); if (S.current <= v.to) S.current = nv ? nv.from : v.to; next = nv && "test-L-" + nv.n; }
    msg = pass ? (nv ? `${v.t} done. Today's lesson is now lección ${S.current}.` : "That's every lesson. Keep reviewing.") : `Stay in ${v.t} for now. 8 of 10 skips it.`;
  } else {
    const nv = GRAM_LEVELS.find(x => x.lv === q.lv + 1);
    if (pass) { GRAMMAR.filter(g => g.lv === q.lv).forEach(g => { if (!S.gramDone.includes(g.id)) S.gramDone.push(g.id); }); const ni = GRAMMAR.findIndex(g => g.lv > q.lv); if (S.gram < ni || ni < 0) S.gram = ni < 0 ? GRAMMAR.length - 1 : ni; next = nv && "test-G-" + nv.lv; }
    msg = pass ? `Grammar now starts at ${escH(gramUnit().t)}.` : "Stay at this level for now. 8 of 10 skips it.";
  }
  save();
  render(`<div class="band"><div class="sun"></div><p>${escH(q.title)} · ${s.right} of ${s.total}</p><h1>${pass ? "¡Superado!" : "Casi"}</h1></div>
    <p>${msg}</p>
    <div class="spacer"></div>
    ${pass && next ? `<button class="btn primary big" data-go="${next}">Next level test</button><button class="btn big" data-go="today">Hoy</button>` : `<button class="btn primary big" data-go="today">Hoy</button>`}`);
  SESSION = null;
}
function stepRules(st) {
  const L = SESSION.L, part = st.part || 0, parts = st.parts || 1;
  render(`${topbar()}<div><p class="small">Lección ${L.n} · the idea${parts > 1 ? ` · ${part + 1} of ${parts}` : ""}</p><h2 class="lead">${escH(L.idea)}</h2></div>
  <div class="rulelist">${L.rules.slice(part * 2, part * 2 + 2).map(r => `<div class="rule"><div class="rulehead"><span>${escH(r.en)}</span><span class="arrow">→</span><span class="to">${escH(r.es)}</span></div>
    ${r.ex.map(x => `<button class="ex" data-say="${escH(x[1])}"><span class="small">${escH(x[0])}</span><b>${escH(x[1])}</b></button>`).join("")}</div>`).join("")}</div>
  <div class="spacer"></div><button class="btn primary big" id="cont">Continuar</button>`);
  $("#cont").onclick = nextStep;
}
function answerInput(ph, btn) {
  return `<form id="af" autocomplete="off"><input class="field answerin" id="ans" placeholder="${escH(ph || "Type it in Spanish")}" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Your answer"></form>
  <div id="act">${btn}</div>
  <div class="keys">${"áéíóúñ¿¡".split("").map(c => `<button type="button" data-key="${c}">${c}</button>`).join("")}</div>`;
}
function stepWord(st) {
  const L = SESSION.L, [w, en] = st.w, id = cardId(L.n, w), pos = SESSION.steps.filter(x => x.k === "word"), idx = pos.indexOf(st) + 1;
  render(`${topbar()}<div><p class="small">New word · ${idx} of ${pos.length}</p>
    <div class="wordrow"><div class="word">${escH(w)}</div><button class="spk" data-say="${escH(w)}" data-autosay aria-label="Hear it">🔊</button></div><p class="muted">${escH(en)}</p></div>
    ${answerInput("Type it once", `<p class="feedback" id="fb" hidden></p><button class="btn primary big" id="cont">Continuar</button>`)}
    <div id="memo"><button class="link" id="addmemo">+ Add a personal memory</button></div>`);
  const inp = $("#ans");
  $("#addmemo").onclick = () => { $("#memo").innerHTML = `<label class="small" for="memotxt">Something it reminds you of. You'll see it when you review this word.</label><textarea id="memotxt" class="field memo" rows="2">${escH(S.notes[id] || "")}</textarea>`; $("#memotxt").focus(); };
  const go = () => {
    const r = grade(inp.value, { a: w });
    if (r === "wrong" || r === null) { $("#fb").hidden = false; $("#fb").textContent = r === null ? "Type it once to lock it in." : "Not quite. Copy it exactly: " + w; inp.focus(); return; }
    const memo = $("#memotxt"); if (memo && memo.value.trim()) S.notes[id] = memo.value.trim();
    S.cards[id] = { box: 0, due: addDays(dayKey(), 1), added: dayKey() }; checkWordBadges(); nextStep();
  };
  $("#af").onsubmit = e => { e.preventDefault(); go(); }; $("#cont").onclick = go;
  inp.focus({ preventScroll: true });
}
const KIND_LABEL = { cognate: "Make it Spanish", question: "Turn it into a question", answer: "Answer in Spanish", translate: "Say it in Spanish", verb: "Make the verb" };
function stepPractice(st) {
  const p = st.p, L = p.from ? lesson(p.from) : SESSION.L, G = st.g;
  render(`${topbar()}<div><p class="small">${G ? "Gramática · " + escH(G.t) + " · say it in Spanish" : KIND_LABEL[p.t] + (p.from ? " · from lección " + p.from : "")}</p>
    ${p.t === "answer" || p.t === "question" ? `<div class="wordrow"><h2>${escH(p.p)}</h2><button class="spk" data-say="${escH(p.p)}" ${p.t === "answer" ? "data-autosay" : ""} aria-label="Hear it">🔊</button></div>` : `<h2>${escH(p.p)}</h2>`}
    ${p.cue ? `<p class="cue">${escH(p.cue)}</p>` : ""}</div>
    ${answerInput("", `<button class="btn primary big" id="chk">Comprobar</button>`)}<div id="fbk"></div>`);
  const inp = $("#ans");
  const check = () => {
    const r = grade(inp.value, p); if (!r) return;
    const ok = r === "right" || r === "right-accent";
    inp.readOnly = true; inp.classList.add(ok ? "good" : "bad");
    finish(ok, r);
  };
  function finish(ok, r) {
    SESSION.total++; if (ok) SESSION.right++;
    if (st.q) { } else if (G) { SESSION.gT++; if (ok) SESSION.gR++; } else recordPractice(L.n, ok);
    if (ok && p.vos) { S.vosRight++; award("vos"); }
    say(p.a);
    const table = !G && L.verb && p.table ? conjTable(L.verb.stem, personOf(p.a)) : "";
    $("#fbk").innerHTML = `<div class="answer ${ok ? "good" : ""}"><div class="wordrow"><div class="word" style="font-size:var(--t-sub)">${escH(p.a)}</div><button class="spk" data-say="${escH(p.a)}" aria-label="Hear it">🔊</button></div>
      ${r === "accent" ? `<p class="small">Only the accents were off. Strict accents is on in Ajustes.</p>` : r === "right-accent" ? `<p class="small">Right. Watch the accents.</p>` : ""}
      ${p.tip && !ok ? `<p class="small">${escH(p.tip)}</p>` : ""}${!ok ? table : ""}</div>`;
    { const kk = scr.querySelector(".keys"); if (kk) kk.hidden = true; }
    $("#act").innerHTML = `<button class="btn primary big" id="nx">Siguiente</button>${!ok ? `<button class="link center" id="typo">I was right, it was a typo</button>` : ""}`;
    $("#act").before($("#fbk")); inp.blur();
    $("#nx").onclick = nextStep;
    const ty = $("#typo"); if (ty) ty.onclick = () => { SESSION.right++; if (st.q) { } else if (G) SESSION.gR++; else { const h = S.lessonHist[L.n]; if (h && h.length) h[h.length - 1] = 1; } nextStep(); };
  }
  $("#af").onsubmit = e => { e.preventDefault(); check(); }; $("#chk").onclick = check;
  inp.focus({ preventScroll: true });
}
function stepReview(st) {
  const d = cardData(st.id); if (!d) return nextStep();
  const note = S.notes[st.id];
  render(`${topbar()}<div><p class="small">Repaso · lección ${d.n}</p><h2>${escH(d.en)}</h2>${note ? `<p class="memo-show">💭 ${escH(note)}</p>` : ""}</div>
    ${answerInput("", `<button class="btn primary big" id="chk">Comprobar</button>`)}<div id="fbk"></div>`);
  const inp = $("#ans");
  const check = () => {
    const r = grade(inp.value, { a: d.es }); if (!r) return;
    const ok = r === "right" || r === "right-accent";
    inp.readOnly = true; inp.classList.add(ok ? "good" : "bad"); say(d.es);
    const first = !SESSION.lapsed.has(st.id);
    SESSION.total++; if (ok) SESSION.right++;
    if (first) schedule(st.id, ok);
    if (!ok) { SESSION.lapsed.add(st.id); SESSION.steps.splice(Math.min(SESSION.steps.length, SESSION.i + 4), 0, { k: "review", id: st.id }); }
    const art = /^(el|la|un|una) /.test(d.es) && !/^(el|la|un|una) /.test(norm(inp.value));
    $("#fbk").innerHTML = `<div class="answer ${ok ? "good" : ""}"><div class="wordrow"><div class="word" style="font-size:var(--t-sub)">${escH(d.es)}</div><button class="spk" data-say="${escH(d.es)}" aria-label="Hear it">🔊</button></div>
      ${r === "accent" ? `<p class="small">Only the accents were off.</p>` : art ? `<p class="small">Learn it with its article.</p>` : !ok ? `<p class="small">It comes back in a moment.</p>` : ""}</div>`;
    { const kk = scr.querySelector(".keys"); if (kk) kk.hidden = true; }
    $("#act").innerHTML = `<button class="btn primary big" id="nx">Siguiente</button>${!ok ? `<button class="link center" id="typo">I was right, it was a typo</button>` : ""}`;
    $("#act").before($("#fbk")); inp.blur();
    $("#nx").onclick = nextStep;
    const ty = $("#typo"); if (ty) ty.onclick = () => { if (first) { S.cards[st.id].lapses--; schedule(st.id, true); } SESSION.steps.splice(SESSION.steps.findIndex((x, i) => i > SESSION.i && x.id === st.id), 1); SESSION.right++; nextStep(); };
  };
  $("#af").onsubmit = e => { e.preventDefault(); check(); }; $("#chk").onclick = check;
  inp.focus({ preventScroll: true });
}
function stepNoDue() {
  render(`${topbar()}<div class="band"><div class="sun"></div><p>Repaso</p><h1>Nada pendiente</h1></div><p>Nothing is due for review right now. Words come back on the day you're about to forget them.</p><div class="spacer"></div><button class="btn primary big" id="cont">Vale</button>`);
  $("#cont").onclick = nextStep;
}
function finishSession() {
  const s = SESSION, L = s.L;
  const counted = s.full ? completeDay() : false;
  const passed = maybePass(L.n);
  checkWordBadges(); save();
  const st = lessonStatus(L.n), pct = Math.round(100 * st.acc), streak = liveStreak(), nm = nextMilestone(streak);
  const badges = newlyAwarded.map(id => BADGES.find(b => b.id === id)).filter(Boolean);
  render(`<div class="band"><div class="sun"></div><p>${s.total ? `${s.right} of ${s.total} right` : "Done"}</p><h1>¡Hecho!</h1></div>
    ${s.full ? `<div class="streakup"><span class="flame">🔥</span><div><b>${streak} ${streak === 1 ? "día" : "días"}</b><p>${counted ? `Racha +1. ${nm - streak} more to the ${nm}-day badge.` : "Today already counted. Extra practice still helps."}</p></div></div>`
      : `<p class="small">Extra practice. Only the full daily session counts toward your streak.</p>`}
    ${badges.map(b => `<div class="newbadge"><span class="bdg ${b.c}">${escH(b.short)}</span><div><p class="small">Nueva insignia</p><b>${escH(b.label)}</b></div></div>`).join("")}
    ${s.gDone ? `<p>Gramática · ${escH(s.gTitle)} · ${s.gR} of ${s.gT}${s.gPassed ? ` <b>✓</b><br><span class="small">Next topic: ${escH(gramUnit().t)}</span>` : `<br><span class="small">Same topic again tomorrow. 4 of 5 moves you on.</span>`}</p>` : ""}
    <div><p>Lección ${L.n}${passed ? " · <b>¡Superada!</b>" : ""}</p><div class="bar" style="margin:10px 0"><i style="width:${st.passed ? 100 : pct}%"></i></div>
    <p class="small">${passed ? (LESSONS.some(l => l.n === L.n + 1) ? `On to lección ${L.n + 1} tomorrow.` : "That's every lesson so far. More are coming.") : st.passed ? "Lesson passed. You can keep reviewing it." : `${st.intro} of ${st.total} words learned · ${pct}% right lately. At 85% with all words learned you move on.`}</p></div>
    <div class="spacer"></div><button class="btn primary big" data-go="today">Hasta mañana</button>`);
  SESSION = null;
}

/* Tarjetas */
let deckKey = "basics";
function wordDeck() {
  const ids = Object.keys(S.cards);
  const list = ids.length ? ids.map(cardData).filter(Boolean).map(d => [d.es, d.en]) : lesson(S.current).words;
  return list;
}
function showCards() {
  const DECKS = { basics: PHRASES.basics, everyday: PHRASES.everyday, conversation: PHRASES.conversation, idioms: PHRASES.idioms, words: wordDeck() };
  const LABEL = { basics: "Basics", everyday: "Everyday", conversation: "Conversation", idioms: "Idioms", words: "Palabras" };
  render(`<div class="band"><div class="sun"></div><p>Swipe right if you knew it</p><h1>Tarjetas</h1></div>
  <div class="chips" id="decks" role="group" aria-label="Which deck">${Object.keys(DECKS).map(k => `<button data-d="${k}" aria-pressed="${k === deckKey}">${LABEL[k]}</button>`).join("")}</div>
  <div class="deck" id="deck"></div>
  <div class="swipebtns" id="swipebtns"><button class="round no" id="bno" aria-label="Didn't know it">✕</button><button class="round yes" id="byes" aria-label="Knew it">✓</button></div>`, "cards");
  document.querySelectorAll("#decks button").forEach(b => b.onclick = () => { deckKey = b.dataset.d; showCards(); });
  const D = DECKS[deckKey], label = LABEL[deckKey];
  let queue = shuffle(D.map((c, i) => i)), known = 0; const total = D.length, missed = new Set();
  const deck = $("#deck");
  function draw() {
    if (!queue.length) {
      deck.innerHTML = `<div class="fc t-${deckKey}" style="cursor:default"><div class="mid"><div class="word">¡Hecho!</div><p>${known} of ${total} on the first try.</p><button class="btn primary" id="again" style="width:auto;padding:12px 24px">Shuffle again</button></div></div>`;
      $("#swipebtns").hidden = true; $("#again").onclick = showCards; return;
    }
    $("#swipebtns").hidden = false;
    deck.innerHTML = queue.slice(0, 2).reverse().map((i, k, a) => `<div class="fc t-${deckKey} ${k === 0 && a.length > 1 ? "under" : ""}" data-i="${i}"><span class="sunc"></span><span class="stamp yes">La sé</span><span class="stamp no">Otra vez</span><div class="cardtop"><span>${label}</span><span>${total - queue.length + 1 + (k === 0 && a.length > 1 ? 1 : 0)} / ${total}</span></div><div class="rules"></div><div class="mid"><div class="face-en">${escH(D[i][1].replace(/\*$/, ""))}</div><div class="word face-es">${escH(D[i][0])}</div><div class="tapme">Say it in Spanish, then tap</div>${/\*$/.test(D[i][1]) ? '<div class="added face-es">Added for Spain, not in the books</div>' : ""}</div></div>`).join("");
    wire(deck.lastElementChild);
  }
  function decide(card, yes) {
    if (card.dataset.done) return; card.dataset.done = 1;
    const i = queue.shift();
    if (yes) { if (!missed.has(i)) { known++; if (deckKey !== "words") { S.phrasesKnown[D[i][0]] = 1; if (Object.keys(S.phrasesKnown).length >= 50) award("p50"); save(); } } }
    else { missed.add(i); queue.splice(Math.min(queue.length, 3), 0, i); }
    card.style.transform = `translateX(${yes ? 480 : -480}px) rotate(${yes ? 20 : -20}deg)`;
    setTimeout(draw, 200);
  }
  function wire(card) {
    let x0 = null, dx = 0, moved = false;
    const sy = card.querySelector(".stamp.yes"), sn = card.querySelector(".stamp.no");
    card.onpointerdown = e => { x0 = e.clientX; dx = 0; moved = false; card.setPointerCapture(e.pointerId); card.classList.add("dragging"); };
    card.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; if (Math.abs(dx) > 6) moved = true; card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; sy.style.opacity = Math.max(0, Math.min(1, dx / 90)); sn.style.opacity = Math.max(0, Math.min(1, -dx / 90)); };
    const end = () => {
      if (x0 === null) return; x0 = null; card.classList.remove("dragging");
      if (Math.abs(dx) > 90) decide(card, dx > 0);
      else { card.style.transform = ""; sy.style.opacity = sn.style.opacity = 0; if (!moved) { card.classList.toggle("flipped"); if (card.classList.contains("flipped")) say(D[+card.dataset.i][0]); } }
    };
    card.onpointerup = end; card.onpointercancel = end;
    $("#byes").onclick = () => decide(card, true); $("#bno").onclick = () => decide(card, false);
  }
  draw();
}
document.addEventListener("keydown", e => {
  const c = document.querySelector("#deck .fc:last-child[data-i]"); if (!c || e.target.tagName === "INPUT") return;
  if (e.key === "ArrowRight") $("#byes").click(); else if (e.key === "ArrowLeft") $("#bno").click(); else if (e.key === " ") { e.preventDefault(); c.classList.toggle("flipped"); }
});

/* Números tab */
let numMode = "small";
function showNumbers() {
  render(`<div class="band"><div class="sun"></div><p>Hear it, read it, say it</p><h1>Números</h1></div>
  <div class="chips" id="modes" role="group" aria-label="What to practise">
    ${[["small", "0–100"], ["big", "Big numbers"], ["price", "Prices"], ["time", "Time"]].map(([k, l]) => `<button data-m="${k}" aria-pressed="${k === numMode}">${l}</button>`).join("")}
  </div>
  <div class="nbody"></div><div class="nact"></div><div class="nfb"></div><div class="spacer"></div><p class="small nscore"></p>`, "numbers");
  const d = numbersDrill(scr, { mode: numMode });
  document.querySelectorAll("#modes button").forEach(b => b.onclick = () => { numMode = b.dataset.m; document.querySelectorAll("#modes button").forEach(x => x.setAttribute("aria-pressed", x === b)); d.setMode(numMode); });
  d.start(false);
}

/* Progreso */
function showPath() {
  const streak = liveStreak(), nm = nextMilestone(streak), today = dayKey();
  const now = new Date(), dow = (now.getDay() + 6) % 7, monday = addDays(today, -dow);
  const week = ["L", "M", "X", "J", "V", "S", "D"].map((d, i) => { const k = addDays(monday, i); return `<i class="${S.days[k] ? "on" : ""} ${k === today ? "today" : ""}" title="${k}">${d}</i>`; }).join("");
  const noVoice = canSpeak() && !VOICE;
  render(`<div class="band"><div class="sun"></div><p>${introduced()} words · lección ${S.current} of ${LESSONS.length} so far</p><h1>Progreso</h1></div>
  <div class="streak">
    <div class="streak-top"><span class="flame big">🔥</span><div><b class="snum">${streak}</b><span class="slbl">${streak === 1 ? "día seguido" : "días seguidos"}</span></div><span class="shield" title="Streak shields: a missed day is forgiven">🛡 ${S.streak.shields}</span></div>
    <div class="week">${week}</div>
    <div class="mile"><span>Next: ${nm} días · best ${S.streak.best}</span><div class="bar"><i style="width:${Math.round(100 * streak / nm)}%"></i></div></div>
  </div>
  <p class="small">A day counts when you finish the full daily session. Every 7 days earns a shield that covers one missed day.</p>
  <h2>Insignias</h2>
  <div class="badges">${BADGES.map(b => `<div class="${S.badges[b.id] ? "" : "locked"}"><span class="bdg ${S.badges[b.id] ? b.c : ""}">${escH(b.short)}</span><small>${escH(b.label)}</small></div>`).join("")}</div>
  <h2>Camino</h2>
  <div class="path">${LESSONS.map(l => {
    const st = lessonStatus(l.n), open = l.n <= Math.max(S.current, ...S.passed, 1);
    return `<button class="pathrow ${st.passed ? "done" : ""} ${l.n === S.current ? "now" : ""}" ${open ? `data-lesson="${l.n}"` : "disabled"}><span>${st.passed ? "✓ " : ""}${l.n} · ${escH(l.title)}</span><span>${st.passed ? "Done" : l.n === S.current ? (st.tries ? Math.round(100 * st.acc) + "%" : "Now") : open ? "" : "🔒"}</span></button>`;
  }).join("")}<div class="pathrow muted"><span>6 to 45 · coming as you go</span></div></div>
  <h2>Ajustes</h2>
  <div>
    <button class="setting" id="setmin"><span>Minutes per day</span><b>${S.settings.minutes}</b></button>
    <button class="setting" id="setstrict"><span>Strict accents</span><b>${S.settings.strict ? "On" : "Off"}</b></button>
    <button class="setting" id="setslow"><span>Voice speed</span><b>${S.settings.slow ? "Slower" : "Normal"}</b></button>
    <button class="setting" id="testvoice"><span>Test the voice</span><b>🔊</b></button>
    ${noVoice ? `<p class="small warn">No Spain Spanish voice found on this device. On iPhone: Settings › Accessibility › Spoken Content › Voices › Spanish (Spain), then pick Mónica or Jorge.</p>` : ""}
    <button class="setting" id="backup"><span>Save a backup</span><b>⬇</b></button>
    <label class="setting" for="restore"><span>Restore a backup</span><b>⬆</b></label><input type="file" id="restore" accept="application/json" hidden>
  </div>`, "path");
  document.querySelectorAll("[data-lesson]").forEach(b => b.onclick = () => { S.current = +b.dataset.lesson; save(); showPath(); });
  $("#setmin").onclick = () => { S.settings.minutes = { 8: 12, 12: 15, 15: 8 }[S.settings.minutes] || 12; save(); showPath(); };
  $("#setstrict").onclick = () => { S.settings.strict = !S.settings.strict; save(); showPath(); };
  $("#setslow").onclick = () => { S.settings.slow = !S.settings.slow; save(); showPath(); };
  $("#testvoice").onclick = () => say("Hola. Preparé la cena. Me pone un café, por favor.");
  $("#backup").onclick = () => {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `magic-spanish-backup-${dayKey()}.json`; document.body.appendChild(a); a.click(); a.remove();
  };
  $("#restore").onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(t => { const d = JSON.parse(t); if (!d || d.v !== 1 || !d.cards) throw 0; S = Object.assign(DEFAULT(), d); save(); showPath(); })
      .catch(() => alertBox("That file isn't a Magic Spanish backup."));
  };
}
function alertBox(msg) { const p = document.createElement("p"); p.className = "small warn"; p.textContent = msg; scr.appendChild(p); }

/* ---------- boot ---------- */
route();
if ("serviceWorker" in navigator && location.protocol === "https:") {
  const hadSW = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadSW && !reloaded) { reloaded = true; location.reload(); } });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(reg => {
    reg.update();
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") reg.update(); });
  }).catch(() => { });
}

/* Keep the action button visible above the on-screen keyboard */
document.addEventListener("focusin", e => {
  if (!e.target.matches || !e.target.matches("#screen input")) return;
  setTimeout(() => { const a = scr.querySelector("#act, .nact, #chatact"); if (a) a.scrollIntoView({ block: "nearest", behavior: "smooth" }); }, 350);
});
