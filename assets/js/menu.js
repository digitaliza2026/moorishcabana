/* ============================================================================
   MOORISH CABANA — MENU RENDERER
   ----------------------------------------------------------------------------
   Reads MENU_DATA (assets/js/menu-data.js) and draws the menu in whatever
   language is currently active. Redraws itself when the guest switches.

   You should not need to touch this file to change the menu. Edit
   assets/js/menu-data.js instead.
   ========================================================================== */

(function () {

  const body = document.getElementById("menu-body");
  if (!body) return;                       // not the menu page — do nothing

  const rail  = document.getElementById("menu-rail");
  const notes = document.getElementById("menu-footnotes");
  const vegBtn = document.getElementById("veg-toggle");

  let vegOnly = false;

  const escape = (s) => String(s).replace(/[&<>"]/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* --- One dish row --------------------------------------------------- */
  function dishHtml(item, lang) {
    const name  = item.name[lang] || item.name.en;
    const desc  = (item.desc && (item.desc[lang] || item.desc.en)) || "";
    const tags  = (item.tags || []).map(tag =>
      `<span class="tag tag--${tag}">${escape(I18n.t("menuPage.tag." + tag))}</span>`
    ).join("");

    return `
      <div class="dish">
        <div class="dish__head">
          <span class="dish__name">${escape(name)}</span>
          ${tags ? `<span class="dish__tags">${tags}</span>` : ""}
          <span class="dish__leader" aria-hidden="true"></span>
          <span class="dish__price">${escape(item.price)}</span>
        </div>
        ${desc ? `<p class="dish__desc">${escape(desc)}</p>` : ""}
      </div>`;
  }

  /* --- The whole menu ------------------------------------------------- */
  function render() {
    const lang = I18n.lang;

    body.innerHTML = MENU_DATA.sections.map(section => {
      const items = vegOnly
        ? section.items.filter(i => (i.tags || []).includes("veg") || (i.tags || []).includes("vegan"))
        : section.items;

      const note = section.note && (section.note[lang] || section.note.en);

      const rows = items.length
        ? items.map(i => dishHtml(i, lang)).join("")
        : `<p class="menu-empty">${escape(I18n.t("menuPage.empty"))}</p>`;

      return `
        <section class="menusection" id="sec-${section.id}" aria-labelledby="h-${section.id}">
          <header class="menusection__head">
            <div class="divider"><span class="divider__star" aria-hidden="true"></span></div>
            <h2 class="menusection__title" id="h-${section.id}">${escape(section.name[lang] || section.name.en)}</h2>
            ${note ? `<p class="menusection__note">${escape(note)}</p>` : ""}
          </header>
          <div class="dishlist">${rows}</div>
        </section>`;
    }).join("");

    /* Footnotes */
    if (notes) {
      const list = MENU_DATA.footnotes[lang] || MENU_DATA.footnotes.en;
      notes.innerHTML = `<ul>${list.map(n => `<li>${escape(n)}</li>`).join("")}</ul>`;
    }

    buildRail(lang);
  }

  /* --- Sticky "jump to section" rail ---------------------------------- */
  function buildRail(lang) {
    if (!rail) return;
    rail.innerHTML = MENU_DATA.sections.map(s =>
      `<a href="#sec-${s.id}" data-sec="${s.id}">${escape(s.name[lang] || s.name.en)}</a>`
    ).join("");
    watchSections();
  }

  /* Highlight the rail link for whichever section is on screen. */
  let observer = null;
  function watchSections() {
    if (observer) observer.disconnect();
    if (!("IntersectionObserver" in window) || !rail) return;

    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id.replace("sec-", "");
        rail.querySelectorAll("a").forEach(a => a.classList.toggle("is-active", a.dataset.sec === id));
        const active = rail.querySelector("a.is-active");
        if (active) active.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
      });
    }, { rootMargin: "-140px 0px -70% 0px" });

    document.querySelectorAll(".menusection").forEach(s => observer.observe(s));
  }

  /* --- Vegetarian filter ----------------------------------------------- */
  if (vegBtn) {
    vegBtn.addEventListener("click", () => {
      vegOnly = !vegOnly;
      vegBtn.setAttribute("aria-pressed", String(vegOnly));
      vegBtn.querySelector("[data-veg-label]").textContent =
        I18n.t(vegOnly ? "menuPage.filterAll" : "menuPage.filterVeg");
      render();
    });
  }

  /* --- Redraw when the language changes -------------------------------- */
  document.addEventListener("mc:languagechange", () => {
    body.classList.add("is-swapping");
    // A short fade keeps the swap from feeling like a glitch.
    setTimeout(() => {
      render();
      if (vegBtn) {
        vegBtn.querySelector("[data-veg-label]").textContent =
          I18n.t(vegOnly ? "menuPage.filterAll" : "menuPage.filterVeg");
      }
      body.classList.remove("is-swapping");
    }, 130);
  });

  /* First paint. i18n.js sets up on DOMContentLoaded, so we run just after. */
  document.addEventListener("DOMContentLoaded", render);
})();
