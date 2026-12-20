'use client';
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { motion } from "framer-motion";
import CallFreeBtn from "../CommenElements/CallFreeBtn";
import LiveClock from "../LiveClock";
import { BlurText, EDITORIAL_EASE, MagneticButton } from "../Motion";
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
            <span className="text-shimmer font-medium">{SITE.availabilityShort}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[11px] sm:text-xs uppercase tracking-[0.1em] text-ink-muted">
            <span>{SITE.location}</span>
            <LiveClock className="text-ink-2" />
          </div>
        </motion.div>

        {/* Main Hero Grid — side-by-side from tablet (md) upward */}
        <div className="grid md:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Bold Editorial Headline with React Bits BlurText */}
          <div className="md:col-span-7 lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
              className="font-mono text-xs sm:text-[13px] text-ink-muted mb-4 sm:mb-5"
            >
              {SITE.name} · {SITE.role}
            </motion.p>

            <h1 className="font-display text-[clamp(2.45rem,6.6vw,6rem)] font-medium tracking-[-0.05em] leading-[0.95] text-foreground">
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
              className="mt-6 sm:mt-7 text-base sm:text-lg lg:text-xl text-ink-2 leading-relaxed max-w-xl"
            >
              Front-End Developer with 4 years of experience building responsive websites, e-commerce experiences and interactive interfaces — translating Figma into clean React, Next.js, Webflow &amp; Shopify builds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.58, ease: EDITORIAL_EASE }}
              className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <MagneticButton>
                <CallFreeBtn />
              </MagneticButton>
              <MagneticButton strength={0.14}>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border-strong bg-surface text-foreground text-sm sm:text-[15px] font-medium hover:border-foreground transition-colors"
                >
                  <span>View Work</span>
                  <span className="font-mono text-xs text-ink-muted">
                    [{String(PROJECTS.length).padStart(2, "0")}]
                  </span>
                  <ArrowDownRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
              <a
                href={SITE.resumeHref}
                download={SITE.resumeFilename}
                className="editorial-link font-mono text-xs uppercase tracking-[0.12em] text-ink-2 hover:text-foreground px-2 py-2"
              >
                <span>Download résumé</span>
                <Download className="w-3.5 h-3.5" />
              </a>
            </motion.div>
          </div>

          {/* Right: Properly proportioned circular portrait card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EDITORIAL_EASE }}
            className="md:col-span-5 lg:col-span-4 w-full max-w-[300px] sm:max-w-[320px] md:max-w-[330px] lg:max-w-[360px] mx-auto md:ml-auto md:mr-0"
          >
            <div className="rounded-3xl border border-border bg-surface p-5 sm:p-6 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset]">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted mb-5">
                <span>Portfolio ’26</span>
                <span className="inline-flex items-center gap-1.5 text-foreground">
                  <span className="w-1.5 h-1.5 rounded-full bg-status" />
                  Live
                </span>
              </div>

              {/* Clean circular crop matching user-img.png's studio vignette */}
              <div className="relative mx-auto w-[190px] sm:w-[220px] md:w-[205px] lg:w-[240px] aspect-square rounded-full overflow-hidden ring-1 ring-border bg-black">
                <Image
                  src="/user-img.png"
                  fill
                  alt={SITE.brand}
                  priority
                  sizes="(max-width: 768px) 220px, 240px"
                  className="object-cover object-center"
                />
              </div>

              <div className="mt-5 text-center">
                <p className="font-display text-lg font-medium tracking-[-0.02em] text-foreground">
                  {SITE.brand}
                </p>
                <p className="font-mono text-[11px] text-ink-muted mt-0.5">
                  UI · React · Next.js
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-border flex items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
                <a
                  href={SITE.emailHref}
                  className="hover:text-foreground transition-colors truncate"
                >
                  {SITE.email}
                </a>
                <Link
                  href="/about"
                  aria-label="Read more about ByMohammadTahir"
                  className="w-7 h-7 rounded-full border border-border bg-background text-foreground inline-flex items-center justify-center flex-shrink-0 hover:bg-foreground hover:text-background hover:border-foreground transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
