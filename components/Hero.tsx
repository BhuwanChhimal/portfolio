"use client";

import React, { useState } from "react";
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
    <section id="hero" className="pt-24 pb-32 relative overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 bg-secondary/50 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 text-center">
        <span className="inline-block mb-6 px-4 py-1.5 rounded-full border border-border bg-background text-xs font-medium text-muted-foreground uppercase tracking-wider">
          Technical SEO · Web Development
        </span>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-foreground tracking-tight leading-[1.1] mb-6">
          I fix the crawl, index, and schema problems{" "}
          <span className="text-primary block">that stop good content from ranking.</span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          I&apos;m Bhuwan, a Technical SEO Executive &amp; Full Stack Developer
          from Nepal. I build modern web applications and optimize the technical
          plumbing of search — crawl budget, indexation, structured data, and Core
          Web Vitals.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#work"
            className="group relative inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-border bg-background px-8 py-3.5 text-sm font-medium text-foreground hover:bg-secondary transition-all duration-200"
          >
            <FaLocationArrow className="mr-2.5 group-hover:translate-x-0.5 transition-transform" size={16} />
            See my work
          </a>
          <a
            href={resumeUrl}
            download
            onClick={handleResumeDownload}
            className="group relative inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-border bg-background px-8 py-3.5 text-sm font-medium text-foreground hover:bg-secondary transition-all duration-200"
          >
            {downloaded ? (
              <FaCheck size={16} className="mr-2.5" />
            ) : isDownloading ? (
              <BiLoaderAlt size={16} className="mr-2.5 animate-spin" />
            ) : (
              <RxDownload size={16} className="mr-2.5" />
            )}
            {downloaded
              ? "Downloaded"
              : isDownloading
                ? "Downloading..."
                : "My Resume"}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
