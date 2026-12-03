"use client";
import { cn } from "@/utils/cn";
import Image from "next/image";
import {
  FiUser,
  FiCode,
  FiSearch,
  FiTrendingUp,
  FiMail,
  FiArrowUpRight,
} from "react-icons/fi";

const iconMap = {
  user: FiUser,
  code: FiCode,
  search: FiSearch,
  chart: FiTrendingUp,
  mail: FiMail,
} as const;

export type BentoIcon = keyof typeof iconMap;

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  img,
  imgClassName,
  titleClassName,
  id,
  icon,
  href,
  accent,
  tags,
  stats,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: string;
  id?: number;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
  href?: string;
  accent?: boolean;
  tags?: string[];
  stats?: { value: string; label: string }[];
}) => {
  const Icon = icon ? iconMap[icon as BentoIcon] : null;

  const classes = cn(
    "group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-200 md:p-7",
    accent
      ? "border-accent bg-accent text-accent-foreground hover:bg-accent/90"
      : "border-border bg-card hover:border-accent/30 hover:shadow-[0_18px_50px_-30px_rgba(79,70,229,0.45)]",
    className
  );

  const body = (
    <>
      {accent && (
        <FiMail
          aria-hidden
          className="pointer-events-none absolute -bottom-6 -right-4 z-0 h-36 w-36 text-white/10"
        />
      )}

      {img && (
        <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-xl border border-border/60 bg-secondary/50">
          <Image
            src={img}
            alt={String(title)}
            fill
            className={cn("object-cover object-center", imgClassName)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={id === 4}
          />
        </div>
      )}

      <div className="relative z-10 flex flex-1 flex-col">
        {Icon && (
          <span
            className={cn(
              "mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl",
              accent ? "bg-white/15 text-white" : "bg-accent/10 text-accent"
            )}
          >
            <Icon size={18} />
          </span>
        )}

        <div className={cn("flex flex-col gap-2", titleClassName)}>
          <h3
            className={cn(
              "text-lg font-semibold leading-snug",
              accent ? "text-white" : "text-foreground"
            )}
          >
            {title}
          </h3>
          {description && (
            <p
              className={cn(
                "text-sm leading-relaxed",
                accent ? "text-white/80" : "text-muted-foreground"
              )}
            >
              {description}
            </p>
          )}
        </div>

        {tags && tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {stats && stats.length > 0 && (
          <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-border/70 bg-secondary/40 px-3 py-2.5"
              >
                <p className="text-xl font-semibold leading-none text-foreground">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {href && (
          <span
            className={cn(
              "mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium",
              accent ? "text-white" : "text-accent"
            )}
          >
            Get in touch
            <FiArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {body}
      </a>
    );
  }

  return <div className={classes}>{body}</div>;
};
