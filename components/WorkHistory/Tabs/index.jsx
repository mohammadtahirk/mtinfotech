'use client';
import { useState } from 'react';

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      label: 'Experiences',
      content: (
        <div className="text-sm sm:text-[15px] leading-relaxed text-ink-2 space-y-3.5">
          <p>
            I have <strong className="text-foreground font-semibold">3+ years of experience</strong> as a Frontend Developer &amp; Web Designer, building high-performing web applications with{" "}
            <strong className="text-foreground font-semibold">React.js</strong>,{" "}
            <strong className="text-foreground font-semibold">Next.js</strong>, and{" "}
            <strong className="text-foreground font-semibold">Tailwind CSS</strong>.
          </p>
          <p>
            I specialize in transforming Figma designs into pixel-perfect, responsive websites with smooth animations, optimal Core Web Vitals, and accessible UX.
          </p>
          <p className="text-ink-muted text-xs sm:text-sm">
            Proven track record working with international clients, startups, and product teams on SaaS dashboards, dynamic landing pages, and custom headless storefronts.
          </p>
        </div>
      ),
    },
    {
      label: 'Fun Facts',
      content: (
        <ul className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-ink-2">
          <li className="flex items-start gap-2.5">
            <span className="font-mono text-xs text-accent mt-1">01</span>
            <span>I can convert complex Figma designs into responsive code with pixel perfection.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="font-mono text-xs text-accent mt-1">02</span>
            <span>Obsessed with silky-smooth micro-animations using Framer Motion &amp; GSAP.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="font-mono text-xs text-accent mt-1">03</span>
            <span>Passionate about Web Performance — keeping bundle sizes lean and fast.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <span className="font-mono text-xs text-accent mt-1">04</span>
            <span>When I’m not coding, I love exploring UI design trends and new web technologies.</span>
          </li>
        </ul>
      ),
    },
  ];

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label="About tabs"
        className="inline-flex bg-surface-muted rounded-full p-1 border border-border"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            aria-selected={activeTab === index}
            className={`text-xs sm:text-sm py-1.5 px-4 font-medium rounded-full transition-all duration-200 cursor-pointer ${
              activeTab === index
                ? 'bg-foreground text-background shadow-sm'
                : 'text-ink-2 hover:text-foreground'
            }`}
            onClick={() => setActiveTab(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-6 transition-all duration-300">{tabs[activeTab].content}</div>
    </div>
  );
}
