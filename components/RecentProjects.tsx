"use client";

import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";

import { projects } from "@/data";

const RecentProjects = () => {
  return (
    <section
      id="work"
      className="scroll-mt-24 border-y border-border bg-background py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-14 text-center">
          <p className="section-kicker">Development</p>
          <h2 className="section-title mt-2">I can build it, too</h2>
          <p className="section-subtitle">
            Websites and apps shipped end to end. It&apos;s why my tickets for
            developers come with working code — and why &ldquo;that&apos;s a
            dev problem&rdquo; isn&apos;t in my vocabulary.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((item) => (
            <div
              key={item.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:border-accent/30 hover:shadow-[0_18px_50px_-30px_rgba(79,70,229,0.45)]"
            >
              <div className="relative h-44 overflow-hidden bg-secondary">
                <Image
                  src={item.img}
                  alt={item.title}
                  width={1000}
                  height={650}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-semibold leading-tight text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {item.des}
                </p>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <div className="flex -space-x-2">
                    {item.iconLists.map((icon, index) => (
                      <span
                        key={index}
                        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-background"
                      >
                        <img
                          src={icon}
                          alt=""
                          aria-hidden
                          width={16}
                          height={16}
                          loading="lazy"
                          decoding="async"
                          className="h-4 w-4"
                        />
                      </span>
                    ))}
                  </div>

                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={item.link}
                    className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-accent/80"
                  >
                    View project
                    <FiArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentProjects;
