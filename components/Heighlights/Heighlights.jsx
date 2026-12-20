'use client';
import Image from "next/image";
import Headings from "../Headings";
import CallFreeBtn from "../CommenElements/CallFreeBtn";
import { BorderBeam, FadeUp, MagneticButton, NumberTicker } from "../Motion";
import { TESTIMONIAL } from "@/data/portfolio";

const Heighlights = () => {
  return (
    <section className="py-16 sm:py-24 lg:py-28 border-t border-border bg-surface/50">
      <div className="container mx-auto">
        <FadeUp className="mb-10 sm:mb-14">
          <Headings
            index="05"
            subTitle="Highlights · Client Note"
            title="In their"
            innerTitle="own words."
          />
        </FadeUp>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Oversized Editorial Quote */}
          <FadeUp className="lg:col-span-8 rounded-2xl border border-border bg-surface p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-10">
            <div>
              <span
                aria-hidden="true"
                className="font-display font-light text-7xl sm:text-8xl leading-[0.6] text-accent select-none block mb-4"
              >
                &ldquo;
              </span>
              <blockquote className="text-xl sm:text-2xl lg:text-[30px] font-medium tracking-[-0.02em] leading-[1.35] text-foreground">
                {TESTIMONIAL.quote}
              </blockquote>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-border bg-surface-muted flex-shrink-0">
                  <Image
                    src={TESTIMONIAL.avatar}
                    width={48}
                    height={48}
                    alt={TESTIMONIAL.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm sm:text-base font-semibold text-foreground leading-tight">
                    {TESTIMONIAL.author}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mt-0.5">
                    {TESTIMONIAL.role}
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] px-3 py-1 rounded-full bg-accent-soft text-accent font-medium">
                SaaS Platform &amp; Landing
              </span>
            </div>
          </FadeUp>

          {/* Impact Metric Card with Magic UI NumberTicker + BorderBeam */}
          <FadeUp
            delay={0.12}
            className="relative lg:col-span-4 rounded-2xl border border-border bg-foreground text-background p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8 overflow-hidden"
          >
            <BorderBeam />
            <div className="relative z-10">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] opacity-65">
                Measured Result
              </span>
              <p className="font-display font-medium text-6xl sm:text-7xl lg:text-[78px] leading-none tracking-[-0.05em] mt-4 text-[#ff8452]">
                <NumberTicker value={TESTIMONIAL.metric} duration={1.5} />
              </p>
              <p className="mt-4 text-sm sm:text-base opacity-80 leading-relaxed max-w-xs">
                {TESTIMONIAL.metricLabel}
              </p>
            </div>

            <div className="relative z-10 pt-6 border-t border-white/15">
              <p className="text-xs opacity-65 mb-4">
                Have a similar web product or redesign in mind?
              </p>
              <MagneticButton className="w-full" strength={0.12}>
                <CallFreeBtn className="!bg-[#f6f4ee] !text-[#111110] !border-[#bdb7ab] !shadow-[0_3px_0_0_#9b9487] w-full" />
              </MagneticButton>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

export default Heighlights;
