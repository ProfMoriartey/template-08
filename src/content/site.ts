// Every word, number and link on the site. A new client edits this file and projects.ts.
// Empty strings hide the matching link instead of rendering a dead one.

export const site: {
  name: string;
  url: string;
  description: string;
  city: string;
  email: string;
  whatsapp: string;
  social: { label: string; href: string }[];
} = {
  name: "VidaKai Web",
  url: "https://example.com",
  description:
    "VidaKai Web designs, builds, hosts and launches websites for small and mid-sized businesses, from a ready-made template or from a blank sheet.",
  city: "Lisbon",
  email: "hello@example.com",
  // International format, digits only
  whatsapp: "",
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
};

export const navLinks = [
  { label: "Work", href: "/work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
] as const;

export const cta = "Start your website";

/** The preloader: a title block that fills in, then lifts off the hero. */
export const preloader = {
  title: "Drawing set",
  project: "Your website",
  rev: "Rev A",
} as const;

export const hero = {
  headline: "Websites for your business, designed, built and launched",
  lead: "For cafés, clinics, schools, workshops and everyone in between. Start from a ready-made template or from a blank sheet, with design, build, hosting and launch handled in one place.",
  primary: { label: cta, href: "/#contact" },
  secondary: { label: "See the work", href: "/#work" },
  /** Caption under the exploded view. */
  figure: "Fig. 1: a website, exploded",
} as const;

/** The business types that scroll under the hero. */
export const marquee = [
  "Restaurants",
  "Cafés",
  "Clinics",
  "Schools",
  "Bakeries",
  "Workshops",
  "Fabric houses",
  "Garages",
  "Coffee roasters",
  "Charities",
] as const;

export const sections = {
  work: {
    title: "Selected work",
    intro: "Sites for local businesses, each one drawn, built and launched from the same set of sheets.",
    more: "All projects",
    archiveIntro: "Every site in the set: live sites for local businesses, each with its own sheet.",
  },
  process: {
    title: "Process",
    intro: "How a project runs from brief to launch, and the templates it can start from.",
    stepsTitle: "From brief to launch",
    stepsIntro: "Four steps, with one point of contact from the first message to the day it goes live.",
    stepsNote: "Custom builds take longer; the plan is agreed in the brief.",
    templatesTitle: "Templates for your kind of business",
    templatesIntro:
      "Each template is a ready-made starting point for one type of business. It’s filled with your content, adjusted to your brand and launched.",
    templateStatus: "Preview on request",
  },
  included: { title: "What’s included" },
  about: {
    title: "About the studio",
    paragraphs: [
      "VidaKai Web is a small web studio in Lisbon. It designs and builds websites for businesses that would rather spend their day on their own work than on their website.",
      "Every site starts as a set of drawings: what goes on each page, how it reads on a phone, and what a visitor should do next. Only then is it built, tested on real devices and launched on your domain.",
      "Sites are written in English, Portuguese or Arabic, and are looked after once they’re live: updates, hosting and the occasional new page.",
    ],
    /** Small facts shown as dimension figures beside the text. `value` counts up when seen. */
    facts: [
      { value: 7, unit: "days", label: "for a template site" },
      { value: 3, unit: "languages", label: "English, Portuguese, Arabic" },
      { value: 1, unit: "contact", label: "from brief to launch" },
    ],
  },
  contact: {
    title: "Start your website",
    intro:
      "Describe your business and what the site needs to do. Every message gets a personal reply within one working day.",
  },
} as const;

export const footer = {
  headline: "Let’s draw your website",
  /** The title block in the footer, like the corner of a drawing sheet. */
  block: [
    { label: "Project", value: "Your website" },
    { label: "Drawn and built by", value: "VidaKai Web" },
    { label: "Location", value: "Lisbon, Portugal" },
    { label: "Revision", value: "A" },
  ],
} as const;

export type TemplateLayout = "menu" | "booking" | "catalogue" | "showcase";

export const templates: {
  id: string;
  title: string;
  summary: string;
  layout: TemplateLayout;
}[] = [
  { id: "fine-dining", title: "Fine dining", summary: "Menu, reservations and the room", layout: "menu" },
  { id: "cafe", title: "Café", summary: "Today’s menu, opening hours and directions", layout: "menu" },
  { id: "coffee-shop", title: "Coffee shop", summary: "Drinks, beans and a map to the counter", layout: "showcase" },
  { id: "local-restaurant", title: "Local restaurant", summary: "Full menu with prices and a call button", layout: "menu" },
  { id: "clinic", title: "Clinic", summary: "Services, doctors and appointment requests", layout: "booking" },
  { id: "fabrics", title: "Fabrics company", summary: "Collections, swatches and trade enquiries", layout: "catalogue" },
  { id: "automotive", title: "Automotive", summary: "Stock, services and a booking form", layout: "catalogue" },
  { id: "digital-company", title: "Digital company", summary: "Services, case studies and contact", layout: "showcase" },
  { id: "school", title: "School", summary: "Programmes, admissions and news", layout: "booking" },
  { id: "organisation", title: "Organisation", summary: "Events, team and a way to join", layout: "showcase" },
];

export const steps = [
  {
    title: "Brief",
    duration: "Day 1",
    body: "It starts with a conversation about your business, your customers and what the site has to do. You send your logo, photos and text, or get help writing them.",
  },
  {
    title: "Design",
    duration: "Days 2–3",
    body: "The design starts from the template for your kind of business, or from a blank sheet for a custom build. You see the pages before they’re built.",
  },
  {
    title: "Build",
    duration: "Days 3–6",
    body: "The site is built phone-first and filled with your content. You review it on a private link.",
  },
  {
    title: "Launch",
    duration: "Day 7",
    body: "The site goes live on your domain, with hosting set up, and you’re shown how to update it.",
  },
] as const;

export const included = [
  "Design, build, hosting and launch in one place",
  "Works on phones, tablets and desktops",
  "Contact form, plus email and WhatsApp buttons",
  "Each enquiry sent straight to your email",
  "Optional: an instant Telegram message when a customer writes",
  "Basic search setup: titles, descriptions, sitemap",
  "Arabic and other right-to-left languages on request",
  "Domain and hosting set up for you",
] as const;

// No prices are shown anywhere on the site. `value` counts up when it comes into view.
export const timelines = [
  { label: "Template site", prefix: "from", value: 1, unit: "week" },
  { label: "Custom build", prefix: "from", value: 3, unit: "weeks" },
] as const;
