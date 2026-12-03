import "~/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import { Archivo, Readex_Pro } from "next/font/google";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import Preloader, { motionScript } from "~/components/motion/Preloader";
import SmoothScroll from "~/components/motion/SmoothScroll";
import Reveal from "~/components/motion/Reveal";
import SheetInk from "~/components/motion/SheetInk";
import Cursor from "~/components/motion/Cursor";
import BackToTop from "~/components/motion/BackToTop";
import { site } from "~/content/site";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const readex = Readex_Pro({
  subsets: ["latin", "arabic"],
  variable: "--font-readex",
  display: "swap",
});

const title = `${site.name} · Websites for your business`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#121418",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${archivo.variable} ${readex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>
        <Preloader />
        <a
          href="#main"
          className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-3 focus:z-[60]"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
        <Cursor />
        <SmoothScroll />
        <Reveal />
        <SheetInk />
      </body>
    </html>
  );
}
