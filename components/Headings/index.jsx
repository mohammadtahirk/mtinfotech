'use client';
import { cn } from "@/lib/utils";

export default function Headings({
  index,
  title,
  subTitle,
  titleClassName,
  subTitleClassName,
  innerTitle,
  align = "left",
  as = "h2",
}) {
  const Tag = as;
  const centered = align === "center";

  return (
    <div className={cn("w-full", centered ? "text-center" : "text-left")}>
      <div
        className={cn(
          "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted",
          subTitleClassName
        )}
      >
        {index && (
          <>
            <span className="text-accent font-medium">{index}</span>
            <span className="w-5 h-px bg-border-strong inline-block" aria-hidden="true" />
          </>
        )}
        <span>{subTitle}</span>
      </div>
      {title && (
        <Tag
          className={cn(
            "mt-3 font-display text-foreground text-3xl sm:text-4xl lg:text-[46px] xl:text-[54px] font-medium tracking-[-0.045em] leading-[0.98]",
            titleClassName
          )}
        >
          {title}{" "}
          {innerTitle && (
            <span className="font-display font-light text-ink-muted tracking-[-0.04em]">
              {innerTitle}
            </span>
          )}
        </Tag>
      )}
    </div>
  );
}
