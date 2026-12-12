/* =====================================================================
 *  CV — RENDU
 *  Lit window.CV_DATA (js/data.js) et construit le HTML.
 *  cv.html?p=<slug>&lang=fr|en   → CV ciblé
 *  …&print                       → ouvre directement la boîte d'impression
 * ===================================================================== */
(function () {
  "use strict";

  const D = window.CV_DATA;
  const params = new URLSearchParams(location.search);
  const LANG = params.get("lang") === "en" ? "en" : "fr";

  /* ---------- libellés de l'interface -------------------------------- */
  const UI = {
    fr: {
      months: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
      now: "aujourd'hui", nowShort: "auj.", year: "an", years: "ans", month: "mois", months_: "mois",
      age: (n) => `${n} ans`, born: (d) => `né le ${d}`, remote: "remote",
      profile: "Profil", skills: "Compétences", experience: "Expériences", early: "Débuts de carrière",
      education: "Formation", languages: "Langues", soft: "Savoir-être", lab: "Labo perso",
      trainings: "Formations suivies :", back: "← cd ..", profileLbl: "profil :", langLbl: "langue :",
      printHint: "PDF : A4, marges « Aucune », cocher « Graphiques d'arrière-plan » →", print: "🖨 Imprimer / PDF",
      titleSuffix: "CV",
    },
    en: {
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      now: "present", nowShort: "now", year: "yr", years: "yrs", month: "mo", months_: "mos",
      age: (n) => `${n} years old`, born: (d) => `born ${d}`, remote: "remote",
      profile: "Profile", skills: "Skills", experience: "Experience", early: "Early career",
      education: "Education", languages: "Languages", soft: "Soft skills", lab: "Side projects",
      trainings: "Training:", back: "← cd ..", profileLbl: "profile:", langLbl: "lang:",
      printHint: "PDF: A4, margins “None”, tick “Background graphics” →", print: "🖨 Print / PDF",
      titleSuffix: "Resume",
    },
  }[LANG];

  /* ---------- helpers ------------------------------------------------ */
  // Texte traduit : { fr, en } → langue courante (repli sur fr), sinon tel quel
  const t = (v) => (v && typeof v === "object" && !Array.isArray(v) && ("fr" in v || "en" in v) ? (v[LANG] ?? v.fr) : v);
  const esc = (s) => String(t(s) ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // mini-markdown : **gras** et `code`
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`(.+?)`/g, "<code>$1</code>");
  const h = (strings, ...vals) => strings.reduce((acc, s, i) => acc + s + (i < vals.length ? (Array.isArray(vals[i]) ? vals[i].join("") : vals[i] ?? "") : ""), "");

  const isFocus = (tags, focus) => (tags || []).some((x) => focus.includes(x));

  const parseYM = (s) => { const [y, m] = s.split("-").map(Number); return { y, m }; };
  const fmtDate = (s) => { if (!s) return UI.now; const { y, m } = parseYM(s); return `${UI.months[m - 1]} ${y}`; };
  const fmtYear = (s) => (s ? parseYM(s).y : UI.nowShort);
  function duration(start, end) {
    const a = parseYM(start);
    const now = new Date();
    const b = end ? parseYM(end) : { y: now.getFullYear(), m: now.getMonth() + 1 };
    const months = (b.y - a.y) * 12 + (b.m - a.m) + 1;
    const y = Math.floor(months / 12), m = months % 12;
    return [y ? `${y} ${y > 1 ? UI.years : UI.year}` : "", m ? `${m} ${m > 1 ? UI.months_ : UI.month}` : ""].filter(Boolean).join(" ");
  }
  function age(birth) {
    const b = new Date(birth), n = new Date();
    let a = n.getFullYear() - b.getFullYear();
    if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) a--;
    return a;
  }
  const initials = (name) => name.replace(/[^A-Za-zÀ-ÿ ]/g, " ").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  const cvUrl = (slug, lang, print) => `cv.html?p=${encodeURIComponent(slug)}${lang === "en" ? "&lang=en" : ""}${print ? "&print" : ""}`;

  /* ---------- icônes (SVG inline, pas de dépendance) ---------------- */
  const I = {
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    cake: '<path d="M4 21h16v-8H4zM4 16c2 1 4 1 5.3 0s3.4-1 5.4 0 4 1 5.3 0M12 13V9M12 6.5V5"/>',
    car: '<path d="M5 17h14v-5l-2-5H7l-2 5zM5 12h14"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  };
  const icon = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

  /* ---------- logos : local → favicon du domaine → initiales --------- */
  function logo(e, cls = "logo") {
    const mono = `<span class="logo-mono">${esc(initials(e.company))}</span>`;
    if (!e.logo && !e.domain) return `<div class="${cls} is-mono">${mono}</div>`;
    const src = e.logo || `https://www.google.com/s2/favicons?sz=128&domain=${encodeURIComponent(e.domain)}`;
    return `<div class="${cls}"><img src="${esc(src)}" alt="${esc(e.company)}" data-domain="${esc(e.logo ? e.domain || "" : "")}" loading="eager">${mono}</div>`;
  }
  function wireLogoFallbacks(root) {
    root.querySelectorAll(".logo img, .logo-sm img").forEach((img) => {
      img.addEventListener("error", () => {
        const d = img.dataset.domain;
        if (d) { img.dataset.domain = ""; img.src = `https://www.google.com/s2/favicons?sz=128&domain=${encodeURIComponent(d)}`; }
        else img.parentElement.classList.add("is-mono");
      });
    });
  }

  // Garde les N éléments les plus pertinents pour le profil, dans leur ordre d'origine.
  // Score : "core" d'abord, puis selon la position du tag dans p.focus.
  function pickRelevant(list, p, max = 99) {
    const score = (tags) => Math.min(...(tags || []).map((x) => (x === "core" ? -1 : p.focus.indexOf(x) < 0 ? 99 : p.focus.indexOf(x))));
    const kept = list.map((x, i) => ({ x, i, s: score(x.tags) })).filter((o) => o.s < 99)
      .sort((a, b) => a.s - b.s || a.i - b.i).slice(0, max);
    return kept.sort((a, b) => a.i - b.i).map((o) => o.x);
  }

  /* ---------- sections ---------------------------------------------- */
  function header(p) {
    const id = D.identity;
    const phone = id.phone ? t(id.phone) : null;
    const showAge = t(id.showAge), showBirth = t(id.showBirthDate);
    const place = [id.zip ? `${t(id.city)} (${id.zip.slice(0, 2)})` : t(id.city), t(id.country)].filter(Boolean).join(", ");
    const birth = id.birthDate && new Date(id.birthDate).toLocaleDateString(LANG === "en" ? "en-GB" : "fr-FR", LANG === "en" ? { day: "numeric", month: "long", year: "numeric" } : undefined);
    const contacts = [
      [icon("pin"), esc(place)],
      phone && [icon("phone"), `<a href="tel:${esc(phone.replace(/[^\d+]/g, ""))}">${esc(phone)}</a>`],
      [icon("mail"), `<a href="mailto:${esc(id.email)}">${esc(id.email)}</a>`],
      id.linkedin && [icon("link"), `<a href="${esc(id.linkedin)}">${esc(id.linkedin.replace(/^https?:\/\/(www\.)?/, ""))}</a>`],
      id.github && [icon("link"), `<a href="${esc(id.github)}">${esc(id.github.replace(/^https?:\/\/(www\.)?/, ""))}</a>`],
      id.website && [icon("link"), `<a href="${esc(id.website)}">${esc(id.website.replace(/^https?:\/\//, ""))}</a>`],
      id.birthDate && (showAge || showBirth) && [icon("cake"), [showAge && UI.age(age(id.birthDate)), showBirth && UI.born(birth)].filter(Boolean).join(" · ")],
      id.driving && [icon("car"), esc(id.driving)],
    ].filter(Boolean);

    return h`
      <header class="cv-header">
        <div class="id-block">
          ${id.photo ? `<img class="photo" src="${esc(id.photo)}" alt="">` : ""}
          <div>
            <div class="prompt"><span class="ps1">${esc(id.handle)}:~$</span> whoami</div>
            <h1>${esc(id.firstName)} <span>${esc(id.lastName)}</span></h1>
            <div class="job-title">${esc(p.title)}<span class="caret" aria-hidden="true"></span></div>
            <p class="tagline">${md(p.tagline)}</p>
          </div>
        </div>
        <div class="contact-block">
          <div class="status"><span class="dot"></span>${esc(id.availability)}</div>
          <ul class="contacts">${contacts.map(([i, x]) => `<li>${i}<span>${x}</span></li>`)}</ul>
        </div>
      </header>`;
  }

  function facts(p) {
    const list = pickRelevant(D.facts, p, 5);
    return h`<section class="facts">${list.map((f) => `<div class="fact"><b>${esc(f.value)}</b><span>${esc(f.label)}</span></div>`)}</section>`;
  }

  function profile(p) {
    return h`
      <section class="block profile">
        <h2><span class="hash">##</span> ${UI.profile}</h2>
        <p class="pitch">${md(p.pitch)}</p>
        <ul class="keywords">${t(p.keywords).map((k) => `<li>${esc(k)}</li>`)}</ul>
      </section>`;
  }

  function skills(p) {
    const groups = [...D.skills].sort((a, b) => {
      const ia = p.skillOrder.indexOf(a.id), ib = p.skillOrder.indexOf(b.id);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });
    // seuls les tags "hot" (par défaut : 3 premiers du profil) sont surlignés, pour garder du contraste
    const hot = p.hot || p.focus.slice(0, 3);
    return h`
      <section class="block skills">
        <h2><span class="hash">##</span> ${UI.skills}</h2>
        <div class="skill-grid">
          ${groups.map((g) => {
            const items = [...g.items].sort((a, b) => isFocus(b.tags, hot) - isFocus(a.tags, hot));
            return h`<div class="skill-group">
              <h3><span class="sg-ico">${esc(g.icon)}</span>${esc(g.label)}</h3>
              <p class="skill-line">${items.map((it) => isFocus(it.tags, hot) ? `<b>${esc(it.name)}</b>` : `<span>${esc(it.name)}</span>`).join('<i class="sep"> · </i>')}</p>
            </div>`;
          })}
        </div>
      </section>`;
  }

  function experience(e, p) {
    const bullets = pickRelevant(e.highlights || [], p, e.maxBullets || p.maxBullets);
    const projects = pickRelevant(e.projects || [], p, e.maxProjects || p.maxProjects);
    return h`
      <article class="exp">
        ${logo(e)}
        <div class="exp-body">
          <div class="exp-head">
            <div>
              <h3>${esc(e.role)} <span class="at">@</span> <span class="company">${esc(e.company)}</span></h3>
              <div class="meta">${[e.sector, e.location, e.contract].map(t).filter(Boolean).map(esc).join(" · ")}</div>
            </div>
            <div class="dates">
              <span>${fmtDate(e.start)} → ${fmtDate(e.end)}</span>
              <small>${duration(e.start, e.end)}${e.remote ? ` · <em class="remote">${UI.remote}</em>` : ""}</small>
            </div>
          </div>
          ${e.intro ? `<p class="intro">${md(e.intro)}</p>` : ""}
          ${bullets.length ? `<ul class="bullets">${bullets.map((b) => `<li>${md(b.text)}</li>`).join("")}</ul>` : ""}
          ${projects.length ? h`<div class="projects">${projects.map((pr) => h`
            <div class="project">
              <h4><span class="p-ico">${esc(pr.icon || "▸")}</span>${esc(pr.name)}</h4>
              <p>${md(pr.text)}${pr.stack?.length ? ` <span class="stack">${pr.stack.map((s) => `<i>${esc(s)}</i>`).join("")}</span>` : ""}</p>
            </div>`)}</div>` : ""}
          ${e.trainings?.length ? `<div class="trainings"><span>${UI.trainings}</span> ${e.trainings.map(esc).join(" · ")}</div>` : ""}
        </div>
      </article>`;
  }

  function experiences(p) {
    const main = D.experiences.filter((e) => e.era === "main");
    const early = D.experiences.filter((e) => e.era === "early");
    return h`
      <section class="block experiences">
        <h2><span class="hash">##</span> ${UI.experience}</h2>
        ${main.map((e) => experience(e, p))}
      </section>
      <section class="block early">
        <h3 class="sub"><span class="hash">###</span> ${UI.early} <small>2004 – 2011</small></h3>
        <ul class="early-list">
          ${early.map((e) => h`<li>
            ${logo(e, "logo-sm")}
            <span class="e-text"><span class="e-dates">${fmtYear(e.start)}${fmtYear(e.start) !== fmtYear(e.end) ? "–" + fmtYear(e.end) : ""}</span> <b>${esc(e.company)}</b> · ${esc(e.role)}<br><small>${md(e.summary)}</small></span>
          </li>`)}
        </ul>
      </section>`;
  }

  function footerBlocks(p) {
    const soft = pickRelevant(D.softSkills, p, 4);
    const lab = pickRelevant(D.lab, p);
    return h`
      <section class="block">
        <h2><span class="hash">##</span> ${UI.education}</h2>
        <ul class="edu">${D.education.map((ed) => h`<li>
          <span class="e-dates">${esc(ed.year)}</span>
          <div><b>${md(ed.title)}</b> <small>${esc(ed.school)}, ${esc(ed.location)}${ed.note ? " · " + esc(ed.note) : ""}</small></div>
        </li>`)}</ul>
      </section>
      <section class="bottom">
        <div class="block">
          <h2><span class="hash">##</span> ${UI.languages}</h2>
          <ul class="langs">${D.languages.map((l) => `<li><b>${esc(l.name)}</b><small>${esc(l.level)}</small></li>`).join("")}</ul>
        </div>
        <div class="block">
          <h2><span class="hash">##</span> ${UI.soft}</h2>
          <ul class="soft">${soft.map((s) => `<li>${md(s.text)}</li>`).join("")}</ul>
        </div>
        <div class="block lab">
          <h2><span class="hash">##</span> ${UI.lab}</h2>
          <ul class="soft">${lab.map((l) => `<li>${md(l.text)}</li>`).join("")}</ul>
        </div>
      </section>`;
  }

  /* ---------- pages ------------------------------------------------- */
  function renderCV() {
    const slug = params.get("p") || D.profiles[0].slug;
    const p = D.profiles.find((x) => x.slug === slug) || D.profiles[0];
    const id = D.identity;

    document.documentElement.lang = LANG;
    document.title = `${id.lastName} ${id.firstName} · ${UI.titleSuffix} ${t(p.title)}`;

    const root = document.getElementById("cv");
    root.innerHTML = header(p) + facts(p) + profile(p) + skills(p) + experiences(p) + footerBlocks(p);
    wireLogoFallbacks(root);

    // barre d'outils
    const setText = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
    setText("#back-link", UI.back);
    setText("#profile-lbl", UI.profileLbl);
    setText("#lang-lbl", UI.langLbl);
    setText("#print-hint", UI.printHint);
    setText("#print-btn", UI.print);
    setText("#file-name", `${id.lastName}.${id.firstName}.CV.${p.slug}.${LANG}.pdf`);

    const sel = document.getElementById("profile-select");
    if (sel) {
      sel.innerHTML = D.profiles.map((x) => `<option value="${esc(x.slug)}" ${x.slug === p.slug ? "selected" : ""}>${esc(x.icon)} ${esc(x.menuLabel)}</option>`).join("");
      sel.addEventListener("change", () => { location.href = cvUrl(sel.value, LANG); });
    }
    const langSel = document.getElementById("lang-select");
    if (langSel) {
      langSel.value = LANG;
      langSel.addEventListener("change", () => { location.href = cvUrl(p.slug, langSel.value); });
    }
    document.getElementById("print-btn")?.addEventListener("click", () => window.print());

    if (params.has("print")) {
      // attend les images avant d'imprimer
      Promise.all([...document.images].map((im) => im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; })))
        .then(() => setTimeout(() => window.print(), 300));
    }
  }

  function renderMenu() {
    const id = D.identity;
    const titles = (p, lang) => (p.jobTitles?.[lang] || []).map((x) => `<li>${esc(x)}</li>`).join("");
    const root = document.getElementById("menu");
    root.innerHTML = D.profiles.map((p, i) => h`
      <article class="card">
        <div class="card-top">
          <span class="card-ico">${esc(p.icon)}</span>
          <code class="card-idx">cv[${i}]</code>
        </div>
        <h2>${esc(p.menuLabel.fr)}</h2>
        <p class="card-tag">${md(p.tagline.fr)}</p>
        <div class="titles">
          <div><b>FR</b><ul>${titles(p, "fr")}</ul></div>
          <div><b>EN</b><ul>${titles(p, "en")}</ul></div>
        </div>
        <div class="card-actions">
          <a class="btn" href="${cvUrl(p.slug, "fr")}">CV FR</a>
          <a class="btn" href="${cvUrl(p.slug, "en")}">CV EN</a>
          <a class="btn ghost" href="${cvUrl(p.slug, "fr", true)}" title="Imprimer / enregistrer en PDF">PDF FR</a>
          <a class="btn ghost" href="${cvUrl(p.slug, "en", true)}" title="Print / save as PDF">PDF EN</a>
        </div>
      </article>`).join("");
    const who = document.getElementById("who");
    if (who) who.textContent = `${id.firstName} ${id.lastName}`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("cv")) renderCV();
    if (document.getElementById("menu")) renderMenu();
  });
})();
