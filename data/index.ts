export const navItems = [
  { name: "About", link: "#about" },
  { name: "Work", link: "#work" },
  { name: "SEO", link: "#seo" },
  { name: "Process", link: "#process" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "Hi, I'm Bhuwan",
    description:
      "Full Stack Web Developer & Technical SEO Executive from Nepal. I build web apps and fix the crawl, index and schema problems that stop good content from ranking.",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Web Development",
    description:
      "MERN stack, Next.js, React — crafting sleek, user-friendly web apps from concept to deployment.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "Technical SEO",
    description:
      "Crawl budget, indexation, JSON-LD schema, Core Web Vitals and redirects — the plumbing of search.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Currently building 'Guess The Anime Character'",
    description:
      "—a Wordle-style game using React, TypeScript & MongoDB. Stay tuned!",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-[70%] w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/recent-project.webp",
    spareImg: "/grid.svg",
  },
  {
    id: 5,
    title: "22 projects · 7 active accounts · 3 platforms · 4 countries",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
  {
    id: 6,
    title: "Need a developer or SEO fix? Let's build something awesome.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Guess the anime character",
    des: "A fun game where you have to correctly guess the anime character.",
    img: "/recent-project.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/mongo.svg", "/express.svg"],
    link: "https://chatify-fk94.onrender.com",
    type: "dev",
  },
  {
    id: 2,
    title: "Chatify",
    des: "A real-time web chat application to have fun conversations with your friends.",
    img: "/chatify.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/mongo.svg", "/express.svg"],
    link: "https://chatify-fk94.onrender.com",
    type: "dev",
  },
  {
    id: 3,
    title: "Bookdom",
    des: "An ecommerce platform for online bookstore.",
    img: "/bookdom.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/mongo.svg", "/express.svg"],
    link: "https://github.com/BhuwanChhimal/Bookdom.np",
    type: "dev",
  },
  {
    id: 4,
    title: "E-Nepal",
    des: "A one-stop solution for all Nepal government services.",
    img: "/e-nepal.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/mongo.svg", "/express.svg"],
    link: "https://github.com/BhuwanChhimal/E-Nepal",
    type: "dev",
  },
  {
    id: 5,
    title: "ShareMe",
    des: "Share pictures you love of various categories with your friends.",
    img: "/shareMe.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/sanity.svg"],
    link: "https://shareme-bhc.netlify.app/",
    type: "dev",
  },
  {
    id: 6,
    title: "Wearables X",
    des: "An ecommerce site for best audio wearables.",
    img: "/wearables.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/sanity.svg"],
    link: "https://baai-verse.vercel.app/",
    type: "dev",
  },
];

export const seoCaseStudies = [
  {
    id: 1,
    title: "REsimpli — Product snippets from blog listicles",
    problem:
      "Blog listicles ranked but weren't earning Product rich results; the schema stopped at BlogPosting.",
    action:
      "Nested ItemList with Product items inside the existing BlogPosting graph, pulling names, URLs and offers from the page itself.",
    result:
      "Valid Product snippet items appeared in Search Console in mid-October. Rolled the same pattern to 21 feature pages and 10 calculator pages.",
    tags: ["Structured data", "JSON-LD", "WordPress"],
    img: "/bookdom.webp",
  },
  {
    id: 2,
    title: "Copperhead Plumbing — 12 service pages that wouldn't index",
    problem:
      "Twelve service pages were stuck out of the index. Every normal gate passed — no noindex, clean canonicals, in the sitemap, internally linked.",
    action:
      "Found 31% of Googlebot hits going to ad-tracking parameter URLs, 38 near-duplicate location pages, a 900 KB DOM loading two GTM containers, and schema on only 4 of 23 service pages. Built a slug-based PHP schema generator covering all 23 service pages, then delivered a prioritised fix list.",
    result:
      "Indexation recovered across the 12 service pages; crawl waste reduced by targeting parameter URLs.",
    tags: ["Crawl budget", "Indexation", "Schema at scale"],
    img: "/e-nepal.webp",
  },
  {
    id: 3,
    title: "RankMeTop — LCP on a long-form blog post",
    problem: "/blog/seo-cost/ had an LCP over 3.5s on mobile.",
    action:
      "Traced it to an oversized featured image; resized and re-encoded it, then re-measured.",
    result: "LCP 3.5s+ → 2.3s. FCP sits at 2.1s and is the next item on the list.",
    tags: ["Core Web Vitals", "Images"],
    img: "/chatify.webp",
  },
];

export const seoPillars = [
  {
    id: 1,
    title: "Crawl & Indexation",
    description:
      "Crawl budget diagnosis from GSC Crawl Stats and server logs. Index bloat cleanup: parameter URLs, faceted navigation, internal search results, tag/archive pages. robots.txt, XML sitemaps, canonical strategy, redirect engineering, orphan pages.",
  },
  {
    id: 2,
    title: "Structured Data",
    description:
      "JSON-LD authoring and validation: Product, ItemList, Offer, FAQPage, BreadcrumbList, Service, LocalBusiness, Article, Organization, Person, AggregateRating. Template-level schema with live-pulled values via WPCode, Code Snippets and Rank Math.",
  },
  {
    id: 3,
    title: "Performance & Measurement",
    description:
      "Core Web Vitals triage: LCP, CLS, INP diagnosis with PageSpeed Insights, Lighthouse, DevTools and CrUX. GA4, GTM, Search Console, Clarity and Looker Studio reporting with baselines that survive scrutiny.",
  },
];

export const seoProcess = [
  {
    id: 1,
    title: "Access and baseline",
    description:
      "GSC, GA4, GTM, server logs, CMS admin. Lock the starting numbers before touching anything.",
  },
  {
    id: 2,
    title: "Crawl and compare",
    description:
      "Screaming Frog against the live site and against what Google has indexed. Differences are where the problems live.",
  },
  {
    id: 3,
    title: "Diagnose to cause",
    description:
      "Logs, Crawl Stats, rendered HTML, Core Web Vitals. I don't stop at 'this page isn't indexed' — I find what's consuming the budget.",
  },
  {
    id: 4,
    title: "Prioritise and write it down",
    description:
      "Issue, why it matters, exact fix, effort, expected effect. Ordered by traffic risk, not by how interesting it is.",
  },
  {
    id: 5,
    title: "Implement, verify, report",
    description:
      "Ship what I can, ticket the rest for devs, then re-crawl and re-measure so the result is documented.",
  },
];

export const seoTools = [
  { name: "Screaming Frog", category: "Crawl" },
  { name: "Search Console", category: "Crawl" },
  { name: "Server logs", category: "Crawl" },
  { name: "PageSpeed Insights", category: "Performance" },
  { name: "Lighthouse", category: "Performance" },
  { name: "Rich Results Test", category: "Schema" },
  { name: "GA4", category: "Analytics" },
  { name: "GTM", category: "Analytics" },
  { name: "Microsoft Clarity", category: "Analytics" },
  { name: "Looker Studio", category: "Analytics" },
  { name: "WordPress", category: "Platforms" },
  { name: "Shopify", category: "Platforms" },
  { name: "Webflow", category: "Platforms" },
  { name: "SE Ranking", category: "Visibility" },
  { name: "Semrush", category: "Visibility" },
  { name: "Ahrefs", category: "Visibility" },
];

export const workExperience = [
  {
    id: 1,
    title: "Technical SEO Executive",
    company: "RankMeTop",
    desc:
      "Named technical owner on seven active accounts across the US, UK and Australia. Crawl and index diagnostics, JSON-LD schema at template level, migration support and Core Web Vitals triage.",
    className: "md:col-span-2",
    period: "Aug 2026 – Present",
    thumbnail: "/exp1.svg",
    type: "seo",
  },
  {
    id: 2,
    title: "SEO Intern",
    company: "RankMeTop",
    desc:
      "Started in January 2026. Learned crawl diagnostics, schema implementation, and technical audits across WordPress and Shopify sites.",
    className: "md:col-span-2",
    period: "Jan 2026 – Aug 2026",
    thumbnail: "/exp2.svg",
    type: "seo",
  },
  {
    id: 3,
    title: "Frontend Engineer Intern",
    desc: "Assisted in the development of a web-based platform using React.js, enhancing interactivity.",
    className: "md:col-span-2",
    period: "2025",
    thumbnail: "/exp3.svg",
    type: "dev",
  },
  {
    id: 4,
    title: "Mobile App Dev - JSM Tech",
    desc: "Designed and developed mobile app for both iOS & Android platforms using React Native.",
    className: "md:col-span-2",
    period: "2025",
    thumbnail: "/exp4.svg",
    type: "dev",
  },
  {
    id: 5,
    title: "Freelance App Dev Project",
    desc: "Led the dev of a mobile app for a client, from initial concept to deployment on app stores.",
    className: "md:col-span-2",
    period: "2024",
    thumbnail: "/exp1.svg",
    type: "dev",
  },
  {
    id: 6,
    title: "Lead Frontend Developer",
    desc: "Developed and maintained user-facing features using modern frontend technologies.",
    className: "md:col-span-2",
    period: "2024",
    thumbnail: "/exp2.svg",
    type: "dev",
  },
];

export const testimonials = [
  {
    quote:
      "Bhuwan's technical SEO audit found issues our developers had missed for months. The crawl budget fix alone recovered 12 service pages that were stuck out of the index.",
    name: "Copperhead Plumbing",
    title: "Service Business Owner",
  },
  {
    quote:
      "The JSON-LD implementation for our blog listicles got us Product rich results in Search Console. Clean, dev-ready schema that actually validates.",
    name: "REsimpli",
    title: "Marketing Team",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    name: "GitHub",
    link: "https://github.com/BhuwanChhimal",
  },
  {
    id: 2,
    img: "/link.svg",
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/bhuwan-chhimal-552872261/",
  },
];

export const seoFaq = [
  {
    id: 1,
    q: "Do you implement, or only audit?",
    a: "Both. On WordPress I ship changes myself through WPCode, Code Snippets and Rank Math. On Shopify I edit theme files where access allows. Where it's a dev-team build, I write the ticket with the exact code and verify the deploy.",
  },
  {
    id: 2,
    q: "What does a technical audit actually contain?",
    a: "Crawl and index status, canonical and redirect health, sitemap and robots review, structured data coverage, Core Web Vitals, and a prioritised fix list — each item with the reason, the fix, the effort and the expected effect.",
  },
  {
    id: 3,
    q: "Can you work with our developer?",
    a: "Yes — that's most of my Shopify and Webflow work. I hand over code and reproduction steps, not opinions.",
  },
  {
    id: 4,
    q: "Do you do content and links?",
    a: "I stay on the technical side, but I'll flag where a technical fix is being asked to solve a content or intent problem.",
  },
  {
    id: 5,
    q: "How do you report?",
    a: "A baseline at the start, a snapshot each week against it, and a plain-English summary of what changed and what it produced. Every metric carries its source and date range.",
  },
];
