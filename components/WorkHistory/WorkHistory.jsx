'use client';
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Headings from "../Headings";
import Tabs from "./Tabs";
import { FadeUp, NumberTicker, ParallaxFrame, SpotlightCard } from "../Motion";
import { STATS } from "@/data/portfolio";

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
            href="/about"
            className="editorial-link font-mono text-xs uppercase tracking-[0.12em] text-foreground w-fit"
          >
            <span>Read full profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </FadeUp>

        {/* Ruled Editorial Scorecard with Magic UI NumberTicker */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-border mb-10 sm:mb-14">
          {STATS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-6 sm:py-8 px-4 sm:px-6 ${
                idx < 2 ? "border-b border-border lg:border-b-0" : ""
              } ${
                idx % 2 === 1 ? "border-l border-border" : ""
              } ${
                idx > 0 ? "lg:border-l lg:border-border" : ""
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

        {/* Dynamic Bento: Interactive Career Timeline + Editorial Visual Stack */}
        <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
          <FadeUp className="lg:col-span-7">
            <SpotlightCard
              spotlightColor="rgba(224, 79, 31, 0.08)"
              className="h-full rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:p-9"
            >
              <Tabs />
            </SpotlightCard>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-5 flex flex-col gap-4">
            {/* Framed Workspace Image with Overlay Caption */}
            <div className="group relative flex-1 min-h-[260px] sm:min-h-[300px] rounded-2xl border border-border bg-surface p-3 flex flex-col">
              <ParallaxFrame
                offset={16}
                className="relative flex-1 min-h-[236px] rounded-xl bg-surface-muted"
              >
                <Image
                  src="/history-work.jpg"
                  alt="ByMohammadTahir design & development workspace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-3 text-white">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/75">
                      Surat, India · Remote
                    </p>
                    <p className="text-sm font-medium leading-tight mt-0.5">
                      Design × Frontend Studio
                    </p>
                  </div>
                  <Link
                    href="/about"
                    aria-label="View full timeline"
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/25 inline-flex items-center justify-center flex-shrink-0 hover:bg-white hover:text-black transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </ParallaxFrame>
            </div>

            {/* Dual Mini Bento Strip */}
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-2xl border border-border bg-foreground text-background p-4 sm:p-5 flex flex-col justify-between min-h-[108px] sm:min-h-[112px]">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-65">
                  Focus
                </span>
                <div>
                  <p className="font-display text-lg sm:text-xl font-medium tracking-[-0.02em] leading-tight">
                    Pixel-Perfect
                  </p>
                  <p className="font-mono text-[10px] opacity-70 mt-1">
                    UI · Responsive · Fast
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="group rounded-2xl border border-accent bg-accent-soft p-4 sm:p-5 flex flex-col justify-between min-h-[108px] sm:min-h-[112px] transition-colors hover:bg-surface"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-accent font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-status" />
                    Available
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div>
                  <p className="font-display text-lg sm:text-xl font-medium tracking-[-0.02em] leading-tight text-foreground">
                    Let&apos;s work
                  </p>
                  <p className="font-mono text-[10px] text-ink-2 mt-1">
                    Book a quick call
                  </p>
                </div>
              </Link>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

export default WorkHistory;
