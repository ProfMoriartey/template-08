export interface Project {
  id: string;
  title: string;
  /** Kind of business, shown on cards */
  sector: string;
  /** One line for cards */
  summary: string;
  /** Case study paragraphs */
  content: string[];
  /** In display order; cards show the first three */
  tags: string[];
  /** Shown in Selected Work on the home page */
  featured: boolean;
  link: string;
  desktopImages: string[];
  mobileImages: string[];
}

// Sample projects: replace with real work. Images live in /public/placeholder.
export const projects: Project[] = [
  {
    id: "sample-catalogue",
    title: "Sample Catalogue",
    sector: "Retail · B2B",
    summary: "Placeholder: a product catalogue with filters and enquiries",
    content: [
      "Placeholder paragraph: the client, the problem and why it mattered.",
      "Placeholder paragraph: what was built and the result, with one real figure.",
    ],
    tags: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    featured: true,
    link: "https://example.com",
    desktopImages: [
      "/placeholder/project-1-desktop-1.png",
      "/placeholder/project-1-desktop-2.png",
    ],
    mobileImages: [
      "/placeholder/project-1-mobile-1.png",
      "/placeholder/project-1-mobile-2.png",
    ],
  },
  {
    id: "sample-booking",
    title: "Sample Booking Site",
    sector: "Services",
    summary: "Placeholder: online booking for a service business",
    content: [
      "Placeholder paragraph: the client, the problem and why it mattered.",
      "Placeholder paragraph: what was built and the result, with one real figure.",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    featured: true,
    link: "https://example.com",
    desktopImages: [
      "/placeholder/project-2-desktop-1.png",
      "/placeholder/project-2-desktop-2.png",
    ],
    mobileImages: [
      "/placeholder/project-2-mobile-1.png",
      "/placeholder/project-2-mobile-2.png",
    ],
  },
  {
    id: "sample-company",
    title: "Sample Company Site",
    sector: "Companies",
    summary: "Placeholder: a bilingual corporate website",
    content: [
      "Placeholder paragraph: the client, the problem and why it mattered.",
      "Placeholder paragraph: what was built and the result, with one real figure.",
    ],
    tags: ["Next.js", "Next-Intl", "Tailwind CSS"],
    featured: true,
    link: "https://example.com",
    desktopImages: [
      "/placeholder/project-3-desktop-1.png",
      "/placeholder/project-3-desktop-2.png",
    ],
    mobileImages: [
      "/placeholder/project-3-mobile-1.png",
      "/placeholder/project-3-mobile-2.png",
    ],
  },
];
