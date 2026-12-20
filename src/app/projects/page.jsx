'use client';
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, Rows3 } from "lucide-react";
import Headings from "../../../components/Headings";
import CallFreeBtn from "../../../components/CommenElements/CallFreeBtn";
import { FadeUp, SpotlightCard } from "../../../components/Motion";
import { PROCESS_STEPS, PROJECT_CATEGORIES, PROJECTS } from "@/data/portfolio";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("list"); // "list" | "grid"

  const getCount = (cat) =>
    cat === "All"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === cat).length;

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <main className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
      <div className="container mx-auto">
        {/* Page Header */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 border-b border-border">
          <div className="lg:col-span-8">
            <Headings
              index="01"
              as="h1"
              subTitle={`Case Studies · [${String(PROJECTS.length).padStart(2, "0")}]`}
              title="Selected work &"
              innerTitle="client builds."
            />
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-ink-2 leading-relaxed">
              Real-world client websites and UI/UX concepts designed and built by ByMohammadTahir.
            </p>
          </div>
        </div>

        {/* Filter Bar with Counts + View Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-6 mb-6 sm:mb-8">
          <div
            role="tablist"
            aria-label="Project categories"
            className="flex flex-wrap items-center gap-2"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const count = getCount(cat);
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs sm:text-[13px] font-medium py-2 px-3.5 rounded-full transition-all duration-200 cursor-pointer inline-flex items-center gap-1.5 border ${
                    active
                      ? "bg-foreground text-background border-foreground"
                      : "bg-surface text-ink-2 border-border hover:border-border-strong hover:text-foreground"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      active ? "opacity-75" : "text-ink-muted"
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-full border border-border bg-surface w-fit flex-shrink-0"
            aria-label="Switch project layout"
          >
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                viewMode === "list"
                  ? "bg-foreground text-background"
                  : "text-ink-2 hover:text-foreground"
              }`}
            >
              <Rows3 className="w-3.5 h-3.5" />
              <span>List</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-foreground text-background"
                  : "text-ink-2 hover:text-foreground"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grid</span>
            </button>
          </div>
        </div>

        {/* Projects List / Grid */}
        {filteredProjects.length > 0 ? (
          viewMode === "list" ? (
            <div className="flex flex-col gap-5 sm:gap-6 mb-16 sm:mb-24">
              {filteredProjects.map((project, idx) => (
                <FadeUp key={project.id} delay={idx * 0.05}>
                  <SpotlightCard className="group rounded-2xl border border-border bg-surface transition-all duration-300 hover:border-border-strong hover:shadow-[0_14px_40px_-24px_rgba(17,17,16,0.28)]">
                    <article className="grid md:grid-cols-12">
                  <div className="md:col-span-6 lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7 order-2 md:order-1">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-ink-muted">
                      <span className="uppercase tracking-[0.08em]">
                        {project.index} / {project.platformLabel}
                      </span>
                      <span>{project.region}</span>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-border bg-background text-ink-2"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link href={`/projects/${project.slug}`}>
                        <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] leading-[1.1] text-foreground group-hover:text-accent transition-colors">
                          {project.title}
                        </h2>
                      </Link>
                      <p className="mt-2 font-display font-light text-lg sm:text-xl text-ink-muted tracking-[-0.02em]">
                        {project.headlineAccent}
                      </p>
                      <p className="mt-4 text-sm text-ink-2 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-border">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-foreground hover:text-accent transition-colors"
                      >
                        <span>Case study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-2 hover:text-foreground transition-colors"
                      >
                        <span>{project.actionLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="md:col-span-6 lg:col-span-7 relative min-h-[220px] sm:min-h-[280px] bg-surface-muted p-4 sm:p-6 order-1 md:order-2 flex items-center"
                  >
                    <div className="relative w-full h-full min-h-[200px] sm:min-h-[260px] rounded-xl overflow-hidden border border-border/70">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 55vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </Link>
                    </article>
                  </SpotlightCard>
                </FadeUp>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6 mb-16 sm:mb-24">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group rounded-2xl border border-border bg-surface overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-border-strong"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block p-3 sm:p-4 bg-surface-muted border-b border-border"
                  >
                    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-border/70">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </Link>

                  <div className="p-6 flex flex-col justify-between flex-1 gap-6">
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-3">
                        <span>{project.platformLabel}</span>
                        <span>{project.index}</span>
                      </div>
                      <Link href={`/projects/${project.slug}`}>
                        <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-foreground group-hover:text-accent transition-colors">
                          {project.title}
                        </h2>
                      </Link>
                      <p className="mt-2.5 text-sm text-ink-2 leading-relaxed">
                        {project.summary}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-border bg-background text-ink-2"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="font-mono text-xs uppercase tracking-[0.1em] text-foreground hover:text-accent inline-flex items-center gap-1"
                      >
                        <span>Open case study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-ink-2 hover:text-foreground inline-flex items-center gap-1"
                      >
                        <span>{project.actionLabel}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )
        ) : (
          <div className="max-w-2xl mx-auto mb-16 sm:mb-24 p-8 sm:p-12 text-center rounded-2xl border border-border bg-surface">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent bg-accent-soft px-3 py-1 rounded-full inline-block mb-4">
              {activeCategory}
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mb-2">
              More {activeCategory} projects coming soon
            </h2>
            <p className="text-sm text-ink-2 max-w-md mx-auto mb-6 leading-relaxed">
              Additional live {activeCategory} case studies are being curated. Explore all available work or reach out for custom samples.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveCategory("All")}
                className="keycap-btn text-xs sm:text-sm font-medium py-2.5 px-6 rounded-full cursor-pointer"
              >
                View All Projects
              </button>
              <Link
                href="/contact"
                className="border border-border-strong bg-background text-foreground text-xs sm:text-sm font-medium py-2.5 px-6 rounded-full hover:border-foreground transition-colors"
              >
                Request Samples
              </Link>
            </div>
          </div>
        )}

        {/* Workflow Band */}
        <section className="py-12 sm:py-16 border-t border-border">
          <div className="mb-10">
            <Headings
              index="02"
              subTitle="Workflow"
              title="How I bring"
              innerTitle="projects to life."
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-border bg-surface p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xl text-accent font-medium block mb-4">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
                <p className="mt-5 pt-3 border-t border-border font-mono text-[11px] text-ink-muted">
                  {item.deliverables}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <section className="mt-8 rounded-2xl border border-border bg-surface p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted mb-2">
              Next Project
            </p>
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground">
              What are you{" "}
              <span className="font-display font-light text-accent">
                building?
              </span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <CallFreeBtn />
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full border border-border-strong bg-background text-foreground text-sm sm:text-[15px] font-medium hover:border-foreground transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
