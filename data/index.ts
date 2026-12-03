export const navItems = [
  { name: "About", link: "#about" },
  { name: "Work", link: "#work" },
  { name: "SEO", link: "#seo" },
  { name: "Tools", link: "#tools" },
  { name: "Process", link: "#process" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "Hi, I'm Bhuwan",
    description:
      "I'm a developer and technical SEO from Nepal. I build sites, and I fix the crawl, index and schema problems that keep good pages out of Google.",
    tags: ["Based in Nepal", "US, UK, AU", "Open to work"],
    className: "md:col-span-2 lg:col-span-2",
    imgClassName: "",
    titleClassName: "",
    img: "",
    spareImg: "",
    icon: "user",
  },
  {
    id: 2,
    title: "Web Development",
    description:
      "WordPress, Shopify, Webflow, Squarespace, BigCommerce and custom Next.js builds. I can pick up whatever platform the site already runs on.",
    imgClassName: "",
    titleClassName: "",
    img: "",
    spareImg: "",
    icon: "code",
    className: "md:col-span-1 lg:col-span-2",
  },
  {
    id: 3,
    title: "Technical SEO",
    description:
      "Crawl budget, indexation, JSON-LD and Core Web Vitals. This is the plumbing most sites never check.",
    imgClassName: "",
    titleClassName: "",
    img: "",
    spareImg: "",
    icon: "search",
    className: "md:col-span-1 lg:col-span-2",
  },
  {
    id: 4,
    title: "Currently building 'Guess The Anime Character'",
    description:
      "A Wordle-style game built with React, TypeScript and MongoDB.",
    className: "md:col-span-2 lg:col-span-2",
    imgClassName: "",
    titleClassName: "",
    img: "/recent-project.webp",
    spareImg: "",
    icon: "",
  },
  {
    id: 5,
    title: "Work so far",
    description:
      "Mostly WordPress, Shopify and custom Next.js, for clients in four countries.",
    stats: [
      { value: "22", label: "projects" },
      { value: "7", label: "live accounts" },
      { value: "3", label: "platforms" },
      { value: "4", label: "countries" },
    ],
    imgClassName: "",
    titleClassName: "",
    img: "",
    spareImg: "",
    icon: "chart",
    className: "md:col-span-1 lg:col-span-2",
  },
  {
    id: 6,
    title: "Need a developer or an SEO fix?",
    description: "Let's build something that ranks.",
    imgClassName: "",
    titleClassName: "",
    img: "",
    spareImg: "",
    icon: "mail",
    href: "#contact",
    accent: true,
    className: "md:col-span-1 lg:col-span-2",
  },
];

export const projects = [
  {
    id: 1,
    title: "Guess the anime character",
    des: "A Wordle-style game. You get a few clues, six tries and a share card at the end.",
    img: "/recent-project.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/mongo.svg", "/express.svg"],
    link: "https://chatify-fk94.onrender.com",
    type: "dev",
  },
  {
    id: 2,
    title: "Chatify",
    des: "A real-time chat app with rooms, message history and image sharing.",
    img: "/chatify.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/mongo.svg", "/express.svg"],
    link: "https://chatify-fk94.onrender.com",
    type: "dev",
  },
  {
    id: 3,
    title: "Bookdom",
    des: "An online bookstore with search, cart and a working checkout flow.",
    img: "/bookdom.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/mongo.svg", "/express.svg"],
    link: "https://github.com/BhuwanChhimal/Bookdom.np",
    type: "dev",
  },
  {
    id: 4,
    title: "E-Nepal",
    des: "One place to find Nepal government services and the forms each one needs.",
    img: "/e-nepal.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/mongo.svg", "/express.svg"],
    link: "https://github.com/BhuwanChhimal/E-Nepal",
    type: "dev",
  },
  {
    id: 5,
    title: "ShareMe",
    des: "A photo sharing app with categories, saves and a feed that loads as you scroll.",
    img: "/shareMe.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/sanity.svg"],
    link: "https://shareme-bhc.netlify.app/",
    type: "dev",
  },
  {
    id: 6,
    title: "Wearables X",
    des: "A storefront for audio wearables, from product pages to checkout.",
    img: "/wearables.webp",
    iconLists: ["/re.svg", "/tail.svg", "/js.svg", "/sanity.svg"],
    link: "https://baai-verse.vercel.app/",
    type: "dev",
  },
];

export const seoCaseStudies = [
  {
    id: 1,
    title: "SaaS website client: product snippets from blog listicles",
    problem:
      "The listicles ranked fine, but they never showed Product rich results. The schema stopped at BlogPosting.",
    action:
      "I nested an ItemList of Product items inside the existing BlogPosting graph, pulling names, URLs and offers straight from the page.",
    result:
      "Product snippet items started validating in Search Console in mid-October. I rolled the same pattern out to 21 feature pages and 10 calculator pages.",
    tags: ["Structured data", "JSON-LD", "WordPress"],
    img: "/grid.svg",
  },
  {
    id: 2,
    title: "Plumber and HVAC client: 12 service pages that wouldn't index",
    problem:
      "Twelve service pages sat outside the index. Every normal check passed: no noindex, clean canonicals, in the sitemap, internally linked.",
    action:
      "I found 31% of Googlebot hits landing on ad-tracking parameter URLs, 38 near-duplicate location pages, a 900 KB DOM loading two GTM containers, and schema on only 4 of 23 service pages. I built a slug-based PHP schema generator for all 23 pages and left a prioritised fix list.",
    result:
      "All 12 service pages came back into the index, and crawl waste dropped once the parameter URLs were blocked.",
    tags: ["Crawl budget", "Indexation", "Schema at scale"],
    img: "/dashboard.png",
  },
  {
    id: 3,
    title: "In-house project: LCP on a long-form blog post",
    problem: "/blog/seo-cost/ was taking more than 3.5s to paint on mobile.",
    action:
      "The featured image was oversized. I resized and re-encoded it, then measured again.",
    result:
      "LCP dropped from over 3.5s to 2.3s. FCP sits at 2.1s and is next on the list.",
    tags: ["Core Web Vitals", "Images"],
    img: "/profile.svg",
  },
];

export const seoPillars = [
  {
    id: 1,
    title: "Crawl and indexation",
    description:
      "I start with GSC Crawl Stats and server logs, then clear the junk: parameter URLs, faceted navigation, internal search results, tag and archive pages. From there it's robots.txt, XML sitemaps, canonicals, redirects and orphan pages.",
  },
  {
    id: 2,
    title: "Structured data",
    description:
      "JSON-LD that validates the first time: Product, ItemList, Offer, FAQPage, BreadcrumbList, Service, LocalBusiness, Article, Organization and AggregateRating. I build it at template level so new pages get it automatically, using WPCode, Code Snippets or Rank Math.",
  },
  {
    id: 3,
    title: "Performance and measurement",
    description:
      "LCP, CLS and INP diagnosed with PageSpeed Insights, Lighthouse, DevTools and CrUX. Then GA4, GTM, Search Console and Looker Studio reporting, with baselines that hold up when someone asks where the number came from.",
  },
];

export const seoProcess = [
  {
    id: 1,
    title: "Access and baseline",
    description:
      "I get into GSC, GA4, GTM, the server logs and the CMS, then lock the starting numbers before touching anything.",
  },
  {
    id: 2,
    title: "Crawl and compare",
    description:
      "A full Screaming Frog crawl of the live site, compared against what Google actually has indexed. The gap is where the problems are.",
  },
  {
    id: 3,
    title: "Diagnose to cause",
    description:
      "Logs, Crawl Stats, rendered HTML and Core Web Vitals. I don't stop at 'this page isn't indexed'. I find what is eating the budget.",
  },
  {
    id: 4,
    title: "Prioritise and write it down",
    description:
      "Every item gets the issue, why it matters, the exact fix, the effort and the expected effect. Sorted by traffic risk, not by what's interesting.",
  },
  {
    id: 5,
    title: "Implement, verify, report",
    description:
      "I ship what I can, ticket the rest for your devs, then re-crawl and re-measure so the result is on record.",
  },
];

export const seoTools = [
  { name: "Screaming Frog", category: "Crawl", note: "Full-site crawls" },
  { name: "Search Console", category: "Crawl", note: "Index and crawl data" },
  { name: "Bing Webmaster Tools", category: "Crawl", note: "Index coverage" },
  { name: "Server logs", category: "Crawl", note: "Bot behaviour" },
  { name: "PageSpeed Insights", category: "Performance", note: "Field and lab data" },
  { name: "Lighthouse", category: "Performance", note: "Local audits" },
  { name: "Rich Results Test", category: "Schema", note: "Markup validation" },
  { name: "GA4", category: "Analytics", note: "Traffic and events" },
  { name: "GTM", category: "Analytics", note: "Tag management" },
  { name: "Merchant Center", category: "Analytics", note: "Product feeds" },
  { name: "Looker Studio", category: "Analytics", note: "Client reporting" },
  { name: "Microsoft Clarity", category: "Analytics", note: "Behaviour and heatmaps" },
  { name: "Semrush", category: "Visibility", note: "Rank and competitors" },
  { name: "Ahrefs", category: "Visibility", note: "Backlinks and gaps" },
  { name: "SE Ranking", category: "Visibility", note: "Rank tracking" },
  { name: "WordPress", category: "Platforms", note: "Themes and plugins" },
  { name: "Shopify", category: "Platforms", note: "Theme edits" },
  { name: "Webflow", category: "Platforms", note: "CMS and embeds" },
  { name: "Squarespace", category: "Platforms", note: "Site settings" },
  { name: "BigCommerce", category: "Platforms", note: "Storefront SEO" },
];

export const workExperience = [
  {
    id: 1,
    title: "Technical SEO Executive",
    company: "RankMeTop",
    desc:
      "I look after the technical side of seven live accounts in the US, UK and Australia. That means crawl and index diagnostics, template-level JSON-LD, migration support and Core Web Vitals work.",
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
      "I joined in January 2026 and learned on live sites: crawl diagnostics, schema builds and technical audits across WordPress and Shopify.",
    className: "md:col-span-2",
    period: "Jan 2026 – Aug 2026",
    thumbnail: "/exp2.svg",
    type: "seo",
  },
  {
    id: 3,
    title: "Frontend Engineer Intern",
    desc:
      "Built interactive pieces of a web platform in React and worked with the senior frontend team on release.",
    className: "md:col-span-2",
    period: "2025",
    thumbnail: "/exp3.svg",
    type: "dev",
  },
  {
    id: 4,
    title: "Mobile App Dev - JSM Tech",
    desc:
      "Shipped one React Native codebase to both the App Store and Google Play.",
    className: "md:col-span-2",
    period: "2025",
    thumbnail: "/exp4.svg",
    type: "dev",
  },
  {
    id: 5,
    title: "Freelance App Dev Project",
    desc:
      "Took a client's app from the first sketch through to a store release, on my own.",
    className: "md:col-span-2",
    period: "2024",
    thumbnail: "/exp1.svg",
    type: "dev",
  },
  {
    id: 6,
    title: "Lead Frontend Developer",
    desc:
      "Owned frontend features from design handoff to release, and kept the component library in shape.",
    className: "md:col-span-2",
    period: "2024",
    thumbnail: "/exp2.svg",
    type: "dev",
  },
];

export const testimonials = [
  {
    quote:
      "His audit turned up issues our own devs had missed for months. The crawl budget fix alone brought 12 service pages back into the index.",
    name: "Plumber / HVAC client",
    title: "Service business owner",
  },
  {
    quote:
      "The JSON-LD work on our blog listicles got us Product rich results in Search Console. It validated first time, and the devs had nothing to undo.",
    name: "SaaS website client",
    title: "Marketing team",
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
    a: "Crawl and index status, canonical and redirect health, sitemaps and robots, structured data coverage and Core Web Vitals. Each finding comes with the reason, the fix, the effort and the effect I expect from it.",
  },
  {
    id: 3,
    q: "Can you work with our developer?",
    a: "Yes. That is most of my Shopify and Webflow work. I hand over code and reproduction steps, not opinions.",
  },
  {
    id: 4,
    q: "Do you do content and links?",
    a: "I stay on the technical side, but I'll flag where a technical fix is being asked to solve a content or intent problem.",
  },
  {
    id: 5,
    q: "How do you report?",
    a: "A baseline at the start, a weekly snapshot against it, and a short summary of what changed and what it produced. Every number carries its source and date range.",
  },
];
