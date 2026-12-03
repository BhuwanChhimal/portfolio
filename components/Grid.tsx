import React from "react";
import { BentoGrid, BentoGridItem } from "./ui/BentoGrid";
import { gridItems } from "@/data";

const Grid = () => {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-y border-border bg-background py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-14 text-center">
          <p className="section-kicker">About</p>
          <h2 className="section-title mt-2">Developer and SEO, in one pair of hands</h2>
          <p className="section-subtitle">
            I build the site and fix the search problems behind it. Most
            projects end up needing both.
          </p>
        </div>

        <BentoGrid>
          {gridItems.map(
            ({
              id,
              title,
              description,
              className,
              img,
              imgClassName,
              titleClassName,
              icon,
              href,
              accent,
              tags,
              stats,
            }) => (
              <BentoGridItem
                id={id}
                key={id}
                title={title}
                description={description}
                className={className}
                img={img}
                imgClassName={imgClassName}
                titleClassName={titleClassName}
                icon={icon}
                href={href}
                accent={accent}
                tags={tags}
                stats={stats}
              />
            )
          )}
        </BentoGrid>
      </div>
    </section>
  );
};

export default Grid;
