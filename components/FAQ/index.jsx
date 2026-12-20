'use client';
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Headings from "../Headings";
import Accordian from "./Accordian";
import { FadeUp } from "../Motion";
import { FAQS } from "@/data/portfolio";

export default function FAQ() {
  return (
    <section id="faq" className="py-16 sm:py-24 lg:py-28 border-t border-border">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <FadeUp className="lg:col-span-5 lg:sticky lg:top-28">
            <Headings
              index="06"
              subTitle="FAQ"
              title="Good questions,"
              innerTitle="clear answers."
            />
            <p className="mt-5 text-sm sm:text-base text-ink-2 leading-relaxed max-w-sm">
              Still unsure about scope, timelines, or tech stack? Send a quick note and I&apos;ll reply within 24 hours.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] px-5 py-2.5 rounded-full border border-border-strong bg-surface text-foreground hover:bg-foreground hover:text-background transition-colors"
            >
              <span>Ask a question</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-7 border-t border-border">
            {FAQS.map((item, idx) => (
              <Accordian
                key={item.title}
                index={String(idx + 1).padStart(2, "0")}
                title={item.title}
                answer={item.answer}
              />
            ))}
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
