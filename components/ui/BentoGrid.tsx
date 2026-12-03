'use client'
import { cn } from "@/utils/cn";
import Image from "next/image";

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
        "grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-6 lg:gap-8 max-w-6xl mx-auto",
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
  spareImg,
  id,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  id?: number;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card hover:shadow-md transition-all duration-300 flex flex-col h-full",
        className
      )}
    >
      <div className="p-8 flex flex-col h-full justify-between">
        {img && (
          <div className="mb-6 aspect-[4/3] rounded-lg overflow-hidden bg-secondary/50 border border-border/50">
            <Image
              src={img}
              alt={String(title)}
              fill
              className={cn("object-cover object-center", imgClassName)}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={id === 1 || id === 4}
            />
          </div>
        )}
        <div className={cn("relative z-10 flex flex-col gap-4", titleClassName)}>
          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
          <h3 className="font-semibold text-lg text-foreground leading-tight">
            {title}
          </h3>
        </div>
      </div>
    </div>
  );
};
