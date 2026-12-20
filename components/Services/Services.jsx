'use client';
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Headings from "../Headings";
import { FadeUp, StaggerGrid, StaggerItem } from "../Motion";
import { SERVICES } from "@/data/portfolio";

const Services = () => {
  return (
    <section id="services" className="py-16 sm:py-24 lg:py-28 border-t border-border">
      <div className="container mx-auto">
        <FadeUp className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-12 sm:mb-16">
          <div className="lg:col-span-7">
            <Headings
              index="02"
              subTitle="Services"
              title="Product design &"
              innerTitle="frontend mastery."
            />
          </div>
          <div className="lg:col-span-5 flex flex-col justify-end items-start lg:items-end gap-4">
            <p className="text-sm sm:text-base text-ink-2 leading-relaxed lg:text-right max-w-md">
              One point of contact from early layout architecture to responsive, production-ready code.
            </p>
            <Link
              href="/contact"
              className="editorial-link font-mono text-xs uppercase tracking-[0.12em] text-foreground"
            >
              <span>Discuss your project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </FadeUp>

        {/* Clean Numbered Ruled Rows with Stagger Reveal */}
        <StaggerGrid stagger={0.09} className="border-t border-border divide-y divide-border">
          {SERVICES.map((service) => (
            <StaggerItem key={service.number}>
              <div className="group py-8 sm:py-10 grid md:grid-cols-12 gap-4 sm:gap-6 items-start md:items-center transition-colors hover:bg-surface/70 -mx-3 px-3 sm:-mx-5 sm:px-5 rounded-xl">
                <div className="md:col-span-2 flex items-center gap-3">
                  <span className="font-mono text-sm text-accent font-medium">
                    {service.number}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted md:hidden">
                    / 0{SERVICES.length}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold tracking-[-0.025em] text-foreground group-hover:text-accent transition-colors">
                    {service.name}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mt-1.5">
                    {service.tag}
                  </p>
                </div>

                <p className="md:col-span-5 text-sm sm:text-base text-ink-2 leading-relaxed">
                  {service.description}
                </p>

                <div className="md:col-span-1 flex md:justify-end">
                  <span className="w-9 h-9 rounded-full border border-border inline-flex items-center justify-center text-ink-muted transition-all duration-300 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background group-hover:rotate-12">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default Services;
