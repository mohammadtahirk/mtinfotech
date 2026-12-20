import Link from "next/link";
import Headings from "../../../components/Headings";
import CallFreeBtn from "../../../components/CommenElements/CallFreeBtn";
import { SpotlightCard } from "../../../components/Motion";
import { SITE, SKILL_CATEGORIES, SKILL_HIGHLIGHTS } from "@/data/portfolio";

export const metadata = {
  title: "Skills & Expertise | ByMohammadTahir - Frontend Developer",
  description:
    "Explore technical skills, frameworks, and design capabilities of ByMohammadTahir - React.js, Next.js, Tailwind CSS, JavaScript, and UI/UX engineering.",
};

export default function Skills() {
  return (
    <main className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
      <div className="container mx-auto">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 border-b border-border mb-12 sm:mb-16">
          <div className="lg:col-span-8">
            <Headings
              index="01"
              as="h1"
              subTitle="Capabilities"
              title="Skills & technical"
              innerTitle="arsenal."
            />
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-ink-2 leading-relaxed">
              The tools, languages, and frameworks I use to engineer responsive, high-impact digital experiences.
            </p>
          </div>
        </div>

        {/* Highlights Strip */}
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14 sm:mb-20">
          {SKILL_HIGHLIGHTS.map((h) => (
            <div
              key={h.num}
              className="rounded-2xl border border-border bg-surface p-6 flex flex-col justify-between gap-5"
            >
              <span className="font-mono text-xs text-accent font-medium">{h.num}</span>
              <div>
                <h2 className="text-base sm:text-lg font-semibold text-foreground mb-2">
                  {h.title}
                </h2>
                <p className="text-sm text-ink-2 leading-relaxed">{h.desc}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Categorized Technical Rows */}
        <div className="space-y-14 sm:space-y-20 mb-16 sm:mb-24">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <section key={cat.category} className="border-t border-border pt-10">
              <div className="grid lg:grid-cols-12 gap-4 lg:gap-8 mb-8">
                <div className="lg:col-span-5">
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent block mb-2">
                    {String(idx + 1).padStart(2, "0")} — Category
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground">
                    {cat.category}
                  </h2>
                </div>
                <div className="lg:col-span-7 flex items-end">
                  <p className="text-sm sm:text-base text-ink-2 leading-relaxed max-w-xl">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {cat.skills.map((skill) => (
                  <SpotlightCard
                    key={skill.name}
                    className="rounded-2xl border border-border bg-surface transition-colors hover:border-border-strong"
                  >
                    <div className="p-5 sm:p-6 flex flex-col justify-between gap-5 h-full">
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-2.5">
                          <h3 className="text-base sm:text-lg font-semibold text-foreground">
                            {skill.name}
                          </h3>
                          <span className="font-mono text-[10px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-full bg-surface-muted text-ink-2 flex-shrink-0">
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                          {skill.desc}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-border flex items-center justify-between font-mono text-[11px]">
                        <span className="text-ink-muted">Focus</span>
                        <span className="text-accent font-medium">{skill.badge}</span>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* CTA Banner */}
        <section className="rounded-2xl border border-border bg-surface p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-status mb-2">
              <span className="w-2 h-2 rounded-full bg-status" />
              {SITE.availability}
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground">
              Need these skills on your{" "}
              <span className="font-display font-light text-accent">
                next project?
              </span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <CallFreeBtn />
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full border border-border-strong bg-background text-foreground text-sm font-medium hover:border-foreground transition-colors"
            >
              Contact ({SITE.phone})
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
