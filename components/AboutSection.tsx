import { experience } from "@/data";

const AboutSection = () => {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-y border-border bg-secondary/40 py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-14 text-center">
          <p className="section-kicker">About</p>
          <h2 className="section-title mt-2">Who you&apos;re working with</h2>
          <p className="section-subtitle">
            A named technical owner, not a badge on an agency org chart.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {/* Bio */}
          <div className="flex flex-col justify-center rounded-2xl border border-border bg-card p-7 md:p-8">
            <p className="text-base leading-relaxed text-muted-foreground">
              I started at RankMeTop as an intern in January 2026 and became a
              Technical SEO Executive in August. Since then I&apos;ve been the
              named technical owner on 22 projects, seven of them live right
              now.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Day to day I look for the things that quietly cap a site:
              parameter URLs eating crawl budget, near-duplicate location pages
              competing with the real service pages, schema on four pages out
              of twenty-three. I diagnose with Screaming Frog, Search Console,
              server logs, GA4 and Clarity, then write a prioritised fix list
              someone can actually action.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              My CSIT background is why I&apos;m comfortable reading PHP, Liquid
              and the markup itself — and why I implement directly where I can,
              through WPCode, Code Snippets, Rank Math and Shopify theme files.
            </p>
          </div>

          {/* Experience timeline */}
          <div className="flex flex-col gap-3">
            {experience.map((role) => (
              <div
                key={role.id}
                className="flex-1 rounded-2xl border border-border bg-card p-6 transition-all duration-200 hover:border-accent/30"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {role.title}
                    <span className="font-normal text-muted-foreground">
                      {" "}
                      · {role.company}
                    </span>
                  </h3>
                  <span className="text-xs font-medium text-accent">
                    {role.period}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {role.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
