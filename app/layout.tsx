import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://zohaibkhoso.dev"),
  title: {
    default: "Zohaib Ahmed — Backend Engineer & Full-Stack Developer",
    template: "%s | Zohaib Ahmed",
  },
  description:
    "Backend-focused Software Engineer specializing in AI integrations, scalable APIs, and cloud systems. Built with NestJS, FastAPI, React & Flutter. Based in Pakistan.",
  keywords: [
    "Zohaib Ahmed",
    "Backend Developer Pakistan",
    "Node.js Developer",
    "NestJS Developer",
    "FastAPI Developer",
    "React Developer",
    "Flutter Developer",
    "AI Integration Engineer",
    "Full Stack Developer Pakistan",
    "zohaibkhoso.dev",
  ],
  authors: [{ name: "Zohaib Ahmed", url: "https://zohaibkhoso.dev" }],
  creator: "Zohaib Ahmed",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://zohaibkhoso.dev",
    title: "Zohaib Ahmed — Backend Engineer & Full-Stack Developer",
    description:
      "Backend-focused Software Engineer specializing in AI integrations, scalable APIs, and cloud systems.",
    siteName: "Zohaib Ahmed Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zohaib Ahmed — Backend Engineer",
    description:
      "Backend-focused Software Engineer. NestJS, FastAPI, React, Flutter, AWS.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/favicon.ico",
  },
  alternates: {
    canonical: "https://zohaibkhoso.dev",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=DM+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Zohaib Ahmed",
              url: "https://zohaibkhoso.dev",
              jobTitle: "Backend Software Engineer",
              email: "zhbah234@gmail.com",
              sameAs: [
                "https://linkedin.com/in/zohaib-ahmed-491409232",
                "https://github.com/Zohaib234",
              ],
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
