import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { seoFaq } from "@/data";

const inter = Inter({ subsets: ["latin"] });

const SITE_URL = "https://bhuwanchhimal.netlify.app";
const TITLE = "Bhuwan Chhimal | Technical SEO & Full Stack Developer";
const DESCRIPTION =
  "Technical SEO specialist and full stack web developer from Nepal. Crawl and indexation diagnostics, JSON-LD schema, Core Web Vitals, and builds on WordPress, Shopify, Webflow, Squarespace and BigCommerce.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Bhuwan Chhimal",
  },
  description: DESCRIPTION,
  keywords: [
    "technical SEO",
    "technical SEO specialist Nepal",
    "crawl budget",
    "indexation",
    "structured data",
    "JSON-LD",
    "Core Web Vitals",
    "Next.js developer",
    "WordPress developer",
    "Shopify SEO",
    "Webflow SEO",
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
        jobTitle: "Technical SEO Executive & Full Stack Developer",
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
          "WordPress",
          "Shopify",
          "Webflow",
          "Squarespace",
          "BigCommerce",
          "Next.js",
          "React",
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
        name: "Bhuwan Chhimal | Portfolio",
        publisher: { "@id": `${SITE_URL}/#person` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/?q={search_query}`,
          "query-input": "required name=search_query",
        },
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
