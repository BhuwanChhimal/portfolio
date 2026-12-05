import {
  FiArrowUpRight,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";

const socials = [
  {
    name: "GitHub",
    href: "https://github.com/BhuwanChhimal",
    Icon: FiGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/bhuwan-chhimal-552872261/",
    Icon: FiLinkedin,
  },
];

const Footer = () => {
  return (
    <footer
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-border bg-background"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-72 w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[110px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 py-20 text-center sm:px-10">
        <p className="section-kicker">Contact</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Let&apos;s fix something that ranks.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600">
          An audit, a fix, a migration or a build — tell me what&apos;s broken
          and I&apos;ll tell you how I&apos;d fix it. I usually reply within a
          day.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="mailto:bhuwanchhimal@gmail.com"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-w-[150px] rounded-xl border border-border bg-white px-7 py-3.5 text-sm font-medium text-center text-foreground transition-colors duration-200 hover:border-accent/40 hover:bg-accent/5"
          >
            <FiMail size={16} />
            Email me
          </a>
          <a
            href="https://www.linkedin.com/in/bhuwan-chhimal-552872261/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-w-[150px] rounded-xl border border-border bg-white px-7 py-3.5 text-sm font-medium text-center text-foreground transition-colors duration-200 hover:border-accent/40 hover:bg-accent/5"
          >
            Connect on LinkedIn
            <FiArrowUpRight size={15} />
          </a>
          <a
            href="https://drive.google.com/uc?export=download&id=1aa4aTCEkjFFywWTKf660yIHM7EBeJr-r"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 min-w-[150px] rounded-xl border border-border bg-white px-7 py-3.5 text-sm font-medium text-center text-foreground transition-colors duration-200 hover:border-accent/40 hover:bg-accent/5"
          >
            <FiFileText size={16} />
            Download my resume (PDF)
          </a>
        </div>
      </div>

      <div className="relative border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-10">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Bhuwan Chhimal · Technical SEO ·{" "}
            <a
              href="/sitemap.xml"
              className="transition-colors hover:text-accent"
            >
              Sitemap
            </a>
          </p>

          <div className="flex items-center gap-2">
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground transition-colors duration-200 hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
