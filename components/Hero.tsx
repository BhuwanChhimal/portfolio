"use client";

import React, { useState } from "react";
import { FaCheck } from "react-icons/fa";
import { BiLoaderAlt } from "react-icons/bi";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";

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
    <section
      id="hero"
      className="relative scroll-mt-24 overflow-hidden pb-24 pt-36"
    >
      {/* Soft colour wash + grid, kept subtle so the text stays the focus */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-280px] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute right-[-90px] top-[110px] h-64 w-64 rounded-full bg-sky-200/40 blur-[90px]" />
        <div className="absolute left-[-90px] top-[250px] h-64 w-64 rounded-full bg-violet-200/40 blur-[90px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.05)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_20%,#000_60%,transparent_100%)]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-10">
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Available for freelance &amp; contract work
        </div>

        <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-foreground md:text-6xl">
          I fix what stops good pages from getting{" "}
          <span className="text-accent">crawled, indexed and ranked.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          I&apos;m Bhuwan, a technical SEO and web developer from Nepal. I fix
          crawl budget, indexation, structured data and Core Web Vitals. I build
          on WordPress, Shopify, Webflow, Squarespace and BigCommerce, or
          Next.js when the site needs something custom.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#work"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-medium text-accent-foreground shadow-sm transition-all duration-200 hover:bg-accent/90 hover:shadow-md sm:w-auto"
          >
            See my work
            <FiArrowDownRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
          </a>
          <a
            href={resumeUrl}
            download
            onClick={handleResumeDownload}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-7 py-3.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-accent/40 hover:bg-accent/5 sm:w-auto"
          >
            {downloaded ? (
              <FaCheck size={15} />
            ) : isDownloading ? (
              <BiLoaderAlt size={16} className="animate-spin" />
            ) : (
              <FiDownload size={16} />
            )}
            {downloaded
              ? "Downloaded"
              : isDownloading
                ? "Downloading..."
                : "My Resume"}
          </a>
        </div>

        <div className="mx-auto mt-14 flex max-w-2xl flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-muted-foreground">
          <span>
            <strong className="font-semibold text-foreground">22</strong>{" "}
            projects shipped
          </span>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <span>
            <strong className="font-semibold text-foreground">7</strong> active
            accounts
          </span>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <span>
            <strong className="font-semibold text-foreground">4</strong>{" "}
            countries
          </span>
          <span className="hidden h-4 w-px bg-border sm:block" />
          <span>
            <strong className="font-semibold text-foreground">3</strong>{" "}
            platforms
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
