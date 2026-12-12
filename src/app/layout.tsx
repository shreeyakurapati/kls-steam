import type { Metadata, Viewport } from "next";
import { EB_Garamond, Allison } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { Header } from "@/components/Header";
import { RevealObserver } from "@/components/Reveal";
import { prefsScript } from "@/components/Prefs";

const garamond = EB_Garamond({ subsets: ["latin"], variable: "--font-garamond", display: "swap" });
const script = Allison({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kls-steam.vercel.app"),
  title: {
    default: "KLS STEAM: A Literary Journal",
    template: "%s | KLS STEAM",
  },
  description:
    "KLS STEAM is a student literary journal from Khan Lab School. Issue 1, Winter 2026: dreams. Poems, prose and art by students.",
  openGraph: {
    title: "KLS STEAM: A Literary Journal",
    description: "Issue 1, Winter 2026: dreams. Poems, prose and art by students of Khan Lab School.",
    images: [{ url: "/images/dreamscapes.jpg", width: 1494, height: 566, alt: "Dreamscapes, acrylic painting by Isha Ghosh" }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#161a26" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`no-js ${garamond.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer">
          <div className="container row">
            <div>
              <p style={{ margin: 0 }}>
                <strong>KLS STEAM</strong>: A Literary Journal by students of Khan Lab School, Mountain View, California.
              </p>
              <p style={{ margin: ".4rem 0 0" }}>
                © 2026 KLS STEAM and Khan Lab School. All rights belong to the individual student authors and artists.
              </p>
            </div>
            <nav aria-label="Footer">
              <ul>
                <li><Link href="/issue">Read Issue 1</Link></li>
                <li><Link href="/editors">Editors</Link></li>
                <li><Link href="/contributors">Contributors</Link></li>
                <li><Link href="/about">About &amp; masthead</Link></li>
              </ul>
            </nav>
          </div>
        </footer>
        <RevealObserver />
      </body>
    </html>
  );
}
