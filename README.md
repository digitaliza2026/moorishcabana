# Moorish Cabana — website

Static site. No build step, no framework, no dependencies. Open `index.html` in a
browser and it works.

---

## Run it locally

Double-clicking `index.html` mostly works, but a local server is safer (it makes
the `?lang=` URLs behave exactly as they will in production):

```bash
cd moorish-cabana
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

---

## Files

```
moorish-cabana/
├── index.html            Home
├── menu.html             The multilingual menu
├── rooms.html            Rooms & booking (+ enquiry form)
├── cooking-class.html    Cooking class
├── about.html            About
├── contact.html          Contact, map, form
├── README.md
└── assets/
    ├── css/
    │   └── styles.css        All styling. Colours are at the very top.
    ├── img/                  (empty — see "Images" below)
    └── js/
        ├── menu-data.js      ← EVERY DISH LIVES HERE. Edit this to change the menu.
        ├── ui-strings.js     ← Buttons, navigation, headings, form labels.
        ├── i18n.js           Language engine. Rarely needs touching.
        ├── menu.js           Draws the menu from menu-data.js.
        └── main.js           Mobile nav, contact form, WhatsApp links.
```

---

## Editing the menu

**Everything is in one file: `assets/js/menu-data.js`.** Nothing else needs
changing, ever. Open it in any text editor.

### Change a price

Find the dish, change the number in quotes:

```js
{
  id: "chicken-tajine", price: "90", tags: [],
  ...
```

Change `"90"` to `"95"` and it updates in all four languages at once. Prices are
stored once and shared — they are never translated.

Prices can be written however the printed menu writes them:

| You write        | It shows as    | Use it for                       |
|------------------|----------------|----------------------------------|
| `"90"`           | 90             | a single price                   |
| `"80 / 95"`      | 80 / 95        | veggie / chicken options         |
| `"80 / 95 / 110"`| 80 / 95 / 110  | three options                    |
| `"+30"`          | +30            | a supplement (gluten-free bread) |

### Add a dish

Copy a whole `{ ... }` block, paste it inside the same section's `items` list,
and change the values. Give it a new `id` that isn't used anywhere else in the
file (lowercase, dashes, no spaces):

```js
{
  id: "lamb-tajine", price: "110", tags: [],
  name: {
    en: "Lamb Tajine",
    fr: "Tajine d'agneau",
    es: "Tajín de cordero",
    it: "Tajine di agnello"
  },
  desc: {
    en: "Lamb cooked with prunes and almonds, served with bread.",
    fr: "Agneau aux pruneaux et amandes, servi avec du pain.",
    es: "Cordero con ciruelas y almendras, servido con pan.",
    it: "Agnello con prugne e mandorle, servito con pane."
  }
},
```

Watch the comma at the end — every block needs one except the last in a list.

### Remove a dish

Delete its whole `{ ... }` block including the trailing comma.

### The little badges

`tags` controls the coloured badges next to a dish name:

```js
tags: []                  no badge
tags: ["veg"]             Vegetarian
tags: ["vegan", "veg"]    Vegan (also appears in the vegetarian filter)
tags: ["gf"]              Gluten-free
```

Anything tagged `veg` or `vegan` shows up when a guest taps **Vegetarian only**
on the menu page.

### Footnotes

The three lines at the bottom of the menu (service charge, allergies, off-menu
dishes) are at the end of `menu-data.js`, under `footnotes`.

### Check your work

After editing, open `menu.html` in a browser. If the menu comes up **blank**,
there's a typo — almost always a missing comma or an unclosed `{`. Press F12,
open the Console tab, and it will tell you which line.

---

## Adding a fifth language

Three steps. Say you want Portuguese (`pt`):

**1.** In `assets/js/ui-strings.js`, add it to the list at the top:

```js
const LANGUAGES = [
  { code: "en", label: "English",  short: "EN" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "es", label: "Español",  short: "ES" },
  { code: "it", label: "Italiano", short: "IT" },
  { code: "pt", label: "Português", short: "PT" }   // ← new
];
```

**2.** In the same file, copy the whole `en: { ... }` block, paste it as
`pt: { ... }`, and translate the values (the left-hand keys stay in English).

**3.** In `assets/js/menu-data.js`, add a `pt:` line everywhere you see `it:`.

The switcher button appears on its own. Nothing else to do.

If a translation is missing anywhere, that item quietly falls back to English
rather than showing a blank — so a half-finished language is still safe to ship.

---

## How the language switching works, and why

Tapping a language changes the whole page instantly, with no reload. That's what
you want when someone scans the QR code at a table.

But a pure JavaScript switch has a real cost: search engines only read what's in
the page source, so Google would see the English site and nothing else — no
French, Spanish or Italian traffic at all.

So each switch also writes `?lang=fr` into the address bar and updates
`<html lang>`, and every page carries `<link rel="alternate" hreflang>` tags
pointing at those URLs. Each language ends up with a real, shareable, crawlable
address, while guests still get the instant swap. One set of files, both
benefits.

The alternative — four separate folders of HTML (`/fr/menu.html`, `/es/menu.html`…)
— indexes marginally better but means editing a price in four places. Not worth
it for a menu that changes.

The guest's choice is remembered on their device, so a returning guest lands in
their language.

---

## The contact form

Static hosting can't send email by itself. The form works two ways:

**Right now (no setup):** it opens the guest's email app with everything
pre-filled and addressed to `moorishcabanahotel@gmail.com`. Always works, a bit
clunky.

**Better (2 minutes):** sign up free at [formspree.io](https://formspree.io) or
[web3forms.com](https://web3forms.com), copy the endpoint URL they give you, and
paste it into `assets/js/main.js`:

```js
const FORM_ENDPOINT = "https://formspree.io/f/xxxxxxxx";
```

Messages then arrive in the inbox with no page reload.

---

## Images

Photos currently load from the live site (`moorishcabana.online`) so the project
runs out of the box. **Before going live, download them into `assets/img/` and
change the `src` paths** — otherwise the new site depends on the old one staying
up.

```bash
cd assets/img
curl -O https://moorishcabana.online/mainpicmoorish.jpeg
curl -O https://moorishcabana.online/IMG_2058.jpeg
curl -O https://moorishcabana.online/IMG_2068.jpeg
curl -O https://moorishcabana.online/IMG_1987.jpeg
curl -O https://moorishcabana.online/IMG_1995.jpeg
```

Then find-and-replace `https://moorishcabana.online/` with `assets/img/` across
the HTML files.

While you're there: convert them to WebP and resize to about 1200px wide. The
originals are phone photos and are far larger than they need to be — that's the
single biggest speed win available on this site.

---

## Deploying to Hostinger

It's a static site, so just upload the contents of this folder to `public_html`.

```bash
rsync -av --delete ./ user@your-vps:/path/to/public_html/
```

No Node, no build, no server process. If you're on the VPS with nginx, point the
root at this folder and you're done — there's no routing to configure, every URL
maps to a real file.

Worth doing once it's live:

- **Update the domain** in the `<link rel="canonical">` and `hreflang` tags if it
  changes from `moorishcabana.online`.
- **Regenerate the QR code** on the printed table cards to point at
  `moorishcabana.online/menu.html`.
- **Google Business Profile** — the menu link field should point at the menu page.
  It's free and it's where most of the searches actually land.

---

## Things deliberately left out

- No cookie banner: nothing is tracked and no third-party scripts run. If you add
  Google Analytics later, you'll need one.
- No room prices or photos of individual rooms — I didn't have them. Add a card
  per room in `rooms.html` when you do.
- Opening hours in `ui-strings.js` (`contact.hoursValue`) are a placeholder.
  Confirm them with the client and correct all four languages.
