'use client';
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function Accordian({ title, answer, index }) {
  const [accordionOpen, setAccordionOpen] = useState(false);

  return (
    <div className="border-b border-border transition-colors">
      <button
        type="button"
        onClick={() => setAccordionOpen(!accordionOpen)}
        className="flex items-start sm:items-center justify-between w-full cursor-pointer text-left gap-4 py-6 group"
        aria-expanded={accordionOpen}
      >
        <div className="flex items-start sm:items-center gap-4 sm:gap-6 min-w-0">
          {index && (
            <span className="font-mono text-xs text-ink-muted mt-1 sm:mt-0 flex-shrink-0">
              {index}
            </span>
          )}
          <span className="text-foreground font-medium text-base sm:text-lg lg:text-xl tracking-[-0.015em] group-hover:text-accent transition-colors">
            {title}
          </span>
        </div>
        <span className="w-8 h-8 rounded-full border border-border bg-surface text-foreground flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:border-foreground">
          {accordionOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
          accordionOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <p className="overflow-hidden font-normal text-sm sm:text-base text-ink-2 leading-relaxed sm:pl-10 max-w-2xl">
          {answer}
        </p>
      </div>
    </div>
  );
}
