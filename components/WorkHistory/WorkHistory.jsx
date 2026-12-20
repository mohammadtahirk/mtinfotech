'use client';
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Headings from "../Headings";
import Tabs from "./Tabs";
import { FadeUp, NumberTicker, ParallaxFrame, SpotlightCard } from "../Motion";
import { STATS } from "@/data/portfolio";

const primaryStack = [
  {
    name: "Next.js / React",
    tag: "Frontend",
    icon: (
      <svg viewBox="0 0 129.9 81" xmlns="http://www.w3.org/2000/svg" className="w-10 h-7">
        <path fill="#146EF5" fillRule="evenodd" clipRule="evenodd" d="M129.9 0 88.4 81H49.5l17.3-33.6h-.8C51.8 66 30.4 78.2 0 81V47.9s19.5-1.1 30.9-13.2H0V0h34.7v28.6l.8 0L49.7 0h26.3v28.4l.8 0L91.4 0h38.5z" />
      </svg>
    ),
  },
  {
    name: "Figma UI/UX",
    tag: "Design",
    icon: (
      <svg viewBox="0 0 288 432" xmlns="http://www.w3.org/2000/svg" className="w-6 h-9">
        <path d="M144 216C144 176.641 175.907 144.733 215.267 144.733C254.626 144.733 286.534 176.641 286.534 216C286.534 255.36 254.626 287.267 215.267 287.267C175.907 287.267 144 255.36 144 216Z" fill="#1ABCFE" />
        <path d="M1.46603 358.534C1.46603 319.175 33.3733 287.267 72.733 287.267H144V358.534C144 397.894 112.093 429.801 72.733 429.801C33.3733 429.801 1.46603 397.894 1.46603 358.534Z" fill="#0ACF83" />
        <path d="M144 2.19946V144.733H215.267C254.627 144.733 286.534 112.826 286.534 73.4664C286.534 34.1068 254.627 2.19946 215.267 2.19946H144Z" fill="#FF7262" />
        <path d="M1.46603 73.4664C1.46603 112.826 33.3733 144.733 72.733 144.733H144V2.19941H72.733C33.3733 2.19941 1.46603 34.1067 1.46603 73.4664Z" fill="#F24E1E" />
        <path d="M1.46603 216C1.46603 255.36 33.3733 287.267 72.733 287.267H144V144.733H72.733C33.3733 144.733 1.46603 176.641 1.46603 216Z" fill="#A259FF" />
      </svg>
    ),
  },
  {
    name: "Modern CSS",
    tag: "Responsive",
    icon: (
      <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
        <path d="M462.1 27H49.9c-12.676 0-22.898 10.223-22.898 22.899V462.1c0 12.677 10.223 22.899 22.898 22.899H462.1c12.677 0 22.898-10.223 22.898-22.899V49.9c0-12.676-10.222-22.899-22.898-22.899" fill="#D63362" />
        <rect x="238.553" y="151.314" width="119.27" height="43.552" fill="#fff" />
        <rect x="238.553" y="227.647" width="119.27" height="43.551" fill="#fff" />
        <rect x="238.553" y="303.981" width="119.27" height="43.551" fill="#fff" />
        <rect x="162.219" y="151.314" width="43.619" height="196.286" fill="#fff" />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    tag: "ES6+",
    icon: (
      <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" role="img" aria-label="JavaScript logo">
        <rect width="128" height="128" rx="16" ry="16" fill="#F7DF1E" />
        <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="700" fontSize="62" fill="#000">
          JS
        </text>
      </svg>
    ),
  },
];

const WorkHistory = () => {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 border-t border-border">
      <div className="container mx-auto">
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <Headings
            index="04"
            subTitle="Work History · 2020 — Now"
            title="Crafting web excellence"
            innerTitle="since 2020."
          />
          <Link
            href="/skills"
            className="editorial-link font-mono text-xs uppercase tracking-[0.12em] text-foreground w-fit"
          >
            <span>Explore full tech stack</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </FadeUp>

        {/* Ruled Editorial Scorecard with Magic UI NumberTicker */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-border mb-10 sm:mb-14">
          {STATS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-6 sm:py-8 px-4 sm:px-6 ${idx < 2 ? "border-b border-border lg:border-b-0" : ""
                } ${idx % 2 === 1 ? "border-l border-border" : ""
                } ${idx > 0 ? "lg:border-l lg:border-border" : ""
                }`}
            >
              <p className="font-display font-medium text-4xl sm:text-5xl lg:text-[56px] leading-none text-foreground tracking-[-0.045em]">
                <NumberTicker value={item.value} />
              </p>
              <p className="mt-3 text-sm font-medium text-foreground">{item.label}</p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                {item.note}
              </p>
            </div>
          ))}
        </div>

        {/* Two-Column Story Tabs + Visual */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <FadeUp className="lg:col-span-7 flex flex-col gap-5 justify-between">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:p-10 flex-1">
              <Tabs />
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-3">
                Primary Tech Stack
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {primaryStack.map((item) => (
                  <SpotlightCard
                    key={item.name}
                    className="rounded-xl border border-border bg-surface transition-all duration-200 hover:border-border-strong hover:-translate-y-0.5"
                  >
                    <div
                      title={item.name}
                      className="p-4 flex flex-col items-center justify-center gap-2 text-center h-full"
                    >
                      <div className="h-10 flex items-center justify-center">{item.icon}</div>
                      <div>
                        <p className="text-xs font-semibold text-foreground leading-tight">{item.name}</p>
                        <p className="font-mono text-[10px] text-ink-muted mt-0.5">{item.tag}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.12} className="lg:col-span-5 rounded-2xl border border-border bg-surface p-3 flex flex-col">
            <ParallaxFrame
              offset={18}
              className="relative flex-1 min-h-[280px] sm:min-h-[360px] rounded-xl bg-surface-muted"
            >
              <Image
                src="/history-work.jpg"
                alt="ByMohammadTahir workspace preview"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
            </ParallaxFrame>
            <div className="flex items-center justify-between pt-3 px-1 font-mono text-[11px] text-ink-muted">
              <span>Experience &amp; Craft</span>
              <Link href="/about" className="text-foreground hover:text-accent transition-colors">
                Full timeline →
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

export default WorkHistory;
