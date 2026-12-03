"use client";

import { FaLocationArrow } from "react-icons/fa6";

import { projects } from "@/data";
import { PinContainer } from "./ui/3d-pin";

const RecentProjects = () => {
  return (
    <section id="work" className="py-24 border-y border-border">
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="text-center mb-16">
          <h2 className="heading">
            Recent <span className="text-primary">work</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A small selection of projects I&apos;ve built.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center p-4 gap-x-24 gap-y-8 mt-10">
          {projects.map((item) => (
            <div
              className="sm:h-[41rem] lg:min-h-[32.5rem] h-[32rem] flex items-center justify-center sm:w-[570px] w-[80vw]"
              key={item.id}
            >
              <PinContainer>
                <div className="relative flex items-center justify-center sm:w-[570px] sm:h-[40vh] h-[30vh] w-[80vw] overflow-hidden mb-10">
                  <div className="relative w-full h-full overflow-hidden lg:rounded-2xl bg-secondary/50">
                    <img src="/bg.png" alt="bgimg" className="opacity-20" />
                  </div>
                  <img
                    src={item.img}
                    alt={item.title}
                    className="z-10 absolute bottom-0 opacity-80 hover:opacity-100 transition-opacity"
                  />
                </div>

                <h3 className="font-semibold lg:text-xl md:text-lg text-base line-clamp-1 text-foreground">
                  {item.title}
                </h3>

                <p
                  className="text-sm line-clamp-2 text-muted-foreground mt-3"
                  style={{
                    margin: "1vh 0",
                  }}
                >
                  {item.des}
                </p>

                <div className="flex items-center justify-between mt-6 mb-3">
                  <div className="flex items-center">
                    {item.iconLists.map((icon, index) => (
                      <div
                        key={index}
                        className="border border-border rounded-full bg-card lg:w-10 lg:h-10 w-8 h-8 flex justify-center items-center text-foreground"
                        style={{
                          transform: `translateX(-${5 * index + 2}px)`,
                        }}
                      >
                        <img src={icon} alt="icon" className="p-2" />
                      </div>
                    ))}
                  </div>

                  <a
                    target="_blank"
                    href={item.link}
                    className="flex justify-center items-center hover:scale-105 border-2 rounded-full p-2 border-border transition-transform"
                  >
                    <span className="text-sm text-foreground hover:text-primary transition-colors">
                      Link
                    </span>
                    <FaLocationArrow className="ms-3 size={16}" />
                  </a>
                </div>
              </PinContainer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentProjects;
