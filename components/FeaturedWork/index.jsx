'use client';
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Headings from "../Headings";
import { FadeUp, MagneticButton, SpotlightCard } from "../Motion";
import { PROJECTS } from "@/data/portfolio";

export default function FeaturedWork() {
  return (
    <section id="work" className="py-16 sm:py-24 lg:py-28">
      <div className="container mx-auto">
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <Headings
            index="01"
            subTitle={`Selected work [${String(PROJECTS.length).padStart(2, "0")}]`}
            title="Real work,"
            innerTitle="shipped with care."
          />
          <MagneticButton strength={0.14}>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] px-4 py-2.5 rounded-full border border-border-strong bg-surface text-foreground hover:bg-foreground hover:text-background transition-colors w-fit whitespace-nowrap"
            >
              <span>All projects</span>
              <span>[{String(PROJECTS.length).padStart(2, "0")}]</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </MagneticButton>
        </FadeUp>

        {/* Horizontal Split Case Study Cards with Aceternity Spotlight */}
        <div className="flex flex-col gap-5 sm:gap-6">
          {PROJECTS.map((project, idx) => (
            <FadeUp key={project.id} delay={idx * 0.06}>
              <SpotlightCard className="group rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-border-strong hover:shadow-[0_14px_40px_-24px_rgba(17,17,16,0.28)]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="grid md:grid-cols-12"
                >
                  {/* Left Content Column */}
                  <div className="md:col-span-6 lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 order-2 md:order-1">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
                        {project.index} / {project.platformLabel}
                      </span>
                      <span className="font-mono text-xs text-ink-muted">
                        {project.region}
                      </span>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-border bg-background text-ink-2"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-[1.1] text-foreground group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2 font-display font-light text-lg sm:text-xl text-ink-muted leading-snug tracking-[-0.02em]">
                        {project.headlineAccent}
                      </p>
                      <p className="mt-4 text-sm text-ink-2 leading-relaxed line-clamp-2">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-5 border-t border-border">
                      <span className="font-mono text-xs uppercase tracking-[0.1em] text-foreground group-hover:text-accent transition-colors">
                        Open case study
                      </span>
                      <span className="w-9 h-9 rounded-full border border-border inline-flex items-center justify-center text-foreground transition-all duration-300 group-hover:bg-foreground group-hover:text-background group-hover:border-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>

                  {/* Right Visual Column */}
                  <div className="md:col-span-6 lg:col-span-7 relative min-h-[220px] sm:min-h-[280px] md:min-h-[340px] bg-surface-muted p-4 sm:p-6 order-1 md:order-2 flex items-center">
                    <div className="relative w-full h-full min-h-[200px] sm:min-h-[260px] md:min-h-[300px] rounded-xl overflow-hidden border border-border/70">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 55vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                  </div>
                </Link>
              </SpotlightCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
