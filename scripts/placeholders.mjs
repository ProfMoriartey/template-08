// Draws the demo screenshots in public/work: a home page and an inner page for each
// fictional client, on desktop (1600×1000) and phone (780×1688).
// Run with `pnpm placeholders`. Needs Playwright with Chromium.
// Written by Chrollo.
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "work");
mkdirSync(out, { recursive: true });

// One look per client: page colours, accent, fonts, and the objects in its "photos".
const clients = [
  {
    id: "casa-mareta",
    name: "Casa Mareta",
    bg: "#f6efe6", ink: "#1f2a33", accent: "#e0794a", soft: "#ead9c6",
    serif: true,
    kicker: "Seafood · Setúbal",
    headline: "Today’s catch, cooked over charcoal",
    lead: "Open Tuesday to Sunday, lunch and dinner. Book a table or walk in for the bar.",
    button: "Book a table",
    nav: ["Menu", "Today’s catch", "Visit", "Book"],
    photo: { wall: ["#3a2a22", "#7b5a45"], table: ["#c9a27f", "#6e4c36"], things: [["plate", "#f4f1ea"], ["glass", "#d8e6ea"], ["lemon", "#f2c94c"]] },
    cards: ["Grilled sea bream", "Clams à Bulhão Pato", "Octopus and potatoes", "Rice with prawns", "Fish of the day", "Custard tart"],
    page2: "The menu",
  },
  {
    id: "clinica-lumen",
    name: "Clínica Lumen",
    bg: "#f2f6f6", ink: "#17323a", accent: "#4fa3a0", soft: "#d7e8e7",
    serif: false,
    kicker: "Physiotherapy · Braga",
    headline: "Move without pain again",
    lead: "Physiotherapy, sports rehab and pilates with therapists who explain every step.",
    button: "Request an appointment",
    nav: ["Treatments", "Therapists", "Prices", "Contact"],
    photo: { wall: ["#cfe0df", "#8fb5b3"], table: ["#e9eeee", "#a9b9b8"], things: [["ball", "#4fa3a0"], ["roll", "#e7d8c3"], ["bottle", "#f7fbfb"]] },
    cards: ["Physiotherapy", "Sports rehab", "Clinical pilates", "Back pain", "Post-surgery", "Massage"],
    page2: "Treatments",
  },
  {
    id: "tecelagem-norte",
    name: "Tecelagem Norte",
    bg: "#16151c", ink: "#f1eef8", accent: "#8c7bd6", soft: "#26242f",
    serif: true,
    kicker: "Fabric mill · Guimarães · since 1962",
    headline: "Woven in the north of Portugal",
    lead: "Wool, linen and cotton cloth for fashion houses and upholsterers across Europe.",
    button: "Browse collections",
    nav: ["Collections", "Swatches", "Mill", "Trade enquiry"],
    photo: { wall: ["#2b2838", "#4d4566"], table: ["#3a3550", "#1d1b27"], things: [["bolt", "#8c7bd6"], ["bolt", "#c8b89a"], ["bolt", "#6b8f8a"]] },
    cards: ["Serra wool", "Minho linen", "Douro twill", "Atlântico bouclé", "Granito tweed", "Algodão sateen"],
    page2: "Collections",
  },
  {
    id: "grao-torra",
    name: "Grão & Torra",
    bg: "#efe6d8", ink: "#2b1d14", accent: "#c9a24a", soft: "#e2d3bd",
    serif: false,
    kicker: "Coffee roasters · Porto",
    headline: "Roasted on Tuesdays and Fridays",
    lead: "Single-origin beans, brewed at the counter on Rua do Almada or sent to your door.",
    button: "See the beans",
    nav: ["Beans", "Brewing", "Shop", "Visit"],
    photo: { wall: ["#5a3e2b", "#a7774f"], table: ["#d9c3a5", "#7a5a3f"], things: [["cup", "#f5efe6"], ["bag", "#c9a24a"], ["beans", "#4a2c1a"]] },
    cards: ["Ethiopia Guji", "Colombia Huila", "Brazil Cerrado", "House espresso", "Decaf Peru", "Kenya Nyeri"],
    page2: "The beans",
  },
];

// A lit still life in CSS: a wall lit from the upper left, a table, objects with a highlight,
// a core shadow and a soft contact shadow, so photos read as photos.
function photo(c, seed = 0) {
  const p = c.photo;
  const things = p.things
    .map(([kind, col], i) => {
      const x = 18 + i * 27 + ((seed * 7 + i * 3) % 6);
      const w = kind === "bolt" ? 20 : kind === "bottle" || kind === "glass" ? 9 : kind === "beans" ? 16 : 15;
      const h = kind === "bolt" ? 26 : kind === "bottle" ? 30 : kind === "glass" ? 22 : kind === "plate" ? 7 : kind === "roll" ? 9 : kind === "beans" ? 6 : 16;
      const r = kind === "plate" || kind === "beans" || kind === "roll" ? "50%" : kind === "ball" || kind === "lemon" ? "50%" : kind === "cup" ? "8% 8% 40% 40%" : "6%";
      return `<i style="left:${x}%;bottom:${22 - (kind === "plate" ? 1 : 0)}%;width:${w}%;height:${h}%;border-radius:${r};
        background:radial-gradient(circle at 30% 28%, rgba(255,255,255,.55), transparent 38%),
        radial-gradient(circle at 78% 80%, rgba(0,0,0,.42), transparent 60%), ${col};
        box-shadow: 1.2em .9em 1.6em rgba(0,0,0,.35), 0 .3em .3em rgba(0,0,0,.25)"></i>`;
    })
    .join("");
  return `<div class="photo" style="background:
      radial-gradient(ellipse at 18% 12%, rgba(255,240,215,.55), transparent 55%),
      linear-gradient(160deg, ${p.wall[1]}, ${p.wall[0]})">
      <b style="background:linear-gradient(180deg, ${p.table[0]}, ${p.table[1]})"></b>${things}
      <s></s></div>`;
}

function page(c, kind, mobile) {
  const font = c.serif ? "Georgia, 'Times New Roman', serif" : "'Helvetica Neue', Arial, sans-serif";
  const nav = mobile
    ? `<span class="burger"><i></i><i></i></span>`
    : c.nav.slice(0, -1).map((n) => `<span>${n}</span>`).join("") + `<span class="pill">${c.nav.at(-1)}</span>`;
  const cards = c.cards
    .map((t, i) => `<div class="card">${photo(c, i + 1)}<h3>${t}</h3><p>${["A short line about this.", "Ask at the counter.", "Seasonal, while it lasts."][i % 3]}</p></div>`)
    .join("");
  const body =
    kind === 1
      ? `<section class="hero"><div class="copy"><p class="kick">${c.kicker}</p><h1>${c.headline}</h1><p class="lead">${c.lead}</p>
         <span class="btn">${c.button}</span><span class="btn ghost">Find us</span></div>${photo(c, 0)}</section>
         <section class="strip">${c.cards.slice(0, 3).map((t) => `<span>${t}</span>`).join("")}</section>`
      : `<section class="inner"><p class="kick">${c.name}</p><h1>${c.page2}</h1><div class="grid">${cards}</div></section>`;
  return `<!doctype html><html><head><style>
    *{box-sizing:border-box;margin:0}
    body{background:${c.bg};color:${c.ink};font-family:${font};width:100vw;height:100vh;overflow:hidden}
    header{display:flex;align-items:center;justify-content:space-between;padding:${mobile ? "22px 24px" : "28px 72px"};border-bottom:1px solid ${c.ink}1a}
    header strong{font-size:${mobile ? 22 : 26}px;letter-spacing:-.01em}
    header nav{display:flex;gap:36px;align-items:center;font-family:Arial,sans-serif;font-size:16px;opacity:.85}
    .pill{background:${c.accent};color:#fff;padding:10px 20px;border-radius:99px}
    .burger{display:grid;gap:6px}.burger i{display:block;width:26px;height:2px;background:${c.ink}}
    .hero{display:grid;grid-template-columns:${mobile ? "1fr" : "1fr 1.05fr"};gap:${mobile ? 28 : 64}px;padding:${mobile ? "34px 24px" : "84px 72px 60px"};align-items:center}
    .kick{font-family:Arial,sans-serif;font-size:${mobile ? 14 : 15}px;letter-spacing:.08em;text-transform:uppercase;color:${c.accent};margin-bottom:18px}
    h1{font-size:${mobile ? 44 : 68}px;line-height:1.02;letter-spacing:-.02em;font-weight:${c.serif ? 400 : 700}}
    .lead{font-family:Arial,sans-serif;font-size:${mobile ? 18 : 20}px;line-height:1.5;opacity:.75;margin:24px 0 32px;max-width:30em}
    .btn{display:inline-block;font-family:Arial,sans-serif;background:${c.accent};color:#fff;padding:16px 28px;border-radius:6px;font-size:17px;margin-right:12px}
    .btn.ghost{background:transparent;color:${c.ink};border:1px solid ${c.ink}40}
    .photo{position:relative;overflow:hidden;border-radius:${mobile ? 10 : 14}px;aspect-ratio:${mobile ? "4/3.4" : "4/3.1"}}
    .photo b{position:absolute;left:0;right:0;bottom:0;height:30%}
    .photo i{position:absolute;display:block}
    .photo s{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 40%, transparent 55%, rgba(0,0,0,.35))}
    .strip{display:flex;gap:16px;padding:0 ${mobile ? 24 : 72}px;flex-wrap:wrap}
    .strip span{background:${c.soft};padding:14px 22px;border-radius:99px;font-family:Arial,sans-serif;font-size:16px}
    .inner{padding:${mobile ? "34px 24px" : "64px 72px"}}
    .inner h1{margin-bottom:${mobile ? 28 : 44}px}
    .grid{display:grid;grid-template-columns:repeat(${mobile ? 1 : 3},1fr);gap:${mobile ? 28 : 36}px}
    .card h3{font-size:${mobile ? 24 : 24}px;margin:16px 0 6px;font-weight:${c.serif ? 400 : 700}}
    .card p{font-family:Arial,sans-serif;opacity:.65;font-size:16px}
  </style></head><body><header><strong>${c.name}</strong><nav>${nav}</nav></header>${body}</body></html>`;
}

const browser = await chromium.launch();
for (const c of clients) {
  for (const mobile of [false, true]) {
    const ctx = await browser.newContext(
      mobile ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 } : { viewport: { width: 1600, height: 1000 } },
    );
    const p = await ctx.newPage();
    for (const kind of [1, 2]) {
      await p.setContent(page(c, kind, mobile));
      await p.screenshot({ path: join(out, `${c.id}-${mobile ? "mobile" : "desktop"}-${kind}.png`) });
    }
    await ctx.close();
  }
}
await browser.close();
console.log("Drew", clients.length * 4, "screenshots in public/work");
