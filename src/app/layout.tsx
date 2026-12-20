import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { site, about } from "@/content/site";
import Nav from "@/components/Nav";
import Assistant from "@/components/Assistant";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const description =
  "Riya Singla is a Data Analytics & AI Automation professional in Delhi NCR working with SQL, Python, Excel, Power BI and AI workflow tools. View projects, experience and certificates.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description,
  keywords: ["Riya Singla Data Analyst", "Riya Singla Portfolio", "Power BI Developer Delhi NCR", "AI Automation Professional", "Data Analytics Portfolio India"],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: site.url,
    siteName: `${site.name} Portfolio`,
    title: `${site.name} | ${site.title}`,
    description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: `${site.name} | ${site.title}`, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#080D19", width: "device-width", initialScale: 1 };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  url: site.url,
  email: `mailto:${site.links.email}`,
  address: { "@type": "PostalAddress", addressRegion: "Haryana", addressCountry: "IN" },
  alumniOf: "Maharshi Dayanand University",
  description: about.focus,
  sameAs: [site.links.linkedin, site.links.github].filter(Boolean),
};

const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-a focus:px-3 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Assistant />
      </body>
    </html>
  );
}
