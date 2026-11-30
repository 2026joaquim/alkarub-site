/* Alkarub — Google Analytics 4 com consentimento.
   O Analytics só é carregado depois de o visitante aceitar. Sem aceitação não se define nenhum cookie. */
(function () {
  var ID = "G-0FR3M2LG81";
  var KEY = "alk_consent";
  var lang = (document.documentElement.lang || "pt").slice(0, 2).toLowerCase();

  var T = {
    pt: { t: "Usamos o Google Analytics para perceber como o site é usado. Só o ativamos se aceitares.", a: "Aceitar", r: "Recusar", m: "Saber mais", u: "privacidade.html" },
    en: { t: "We use Google Analytics to understand how the site is used. We only turn it on if you accept.", a: "Accept", r: "Decline", m: "Learn more", u: "en-privacy.html" },
    es: { t: "Usamos Google Analytics para entender cómo se usa el sitio. Solo lo activamos si aceptas.", a: "Aceptar", r: "Rechazar", m: "Más información", u: "en-privacy.html" },
    de: { t: "Wir nutzen Google Analytics, um zu verstehen, wie die Website genutzt wird. Wir aktivieren es nur, wenn du zustimmst.", a: "Akzeptieren", r: "Ablehnen", m: "Mehr erfahren", u: "en-privacy.html" },
    it: { t: "Usiamo Google Analytics per capire come viene usato il sito. Lo attiviamo solo se accetti.", a: "Accetta", r: "Rifiuta", m: "Scopri di più", u: "en-privacy.html" }
  };
  var c = T[lang] || T.pt;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
    window.gtag("js", new Date());
    window.gtag("config", ID, { anonymize_ip: true });
  }

  /* Usado pelas páginas, por exemplo no envio de um pedido. Não faz nada sem consentimento. */
  window.alkTrack = function (name, params) {
    if (loaded && window.gtag) window.gtag("event", name, params || {});
  };

  function banner() {
    var b = document.createElement("div");
    b.setAttribute("role", "dialog");
    b.setAttribute("aria-label", "Cookies");
    b.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;max-width:560px;margin:0 auto;" +
      "background:#FBF6EC;color:#3A2A18;border:1px solid #DCCDAE;border-radius:14px;padding:14px 16px;" +
      "box-shadow:0 6px 24px rgba(58,42,24,.18);font:14px/1.45 system-ui,-apple-system,'Segoe UI',sans-serif;";
    var p = document.createElement("p");
    p.style.cssText = "margin:0 0 10px";
    p.appendChild(document.createTextNode(c.t + " "));
    var a = document.createElement("a");
    a.href = c.u; a.textContent = c.m; a.style.cssText = "color:#6B4A2E;text-decoration:underline";
    p.appendChild(a);
    var row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;justify-content:flex-end";
    function btn(label, primary) {
      var x = document.createElement("button");
      x.type = "button"; x.textContent = label;
      x.style.cssText = "cursor:pointer;border-radius:999px;padding:8px 16px;font:600 14px system-ui,sans-serif;" +
        (primary ? "background:#6B4A2E;color:#FBF3E6;border:1px solid #6B4A2E" : "background:transparent;color:#3A2A18;border:1px solid #6B4A2E");
      return x;
    }
    var no = btn(c.r, false), yes = btn(c.a, true);
    no.onclick = function () { set("denied"); b.remove(); };
    yes.onclick = function () { set("granted"); b.remove(); load(); };
    row.appendChild(no); row.appendChild(yes);
    b.appendChild(p); b.appendChild(row);
    document.body.appendChild(b);
  }

  var saved = get();
  if (saved === "granted") {
    load();
  } else if (saved !== "denied") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", banner);
    else banner();
  }
})();
