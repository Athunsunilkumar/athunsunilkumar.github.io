(function () {
  // Drafts are visible only when previewing on this PC, never on the live site.
  const local = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  const projects = (window.PROJECTS || []).filter(p => local || !p.draft);

  const section = document.getElementById("work");
  const grid = document.getElementById("projects");
  const filterBar = document.querySelector(".filters");
  const order = ["Motion", "Embedded", "PCB", "Reverse engineering", "Display", "Unity", "3D"];

  document.getElementById("year").textContent = new Date().getFullYear();

  if (!projects.length) {
    section.hidden = true;
    const navLink = document.querySelector('[data-nav="work"]');
    if (navLink) navLink.hidden = true;
    return;
  }
  if (local && projects.some(p => p.draft)) {
    document.querySelector(".draft-note").hidden = false;
  }

  const tags = order.filter(t => projects.some(p => (p.tags || []).includes(t)));
  ["All", ...tags].forEach((t, i) => {
    const b = document.createElement("button");
    b.textContent = t;
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", i === 0 ? "true" : "false");
    b.addEventListener("click", () => {
      filterBar.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", "false"));
      b.setAttribute("aria-selected", "true");
      render(t);
    });
    filterBar.appendChild(b);
  });

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function placeholder(tag) {
    const d = el("div", "thumb placeholder");
    d.dataset.tag = tag || "";
    d.appendChild(el("span", "mono", tag || "project"));
    return d;
  }

  function render(filter) {
    grid.innerHTML = "";
    projects
      .filter(p => filter === "All" || (p.tags || []).includes(filter))
      .forEach(p => {
        const card = el(p.link ? "a" : "article", "card");
        if (p.link) { card.href = p.link; card.target = "_blank"; card.rel = "noopener"; }

        if (p.image) {
          const img = el("img", "thumb");
          img.src = p.image; img.alt = p.title; img.loading = "lazy";
          card.appendChild(img);
        } else {
          card.appendChild(placeholder((p.tags || [])[0]));
        }

        const body = el("div", "card-body");
        const head = el("div", "card-head");
        head.appendChild(el("h3", "", p.title));
        if (p.draft) head.appendChild(el("span", "badge", "DRAFT"));
        body.appendChild(head);
        body.appendChild(el("p", "", p.summary));
        const chips = el("ul", "chips");
        (p.tools || []).forEach(t => chips.appendChild(el("li", "", t)));
        body.appendChild(chips);
        card.appendChild(body);
        grid.appendChild(card);
      });
  }

  render("All");
})();
