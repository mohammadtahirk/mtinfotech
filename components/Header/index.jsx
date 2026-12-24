'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun, MessageCircle, Download } from "lucide-react";
import { NAV_LINKS, PROJECTS, SITE } from "@/data/portfolio";
import { useTheme } from "../ThemeProvider";
import LiveClock from "../LiveClock";

export default function Header({ id }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", menuOpen);
    return () => document.body.classList.remove("overflow-hidden");
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        id={id}
        data-scrolled={scrolled}
        className={`site-header-glass fixed top-0 inset-x-0 z-50 ${
          scrolled ? "py-2.5 sm:py-3" : "py-4 sm:py-5"
        }`}
      >
      <div className="container mx-auto">
        <div className="grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center gap-3">
          {/* Left: Floating Pill Navigation (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 pill-glass rounded-full p-1.5 w-fit shadow-sm"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 inline-flex items-center gap-1.5 whitespace-nowrap ${
                    active
                      ? "bg-foreground text-background"
                      : "text-ink-2 hover:text-foreground hover:bg-surface-muted"
                  }`}
                >
                  <span>{item.name}</span>
                  {item.href === "/projects" && (
                    <span
                      className={`font-mono text-[10px] ${
                        active ? "opacity-75" : "text-ink-muted"
                      }`}
                    >
                      [{String(PROJECTS.length).padStart(2, "0")}]
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Brand Wordmark (Left on mobile, Center on desktop) */}
          <Link
            href="/"
            className="pill-glass rounded-full pl-1 pr-2.5 py-1 sm:pl-1.5 sm:pr-3.5 sm:py-1.5 inline-flex items-center gap-2 sm:gap-2.5 w-fit max-w-full lg:justify-self-center group shadow-sm"
            aria-label={`${SITE.brand} Home`}
          >
            <span className="w-7 h-7 rounded-full bg-foreground text-background font-mono text-[10px] sm:text-[11px] font-medium inline-flex items-center justify-center tracking-tight flex-shrink-0 transition-transform duration-200 group-hover:scale-105">
              {SITE.shortMark}
            </span>
            <span className="font-semibold text-[12px] min-[360px]:text-[13px] sm:text-[14px] tracking-tight text-foreground whitespace-nowrap">
              {SITE.brand}
            </span>
          </Link>

          {/* Right: Tools (Resume + Theme Toggle + WhatsApp + Keycap CTA) */}
          <div className="flex items-center justify-end gap-2">
            <a
              href={SITE.resumeHref}
              download={SITE.resumeFilename}
              title="Download Résumé"
              aria-label="Download Résumé PDF"
              className="hidden xl:inline-flex pill-glass px-3.5 h-9 rounded-full items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-2 hover:text-foreground transition-colors flex-shrink-0"
            >
              <span>Résumé</span>
              <Download className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="pill-glass w-9 h-9 rounded-full inline-flex items-center justify-center text-ink-2 hover:text-foreground transition-colors cursor-pointer flex-shrink-0"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
              className="hidden sm:inline-flex pill-glass w-9 h-9 rounded-full items-center justify-center text-ink-2 hover:text-status transition-colors flex-shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            <Link
              href={SITE.phoneHref}
              className="hidden sm:inline-flex keycap-btn items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-status" aria-hidden="true" />
              <span>Book a call</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="lg:hidden pill-glass w-9 h-9 rounded-full inline-flex items-center justify-center text-foreground cursor-pointer flex-shrink-0"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
        </div>
      </header>

      {/* Mobile Full-Height Drawer — sibling outside <header> so backdrop-filter never traps position:fixed */}
      <div
        aria-hidden={!menuOpen}
        className={`lg:hidden fixed inset-0 z-[80] transition-opacity duration-300 ${
          menuOpen
            ? "opacity-100 pointer-events-auto visible"
            : "opacity-0 pointer-events-none invisible"
        }`}
      >
        <div
          className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`fixed top-0 right-0 h-full h-[100dvh] w-[min(86vw,340px)] bg-background border-l border-border p-6 flex flex-col justify-between overflow-y-auto shadow-2xl transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-border">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-full border border-border bg-surface inline-flex items-center justify-center text-foreground hover:border-border-strong transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ul className="mt-4 flex flex-col divide-y divide-border">
              <li>
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className={`py-4 flex items-center justify-between text-2xl font-medium tracking-tight ${
                    isActive("/") ? "text-accent" : "text-foreground"
                  }`}
                >
                  <span>Home</span>
                  <span className="font-mono text-xs text-ink-muted">00</span>
                </Link>
              </li>
              {NAV_LINKS.map((item, idx) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`py-4 flex items-center justify-between text-2xl font-medium tracking-tight ${
                      isActive(item.href) ? "text-accent" : "text-foreground"
                    }`}
                  >
                    <span>{item.name}</span>
                    <span className="font-mono text-xs text-ink-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 mt-6 border-t border-border space-y-3.5">
            <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-status flex-shrink-0" />
                <span className="truncate">{SITE.availabilityShort}</span>
              </span>
              <LiveClock className="flex-shrink-0" />
            </div>
            <a
              href={SITE.resumeHref}
              download={SITE.resumeFilename}
              className="w-full inline-flex items-center justify-center gap-2 border border-border bg-surface text-foreground py-2.5 px-3 rounded-full text-xs font-mono uppercase tracking-[0.08em] hover:border-border-strong transition-colors"
            >
              <span>Download Résumé</span>
              <Download className="w-3.5 h-3.5" />
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href={SITE.phoneHref}
                onClick={() => setMenuOpen(false)}
                className="keycap-btn text-center py-2.5 px-3 rounded-full text-xs font-medium"
              >
                Book a call
              </Link>
              <a
                href={SITE.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-border bg-surface text-foreground text-center py-2.5 px-3 rounded-full text-xs font-medium hover:border-border-strong transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
