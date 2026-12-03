# Handover: Template 08 ("Drawing Set")

The demo content is a fictional studio, **VidaKai Web** in Lisbon, with four fictional client projects. Work through this list before a site built from it goes live.

**Best for:** web studios, digital agencies, freelance developers and IT service companies, especially ones selling to small businesses, since the copy is plain and the offer is spelled out (process, timelines, what's included).
**Less suited to:** fashion, food or lifestyle brands that need large photography, or any brand that needs a light theme. The design is dark only.

---

## 1. Must do before launch

### Identity and contact (`src/content/site.ts`)
- [ ] `name`: currently `"VidaKai Web"`. The navbar shows the first word bold and the rest lighter, so a two-word name looks best. It is also the huge inked wordmark in the footer; a very long name needs a smaller `font-size` on `.fill-wordmark` in `globals.css`.
- [ ] `city`, and the `footer.block` title block (project, drawn by, location, revision).
- [ ] `preloader`: the title block shown on the first visit.
- [ ] `url`: currently `https://example.com`. Used for canonical links, the sitemap and social images.
- [ ] `description`: the one-line description used in search results and link previews.
- [ ] `email`: shown in the contact section and the `mailto:` link.
- [ ] `whatsapp`: empty, so the WhatsApp button is hidden. Fill in digits only in international format (e.g. `441234567890`) to show it.
- [ ] `social`: two sample entries pointing at the platforms' home pages. Replace them with the client's profiles, or empty the list to hide them.
- [ ] Replace `public/favicon.ico` (it's still the original studio's icon).

### Copy
- [ ] **Hero:** `hero` in `src/content/site.ts` (headline, lead, buttons, figure caption). The timeline under the hero reads its label from the first entry in `timelines`.
- [ ] **Marquee:** `marquee`, the business types under the hero.
- [ ] **Section copy:** `sections` (titles and intros for work, process, included, about, contact).
- [ ] **About:** `sections.about.paragraphs` describe the fictional studio, and `sections.about.facts` are counted figures (7 days, 3 languages, 1 contact). Use only figures the owner confirms.
- [ ] **Process steps** (`steps`), **what's included** (`included`) and **timelines** (`timelines`) in `src/content/site.ts`. These describe a typical studio offer ("from 1 week", WhatsApp, Telegram notifications, Arabic on request). Keep, edit or delete each line so it matches what the client actually offers.
- [ ] **Templates grid** (`templates` in `src/content/site.ts`): the "templates for your kind of business" section, with ten business types and the status line `sections.process.templateStatus`. Rewrite it for the client, or remove `<TemplateGrid />` from `src/components/ProcessSection.tsx` (and its mention in that section's intro) if they don't sell templates.
- [ ] **Social preview image:** the headline text in `src/app/opengraph-image.tsx`.

### Work (`src/content/projects.ts`)
- [ ] Replace the four **fictional projects** (Casa Mareta, Clínica Lumen, Tecelagem Norte, Grão & Torra) with real ones: title, sector, place, year, one-line summary, two case-study paragraphs, tags, live link, and `accent` (the project's brand colour, used for its hover marks and reading-progress line).
- [ ] Screenshots: at least one desktop (16:10, e.g. 1600×1000) and one mobile (e.g. 780×1688) per project. Put them in `public/` and reference them as `/your-file.png`, or host them remotely and add the host to `images.remotePatterns` in `next.config.js`.
- [ ] Delete `public/work/` and `scripts/placeholders.mjs` (and the `placeholders` script in `package.json`) once nothing points to them.
- [ ] `featured: true` puts a project on the home page; the hero's small screenshot uses the first featured project.

### Contact form
- [ ] Set `EMAIL_USER` and `EMAIL_PASS` in the hosting provider's environment variables (see `.env.example`). Use a Gmail **app password**, not the account password. Enquiries are sent from and to `EMAIL_USER`. Without these the form shows an error instead of sending.
- [ ] Send a test enquiry after deploying.

### Sheet numbers
- [ ] Sheets are numbered "02 / 07". If a home section is added or removed, update `number` on each `<Sheet>` and `SHEET_TOTAL` in `src/components/Sheet.tsx`.

### Brand rules (`PRODUCT.md`)
- [ ] The voice rules are inherited from the original studio: neutral voice, no "we/our team", the owner isn't named, no invented results. Keep or change them for the client.

---

## 2. Should do

- [ ] **Colours:** the accent ("redline", warm orange) and the ink ramp are in `src/styles/globals.css` under `@theme`. Change the accent to the client's brand colour; keep it for buttons and small marks only (see `DESIGN.md`).
- [ ] **Fonts:** Archivo (display) and Readex Pro (body, covers Arabic) are loaded in `src/app/layout.tsx`. Swap them if the brand has its own.
- [ ] Update `DESIGN.md` and `PRODUCT.md` so they describe the client, not the template.
- [ ] Run `pnpm check` (lint and types) and `pnpm build` before deploying.
- [ ] Run Lighthouse on the deployed site. The original scored Performance 96+, Accessibility 100 and SEO 100 on mobile; check that new images haven't changed that.

## 3. Optional

- [ ] A second language. The layout uses logical properties and is right-to-left ready, but there's no i18n routing yet; it needs something like `next-intl`.
- [ ] Structured data (JSON-LD for the organisation) and a Google Business Profile.
- [ ] Testimonials, if the client has real ones.
- [ ] Mark this repository as a GitHub template (Settings → General → Template repository).

---

## Motion

Every effect is described in the README under "Sections and how each effect works". All of it switches off under reduced motion. Nothing needs configuring per client, but check the preloader and footer wordmark with the client's real name.
