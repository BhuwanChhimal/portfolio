import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bhuwan Chhimal — Technical SEO & Web Development",
  description:
    "Technical SEO specialist and full stack web developer from Nepal. Crawl, indexation, structured data, Core Web Vitals and MERN stack development.",
  openGraph: {
    title: "Bhuwan Chhimal — Technical SEO & Web Development",
    description:
      "Technical SEO specialist and full stack web developer from Nepal. Crawl, indexation, structured data, Core Web Vitals and MERN stack development.",
    type: "profile",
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
        "@id": "https://bhuwanchhimal.com/#person",
        name: "Bhuwan Chhimal",
        jobTitle: "Technical SEO Executive & Full Stack Developer",
        worksFor: {
          "@type": "Organization",
          "@id": "https://bhuwanchhimal.com/#organization",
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
          "Next.js",
          "React",
          "MERN Stack",
        ],
        url: "https://bhuwanchhimal.com/",
        sameAs: [
          "https://github.com/BhuwanChhimal",
          "https://www.linkedin.com/in/bhuwan-chhimal-552872261/",
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://bhuwanchhimal.com/#organization",
        name: "RankMeTop",
        url: "https://bhuwanchhimal.com/",
      },
      {
        "@type": "WebSite",
        "@id": "https://bhuwanchhimal.com/#website",
        url: "https://bhuwanchhimal.com/",
        name: "Bhuwan Chhimal — Portfolio",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://bhuwanchhimal.com/?q={search_query}",
          "query-input": "required name=search_query",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://bhuwanchhimal.com/",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Do you implement, or only audit?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Both. On WordPress I ship changes myself through WPCode, Code Snippets and Rank Math. On Shopify I edit theme files where access allows. Where it's a dev-team build, I write the ticket with the exact code and verify the deploy.",
            },
          },
          {
            "@type": "Question",
            name: "What does a technical audit actually contain?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Crawl and index status, canonical and redirect health, sitemap and robots review, structured data coverage, Core Web Vitals, and a prioritised fix list — each item with the reason, the fix, the effort and the expected effect.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="en">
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
