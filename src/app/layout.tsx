import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, Shantell_Sans } from "next/font/google";
import { site } from "@/content/site";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ChalkDefs } from "@/components/chalk/ChalkDefs";
import { DrawObserver } from "@/components/chalk/DrawObserver";
import "./globals.css";

const hand = Shantell_Sans({
  variable: "--font-shantell",
  subsets: ["latin"],
  weight: "variable",
  axes: ["INFM", "BNCE"],
});
const read = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin"],
  fallback: ["system-ui", "sans-serif"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Stephen Donnelly · Product manager. Builder. Former teacher.",
    template: "%s · Stephen Donnelly",
  },
  description: site.description,
  openGraph: {
    title: "Stephen Donnelly · Product manager. Builder. Former teacher.",
    description: site.description,
    url: site.url,
    siteName: "Stephen Donnelly",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#1d2824" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hand.variable} ${read.variable}`}>
      <body className="flex min-h-screen flex-col">
        <ChalkDefs />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-20 focus:left-6 focus:z-[70] focus:bg-answer focus:px-4 focus:py-2 focus:text-slate"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="relative z-[2] flex-1">
          {children}
        </main>
        <Footer />
        <DrawObserver />
      </body>
    </html>
  );
}
