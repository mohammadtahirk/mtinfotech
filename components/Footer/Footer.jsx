'use client';
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Download, Github, Moon, Sun } from "lucide-react";
import { SITE } from "@/data/portfolio";
import { useTheme } from "../ThemeProvider";
import LiveClock from "../LiveClock";
import LinkedInIcon from "../CommenElements/LinkedInIcon";
import { FadeUp, MagneticButton, SpotlightCard } from "../Motion";

const Footer = () => {
  const { theme, toggleTheme } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-footer-bg text-[#f5f2eb] mt-10 sm:mt-16 pt-16 sm:pt-24 pb-8 border-t border-white/10 overflow-hidden">
      <div className="container mx-auto">
        {/* Top CTA Row (Ozeer-inspired bold dark invitation) */}
        <FadeUp className="grid lg:grid-cols-12 gap-8 items-end pb-12 sm:pb-16 border-b border-footer-line">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-white/55 mb-4 inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-status" />
              Open for new projects
            </p>
            <h2 className="font-display text-[clamp(2.2rem,7vw,5.75rem)] font-medium tracking-[-0.05em] leading-[0.95] text-white">
              Let&apos;s{" "}
              <span className="font-display font-light text-[#ff8452]">
                build
              </span>{" "}
              together.
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
            <p className="text-sm text-white/65 lg:text-right max-w-xs leading-relaxed">
              Got a project in mind? Call directly or send a quick brief — I respond within 24 hours.
            </p>
            <div className="flex flex-wrap gap-3">
              <MagneticButton strength={0.16}>
                <Link
                  href={SITE.phoneHref}
                  className="bg-[#f5f2eb] text-[#111110] hover:bg-[#ff8452] hover:text-white transition-colors px-6 py-3 rounded-full text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>Book a Free Call</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
              <Link
                href="/contact"
                className="border border-white/20 text-white hover:border-white/50 transition-colors px-5 py-3 rounded-full text-sm font-medium whitespace-nowrap"
              >
                Send Message
              </Link>
            </div>
          </div>
        </FadeUp>

        {/* Actionist-inspired Bento Navigation Cards with Spotlight */}
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 my-10 sm:my-14">
          <SpotlightCard
            spotlightColor="rgba(255, 132, 82, 0.16)"
            className="min-[360px]:col-span-2 rounded-2xl bg-footer-surface border border-footer-line hover:border-white/30 transition-colors"
          >
            <Link
              href="/projects"
              className="group p-6 sm:p-7 min-h-[150px] sm:min-h-[180px] flex flex-col justify-between h-full"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50">
                  Portfolio
                </span>
                <ArrowUpRight className="w-5 h-5 text-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff8452]" />
              </div>
              <span className="text-2xl sm:text-4xl font-semibold tracking-tight text-white">
                Selected Work
              </span>
            </Link>
          </SpotlightCard>

          <SpotlightCard
            spotlightColor="rgba(255, 132, 82, 0.14)"
            className="rounded-2xl bg-footer-surface border border-footer-line hover:border-white/30 transition-colors"
          >
            <Link
              href="/about"
              className="group p-5 sm:p-6 min-h-[130px] sm:min-h-[180px] flex flex-col justify-between h-full"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50">
                  Profile
                </span>
                <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-[#ff8452] transition-colors" />
              </div>
              <span className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                About
              </span>
            </Link>
          </SpotlightCard>

          <div className="grid grid-rows-2 gap-3 sm:gap-4">
            <a
              href={SITE.resumeHref}
              download={SITE.resumeFilename}
              className="group rounded-2xl bg-footer-surface border border-footer-line hover:border-white/30 px-4 sm:px-5 py-4 flex items-center justify-between gap-2 transition-colors"
            >
              <span className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-white">
                <Download className="w-4 h-4 text-[#ff8452]" />
                Résumé
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/50 group-hover:text-white transition-colors">
                PDF
              </span>
            </a>
            <a
              href={SITE.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-footer-surface border border-footer-line hover:border-[#0A66C2] px-4 sm:px-5 py-4 flex items-center justify-between gap-2 transition-colors"
            >
              <span className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-white">
                <LinkedInIcon size={15} className="text-white/80" />
                LinkedIn
              </span>
              <ArrowUpRight className="w-4 h-4 text-white/60 group-hover:text-[#60a5fa] transition-colors" />
            </a>
          </div>
        </div>

        {/* Direct Contact & Meta Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-t border-footer-line text-sm">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/45 mb-2">
              Phone
            </p>
            <a href={SITE.phoneHref} className="text-white/85 hover:text-[#ff8452] transition-colors">
              {SITE.phone}
            </a>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/45 mb-2">
              Email
            </p>
            <a
              href={SITE.emailHref}
              className="text-white/85 hover:text-[#ff8452] transition-colors break-all"
            >
              {SITE.email}
            </a>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/45 mb-2">
              Location &amp; Time
            </p>
            <p className="text-white/85">
              {SITE.location} · <LiveClock className="text-white/70" />
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/45 mb-2">
              Links
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-white/75">
              <a
                href={SITE.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-status transition-colors"
              >
                WhatsApp
              </a>
              <Link href="/skills" className="hover:text-white transition-colors">Skills</Link>
              <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
        </div>

        {/* Giant Brand Wordmark */}
        <div className="pt-4 pb-6 border-t border-footer-line select-none overflow-hidden" aria-hidden="true">
          <p className="text-[clamp(1.55rem,9.4vw,8.4rem)] font-semibold tracking-[-0.05em] leading-[0.9] text-white/[0.08] whitespace-nowrap text-center">
            {SITE.brand}
          </p>
        </div>

        {/* Bottom Copyright + Theme Toggle + Back to Top */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-white/50">
          <p>© {new Date().getFullYear()} {SITE.brand}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            >
              {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
