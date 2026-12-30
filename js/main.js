const $ = (i) => document.getElementById(i),
  R = document.documentElement,
  W = $("wave"),
  N = 148,
  P = [...document.querySelectorAll(".job")];
let cur = N - 1,
  tm = 0;
const of = (m) => P.find((p) => m >= +p.dataset.a && m < +p.dataset.b);
for (let m = 0; m < N; m++) {
  const b = document.createElement("i"),
    v = Math.abs(Math.sin(m * 0.9) * 0.5 + Math.sin(m * 0.37 + 1) * 0.35 + Math.sin(m * 2.3) * 0.25);
  b.style.height = (of(m) ? 18 + v * 78 : 5) + "%";
  if (!of(m)) b.className = "gap";
  W.append(b);
}
const en = () => R.lang == "en";
function set(m) {
  cur = Math.max(0, Math.min(N - 1, m));
  const j = of(cur);
  [...W.children].forEach((b, i) => {
    b.classList.toggle("on", !!j && i >= j.dataset.a && i < j.dataset.b);
    b.classList.toggle("cur", i == cur);
  });
  if (j) P.forEach((p) => (p.hidden = p != j));
  const d = new Date(2014, 8 + cur);
  W.setAttribute("aria-valuenow", cur);
  W.setAttribute("aria-valuetext", d.toLocaleDateString(R.lang, { month: "long", year: "numeric" }));
}
function ui() {
  $("play").innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' +
    (tm ? "M5 3h5v18H5zM14 3h5v18h-5z" : "M6 3l15 9-15 9z") +
    '"/></svg>';
  $("play").setAttribute(
    "aria-label",
    tm ? (en() ? "Pause" : "Pausar") : en() ? "Play my career" : "Reproducir mi carrera",
  );
}
function stop() {
  clearInterval(tm);
  tm = 0;
  ui();
}
$("play").onclick = () => {
  if (tm) return stop();
  if (cur >= N - 1) set(0);
  tm = setInterval(() => (cur >= N - 1 ? stop() : set(cur + 1)), 170);
  ui();
};
const at = (e) => {
  const r = W.getBoundingClientRect();
  stop();
  set(Math.floor(((e.clientX - r.left) / r.width) * N));
};
W.onpointerdown = at;
W.onpointermove = (e) => {
  if (e.buttons) at(e);
};
W.onkeydown = (e) => {
  const s = { ArrowRight: 1, ArrowLeft: -1, PageUp: 12, PageDown: -12, Home: -N, End: N }[e.key];
  if (s) {
    e.preventDefault();
    stop();
    set(cur + s);
  }
};
addEventListener("lang", () => {
  W.setAttribute("aria-label", en() ? "Career timeline" : "Línea de tiempo de mi carrera");
  ui();
  set(cur);
});
dispatchEvent(new Event("lang"));
const L = [3, 5, 5, 2],
  Q = L.map((n, i) => [...Array(n)].map((_, k) => [12 + i * 92, 50 + (k - (n - 1) / 2) * 20]));
let s = "";
for (let i = 0; i < 3; i++)
  for (const a of Q[i]) for (const b of Q[i + 1]) s += `<path d="M${a}L${b}" stroke="#46586f"/>`;
for (const l of Q) for (const p of l) s += `<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#e9b18f"/>`;
$("n").innerHTML = s;
