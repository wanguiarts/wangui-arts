import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Nav } from "@/components/Nav";
import { Contact } from "@/components/Contact";
import { CookieSettingsLink, GoogleAnalytics } from "@/components/GoogleAnalytics";
import { site } from "@/data/site";
// Self-hosted fonts (no request to Google at runtime or build time).
// Headings: Abril Fatface. Body: Karla.
// To switch the headings font, install another @fontsource package,
// import it here and change --font-head in globals.css.
import "@fontsource/abril-fatface/400.css";
import "@fontsource/cormorant-garamond/500-italic.css";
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
  metadataBase: new URL("https://www.wanguiarts.com"),
  ...(site.googleSiteVerification ? { verification: { google: site.googleSiteVerification } } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <Nav />
        <main>{children}</main>
        <Contact />
        <footer className="footer">© {new Date().getFullYear()} {site.name}. All artwork is original.
          <span className="footer-credit">Website by <a href="https://www.vumistudio.com/">Vumi Studio</a></span>
          <CookieSettingsLink />
        </footer>
        <Analytics />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
