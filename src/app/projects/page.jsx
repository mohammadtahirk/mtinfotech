'use client';
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Headings from "../../../components/Headings";
import CallFreeBtn from "../../../components/CommenElements/CallFreeBtn";

const projects = [
  {
    id: 1,
    title: "Vitacare Physio & Rehab",
    category: "Elementor",
    platformLabel: "WordPress • Elementor",
    url: "https://vitacarephysio.com.au",
    actionLabel: "Visit vitacarephysio.com.au",
    tags: ["WordPress", "Elementor", "Responsive Design", "Healthcare"],
    description:
      "Custom WordPress and Elementor website for an Australian physiotherapy and rehabilitation practice, crafted for clear service navigation, appointment accessibility, and mobile-first performance.",
    image: "/slide-1.jpg",
  },
  {
    id: 2,
    title: "Quasar Systems",
    category: "Webflow",
    platformLabel: "Webflow",
    url: "https://www.quasarsystems.tech/",
    actionLabel: "Visit quasarsystems.tech",
    tags: ["Webflow", "Custom Interactions", "Fintech / Tech", "Responsive UI"],
    description:
      "High-contrast Webflow website for Quasar Systems, an automated capital management software platform, designed with sleek product storytelling, clear pricing tiers, and fluid desktop-to-mobile layouts.",
    image: "/history-work.jpg",
  },
  {
    id: 3,
    title: "Mint Internationals UI/UX",
    category: "UI/UX Figma",
    platformLabel: "Figma • UI/UX Design",
    url: "https://www.figma.com/design/3fJAtdGF5NafomcujpY2E3/mintinternationals?node-id=0-1&p=f&t=q6AG6uOjAJ2ZMn9S-0",
    actionLabel: "View Figma Design",
    tags: ["Figma", "UI/UX Design", "Web Design", "Layout System"],
    description:
      "UI/UX web design concept created in Figma for Mint Internationals, featuring clean visual hierarchy, structured content sections, and responsive layout framing.",
    image: "/about-us.jpg",
  },
  {
    id: 4,
    title: "Landing Page UI/UX Concept",
    category: "UI/UX Figma",
    platformLabel: "Figma • UI/UX Design",
    url: "https://www.figma.com/design/48ecmLkaK9CEbPIrzPS6LF/Landing-page--Copy-?node-id=0-1&p=f&t=VVGFb9ybGVkhoHUE-0",
    actionLabel: "View Figma Design",
    tags: ["Figma", "Landing Page", "UI/UX Design", "Visual Design"],
    description:
      "Modern landing page UI/UX crafted in Figma with conversion-oriented hero styling, clean component spacing, and clear call-to-action sections.",
    image: "/slide-1.jpg",
  },
];

const categories = [
  "All",
  "UI/UX Figma",
  "Figma To HTML",
  "Elementor",
  "Webflow",
  "Framer",
  "ReactJS/NextJS",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="py-8 sm:py-12 lg:py-16 container mx-auto px-0">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <Headings
          subTitle="Portfolio"
          subTitleClassName="text-[#00ffff]"
          title="Featured Projects &"
          innerTitle="Selected Works"
        />
        <p className="text-white/60 text-sm sm:text-base md:text-lg mt-4 max-w-2xl mx-auto leading-relaxed">
          A showcase of real-world client websites and digital experiences designed and built by ByMohammadTahir.
        </p>

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap items-center justify-center gap-2 mt-8"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs sm:text-sm font-medium py-2 px-4 rounded-full transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? "bg-white text-black font-semibold shadow-md"
                  : "bg-[#1b1b1b] text-white/70 hover:text-white hover:bg-[#252525] border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid / Empty State */}
      {filteredProjects.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="shadow-[inset_0_1px_0_1px_rgba(255,255,255,0.06)] bg-[#1b1b1b] rounded-2xl overflow-hidden border border-white/5 flex flex-col justify-between group hover:border-white/20 transition-all duration-300"
            >
              {/* Card Thumbnail */}
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#161616] block"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1b1b1b] via-transparent to-transparent opacity-80" />
                <div className="absolute top-4 left-4">
                  <span className="text-[11px] font-semibold uppercase tracking-wider bg-black/70 backdrop-blur-md text-[#ffca9a] px-3 py-1 rounded-full border border-white/10">
                    {project.platformLabel}
                  </span>
                </div>
              </a>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                  >
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-[#ffca9a] transition-colors">
                      {project.title}
                    </h3>
                  </a>
                  <p className="text-xs sm:text-sm text-white/60 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] text-white/80 bg-white/5 border border-white/5 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Live URL & Action Links */}
                <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#00ff88] hover:text-white font-semibold transition-colors"
                  >
                    <span>{project.actionLabel}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 text-white/70 hover:text-[#ffca9a] font-medium transition-colors"
                  >
                    <span>Start Similar Project</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="max-w-2xl mx-auto mb-16 p-8 sm:p-12 text-center shadow-[inset_0_1px_0_1px_rgba(255,255,255,0.06)] bg-[#1b1b1b] rounded-2xl border border-white/5">
          <span className="uppercase text-xs font-semibold tracking-wider text-[#ffca9a] bg-[#111] px-3.5 py-1 rounded-full inline-block mb-3">
            {activeCategory}
          </span>
          <h3 className="text-xl sm:text-2xl font-semibold text-white mb-2">
            More {activeCategory} projects coming soon
          </h3>
          <p className="text-xs sm:text-sm text-white/60 max-w-md mx-auto mb-6">
            We are curating additional live {activeCategory} case studies for this showcase. View all available work or reach out for custom examples.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setActiveCategory("All")}
              className="bg-white text-black font-semibold text-xs sm:text-sm py-2.5 px-6 rounded-full hover:bg-[#ffca9a] transition-colors cursor-pointer"
            >
              View All Projects
            </button>
            <Link
              href="/contact"
              className="bg-[#242424] hover:bg-white hover:text-black text-white text-xs sm:text-sm font-medium py-2.5 px-6 rounded-full transition-colors"
            >
              Request Samples
            </Link>
          </div>
        </div>
      )}

      {/* Development Process */}
      <div className="shadow-[inset_0_1px_0_1px_rgba(255,255,255,0.06)] bg-[#1b1b1b] rounded-2xl p-6 sm:p-10 md:p-12 mb-16 border border-white/5">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="uppercase text-xs font-semibold tracking-wider text-[#ffca9a] bg-[#111] px-3.5 py-1 rounded-full inline-block mb-3">
            Workflow
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">How I bring projects to life</h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <span className="w-10 h-10 rounded-full bg-[#ffca9a]/20 text-[#ffca9a] font-bold text-base flex items-center justify-center mx-auto mb-4">
              1
            </span>
            <h4 className="text-base font-semibold text-white mb-2">Discovery & Specs</h4>
            <p className="text-xs text-white/60 leading-relaxed">Understanding audience, project goals, wireframes, and performance requirements.</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <span className="w-10 h-10 rounded-full bg-[#00ffff]/20 text-[#00ffff] font-bold text-base flex items-center justify-center mx-auto mb-4">
              2
            </span>
            <h4 className="text-base font-semibold text-white mb-2">Pixel-Perfect UI</h4>
            <p className="text-xs text-white/60 leading-relaxed">Coding from Figma with exact responsive typography, micro-interactions, and component modularity.</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <span className="w-10 h-10 rounded-full bg-[#7e43fb]/20 text-[#7e43fb] font-bold text-base flex items-center justify-center mx-auto mb-4">
              3
            </span>
            <h4 className="text-base font-semibold text-white mb-2">Cross-Device Testing</h4>
            <p className="text-xs text-white/60 leading-relaxed">Testing across real mobile, tablet, and desktop viewports to ensure zero layout breakages.</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/5">
            <span className="w-10 h-10 rounded-full bg-[#00ff88]/20 text-[#00ff88] font-bold text-base flex items-center justify-center mx-auto mb-4">
              4
            </span>
            <h4 className="text-base font-semibold text-white mb-2">Deploy & Support</h4>
            <p className="text-xs text-white/60 leading-relaxed">Deploying on Vercel/Netlify with custom domains, SSL, and post-launch maintenance.</p>
          </div>
        </div>
      </div>

      {/* Call To Action Strip */}
      <div className="shadow-[inset_0_1px_0_1px_rgba(255,255,255,0.06)] bg-gradient-to-r from-[#1b1b1b] via-[#202020] to-[#1b1b1b] rounded-2xl p-6 sm:p-10 text-center border border-white/5">
        <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-3">Like what you see?</h3>
        <p className="text-white/60 text-sm sm:text-base max-w-lg mx-auto mb-6">
          Let’s discuss your next idea. Call ByMohammadTahir directly or book a free consultation call today.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <CallFreeBtn />
          <Link
            href="/contact"
            className="bg-[#242424] hover:bg-white hover:text-black text-white text-sm sm:text-base font-medium py-3 px-6 rounded-full transition-all duration-300"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </div>
  );
}
