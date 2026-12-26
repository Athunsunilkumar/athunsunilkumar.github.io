(function () {
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── Always open at the top ──
     Don't let the browser restore an old scroll position or jump to a
     #section left in the address, and keep section links out of the address. */
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  const toTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  toTop();
  addEventListener("load", toTop);
  addEventListener("pageshow", e => { if (e.persisted) toTop(); });

  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    const target = id === "top" ? null : document.getElementById(id);
    if (id !== "top" && !target) return;
    e.preventDefault();
    const behavior = reduceMotion ? "auto" : "smooth";
    if (target) target.scrollIntoView({ behavior, block: "start" });
    else window.scrollTo({ top: 0, behavior });
  });

  /* ── Theme toggle ── */
  const toggle = document.querySelector(".theme-toggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  function applyTheme(t) {
    root.dataset.theme = t;
    if (metaTheme) metaTheme.content = t === "light" ? "#fbfaf7" : "#0b0d0c";
  }
  applyTheme(root.dataset.theme || "dark");
  toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* ── Year ── */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ── Projects ── */
  const local = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  const projects = (window.PROJECTS || []).filter(p => !p.hidden && (local || !p.draft));
  const list = document.getElementById("projects");
  const arrow = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  if (!projects.length) {
    document.getElementById("work").hidden = true;
    const navLink = document.querySelector('[data-nav="work"]');
    if (navLink) navLink.hidden = true;
  } else {
    if (local && projects.some(p => p.draft)) document.querySelector(".draft-note").hidden = false;
    projects.forEach((p, i) => {
      const hasParts = Array.isArray(p.parts) && p.parts.length > 0;
      // A card with sub-parts can't itself be one big link (links can't contain links).
      const wholeLink = p.link && !hasParts;
      const card = el(wholeLink ? "a" : "article", "project reveal" + (hasParts ? " project-wide" : ""));
      card.style.setProperty("--d", (i % 3) * 0.08 + "s");
      if (wholeLink) { card.href = p.link; card.target = "_blank"; card.rel = "noopener"; }
      if (p.image) {
        const img = el("img"); img.src = p.image; img.alt = p.title; img.loading = "lazy";
        card.appendChild(img);
      }
      const top = el("div", "project-top");
      top.appendChild(p.stat ? el("span", "project-stat", p.stat) : el("span"));
      if (p.draft) top.appendChild(el("span", "badge", "DRAFT"));
      else if (wholeLink) { const a = el("span", "project-arrow"); a.innerHTML = arrow; top.appendChild(a); }
      else if (p.link) {
        const a = el("a", "project-link");
        a.href = p.link; a.target = "_blank"; a.rel = "noopener";
        a.innerHTML = 'View on GitHub <span class="project-arrow">' + arrow + "</span>";
        top.appendChild(a);
      }
      card.appendChild(top);
      card.appendChild(el("h3", "", p.title));
      card.appendChild(el("p", "", p.summary));
      if (hasParts) {
        const grid = el("div", "parts");
        p.parts.forEach(part => {
          const item = el(part.link ? "a" : "div", "part");
          if (part.link) { item.href = part.link; item.target = "_blank"; item.rel = "noopener"; }
          const head = el("div", "part-head");
          head.appendChild(el("strong", "", part.name));
          if (part.stat) head.appendChild(el("span", "mono", part.stat));
          item.appendChild(head);
          if (part.text) item.appendChild(el("p", "", part.text));
          grid.appendChild(item);
        });
        card.appendChild(grid);
      }
      const tags = el("ul", "tags");
      (p.tools || []).forEach(t => tags.appendChild(el("li", "", t)));
      card.appendChild(tags);
      list.appendChild(card);
    });
  }

  /* ── Reveal on scroll ── */
  const reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(r => r.classList.add("in"));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(r => io.observe(r));
  }

  /* ── Hero board animation start ── */
  requestAnimationFrame(() => document.body.classList.add("loaded"));

  /* ── Rotating tagline (type / delete) ── */
  const words = ["embedded systems", "motion control", "industrial automation", "custom PCBs", "firmware & libraries", "tools for engineers"];
  const target = document.querySelector(".rotator-text");
  if (target && !reduceMotion) {
    let w = 0, c = words[0].length, deleting = true;
    const tick = () => {
      const word = words[w];
      if (deleting) {
        c--;
        target.textContent = word.slice(0, c);
        if (c === 0) { deleting = false; w = (w + 1) % words.length; }
        setTimeout(tick, 38);
      } else {
        const next = words[w];
        c++;
        target.textContent = next.slice(0, c);
        if (c === next.length) { deleting = true; setTimeout(tick, 2200); }
        else setTimeout(tick, 70);
      }
    };
    setTimeout(tick, 2600);
  }

  /* ── Nav: background on scroll, progress bar, active section ── */
  const nav = document.querySelector(".nav");
  const bar = document.querySelector(".progress");
  const links = [...document.querySelectorAll(".nav nav a")];
  const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  let ticking = false;
  function onScroll() {
    const y = scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 20);
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    let current = null;
    sections.forEach(s => { if (!s.hidden && s.getBoundingClientRect().top < innerHeight * 0.4) current = s; });
    links.forEach(a => a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id));
    ticking = false;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ── Cursor glow on cards ── */
  document.addEventListener("pointermove", e => {
    const card = e.target.closest && e.target.closest(".card, .project");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  /* ── Subtle tilt of the hero board with the mouse ── */
  const board = document.querySelector(".board");
  const hero = document.querySelector(".hero");
  if (board && hero && !reduceMotion && matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      board.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
    });
    hero.addEventListener("pointerleave", () => { board.style.transform = ""; });
  }
})();
