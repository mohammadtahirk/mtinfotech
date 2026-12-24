'use client';
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Github,
  Mail,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import LinkedInIcon from "../../../components/CommenElements/LinkedInIcon";
import { EDITORIAL_EASE } from "../../../components/Motion";
import { SITE } from "@/data/portfolio";

const SUPPORT_OPTIONS = [
  "Website Design (Figma)",
  "Figma to Code",
  "React / Next.js App",
  "WordPress / Elementor",
  "Webflow",
  "Shopify Store",
  "Ongoing Support",
];

const BUDGET_OPTIONS = [
  "Under $500",
  "$500 – $1.5k",
  "$1.5k – $3k",
  "$3k+",
  "Let's discuss",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  business: "",
  location: "",
  website: "",
  services: [],
  message: "",
  budget: "",
  timeline: "",
};

export default function Contact() {
  const [step, setStep] = useState(1); // 1: Details | 2: Review & Send | 3: Sent
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const abortRef = useRef(null);
  const topRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("success") === "true") {
      setStep(3);
    }

    const handlePageShow = () => setIsSubmitting(false);
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      abortRef.current?.abort();
    };
  }, []);

  const scrollToFormTop = () => {
    if (topRef.current) {
      const y = topRef.current.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg("");
  };

  const toggleService = (service) => {
    setFormData((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== service)
          : [...prev.services, service],
      };
    });
    if (errorMsg) setErrorMsg("");
  };

  const selectBudget = (option) => {
    setFormData((prev) => ({
      ...prev,
      budget: prev.budget === option ? "" : option,
    }));
  };

  const handleContinue = (e) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setErrorMsg("Please fill in your name, email address, and project overview.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setErrorMsg("");
    setStep(2);
    scrollToFormTop();
  };

  const sendViaFormSubmitAjax = async (payload, signal) => {
    const res = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        "Phone / WhatsApp": payload.phone || "Not provided",
        Business: payload.business || "Not provided",
        Location: payload.location || "Not provided",
        Website: payload.website || "Not provided",
        "Support Needed":
          payload.services.length > 0 ? payload.services.join(", ") : "General Inquiry",
        "Budget Range": payload.budget || "Not specified",
        "Preferred Start": payload.timeline || "Flexible",
        Message: payload.message,
        _subject: `New Inquiry: ${payload.name}${payload.budget ? ` (${payload.budget})` : ""} — ByMohammadTahir`,
        _template: "box",
        _captcha: "false",
      }),
      signal,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || (data.success !== true && data.success !== "true")) {
      throw new Error(
        data.message ||
          "Email service did not confirm delivery. Please try again or reach out directly."
      );
    }
  };

  const handleFinalSubmit = async () => {
    if (isSubmitting) return;

    const payload = {
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      business: formData.business.trim(),
      location: formData.location.trim(),
      website: formData.website.trim(),
      timeline: formData.timeline.trim(),
      message: formData.message.trim(),
    };

    setErrorMsg("");
    setIsSubmitting(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      let delivered = false;
      try {
        const apiRes = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        const apiData = await apiRes.json().catch(() => ({}));
        if (apiRes.ok && apiData.ok === true) {
          delivered = true;
        } else if (apiRes.status === 400 && apiData.error) {
          throw new Error(apiData.error);
        }
      } catch (innerErr) {
        if (innerErr.name === "AbortError") throw innerErr;
      }

      if (!delivered) {
        await sendViaFormSubmitAjax(payload, controller.signal);
      }

      setStep(3);
      scrollToFormTop();
    } catch (err) {
      if (err.name === "AbortError") {
        setErrorMsg(
          "Request timed out. Please try again, or message directly on WhatsApp / email."
        );
      } else {
        setErrorMsg(
          err.message ||
            "Could not send your inquiry right now. Please try again or reach out directly."
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM);
    setErrorMsg("");
    setStep(1);
    scrollToFormTop();
  };

  const inputClass =
    "w-full h-12 px-4 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-ink-muted focus:border-foreground focus:ring-1 focus:ring-foreground outline-none transition-colors";

  const labelClass =
    "block text-xs font-medium text-foreground mb-2";

  const stepsMeta = [
    { num: "01", label: "Project details", id: 1 },
    { num: "02", label: "Review & send", id: 2 },
    { num: "03", label: "Confirmation", id: 3 },
  ];

  return (
    <main className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
      <div className="container mx-auto">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.38fr] lg:gap-16 xl:gap-20 items-start">
          {/* LEFT: Calm Editorial Intro Column (Sticky on Desktop) */}
          <aside className="lg:sticky lg:top-28 space-y-8">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-foreground transition-colors mb-7"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to portfolio</span>
              </Link>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.045em] leading-[0.98] text-foreground">
                Let&apos;s talk about{" "}
                <span className="font-display font-light text-accent">
                  your project.
                </span>
              </h1>

              <p className="mt-5 text-sm sm:text-base text-ink-2 leading-relaxed max-w-md">
                Tell me about what you&apos;ve built and where you&apos;d like to take it next. I&apos;d love to hear what you have in mind.
              </p>
            </div>

            {/* 15-min Discovery Call Card */}
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-full overflow-hidden bg-black ring-1 ring-border flex-shrink-0">
                  <Image
                    src="/user-img.png"
                    fill
                    alt={SITE.name}
                    sizes="48px"
                    className="object-cover object-center"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm sm:text-[15px] font-semibold text-foreground leading-tight">
                    15 minutes with Tahir
                  </p>
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-status mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-status" />
                    {SITE.availabilityShort}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-ink-2 leading-relaxed">
                Share your project details, review your brief, and send your inquiry. Prefer a quick chat instead? Call or message directly.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={SITE.phoneHref}
                  className="keycap-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Call {SITE.phone}</span>
                </a>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-border bg-background text-foreground text-xs font-medium hover:border-foreground transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-status" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Direct Info Links */}
            <div className="border-t border-border pt-6 space-y-3 text-sm">
              <a
                href={SITE.emailHref}
                className="flex items-center justify-between gap-3 text-ink-2 hover:text-foreground transition-colors group"
              >
                <span className="inline-flex items-center gap-2.5 min-w-0">
                  <Mail className="w-4 h-4 text-ink-muted group-hover:text-accent transition-colors flex-shrink-0" />
                  <span className="truncate">{SITE.email}</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted flex-shrink-0" />
              </a>

              <a
                href={SITE.linkedinHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 text-ink-2 hover:text-foreground transition-colors group"
              >
                <span className="inline-flex items-center gap-2.5">
                  <LinkedInIcon size={16} className="text-ink-muted group-hover:text-accent transition-colors" />
                  <span>LinkedIn — {SITE.name}</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted flex-shrink-0" />
              </a>

              <a
                href={SITE.githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 text-ink-2 hover:text-foreground transition-colors group"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github className="w-4 h-4 text-ink-muted group-hover:text-accent transition-colors" />
                  <span>GitHub — {SITE.githubHandle}</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted flex-shrink-0" />
              </a>

              <a
                href={SITE.resumeHref}
                download={SITE.resumeFilename}
                className="flex items-center justify-between gap-3 text-ink-2 hover:text-foreground transition-colors group pt-1"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Download className="w-4 h-4 text-accent flex-shrink-0" />
                  <span>Download Résumé (PDF)</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                  CV
                </span>
              </a>

              <p className="pt-3 font-mono text-[11px] text-ink-muted">
                {SITE.location} · Replies within 24 hours
              </p>
            </div>
          </aside>

          {/* RIGHT: Multi-Section Editorial Inquiry Sheet */}
          <div
            ref={topRef}
            className="rounded-3xl border border-border bg-surface p-5 sm:p-8 lg:p-10"
          >
            {/* 01 / 02 / 03 Progress Header */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pb-6 mb-8 border-b border-border">
              {stepsMeta.map((s) => {
                const isActive = step === s.id;
                const isDone = step > s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    disabled={s.id > step || step === 3}
                    onClick={() => s.id < step && step !== 3 && setStep(s.id)}
                    className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      isActive
                        ? "text-foreground font-medium"
                        : isDone
                          ? "text-accent cursor-pointer hover:text-foreground"
                          : "text-ink-muted cursor-default"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full inline-flex items-center justify-center text-[10px] border ${
                        isActive
                          ? "bg-foreground text-background border-foreground"
                          : isDone
                            ? "bg-accent text-white border-accent"
                            : "border-border text-ink-muted"
                      }`}
                    >
                      {isDone ? <Check className="w-3 h-3" /> : s.num}
                    </span>
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="mb-7 flex items-start gap-3 rounded-xl border border-[#e04f1f]/40 bg-accent-soft px-4 py-3.5 text-sm text-foreground"
              >
                <AlertCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium leading-snug">{errorMsg}</p>
                  <p className="text-xs text-ink-2">
                    Quick fallback:{" "}
                    <a href={SITE.emailHref} className="underline hover:text-accent">
                      Email directly
                    </a>{" "}
                    or{" "}
                    <a
                      href={SITE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-accent"
                    >
                      WhatsApp
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.form
                  key="step-1"
                  onSubmit={handleContinue}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="space-y-10"
                  noValidate
                >
                  {/* Section 1: A little about you */}
                  <div>
                    <div className="mb-5">
                      <h2 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.03em] text-foreground">
                        A little about you
                      </h2>
                      <p className="text-xs sm:text-sm text-ink-muted mt-1">
                        Basic contact details so I can reply promptly.
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className={labelClass}>
                          Your name <span className="text-accent">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="Full name"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className={labelClass}>
                          Email address <span className="text-accent">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="you@yourbusiness.com"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className={labelClass}>
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 6355744550"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="business" className={labelClass}>
                          Business name
                        </label>
                        <input
                          type="text"
                          id="business"
                          name="business"
                          value={formData.business}
                          onChange={handleChange}
                          placeholder="Your business or brand"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="location" className={labelClass}>
                          Where are you located
                        </label>
                        <input
                          type="text"
                          id="location"
                          name="location"
                          value={formData.location}
                          onChange={handleChange}
                          placeholder="City, country"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="website" className={labelClass}>
                          Website <span className="text-ink-muted font-normal">(optional)</span>
                        </label>
                        <input
                          type="url"
                          id="website"
                          name="website"
                          value={formData.website}
                          onChange={handleChange}
                          placeholder="https://"
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 2: What are you working toward? */}
                  <div className="pt-8 border-t border-border">
                    <div className="mb-5">
                      <h2 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.03em] text-foreground">
                        What are you working toward?
                      </h2>
                      <p className="text-xs sm:text-sm text-ink-muted mt-1">
                        What kind of support are you looking for? Choose all that apply.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5 mb-7">
                      {SUPPORT_OPTIONS.map((option) => {
                        const selected = formData.services.includes(option);
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => toggleService(option)}
                            aria-pressed={selected}
                            className={`px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-medium border transition-all duration-200 cursor-pointer ${
                              selected
                                ? "bg-foreground text-background border-foreground"
                                : "bg-background text-ink-2 border-border hover:border-foreground hover:text-foreground"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label htmlFor="message" className={labelClass}>
                        Tell me about your business and project{" "}
                        <span className="text-accent">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="What do you do, and what are you looking to build or improve?"
                        className="w-full p-4 rounded-xl bg-background border border-border text-sm text-foreground placeholder:text-ink-muted focus:border-foreground focus:ring-1 focus:ring-foreground outline-none transition-colors resize-y"
                      />
                    </div>
                  </div>

                  {/* Section 3: The practical details */}
                  <div className="pt-8 border-t border-border">
                    <div className="mb-5">
                      <h2 className="font-display text-xl sm:text-2xl font-medium tracking-[-0.03em] text-foreground">
                        The practical details
                      </h2>
                      <p className="text-xs sm:text-sm text-ink-muted mt-1">
                        Helps me prepare the right scope and timeline before we talk.
                      </p>
                    </div>

                    <div className="mb-7">
                      <p className={labelClass}>Budget range</p>
                      <div className="flex flex-wrap gap-2.5">
                        {BUDGET_OPTIONS.map((option) => {
                          const selected = formData.budget === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => selectBudget(option)}
                              aria-pressed={selected}
                              className={`px-4 py-2.5 rounded-full text-xs sm:text-[13px] font-medium border transition-all duration-200 cursor-pointer ${
                                selected
                                  ? "bg-accent text-white border-accent"
                                  : "bg-background text-ink-2 border-border hover:border-foreground hover:text-foreground"
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                      <p className="font-mono text-[11px] text-ink-muted mt-2.5">
                        Flexible milestones &amp; hourly / fixed scopes available.
                      </p>
                    </div>

                    <div>
                      <label htmlFor="timeline" className={labelClass}>
                        Preferred start date
                      </label>
                      <input
                        type="text"
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        placeholder="A date, month, or flexible"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Step 1 Submit */}
                  <div className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="font-mono text-[11px] text-ink-muted">
                      Delivered directly to {SITE.email}
                    </p>
                    <button
                      type="submit"
                      className="keycap-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium cursor-pointer"
                    >
                      <span>Review &amp; continue</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="space-y-8"
                >
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-[-0.03em] text-foreground">
                      Review your inquiry
                    </h2>
                    <p className="text-sm text-ink-2 mt-1.5">
                      Double-check your details below, then send it straight to my inbox.
                    </p>
                  </div>

                  {/* Summary Sheet */}
                  <div className="border-y border-border divide-y divide-border text-sm">
                    <SummaryRow label="Name" value={formData.name} />
                    <SummaryRow label="Email" value={formData.email} />
                    {formData.phone && <SummaryRow label="Phone / WA" value={formData.phone} />}
                    {formData.business && <SummaryRow label="Business" value={formData.business} />}
                    {formData.location && <SummaryRow label="Location" value={formData.location} />}
                    {formData.website && <SummaryRow label="Website" value={formData.website} />}
                    <SummaryRow
                      label="Support needed"
                      value={
                        formData.services.length > 0
                          ? formData.services.join(" · ")
                          : "General inquiry"
                      }
                    />
                    <SummaryRow
                      label="Budget range"
                      value={formData.budget || "Not specified"}
                    />
                    <SummaryRow
                      label="Start date"
                      value={formData.timeline || "Flexible"}
                    />
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2.5">
                      Project overview
                    </p>
                    <div className="rounded-xl border border-border bg-background p-4 sm:p-5 text-sm text-foreground leading-relaxed whitespace-pre-line">
                      {formData.message}
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => {
                        setErrorMsg("");
                        setStep(1);
                      }}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-border-strong bg-background text-foreground text-sm font-medium hover:border-foreground transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Edit details</span>
                    </button>

                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleFinalSubmit}
                      className="keycap-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-sm font-medium disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          <span>Sending inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send inquiry</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="py-10 sm:py-14 text-center space-y-5"
                >
                  <div className="w-16 h-16 rounded-full bg-[#16a34a]/15 text-status border border-[#16a34a]/30 flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-foreground">
                    Inquiry sent successfully.
                  </h2>
                  <p className="text-sm sm:text-base text-ink-2 max-w-md mx-auto leading-relaxed">
                    Thank you{formData.name ? `, ${formData.name}` : ""}! Your project brief has been sent directly to{" "}
                    <span className="text-foreground font-medium">{SITE.email}</span>. I&apos;ll reply within 24 hours.
                  </p>

                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="keycap-btn px-6 py-3 rounded-full text-sm font-medium cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                    <Link
                      href="/projects"
                      className="px-6 py-3 rounded-full border border-border-strong bg-background text-foreground text-sm font-medium hover:border-foreground transition-colors"
                    >
                      Explore work
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </main>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="py-3.5 grid sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
      <span className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
        {label}
      </span>
      <span className="sm:col-span-8 text-foreground font-medium break-words">
        {value}
      </span>
    </div>
  );
}
