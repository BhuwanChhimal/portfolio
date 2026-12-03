"use client";

import { FaLocationArrow } from "react-icons/fa6";

import { projects } from "@/data";

const RecentProjects = () => {
  return (
    <section id="work" className="py-24 border-y border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-16">
          <h2 className="section-title">Selected work</h2>
          <p className="section-subtitle">
            A small selection of web applications I&apos;ve built using the MERN
            stack and Next.js.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((item) => (
            <div
              key={item.id}
              className="card-base flex flex-col h-full"
            >
              <div className="relative h-48 rounded-lg overflow-hidden mb-6 bg-secondary">
                <img
                  src={item.img}
                  alt={item.title}
                  className="object-cover object-center h-full w-full opacity-80 hover:opacity-100 transition-opacity duration-300"
                />
              </div>

              <h3 className="font-semibold text-base mb-3 text-foreground leading-tight line-clamp-1">
                {item.title}
              </h3>

              <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                {item.des}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {item.iconLists.map((icon, index) => (
                    <div
                      key={index}
                      className="rounded-full border border-border bg-background p-1.5 flex shrink-0"
                      style={{
                        transform: `translateX(-${index * 8}px)`,
                      }}
                    >
                      <img src={icon} alt="tech" className="w-5 h-5 p-0.5" />
                    </div>
                  ))}
                </div>

                <a
                  target="_blank"
                  href={item.link}
                  className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground hover:bg-secondary transition-all duration-200"
                >
                  Link
                  <FaLocationArrow className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentProjects;
