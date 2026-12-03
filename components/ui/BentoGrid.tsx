'use client'
import { cn } from "@/utils/cn";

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
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 gap-4 lg:gap-6 mx-auto",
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
        "relative overflow-hidden rounded-xl border border-border bg-card hover:shadow-sm transition-all duration-200 flex flex-col justify-between",
        className
      )}
    >
      <div className="h-full flex flex-col p-8">
        {img && (
          <div className="mb-6 h-40 rounded-lg overflow-hidden bg-secondary">
            <img
              src={img}
              alt={String(title)}
              className={cn("object-cover object-center h-full w-full", imgClassName)}
            />
          </div>
        )}
        {spareImg && (
          <div className="absolute right-0 bottom-0 w-48 h-32 opacity-20">
            <img
              src={spareImg}
              alt="decorative"
              className="object-cover object-center w-full h-full"
            />
          </div>
        )}
        <div className={cn("relative z-10", titleClassName)}>
          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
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
