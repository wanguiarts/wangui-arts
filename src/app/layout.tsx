import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Contact } from "@/components/Contact";
import { site } from "@/data/site";
// Self-hosted fonts (no request to Google at runtime or build time).
// Headings: Alfa Slab One, from Wangui's preferred site. Body: Karla.
// To switch headings to a sans-serif, install e.g. @fontsource/archivo-black,
// import it here and change --font-head in globals.css.
import "@fontsource/alfa-slab-one/400.css";
import "@fontsource/karla/400.css";
import "@fontsource/karla/400-italic.css";
import "@fontsource/karla/600.css";
import "@fontsource/karla/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.artist}, ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Original artworks by Mary Wangui Mayne, a Kenyan-born, UK-based fine artist and artivist working in Uzi string art, printmaking, painting, portraiture and installation.",
  openGraph: {
    title: `${site.name} | ${site.artist}`,
    description: site.lede,
    images: ["/works/uzi-05.jpg"],
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <Nav />
        <main>{children}</main>
        <Contact />
        <footer className="footer">© {new Date().getFullYear()} {site.name}. All artwork is original.</footer>
      </body>
    </html>
  );
}
