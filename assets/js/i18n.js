/* ============================================================================
   MOORISH CABANA — LANGUAGE ENGINE
   ----------------------------------------------------------------------------
   Handles everything to do with switching language. You should not need to
   edit this file to change menu content — only to change how switching works.

   HOW A LANGUAGE IS CHOSEN, in order:
     1. ?lang=fr in the address bar  (so a link can point at one language)
     2. the guest's last choice, remembered on this device
     3. the language their phone is set to, if we offer it
     4. English

   WHY BOTH A URL AND INSTANT SWITCHING
     Switching happens instantly with no page reload — that's what you want when
     someone scans the QR code at a table and taps a flag.
     But search engines only read what's in the page, so a JS-only switch would
     leave Google seeing English and nothing else. So every switch also writes
     ?lang=xx into the address bar and updates <html lang>. Each language then
     has a real, shareable, crawlable URL, and the <link rel="alternate"
     hreflang> tags in each page point at them. Instant for guests, visible to
     Google. No extra files to maintain.
   ========================================================================== */

const I18n = (function () {

  const STORAGE_KEY = "mc-lang";
  const codes = LANGUAGES.map(l => l.code);

  /* Some browsers block storage (private mode, embedded frames). Never let
     that break the page — fall back to remembering it for this page view only. */
  let memoryFallback = null;
  const store = {
    get() {
      try { return localStorage.getItem(STORAGE_KEY); }
      catch (e) { return memoryFallback; }
    },
    set(v) {
      memoryFallback = v;
      try { localStorage.setItem(STORAGE_KEY, v); } catch (e) { /* ignore */ }
    }
  };

  function isValid(code) { return codes.indexOf(code) !== -1; }

  function detect() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (isValid(fromUrl)) return fromUrl;

    const saved = store.get();
    if (isValid(saved)) return saved;

    const browser = (navigator.language || "").slice(0, 2).toLowerCase();
    if (isValid(browser)) return browser;

    return DEFAULT_LANG;
  }

  let current = detect();

  function t(key) {
    const pack = UI_STRINGS[current] || UI_STRINGS[DEFAULT_LANG];
    if (pack && pack[key] !== undefined) return pack[key];
    // Fall back to English rather than showing a raw key to a guest.
    const fallback = UI_STRINGS[DEFAULT_LANG];
    return (fallback && fallback[key] !== undefined) ? fallback[key] : "";
  }

  /* Swap every piece of interface text on the page. */
  function applyStrings() {
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const value = t(el.getAttribute("data-i18n"));
      if (value !== "") el.textContent = value;
    });

    // data-i18n-attr="placeholder:form.messagePlaceholder"
    document.querySelectorAll("[data-i18n-attr]").forEach(el => {
      el.getAttribute("data-i18n-attr").split(",").forEach(pair => {
        const [attr, key] = pair.split(":").map(s => s.trim());
        const value = t(key);
        if (attr && value !== "") el.setAttribute(attr, value);
      });
    });
  }

  function syncUrl() {
    const url = new URL(location.href);
    if (current === DEFAULT_LANG) url.searchParams.delete("lang");
    else url.searchParams.set("lang", current);
    history.replaceState(null, "", url);
  }

  function paintSwitchers() {
    document.querySelectorAll("[data-langswitch] button").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === current));
    });
  }

  function set(code, opts) {
    if (!isValid(code) || code === current) return;
    current = code;
    store.set(code);
    document.documentElement.lang = code;
    applyStrings();
    paintSwitchers();
    syncUrl();
    // Anything that renders its own content (the menu) listens for this.
    document.dispatchEvent(new CustomEvent("mc:languagechange", { detail: { lang: code } }));
  }

  /* Build the switcher wherever the HTML asks for one. */
  function buildSwitchers() {
    document.querySelectorAll("[data-langswitch]").forEach(host => {
      host.innerHTML = "";
      host.setAttribute("role", "group");
      host.setAttribute("aria-label", t("nav.langLabel"));

      LANGUAGES.forEach(lang => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "langswitch__btn";
        btn.dataset.lang = lang.code;
        btn.textContent = lang.short;
        btn.title = lang.label;
        btn.setAttribute("aria-label", lang.label);
        btn.setAttribute("aria-pressed", String(lang.code === current));
        btn.addEventListener("click", () => set(lang.code));
        host.appendChild(btn);
      });
    });
  }

  function init() {
    document.documentElement.lang = current;
    buildSwitchers();
    applyStrings();
    syncUrl();
  }

  return {
    init,
    set,
    t,
    get lang() { return current; }
  };
})();

document.addEventListener("DOMContentLoaded", I18n.init);
