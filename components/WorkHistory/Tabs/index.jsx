'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Code2, Sparkles, Zap, Compass } from 'lucide-react';
import { TIMELINE } from '@/data/portfolio';
import { EDITORIAL_EASE } from '../../Motion';

const FUN_FACTS = [
  {
    num: '01',
    title: 'Figma → Code Precision',
    desc: 'Converting complex Figma designs into responsive interfaces with pixel perfection.',
    icon: Code2,
  },
  {
    num: '02',
    title: 'Motion & Micro-Details',
    desc: 'Crafting silky-smooth transitions and scroll interactions using Framer Motion & GSAP.',
    icon: Sparkles,
  },
  {
    num: '03',
    title: 'Speed Obsessed',
    desc: 'Keeping bundle sizes lean, images crisp, and Core Web Vitals consistently fast.',
    icon: Zap,
  },
  {
    num: '04',
    title: 'Always Exploring',
    desc: 'When not coding, I study UI craft, design systems, and fresh web technologies.',
    icon: Compass,
  },
];

const TAB_ITEMS = [
  { id: 'timeline', label: 'Experience' },
  { id: 'facts', label: 'Beyond Code' },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState('timeline');

  return (
    <div className="w-full h-full flex flex-col justify-between">
      {/* Animated sliding pill switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
        <div
          role="tablist"
          aria-label="Experience and facts tabs"
          className="inline-flex bg-surface-muted rounded-full p-1 border border-border relative"
        >
          {TAB_ITEMS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative z-10 text-xs sm:text-[13px] py-2 px-4 sm:px-5 font-medium rounded-full transition-colors duration-200 cursor-pointer ${
                  active ? 'text-background' : 'text-ink-2 hover:text-foreground'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="workHistoryActiveTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 bg-foreground rounded-full -z-10"
                  />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
          {activeTab === 'timeline' ? '02 Roles · 2022–Now' : '04 Highlights'}
        </span>
      </div>

      {/* Animated tab panels */}
      <div className="flex-1 min-h-[290px]">
        <AnimatePresence mode="wait">
          {activeTab === 'timeline' ? (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="divide-y divide-border border-t border-border"
            >
              {TIMELINE.map((item, idx) => {
                const isCurrent = idx === 0;
                return (
                  <div
                    key={item.year}
                    className="group py-5 sm:py-6 grid sm:grid-cols-12 gap-2 sm:gap-5 items-start transition-colors hover:bg-background sm:-mx-2 sm:px-2 rounded-xl"
                  >
                    <div className="sm:col-span-4 flex items-center gap-2.5 pt-0.5">
                      <span
                        className={`w-2 h-2 rounded-full flex-shrink-0 ${
                          isCurrent ? 'bg-status ring-4 ring-status/15' : 'bg-border-strong group-hover:bg-accent transition-colors'
                        }`}
                      />
                      <span className="font-mono text-xs text-ink-2 whitespace-nowrap">
                        {item.year}
                      </span>
                    </div>

                    <div className="sm:col-span-8">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-base sm:text-lg font-semibold tracking-[-0.02em] text-foreground group-hover:text-accent transition-colors">
                          {item.role}
                        </h3>
                      </div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-accent mt-1">
                        {item.company}{item.location ? ` · ${item.location}` : ''}
                      </p>
                      <p className="text-xs sm:text-sm text-ink-2 leading-relaxed mt-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="facts"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="grid sm:grid-cols-2 gap-3.5 h-full"
            >
              {FUN_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.num}
                    className="group rounded-2xl border border-border bg-background p-5 flex flex-col justify-between gap-5 transition-all duration-200 hover:border-border-strong hover:bg-surface"
                  >
                    <div className="flex items-center justify-between">
                      <span className="w-9 h-9 rounded-xl bg-surface border border-border text-foreground inline-flex items-center justify-center group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-colors">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {fact.num}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold tracking-[-0.015em] text-foreground mb-1.5">
                        {fact.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                        {fact.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
