/* ============================================================================
   MOORISH CABANA — SHARED SCRIPT
   Mobile navigation, the contact form, and the WhatsApp links.
   ========================================================================== */

/* --- One place to change the house's contact details ---------------------- */
const HOUSE = {
  phone:    "+212628652939",
  whatsapp: "212628652939",              // international format, no + or spaces
  email:    "moorishcabanahotel@gmail.com"
};

/* Pre-filled WhatsApp message, in the guest's language. */
const WA_GREETING = {
  en: "Hello Moorish Cabana, I'd like to ask about ",
  fr: "Bonjour Moorish Cabana, je souhaiterais des informations sur ",
  es: "Hola Moorish Cabana, quisiera información sobre ",
  it: "Buongiorno Moorish Cabana, vorrei informazioni su "
};

(function () {

  /* --- Mobile navigation ------------------------------------------------- */
  const toggle = document.querySelector(".navtoggle");
  const nav    = document.getElementById("primary-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", I18n.t(open ? "nav.close" : "nav.open"));
    });

    // Close the menu after tapping a link.
    nav.addEventListener("click", e => {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* --- WhatsApp links ---------------------------------------------------- */
  function paintWhatsappLinks() {
    const greeting = WA_GREETING[I18n.lang] || WA_GREETING.en;
    document.querySelectorAll("[data-wa]").forEach(link => {
      const topic = link.dataset.wa || "";
      link.href = `https://wa.me/${HOUSE.whatsapp}?text=${encodeURIComponent(greeting + topic)}`;
    });
  }
  document.addEventListener("DOMContentLoaded", paintWhatsappLinks);
  document.addEventListener("mc:languagechange", paintWhatsappLinks);

  /* --- Contact form ------------------------------------------------------
     Static hosting can't send email on its own. Two options, both supported:

     A) FORM SERVICE (recommended, works on Hostinger static hosting)
        Sign up at formspree.io or web3forms.com, paste the endpoint below,
        and messages arrive in the inbox. No server needed.

     B) LEAVE IT EMPTY
        The form falls back to opening the guest's email app with everything
        pre-filled. Not as smooth, but it always works.
     ---------------------------------------------------------------------- */
  const FORM_ENDPOINT = "";   // e.g. "https://formspree.io/f/xxxxxxxx"

  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");
  const button = form.querySelector('button[type="submit"]');

  function say(message, state) {
    if (!status) return;
    status.textContent = message;
    status.setAttribute("data-state", state || "");
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form));
    const name = (data.name || "").trim();
    const email = (data.email || "").trim();
    const message = (data.message || "").trim();

    if (!name || !email || !message) return say(I18n.t("form.errorRequired"), "error");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say(I18n.t("form.errorEmail"), "error");

    /* Fallback: no form service configured — hand it to the email app. */
    if (!FORM_ENDPOINT) {
      const bodyText =
        `${name}\n${email}\n` +
        (data.date ? `${I18n.t("form.date")}: ${data.date}\n` : "") +
        (data.people ? `${I18n.t("form.people")}: ${data.people}\n` : "") +
        `\n${message}`;
      window.location.href =
        `mailto:${HOUSE.email}?subject=${encodeURIComponent("Moorish Cabana — " + name)}` +
        `&body=${encodeURIComponent(bodyText)}`;
      return say(I18n.t("form.sent"), "ok");
    }

    button.disabled = true;
    say(I18n.t("form.sending"), "");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(form)
      });
      if (!res.ok) throw new Error("bad response");
      form.reset();
      say(I18n.t("form.sent"), "ok");
    } catch (err) {
      say(I18n.t("form.errorSend"), "error");
    } finally {
      button.disabled = false;
    }
  });
})();
