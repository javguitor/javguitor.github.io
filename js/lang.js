// Idioma de la página: ?lang=, lo último elegido o español. Avisa con el evento «lang».
(() => {
  const B = [...document.querySelectorAll(".lg button")],
    I = document.querySelectorAll("[data-alt-en]");
  I.forEach((i) => (i.dataset.altEs = i.alt));
  function lang(l) {
    document.documentElement.lang = l;
    try {
      localStorage.lang = l;
    } catch {}
    B.forEach((b) => b.setAttribute("aria-pressed", b.dataset.l == l));
    I.forEach((i) => (i.alt = l == "en" ? i.dataset.altEn : i.dataset.altEs));
    dispatchEvent(new Event("lang"));
  }
  B.forEach((b) => (b.onclick = () => lang(b.dataset.l)));
  let l = new URLSearchParams(location.search).get("lang");
  try {
    l = l || localStorage.lang;
  } catch {}
  lang(l == "en" ? "en" : "es");
})();
