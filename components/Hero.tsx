"use client";

import React, { useState } from "react";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import MagicButton from "./ui/MagicButton";
import { FaLocationArrow } from "react-icons/fa6";
import { RxDownload } from "react-icons/rx";
import { FaCheck } from "react-icons/fa";
import { BiLoaderAlt } from "react-icons/bi";

const Hero = () => {
  const resumeUrl =
    "https://drive.google.com/uc?export=download&id=1aa4aTCEkjFFywWTKf660yIHM7EBeJr-r";
  const [downloaded, setDownloaded] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleResumeDownload = () => {
    setIsDownloading(true);

    setTimeout(() => {
      setIsDownloading(false);
      setDownloaded(true);

      setTimeout(() => setDownloaded(false), 6000);
    }, 3500);
  };
  return (
    <section id="hero" className="pb-24 pt-36 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-background/80 backdrop-blur-sm" />
      <div className="relative z-10 flex justify-center my-20">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center text-center">
          <h2 className="uppercase tracking-widest text-xs font-medium text-primary/70 max-w-[60ch] mx-auto">
            Web Development · Technical SEO
          </h2>
          <h1 className="mt-6 text-center md:text-5xl text-[40px] lg:text-7xl font-semibold text-foreground tracking-tight leading-tight">
            <span className="block text-primary">I fix the crawl, index and schema</span>
            <span className="block">problems that stop good content from ranking.</span>
          </h1>
          <p className="mt-6 text-center md:tracking-wider text-sm md:text-lg lg:text-xl text-muted-foreground max-w-[60ch] mx-auto leading-relaxed">
            I&apos;m Bhuwan, a Technical SEO Executive &amp; Full Stack Developer from Nepal.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#work" className="group relative inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-border bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-secondary transition-colors">
              <FaLocationArrow className="mr-2" size={16} /> See my work
            </a>
            <a
              href={resumeUrl}
              download
              onClick={handleResumeDownload}
              className="group relative inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-border bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
            >
              {downloaded ? (
                <FaCheck size={16} className="mr-2" />
              ) : isDownloading ? (
                <BiLoaderAlt size={16} className="mr-2 animate-spin" />
              ) : (
                <RxDownload size={16} className="mr-2" />
              )}
              {downloaded
                ? "Downloaded"
                : isDownloading
                  ? "Downloading..."
                  : "My Resume"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
