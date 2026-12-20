import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import CallFreeBtn from "../../../../components/CommenElements/CallFreeBtn";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }) {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) return { title: "Project Not Found | ByMohammadTahir" };
  return {
    title: `${project.title} — Case Study | ByMohammadTahir`,
    description: project.summary,
  };
}

export default function ProjectDetail({ params }) {
  const projectIndex = PROJECTS.findIndex((p) => p.slug === params.slug);
  if (projectIndex === -1) notFound();

  const project = PROJECTS[projectIndex];
  const otherProjects = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <main className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
      <div className="container mx-auto">
        {/* Back link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-2 hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All case studies</span>
        </Link>

        {/* Hero Header */}
        <header className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-border">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted mb-4">
              <span className="text-accent font-medium">{project.index}</span>
              <span className="w-4 h-px bg-border-strong" />
              <span>{project.platformLabel}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-semibold tracking-[-0.04em] leading-[1.02] text-foreground">
              {project.headline}{" "}
              <span className="font-serif italic font-normal text-ink-2">
                {project.headlineAccent}
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-ink-2 leading-relaxed max-w-2xl">
              {project.summary}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="rounded-xl border border-border bg-surface p-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Client
                </span>
                <span className="font-medium text-foreground text-right">{project.client}</span>
              </div>
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Category
                </span>
                <span className="font-medium text-foreground text-right">{project.category}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Region / Type
                </span>
                <span className="font-medium text-foreground text-right">{project.region}</span>
              </div>
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="keycap-btn w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full text-sm font-medium"
            >
              <span>{project.actionLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </header>

        {/* Showcase Image */}
        <div className="mt-10 rounded-2xl border border-border bg-surface p-3 sm:p-5">
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-surface-muted border border-border/70">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
            />
          </div>
        </div>

        {/* Summary Metrics Row */}
        <section className="mt-10 grid sm:grid-cols-3 border-y border-border divide-y sm:divide-y-0 sm:divide-x divide-border">
          {project.outcomes.map((item) => (
            <div key={item.label} className="py-6 sm:px-6 first:sm:pl-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                {item.label}
              </p>
              <p className="mt-2 text-lg sm:text-xl font-semibold text-foreground">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        {/* Highlights + Process */}
        <section className="mt-14 grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent mb-3">
              01 — Key Highlights
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground mb-5">
              What made this build{" "}
              <span className="font-serif italic font-normal text-ink-2">effective.</span>
            </h2>
            <ul className="space-y-4">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-[15px] text-ink-2 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-3 py-1.5 rounded-full border border-border bg-surface text-ink-2"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent mb-3">
              02 — Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground mb-5">
              From brief to{" "}
              <span className="font-serif italic font-normal text-ink-2">delivery.</span>
            </h2>
            <div className="border-t border-border divide-y divide-border">
              {project.process.map((step) => (
                <div key={step.step} className="py-6 grid sm:grid-cols-12 gap-3 sm:gap-5">
                  <span className="sm:col-span-2 font-mono text-sm text-accent font-medium">
                    {step.step}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-lg font-semibold text-foreground mb-1.5">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-ink-2 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* More Case Studies */}
        <section className="mt-20 pt-12 border-t border-border">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground">
              More case{" "}
              <span className="font-serif italic font-normal text-ink-2">studies</span>
            </h2>
            <Link
              href="/projects"
              className="editorial-link font-mono text-xs uppercase tracking-[0.12em] text-foreground"
            >
              <span>View all</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className="group rounded-2xl border border-border bg-surface p-5 flex items-center justify-between gap-5 transition-colors hover:border-border-strong"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-1">
                    {other.index} · {other.platformLabel}
                  </p>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground group-hover:text-accent transition-colors truncate">
                    {other.title}
                  </h3>
                </div>
                <span className="w-10 h-10 rounded-full border border-border inline-flex items-center justify-center flex-shrink-0 text-foreground group-hover:bg-foreground group-hover:text-background transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Strip */}
        <section className="mt-14 rounded-2xl border border-border bg-surface p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted mb-2">
              Need something similar?
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground">
              Let&apos;s build your next{" "}
              <span className="font-serif italic font-normal text-accent">
                digital product.
              </span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <CallFreeBtn />
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full border border-border-strong bg-background text-foreground text-sm font-medium hover:border-foreground transition-colors"
            >
              Send a Note
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
