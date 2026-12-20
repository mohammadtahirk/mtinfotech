'use client';
import Image from "next/image";
import { SOCIAL_TICKER, TECH_TICKER } from "@/data/portfolio";

function TickerItem({ item, monoInvert = false }) {
  const inner = (
    <span className="group inline-flex items-center gap-3 px-5 py-3 rounded-full border border-border bg-surface text-foreground text-sm font-medium whitespace-nowrap transition-colors hover:border-border-strong">
      <span className="w-5 h-5 flex-shrink-0 inline-flex items-center justify-center">
        <Image
          src={item.icon}
          width={20}
          height={20}
          alt={item.label}
          className={`w-5 h-5 object-contain transition-opacity duration-200 ${
            monoInvert
              ? "social-ticker-icon opacity-80 group-hover:opacity-100"
              : "opacity-90 group-hover:opacity-100"
          }`}
        />
      </span>
      <span>{item.label}</span>
    </span>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-shrink-0"
      >
        {inner}
      </a>
    );
  }
  return <span className="flex-shrink-0">{inner}</span>;
}

export default function Social() {
  const techLoop = [...TECH_TICKER, ...TECH_TICKER, ...TECH_TICKER, ...TECH_TICKER];
  const socialLoop = [...SOCIAL_TICKER, ...SOCIAL_TICKER, ...SOCIAL_TICKER, ...SOCIAL_TICKER];

  return (
    <section
      aria-label="Technologies and social links"
      className="py-6 sm:py-8 border-y border-border bg-surface/40 overflow-hidden"
    >
      <div className="space-y-3 ticker-mask">
        <div className="flex overflow-hidden">
          <div className="flex gap-3 pr-3 animate-marquee ticker-track w-max">
            {techLoop.map((item, idx) => (
              <TickerItem key={`tech-${idx}`} item={item} />
            ))}
          </div>
        </div>
        <div className="flex overflow-hidden">
          <div className="flex gap-3 pr-3 animate-marquee-reverse ticker-track w-max">
            {socialLoop.map((item, idx) => (
              <TickerItem key={`social-${idx}`} item={item} monoInvert />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
