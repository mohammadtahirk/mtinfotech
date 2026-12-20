import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, Github } from "lucide-react";
import Headings from "../../../components/Headings";
import CallFreeBtn from "../../../components/CommenElements/CallFreeBtn";
import LinkedInIcon from "../../../components/CommenElements/LinkedInIcon";
import { NumberTicker, SpotlightCard } from "../../../components/Motion";
import { EDUCATION, SITE, STATS, TIMELINE, VALUES } from "@/data/portfolio";

export const metadata = {
  title: "About | Mo. Tahir Kalaiwala — ByMohammadTahir",
  description:
    "Front-End Developer with 4 years of experience in Surat, Gujarat, India. React, Next.js, Tailwind CSS, WordPress, Elementor, Webflow, Shopify Liquid, and AI-assisted development.",
};

export default function About() {
  return (
    <main className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
      <div className="container mx-auto">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 border-b border-border mb-12 sm:mb-16">
          <div className="lg:col-span-8">
            <Headings
              index="01"
              as="h1"
              subTitle="About · CV Index"
              title="Passion for design,"
              innerTitle="obsession for code."
            />
          </div>
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
            <p className="text-sm sm:text-base text-ink-2 leading-relaxed lg:text-right">
              {SITE.tagline}
            </p>
            <a
              href={SITE.resumeHref}
              download={SITE.resumeFilename}
              className="keycap-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Download Résumé</span>
            </a>
          </div>
        </div>

        {/* Profile & Story Sheet (Editorial CV feel) */}
        <section className="grid lg:grid-cols-12 gap-6 items-stretch mb-14 sm:mb-20">
          <div className="lg:col-span-4 rounded-2xl border border-border bg-surface p-5 sm:p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="relative mx-auto w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden bg-black ring-1 ring-border mb-5">
                <Image
                  src="/user-img.png"
                  fill
                  alt={SITE.name}
                  priority
                  sizes="208px"
                  className="object-cover object-center"
                />
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-foreground text-center">
                {SITE.name}
              </h2>
              <p className="font-mono text-xs text-accent mt-1 text-center">
                {SITE.role}
              </p>
            </div>

            <div className="border-t border-border pt-4 space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase text-ink-muted">Location</span>
                <span className="text-foreground font-medium text-right">{SITE.location}</span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase text-ink-muted">Phone</span>
                <a href={SITE.phoneHref} className="text-foreground font-medium hover:text-accent transition-colors">
                  {SITE.phone}
                </a>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase text-ink-muted">Email</span>
                <a
                  href={SITE.emailHref}
                  className="text-foreground font-medium hover:text-accent transition-colors truncate"
                >
                  {SITE.email}
                </a>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase text-ink-muted">GitHub</span>
                <a
                  href={SITE.githubHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-foreground font-medium hover:text-accent transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>{SITE.githubHandle}</span>
                </a>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase text-ink-muted">LinkedIn</span>
                <a
                  href={SITE.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-foreground font-medium hover:text-accent transition-colors"
                >
                  <LinkedInIcon size={14} />
                  <span>Connect</span>
                </a>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase text-ink-muted">Languages</span>
                <span className="text-foreground font-medium text-right">
                  {SITE.languages.join(" · ")}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] uppercase text-ink-muted">Status</span>
                <span className="inline-flex items-center gap-1.5 text-status font-medium text-right">
                  <span className="w-2 h-2 rounded-full bg-status flex-shrink-0" />
                  Open to Work
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-border bg-surface p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent block mb-4">
                Professional Summary
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.03em] leading-[1.15] text-foreground mb-6">
                Bridging the gap between{" "}
                <span className="font-display font-light text-ink-muted">
                  creative visual design
                </span>{" "}
                and reliable engineering.
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-ink-2 leading-relaxed max-w-2xl">
                <p>{SITE.summary}</p>
                <p>
                  Whether building custom WordPress/Elementor and Webflow websites, Shopify Liquid storefront sections, or modern React &amp; Next.js applications with Tailwind CSS and shadcn/ui, I focus on responsive craft, smooth animations, and clean, reviewed code.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-border flex flex-wrap items-center gap-3">
              <CallFreeBtn />
              <a
                href={SITE.resumeHref}
                download={SITE.resumeFilename}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border-strong bg-background text-foreground text-sm sm:text-[15px] font-medium hover:border-foreground transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Résumé</span>
              </a>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-2 hover:text-foreground px-3 py-2"
              >
                <span>View work</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Ruled Scorecard */}
        <section className="grid grid-cols-2 lg:grid-cols-4 border-y border-border mb-14 sm:mb-20">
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
              <p className="font-display font-medium text-4xl sm:text-5xl text-foreground leading-none tracking-[-0.045em]">
                <NumberTicker value={item.value} />
              </p>
              <p className="mt-2.5 text-sm font-medium text-foreground">{item.label}</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mt-0.5">
                {item.note}
              </p>
            </div>
          ))}
        </section>

        {/* Real Experience Timeline (CV Sheet Style) */}
        <section className="mb-14 sm:mb-20">
          <div className="mb-8 sm:mb-10">
            <Headings
              index="02"
              subTitle="Experience"
              title="Work"
              innerTitle="experience."
            />
          </div>
          <div className="border-t border-border divide-y divide-border">
            {TIMELINE.map((item) => (
              <div
                key={item.company}
                className="py-7 sm:py-9 grid md:grid-cols-12 gap-4 sm:gap-6 items-start"
              >
                <div className="md:col-span-3">
                  <span className="font-mono text-xs sm:text-sm text-accent font-medium">
                    {item.year}
                  </span>
                  <p className="text-sm font-medium text-foreground mt-1">{item.company}</p>
                  <p className="font-mono text-[11px] text-ink-muted mt-0.5">{item.location}</p>
                </div>
                <div className="md:col-span-3">
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                    {item.role}
                  </h3>
                </div>
                <ul className="md:col-span-6 space-y-2.5 text-sm sm:text-[15px] text-ink-2 leading-relaxed">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-14 sm:mb-20">
          <div className="mb-8 sm:mb-10">
            <Headings
              index="03"
              subTitle="Education"
              title="Academic"
              innerTitle="background."
            />
          </div>
          <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-2xl border border-border bg-surface p-6 flex flex-col justify-between gap-5"
              >
                <span className="font-mono text-xs text-accent font-medium">
                  {edu.period}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-ink-2 mt-1.5">{edu.school}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Values & Principles */}
        <section className="mb-14 sm:mb-20">
          <div className="mb-8 sm:mb-10">
            <Headings
              index="04"
              subTitle="Standards"
              title="What drives"
              innerTitle="every project."
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {VALUES.map((v) => (
              <SpotlightCard
                key={v.num}
                className="rounded-2xl border border-border bg-surface transition-colors hover:border-border-strong"
              >
                <div className="p-6 flex flex-col justify-between gap-6 h-full">
                  <span className="font-mono text-xs text-accent font-medium">{v.num}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{v.title}</h3>
                    <p className="text-sm text-ink-2 leading-relaxed">{v.description}</p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl border border-border bg-surface p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted mb-2">
              Collaborate
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground">
              Want to work on your{" "}
              <span className="font-display font-light text-accent">
                next project?
              </span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <CallFreeBtn />
            <a
              href={SITE.resumeHref}
              download={SITE.resumeFilename}
              className="px-5 py-3 rounded-full border border-border-strong bg-background text-foreground text-sm font-medium hover:border-foreground transition-colors inline-flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Résumé</span>
            </a>
            <a
              href={SITE.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-full border border-border-strong bg-background text-foreground text-sm font-medium hover:border-foreground transition-colors inline-flex items-center gap-2"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
