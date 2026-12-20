'use client';
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import CallFreeBtn from "../CommenElements/CallFreeBtn";
import LiveClock from "../LiveClock";
import {
  BlurText,
  EDITORIAL_EASE,
  MagneticButton,
  ParallaxFrame,
} from "../Motion";
import { PROJECTS, SITE } from "@/data/portfolio";

const HeroBanner = () => {
  return (
    <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-12 sm:pb-16 lg:pb-20 overflow-hidden">
      {/* Subtle architectural paper-grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] paper-grid opacity-55 [mask-image:linear-gradient(to_bottom,black_20%,transparent_100%)]"
      />

      <div className="container mx-auto relative z-10">
        {/* Top editorial meta line */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-border mb-8 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status opacity-70" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-status" />
            </span>
            <span className="text-shimmer font-medium">{SITE.availability}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] sm:text-xs uppercase tracking-[0.1em] text-ink-muted">
            <span>{SITE.location} · Remote Worldwide</span>
            <LiveClock className="text-ink-2" />
          </div>
        </motion.div>

        {/* Main Hero Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          {/* Left: Bold Editorial Headline with React Bits BlurText */}
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-mono text-xs sm:text-[13px] text-ink-muted mb-4 sm:mb-5"
            >
              {SITE.role} — Crafting interfaces since 2020
            </motion.p>

            <h1 className="font-display text-[clamp(2.5rem,7.2vw,6.15rem)] font-medium tracking-[-0.05em] leading-[0.94] text-foreground">
              <BlurText text="Web designer" delay={0.12} step={0.07} />
              <span className="block">
                <motion.span
                  initial={{ opacity: 0, filter: "blur(8px)", y: 14 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  transition={{ duration: 0.55, delay: 0.28, ease: EDITORIAL_EASE }}
                  className="inline-block"
                >
                  &amp;&nbsp;
                </motion.span>
                <BlurText
                  text="frontend"
                  delay={0.34}
                  className="font-display font-light tracking-[-0.045em] text-accent"
                />
                <motion.span
                  initial={{ opacity: 0, filter: "blur(8px)", y: 14 }}
                  animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                  transition={{ duration: 0.55, delay: 0.42, ease: EDITORIAL_EASE }}
                  className="inline-block"
                >
                  &nbsp;craft.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.48, ease: EDITORIAL_EASE }}
              className="mt-6 sm:mt-8 text-base sm:text-lg lg:text-xl text-ink-2 leading-relaxed max-w-xl"
            >
              As a web developer, I am proficient in a variety of programming languages and frameworks, including HTML, CSS, JavaScript, React, and Next.js.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.58, ease: EDITORIAL_EASE }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <MagneticButton>
                <CallFreeBtn />
              </MagneticButton>
              <MagneticButton strength={0.14}>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border-strong bg-surface text-foreground text-sm sm:text-[15px] font-medium hover:border-foreground transition-colors"
                >
                  <span>View Selected Work</span>
                  <span className="font-mono text-xs text-ink-muted">
                    [{String(PROJECTS.length).padStart(2, "0")}]
                  </span>
                  <ArrowDownRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right: Editorial Portrait Frame with Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.72, delay: 0.2, ease: EDITORIAL_EASE }}
            className="lg:col-span-4"
          >
            <div className="rounded-2xl border border-border bg-surface p-3 sm:p-3.5 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset]">
              <ParallaxFrame
                offset={18}
                className="relative aspect-[4/4.3] w-full rounded-xl bg-surface-muted"
              >
                <Image
                  src="/user-img.png"
                  fill
                  alt={SITE.brand}
                  priority
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <div>
                    <p className="text-xs font-semibold leading-tight">{SITE.brand}</p>
                    <p className="font-mono text-[10px] opacity-80">UI · React · Next.js</p>
                  </div>
                  <Link
                    href="/about"
                    aria-label="Read more about ByMohammadTahir"
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/25 inline-flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </ParallaxFrame>
              <div className="flex items-center justify-between px-1 pt-3 pb-0.5 font-mono text-[11px] text-ink-muted">
                <span>Portfolio ’26</span>
                <a
                  href={SITE.emailHref}
                  className="hover:text-foreground transition-colors truncate ml-3"
                >
                  {SITE.email}
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
