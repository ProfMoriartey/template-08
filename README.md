# Template 08: "Drawing Set"

A dark, technical website template for a web studio, freelance developer or digital agency, shown as the fictional **VidaKai Web**, a small studio in Lisbon. Every section is a sheet in a set of technical drawings: hairline frames, numbered sheets, dimension lines and one warm accent colour, the redline. A title block fills in before the page appears, a redline inks down the margin as you read, the hero is a CSS 3D exploded view of a website being built, and the footer signs the set with the studio's name inked over its outline.

Start with **[HANDOVER.md](HANDOVER.md)**. It lists everything that has to be filled in or changed before a site goes live.

## What's in it

- **Preloader** (once per visit): a drawing sheet's frame draws itself, its title block fills in while the sheet number counts to 07, then the sheet lifts off the hero
- **Home, seven sheets:** hero with 3D exploded view and a brief-to-launch dimension line · business-type marquee · selected work · process (steps on a scroll-driven dimension line, templates by business type) · what's included · about with counted figures · contact form · footer with title block
- **Work archive** (`/work`) and a **case-study page** per project (`/work/[id]`) with a desktop/mobile screenshot gallery, a reading-progress line in the project's colour and a link to the next project
- **Page transitions:** a sheet with the destination's name lifts off each new page
- **Drafting cursor:** a crosshair with live coordinates that opens into corner brackets over anything clickable
- **Demo screenshots that look like real sites:** drawn by `pnpm placeholders` for four fictional clients
- **Contact form:** Zod validation, escaped HTML email, honeypot field and rate limiting, with tests
- **SEO:** metadata, generated Open Graph and Twitter images, sitemap, robots
- Accessible (WCAG AA contrast, keyboard, skip link, reduced motion) and ready for right-to-left languages

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lenis · Zod · Nodemailer. Animation is CSS animations, Web Animations, `requestAnimationFrame` and `IntersectionObserver`; the 3D is plain CSS transforms. No animation library, no WebGL.

## Run locally

```bash
pnpm install
cp .env.example .env   # EMAIL_USER and EMAIL_PASS for the contact form
pnpm dev
```

```bash
pnpm check          # lint and types
pnpm test           # contact-form tests
pnpm build          # production build
pnpm placeholders   # redraw the demo screenshots in public/work (needs Playwright)
```

## Where things live

| What | File |
|---|---|
| Every word, number and link: studio, hero, marquee, section copy, steps, templates, timelines, about facts, footer title block, preloader | `src/content/site.ts` |
| Projects and case studies (with each project's accent colour) | `src/content/projects.ts` |
| Colours, fonts, the sheet frame and every motion rule | `src/styles/globals.css` (`@theme` at the top, Motion block at the end) |
| Curves, durations and the shared scroll scheduler | `src/lib/motion.ts` |
| Motion components | `src/components/motion/` |
| Demo screenshots and the script that draws them | `public/work/`, `scripts/placeholders.mjs` |
| Design rules | `DESIGN.md` |
| Audience, voice and brand rules | `PRODUCT.md` |

## Re-theming for a client

1. **Colours.** Edit the `@theme` block at the top of `src/styles/globals.css`. Change `--color-redline` (and `--color-redline-deep` for hover) to the client's brand colour; keep it for buttons and small marks only. The ink ramp (`ink`, `ink-raised`, `ink-sheet`) sets the dark ground.
2. **Words.** Everything is in `src/content/site.ts`. The navbar shows the first word of `site.name` bold and the rest lighter, so a two-word name looks best.
3. **Projects.** `src/content/projects.ts`. `accent` is the project's own brand colour; it tints the card's hover marks, the reading-progress line and the "Next project" link.
4. **Screenshots.** Put real ones in `public/` (desktop 1600×1000, mobile 780×1688) and point the project at them. Delete `public/work/` and `scripts/placeholders.mjs` once nothing uses them.
5. **Sheet count.** Sheets are numbered "02 / 07". If you add or remove a home section, change `number` on each `<Sheet>` and `SHEET_TOTAL` in `src/components/Sheet.tsx`.
6. **Fonts.** Archivo (display, at 112 width) and Readex Pro (body, covers Arabic) are loaded in `src/app/layout.tsx`.

## Sections and how each effect works

### Motion switch (`motionScript` in `Preloader.tsx`)
A tiny script in `<head>` runs before first paint. If the visitor hasn't asked for reduced motion it adds `motion` to `<html>`, and if this is the first page of the visit (`sessionStorage`) it adds `preload`. Every CSS rule that hides something for an entrance waits for `html.motion`, so without JavaScript or with reduced motion everything is simply shown.

### Preloader (`motion/Preloader.tsx`)
Shown only while `<html>` has `preload`. The sheet's frame is an SVG `rect` with `pathLength="1"`; its `stroke-dashoffset` runs 1 → 0 in 900 ms. The title block rows rise 8 px, 110 ms apart, from 350 ms. The sheet number counts 01 → 07 over 1.1 s. At 1.7 s the panel slides up (850 ms, `--ease-wipe`); 45% of the way through it removes `preload` and fires `preloader:done`, which starts the page's reveals and Lenis. A 4.5 s failsafe always releases the page. The exploded view's own load animations are paused until then.

### Smooth scroll (`motion/SmoothScroll.tsx`)
Lenis, duration 1.15 s with an exponential ease, off on touch screens and under reduced motion. Links written as `/#contact` glide with an 80 px offset for the navbar. A new page starts at the top, or at its hash.

### Reveals (`motion/Reveal.tsx`, `motion/Words.tsx`)
One `IntersectionObserver` (bottom margin −15%) for every `data-reveal` element. Each gets `is-in` once; the CSS in the Motion block does the moving with animations, so an element's own hover transitions are never overridden.
- `words`: headings are split into words, each in a clipping mask; words rise from 110% below, 1 s each, 55 ms apart. Screen readers read the hidden full sentence.
- `fade`: rises 1.5 rem and fades in over 900 ms.
- `stagger`: the same for each child, 90 ms apart (cards, list rows, paragraphs).
- `line`: dimension lines (see below).
- `data-count` inside a revealed element counts from 0 to its number in 1.4 s (easeOutExpo).
Any `--d` on the element delays it; the hero uses this to sequence headline, lead, buttons and timeline.

### The inked margin (`motion/SheetInk.tsx`, `Sheet.tsx`)
Every sheet sits on the continuous start-side hairline. A "pen" at 60% of the screen height inks it: for each `[data-sheet]`, `--ink = (0.6·vh − top) / height`, clamped 0–1, scales a redline over the hairline. As the pen passes a sheet's top, its dot fills with redline and pops to 1.8× and back. Each sheet is numbered "NN / 07" above its dot. Runs on the shared scroll scheduler (`onScrollFrame`), once per frame.

### Hero (`Hero.tsx`, `ExplodedView.tsx`, `Tilt.tsx`)
- **Exploded view:** four layers at `translateZ` 0 / 70 / 140 / 210 px, one per step: Brief (notes, logo, photos, checklist), Design (column grid and a wireframe that draws itself), Build (the layout part filled), Launch (browser bar and the first featured project's screenshot). Labels are pinned to each layer's outer corner and counter-rotated so they always face the viewer. Layers spread from 0.1 to 1 on load (1.4 s), fold to 0.15 as the hero scrolls out (`animation-timeline: view()`), and tilt with the pointer (±8° / ±10°) on mouse devices.
- **Dimension line, brief to launch:** a redline pen stroke runs from the start tick to the end tick and fades (1.6 s), the ticks drop in, the label fades in and the "1" counts up, and the four step labels rise 120 ms apart.

### Marquee (`motion/Marquee.tsx`)
The group of business types is cloned until it covers two screen widths; the track slides by exactly one group width, forever, at 40 px/s (mirrored in RTL). It pauses on hover and while off screen, rebuilds on resize, and copies are `inert` and hidden from screen readers. Under reduced motion it wraps onto several lines and stays still.

### Selected work (`WorkGrid.tsx`, `WorkCard.tsx`)
Cards rise in one after another. On hover the frame's corner ticks run out from 12 to 40 px in the project's `accent`, the screenshot scales to 1.04 over 700 ms, an "Open sheet" tab slides up, and a dimension line in the accent draws under the screenshot with its size, "1600 × 1000".

### Process (`Process.tsx`, `motion/StepsRail.tsx`, `Templates.tsx`)
- **Steps:** a dimension line with five ticks sits over the four steps. `--p` runs 0 → 1 while the steps' top moves from 85% to 30% of the screen, filling the line with redline. Each step switches on as the line reaches it: a 2 px redline bar draws across its top, its number turns redline, its text goes from 50% to full opacity and its cell lifts to `ink-raised`. On phones the line is hidden and the steps still switch on.
- **Templates:** each layout drawing draws its strokes (1.6 s, 90 ms per card) and its redline block fades in last. Hovering a card redraws its drawing and runs its corner ticks out.

### What's included (`Process.tsx`)
Rows rise one after another and each tick mark draws itself 350 ms after its row. The two timelines count up their numbers.

### About (`About.tsx`)
Paragraphs rise in turn. Each fact is a dimension figure: a pen-stroke dimension line, then the number counting up in redline beside its unit and label.

### Footer (`Footer.tsx`, `motion/FillWordmark.tsx`)
Sheet 07. The headline rises word by word. The studio name is set huge as outlined lettering (`-webkit-text-stroke`), and a hard-edged fill (`background-clip: text`) inks it from the start side as it scrolls into view. The fill's travel is measured so it always completes exactly when the page can't scroll further. Below it, the set's title block: project, drawn by, location, revision, sheet 07 / 07.

### Page transitions (`src/app/template.tsx`)
Next.js remounts the template on each navigation. The new page appears under a full-screen sheet carrying the destination's name (Home, Work, or the project's title), which holds for a beat and lifts away (1.1 s, `--ease-wipe`). The first load and React's dev double mount are skipped by remembering the last path.

### Project pages (`src/app/work/[id]/page.tsx`)
A 2 px reading-progress line under the navbar fills in the project's `accent` (`motion/ReadingProgress.tsx`). The title rises word by word; text and tags follow. At the end, "Next project" shows the next title, which turns to that project's accent on hover; the list wraps around.

### Small details
- **Drafting cursor** (`motion/Cursor.tsx`): a 23 px crosshair that eases 35% of the way to the pointer each frame, with the pointer's coordinates beside it ("0842 · 0311"). Over links and buttons the arms shrink, turn redline and four corner brackets open around the pointer; they tighten while the button is pressed. Text fields keep the native caret. Mouse only.
- **Navbar:** hides when you scroll down past 400 px and returns on the way up. Links underline with a drawn hairline, and the current page keeps it. The logo mark is a registration target that turns 90° on hover. On phones the menu opens downwards and its items rise one after another; the burger folds into a cross.
- **Buttons** with an arrow nudge it 4 px on hover. **Back to top** appears after one screen.

### Demo screenshots (`scripts/placeholders.mjs`)
Each fictional client (a seafood restaurant, a physio clinic, a fabric mill, a coffee roaster) gets its own colours, fonts and copy. The script renders a home page and an inner page in Chromium at 1600×1000 and at 390×844 @2×. Their "photos" are lit still lifes in CSS: a wall lit from the upper left, a table, and objects with a highlight, a core shadow and a soft contact shadow, so the screenshots read as real sites rather than grey bars.

## Accessibility

- All text is real HTML. Split headings have a screen-reader copy; animated copies (marquee clones, sheet numbers, wordmark) are hidden from assistive tech.
- Under `prefers-reduced-motion`: no preloader, Lenis, page wipe, cursor, marquee motion, word rises, pen strokes, count-ups or tilt. The inked margin, steps and wordmark are shown complete.
- Keyboard: skip link, visible redline focus ring, Escape closes the phone menu, and the closed menu is `inert`.
- Logical properties throughout, so the layout, the pen strokes and the marquee mirror in right-to-left languages.

## Notes for developers

- React's dev-mode double mount is safe: every effect cleans up its observers, listeners, animations and Lenis. The preloader and page wipe survive the double mount without replaying or getting stuck.
- Add new scroll-driven effects through `onScrollFrame` in `src/lib/motion.ts`, so the page does its scroll work once per frame.
- Reveal entrance states must be scoped to `html.motion`, or content will be invisible without JavaScript.
