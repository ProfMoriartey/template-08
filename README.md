# Template 08: "Drawing Set"

A dark, technical website template for a web studio or digital company. Each section is a "sheet" in a set of technical drawings: hairline frames, dimension lines and one warm accent colour. The hero is a CSS 3D exploded view of a website being built.

Start with **[HANDOVER.md](HANDOVER.md)**. It lists everything that has to be filled in or changed before a site goes live.

## What's in it

- **Home:** hero with 3D exploded view and a brief-to-launch timeline · selected work · process steps · templates by business type · what's included · about · contact form
- **Work archive** (`/work`) and a **case-study page** per project (`/work/[id]`) with a desktop/mobile screenshot gallery
- **Contact form:** Zod validation, escaped HTML email, honeypot field and rate limiting, with tests
- **SEO:** metadata, generated Open Graph and Twitter images, sitemap, robots
- Accessible (WCAG AA contrast, keyboard, skip link, reduced motion) and ready for right-to-left languages

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Zod · Nodemailer

## Run locally

```bash
pnpm install
cp .env.example .env   # EMAIL_USER and EMAIL_PASS for the contact form
pnpm dev
pnpm test              # contact-form tests
```

## Where things live

| What | File |
|---|---|
| Studio name, URL, email, WhatsApp, social links, nav, templates, process steps, timelines | `src/data/site.ts` |
| Projects and case studies | `src/data/projects.ts` |
| Colours, fonts, spacing (design tokens) | `src/styles/globals.css` (`@theme`) |
| Design rules | `DESIGN.md` |
| Audience, voice and brand rules | `PRODUCT.md` |
