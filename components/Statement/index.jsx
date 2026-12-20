'use client';
import Image from "next/image";
import Link from "next/link";
import { FadeUp, SplitReveal } from "../Motion";
import HalftoneWordmark from "../HalftoneWordmark";
import { SITE } from "@/data/portfolio";

export default function Statement() {
  return (
    <section className="py-14 sm:py-16 lg:py-20 border-b border-border bg-surface">
      <div className="container mx-auto">
        {/* Top Manifesto Headline */}
        <div className="max-w-5xl">
          <FadeUp y={12}>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted block mb-5">
              Philosophy
            </span>
          </FadeUp>
          <p className="font-display text-2xl sm:text-4xl lg:text-[42px] xl:text-[48px] font-medium tracking-[-0.04em] leading-[1.16] text-foreground">
            <SplitReveal delay={0.04}>
              Great websites don&apos;t need louder effects.
            </SplitReveal>
            <SplitReveal delay={0.14}>
              They need{" "}
              <span className="font-display font-light text-accent">
                sharper structure,
              </span>
            </SplitReveal>
            <SplitReveal delay={0.24}>
              responsive precision, and code that feels effortless on every screen.
            </SplitReveal>
          </p>
        </div>

        {/* Bottom Signature Row: Interactive Halftone Wordmark + Mini Portrait + Real Signature */}
        <div className="mt-10 sm:mt-14 lg:mt-16 pt-8 sm:pt-10 border-t border-border grid lg:grid-cols-12 gap-8 lg:gap-8 items-end">
          {/* Left: Interactive Halftone Dot Wordmark */}
          <FadeUp className="lg:col-span-8 xl:col-span-9 min-w-0">
            <HalftoneWordmark text="mohammad tahir" />
          </FadeUp>

          {/* Right: Avatar + Authentic Handwritten Signature + Personal Note */}
          <FadeUp
            delay={0.15}
            className="lg:col-span-4 xl:col-span-3 flex flex-col gap-5 max-w-xs"
          >
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full overflow-hidden bg-black ring-1 ring-border flex-shrink-0">
                <Image
                  src="/user-img.png"
                  fill
                  alt={SITE.brand}
                  sizes="70px"
                  className="object-cover object-center"
                />
              </div>
              <div className="min-w-0">
                <Image
                  src="/signature.png"
                  width={150}
                  height={79}
                  alt="Mohammad Tahir signature"
                  className="signature-ink h-12 sm:h-14 w-auto object-contain select-none -rotate-2"
                />
              </div>
            </div>

            <p className="text-sm sm:text-[15px] text-ink-2 leading-relaxed">
              I start from the problem, not the screen list — design the cleanest structure, build it in React &amp; Next.js, and stay through every responsive detail. If your website feels harder than it should,{" "}
              <Link
                href="/contact"
                className="text-foreground font-medium underline underline-offset-4 decoration-border-strong hover:decoration-accent hover:text-accent transition-colors"
              >
                let&apos;s talk
              </Link>
              .
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
