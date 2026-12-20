'use client';
import Headings from "../Headings";
import { PROCESS_STEPS } from "@/data/portfolio";

export default function Process() {
  return (
    <section id="process" className="py-16 sm:py-24 lg:py-28 border-t border-border bg-surface/40">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <Headings
            index="03"
            subTitle="Workflow · 04 Steps"
            title="How I bring"
            innerTitle="projects to life."
          />
          <p className="text-sm sm:text-base text-ink-2 max-w-md leading-relaxed">
            A calm, predictable build cycle that keeps design fidelity, performance, and deadlines aligned.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PROCESS_STEPS.map((item) => (
            <article
              key={item.step}
              className="rounded-2xl border border-border bg-surface p-6 sm:p-7 flex flex-col justify-between min-h-[240px] transition-all duration-300 hover:border-border-strong hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                  <span className="font-mono text-2xl font-medium tracking-tight text-accent">
                    {item.step}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    Phase
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-foreground mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-2 leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-border font-mono text-[11px] text-ink-muted">
                {item.deliverables}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
