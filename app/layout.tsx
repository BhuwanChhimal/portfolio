import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { seoFaq } from "@/data";

const inter = Inter({ subsets: ["latin"] });

const SITE_URL = "https://bhuwanchhimal.netlify.app";
const TITLE = "Bhuwan Chhimal | Technical SEO Specialist";
const DESCRIPTION =
  "Technical SEO specialist: crawl and indexation diagnostics, JSON-LD schema and Core Web Vitals — implemented directly on WordPress, Shopify, Webflow and Squarespace.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Bhuwan Chhimal",
  },
  description: DESCRIPTION,
  keywords: [
    "technical SEO specialist",
    "technical SEO Nepal",
    "crawl budget",
    "indexation",
    "structured data",
    "JSON-LD schema",
    "Core Web Vitals",
    "WordPress SEO",
    "Shopify SEO",
    "Webflow SEO",
    "SEO audit",
    "Bhuwan Chhimal",
  ],
  authors: [{ name: "Bhuwan Chhimal", url: SITE_URL }],
  creator: "Bhuwan Chhimal",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Bhuwan Chhimal",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  other: {
    "color-scheme": "light",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Bhuwan Chhimal",
        jobTitle: "Technical SEO Executive",
        description:
          "Technical SEO specialist who diagnoses crawl, indexation, structured data and Core Web Vitals problems, and implements the fixes directly.",
        worksFor: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "RankMeTop",
        },
        knowsAbout: [
          "Technical SEO",
          "Crawl Budget",
          "Indexation",
          "Structured Data",
          "JSON-LD",
          "Core Web Vitals",
          "Search Console",
          "Screaming Frog",
          "WordPress",
          "Shopify",
          "Webflow",
          "Squarespace",
          "GA4",
          "Google Tag Manager",
        ],
        url: `${SITE_URL}/`,
        sameAs: [
          "https://github.com/BhuwanChhimal",
          "https://www.linkedin.com/in/bhuwan-chhimal-552872261/",
        ],
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "RankMeTop",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Bhuwan Chhimal | Technical SEO Specialist",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: `${SITE_URL}/`,
        name: TITLE,
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: seoFaq.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        {children}
      </body>
    </html>
  );
}
