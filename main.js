(function () {
  // Drafts are visible only when previewing on this PC, never on the live site.
  const local = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  const projects = (window.PROJECTS || []).filter(p => local || !p.draft);
  const list = document.getElementById("projects");

  document.getElementById("year").textContent = new Date().getFullYear();

  if (!projects.length) {
    document.getElementById("work").hidden = true;
    const navLink = document.querySelector('[data-nav="work"]');
    if (navLink) navLink.hidden = true;
    return;
  }
  if (local && projects.some(p => p.draft)) {
    document.querySelector(".draft-note").hidden = false;
  }

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  projects.forEach(p => {
    const li = document.createElement("li");
    const item = el(p.link ? "a" : "div", "project");
    if (p.link) { item.href = p.link; item.target = "_blank"; item.rel = "noopener"; }

    if (p.image) {
      const img = el("img");
      img.src = p.image; img.alt = p.title; img.loading = "lazy";
      item.appendChild(img);
    }
    const head = el("div", "project-head");
    head.appendChild(el("h3", "", p.title));
    if (p.draft) head.appendChild(el("span", "badge", "DRAFT"));
    item.appendChild(head);
    item.appendChild(el("p", "", p.summary));
    if (p.tools && p.tools.length) item.appendChild(el("div", "tools", p.tools.join(" · ")));

    li.appendChild(item);
    list.appendChild(li);
  });
})();
