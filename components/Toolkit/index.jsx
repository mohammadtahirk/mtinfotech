'use client';
import { FadeUp, SpotlightCard, StaggerGrid, StaggerItem } from "../Motion";

const TOOLKIT_GROUPS = [
  {
    title: "Design",
    tools: [
      {
        name: "Figma",
        icon: (
          <svg viewBox="0 0 38 57" className="w-4 h-4" aria-hidden="true">
            <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
            <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
            <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
            <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
            <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
          </svg>
        ),
      },
      {
        name: "Framer",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#0055FF" aria-hidden="true">
            <path d="M4 2h16v6.67h-8L4 2Zm0 6.67h8l8 6.66H4v-6.66Zm0 6.66h8V22l-8-6.67Z" />
          </svg>
        ),
      },
      {
        name: "Webflow",
        icon: (
          <svg viewBox="0 0 129.9 81" className="w-4 h-4" aria-hidden="true">
            <path
              fill="#146EF5"
              fillRule="evenodd"
              clipRule="evenodd"
              d="M129.9 0 88.4 81H49.5l17.3-33.6h-.8C51.8 66 30.4 78.2 0 81V47.9s19.5-1.1 30.9-13.2H0V0h34.7v28.6l.8 0L49.7 0h26.3v28.4l.8 0L91.4 0h38.5z"
            />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Frontend",
    tools: [
      {
        name: "React.js",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#087EA4" strokeWidth="1.6" aria-hidden="true">
            <circle cx="12" cy="12" r="2.1" fill="#087EA4" stroke="none" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        name: "Next.js",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-foreground" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 1 0 7.6 16.5L9.4 6.2V16H7.8V7h2l9.2 10.6A10 10 0 0 0 12 2Zm2.8 5h1.6v6.7l-1.6-1.9V7Z" />
          </svg>
        ),
      },
      {
        name: "Tailwind CSS",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#06B6D4" aria-hidden="true">
            <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Build & CMS",
    tools: [
      {
        name: "JavaScript",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
            <rect width="24" height="24" rx="4" fill="#F7DF1E" />
            <text x="12.5" y="17.5" textAnchor="middle" fontFamily="system-ui, sans-serif" fontWeight="800" fontSize="12" fill="#111110">
              JS
            </text>
          </svg>
        ),
      },
      {
        name: "Elementor",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
            <rect width="24" height="24" rx="5" fill="#92003B" />
            <rect x="6" y="6" width="2.7" height="12" fill="#fff" />
            <rect x="11.2" y="6" width="6.8" height="2.6" fill="#fff" />
            <rect x="11.2" y="10.7" width="6.8" height="2.6" fill="#fff" />
            <rect x="11.2" y="15.4" width="6.8" height="2.6" fill="#fff" />
          </svg>
        ),
      },
      {
        name: "WordPress",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#21759B" aria-hidden="true">
            <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-8.2 10c0-1.15.24-2.25.67-3.24l3.67 10.05A8.2 8.2 0 0 1 3.8 12Zm8.2 8.2c-.8 0-1.58-.12-2.31-.34l2.46-7.14 2.51 6.89c.02.04.04.08.06.11a8.18 8.18 0 0 1-2.72.48Zm1.13-12.06c.49-.03.93-.08.93-.08.44-.05.39-.7-.05-.67 0 0-1.32.1-2.17.1-.8 0-2.15-.1-2.15-.1-.44-.03-.49.64-.05.67 0 0 .42.05.86.08l1.27 3.49-1.79 5.36-2.97-8.85c.49-.03.93-.08.93-.08.44-.05.39-.7-.05-.67 0 0-1.32.1-2.17.1h-.52A8.19 8.19 0 0 1 12 3.8c2.13 0 4.07.82 5.53 2.15l-.09-.01c-.8 0-1.37.7-1.37 1.45 0 .67.39 1.24.8 1.91.31.54.67 1.24.67 2.25 0 .7-.27 1.51-.62 2.64l-.82 2.74-2.97-8.79Zm5.47 1.88a8.16 8.16 0 0 1-1.92 7.57l2.52-7.28c.47-1.18.62-2.12.62-2.96 0-.31-.02-.59-.06-.85.39.88.62 1.86.62 2.89 0 .22-.01.43-.03.63h-1.75Z" />
          </svg>
        ),
      },
    ],
  },
  {
    title: "Workflow & AI",
    tools: [
      {
        name: "GitHub",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-foreground" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
          </svg>
        ),
      },
      {
        name: "Claude",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="#D97757" aria-hidden="true">
            <path d="M12.2 3h2.2l5.8 18h-2.5l-1.3-4.3h-6.1L9 21H6.6l5.6-18Zm3.5 11.4-2.3-7.6-2.4 7.6h4.7Z" />
          </svg>
        ),
      },
      {
        name: "ChatGPT",
        icon: (
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-foreground" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3.5a4.2 4.2 0 0 1 4 3 4.2 4.2 0 0 1 3.7 5.6 4.2 4.2 0 0 1-1.8 6.4 4.2 4.2 0 0 1-5.9 2 4.2 4.2 0 0 1-6-1.9 4.2 4.2 0 0 1-1.7-6.4 4.2 4.2 0 0 1 3.7-5.6 4.2 4.2 0 0 1 4-3.1Z" />
            <circle cx="12" cy="12" r="2.2" />
          </svg>
        ),
      },
    ],
  },
];

export default function Toolkit() {
  return (
    <section
      id="toolkit"
      aria-label="Toolkit"
      className="py-12 sm:py-16 lg:py-20 border-t border-border"
    >
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left eyebrow pill matching reference */}
          <FadeUp className="lg:col-span-3 pt-1">
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-surface-muted border border-border font-mono text-[11px] uppercase tracking-[0.14em] text-ink-2">
              Toolkit
            </span>
          </FadeUp>

          {/* Right 4-column grouped tool cards */}
          <StaggerGrid
            stagger={0.07}
            className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-4"
          >
            {TOOLKIT_GROUPS.map((group) => (
              <StaggerItem key={group.title} className="h-full">
                <SpotlightCard
                  spotlightColor="rgba(224, 79, 31, 0.08)"
                  className="h-full rounded-2xl border border-border bg-surface p-3.5 sm:p-4 transition-colors hover:border-border-strong"
                >
                  <p className="font-mono text-[11px] tracking-[0.02em] text-ink-muted px-1 mb-3">
                    {group.title}
                  </p>
                  <ul className="space-y-2">
                    {group.tools.map((tool) => (
                      <li
                        key={tool.name}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-border bg-background/80 text-sm font-medium text-foreground transition-all duration-200 hover:border-border-strong hover:bg-surface hover:-translate-y-px"
                      >
                        <span className="w-5 h-5 flex-shrink-0 inline-flex items-center justify-center">
                          {tool.icon}
                        </span>
                        <span className="truncate">{tool.name}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
