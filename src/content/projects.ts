export interface Project {
  id: string;
  title: string;
  /** Kind of business, shown on cards */
  sector: string;
  /** Town or city, shown on the project page */
  place: string;
  year: string;
  /** One line for cards */
  summary: string;
  /** Case study paragraphs */
  content: string[];
  /** In display order; cards show the first three */
  tags: string[];
  /** Shown in Selected work on the home page */
  featured: boolean;
  link: string;
  /** The project's own brand colour: its reading-progress line and card hover mark */
  accent: string;
  desktopImages: string[];
  mobileImages: string[];
}

// Demo projects for fictional clients. Replace with real work.
// The screenshots in /public/work are drawn by `pnpm placeholders` (scripts/placeholders.mjs).
export const projects: Project[] = [
  {
    id: "casa-mareta",
    title: "Casa Mareta",
    sector: "Restaurant",
    place: "Setúbal",
    year: "2026",
    summary: "A seafood restaurant’s menu, reservations and the day’s catch",
    content: [
      "Casa Mareta changes its menu with the morning’s catch, and the old site still showed last summer’s dishes. Most guests found it on a phone, standing outside or planning dinner that evening.",
      "The new site leads with today’s catch and a reservation button, with the full menu one tap away. The owner updates the catch from a phone before service.",
    ],
    tags: ["Next.js", "Reservations", "Tailwind CSS"],
    featured: true,
    link: "https://example.com",
    accent: "#e0794a",
    desktopImages: ["/work/casa-mareta-desktop-1.png", "/work/casa-mareta-desktop-2.png"],
    mobileImages: ["/work/casa-mareta-mobile-1.png", "/work/casa-mareta-mobile-2.png"],
  },
  {
    id: "clinica-lumen",
    title: "Clínica Lumen",
    sector: "Physiotherapy clinic",
    place: "Braga",
    year: "2026",
    summary: "Treatments, therapists and appointment requests for a physio clinic",
    content: [
      "Clínica Lumen took every booking by phone, so the front desk spent the morning answering the same three questions. Patients wanted to see the treatments and the therapists before they called.",
      "The site explains each treatment in plain words, introduces the therapists and ends every page with an appointment request that goes straight to the front desk’s inbox.",
    ],
    tags: ["Next.js", "Booking form", "TypeScript"],
    featured: true,
    link: "https://example.com",
    accent: "#4fa3a0",
    desktopImages: ["/work/clinica-lumen-desktop-1.png", "/work/clinica-lumen-desktop-2.png"],
    mobileImages: ["/work/clinica-lumen-mobile-1.png", "/work/clinica-lumen-mobile-2.png"],
  },
  {
    id: "tecelagem-norte",
    title: "Tecelagem Norte",
    sector: "Fabric mill",
    place: "Guimarães",
    year: "2025",
    summary: "A bilingual catalogue of collections and swatches for trade buyers",
    content: [
      "Tecelagem Norte sells to fashion houses across Europe, and buyers asked for the same swatch photos over and over by email.",
      "The site is a catalogue in English and Portuguese: collections, every swatch with its weight and composition, and a trade enquiry form that lists the swatches a buyer picked.",
    ],
    tags: ["Next.js", "Next-Intl", "Tailwind CSS"],
    featured: true,
    link: "https://example.com",
    accent: "#8c7bd6",
    desktopImages: ["/work/tecelagem-norte-desktop-1.png", "/work/tecelagem-norte-desktop-2.png"],
    mobileImages: ["/work/tecelagem-norte-mobile-1.png", "/work/tecelagem-norte-mobile-2.png"],
  },
  {
    id: "grao-torra",
    title: "Grão & Torra",
    sector: "Coffee roaster",
    place: "Porto",
    year: "2025",
    summary: "Beans, brewing guides and a map to the counter for a small roaster",
    content: [
      "Grão & Torra roasts twice a week and sells most of it over the counter. The site had to make the beans look as good as they taste and get people to the shop.",
      "Each coffee has its own card with origin, roast and tasting notes, and every page ends with the shop’s hours and a map.",
    ],
    tags: ["Next.js", "Tailwind CSS", "Maps"],
    featured: false,
    link: "https://example.com",
    accent: "#c9a24a",
    desktopImages: ["/work/grao-torra-desktop-1.png", "/work/grao-torra-desktop-2.png"],
    mobileImages: ["/work/grao-torra-mobile-1.png", "/work/grao-torra-mobile-2.png"],
  },
];
