'use client';
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/portfolio";

export default function Statement() {
  return (
    <section className="py-16 sm:py-24 lg:py-28 border-b border-border bg-surface/50">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-9">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted block mb-5">
              Philosophy
            </span>
            <p className="font-display text-2xl sm:text-4xl lg:text-[42px] xl:text-[48px] font-medium tracking-[-0.04em] leading-[1.08] text-foreground">
              Great websites don&apos;t need louder effects. They need{" "}
              <span className="font-display font-light text-accent">
                sharper structure,
              </span>{" "}
              responsive precision, and code that feels effortless on every screen.
            </p>
          </div>
          <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-end gap-4">
            <p className="text-sm text-ink-2 leading-relaxed lg:text-right max-w-xs">
              Turning Figma files into production React, Next.js, Webflow &amp; Elementor experiences since 2020.
            </p>
            <Link
              href="/about"
              className="editorial-link font-mono text-xs uppercase tracking-[0.12em] text-foreground"
            >
              <span>Read my story</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-ink-muted">
          <span>{SITE.brand}</span>
          <span>Design Systems · Responsive UI · Fast Frontend</span>
        </div>
      </div>
    </section>
  );
}
