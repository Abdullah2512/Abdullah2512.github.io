import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import { site } from "@/lib/data";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap", axes: ["opsz"] });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description: site.summary,
  keywords: ["Full Stack AI Engineer", "Next.js", "FastAPI", "LangChain", "LangGraph", "RAG", "AI agents", "Abdullah Khan"],
  openGraph: { title: `${site.name} | ${site.title}`, description: site.summary, type: "website", url: site.url },
  twitter: { card: "summary_large_image", title: site.name, description: site.summary },
};
export const viewport: Viewport = { themeColor: "#FBF4E8", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: site.name, jobTitle: site.title, email: site.email, url: site.url, sameAs: [site.linkedin, site.github] };
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-cream-50">Skip to content</a>
        <Providers><Nav />{children}<Footer /></Providers>
      </body>
    </html>
  );
}
