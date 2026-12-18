import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { SITE_URL, EMAIL, GITHUB, LINKEDIN } from "./site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const title = "Zohaib Ahmed | Backend Developer for Node.js, Stripe and AI features";
const description =
  "Backend developer with 2+ years of experience building Node.js and NestJS APIs, Stripe payments and AI features. Available for part-time remote work, 10–15 hours a week.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: "Zohaib Ahmed", url: SITE_URL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Zohaib Ahmed",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Zohaib Ahmed",
  url: SITE_URL,
  jobTitle: "Backend Developer",
  email: `mailto:${EMAIL}`,
  sameAs: [LINKEDIN, GITHUB],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrains.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
