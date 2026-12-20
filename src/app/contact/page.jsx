'use client';
import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, PhoneCall, Check, Github, Download, AlertCircle } from "lucide-react";
import Headings from "../../../components/Headings";
import CallFreeBtn from "../../../components/CommenElements/CallFreeBtn";
import LinkedInIcon from "../../../components/CommenElements/LinkedInIcon";
import { SITE } from "@/data/portfolio";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  projectType: "Web Design & Development",
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const abortRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("success") === "true") {
      setIsSuccess(true);
    }

    // Safety reset if browser restores page from bfcache while submitting
    const handlePageShow = () => setIsSubmitting(false);
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      abortRef.current?.abort();
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg("");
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
        "Project Type": payload.projectType,
        Message: payload.message,
        _subject: `New Inquiry: ${payload.projectType} — ${payload.name}`,
        _template: "box",
        _captcha: "false",
      }),
      signal,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || (data.success !== true && data.success !== "true")) {
      throw new Error(
        data.message || "Email service did not confirm delivery. Please try again or reach out directly."
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      projectType: formData.projectType,
      message: formData.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setErrorMsg("Please fill in your name, email, and message.");
      return;
    }

    setErrorMsg("");
    setIsSubmitting(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      // 1) Try custom branded HTML email API route (Resend when RESEND_API_KEY is set)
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
        // Fall through cleanly to FormSubmit AJAX if API route signals fallback
      }

      // 2) Clean AJAX fallback (never redirects / never hangs stuck on Submitting...)
      if (!delivered) {
        await sendViaFormSubmitAjax(payload, controller.signal);
      }

      setIsSuccess(true);
      setFormData(INITIAL_FORM);
    } catch (err) {
      if (err.name === "AbortError") {
        setErrorMsg(
          "Request timed out. Please try again, or message directly on WhatsApp / email."
        );
      } else {
        setErrorMsg(
          err.message ||
            "Could not send your message right now. Please try again or reach out directly."
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "h-12 px-4 text-foreground bg-background border border-border focus:border-foreground focus:ring-1 focus:ring-foreground outline-none rounded-xl w-full block transition-colors text-sm placeholder:text-ink-muted";

  return (
    <main className="pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
      <div className="container mx-auto">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 border-b border-border mb-12 sm:mb-14">
          <div className="lg:col-span-8">
            <Headings
              index="01"
              as="h1"
              subTitle="Let's Talk"
              title="Start a"
              innerTitle="conversation."
            />
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-ink-2 leading-relaxed">
              Have a project in mind, a question, or an opportunity? Reach out directly or send a message below.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <a
              href={SITE.phoneHref}
              className="group p-5 sm:p-6 rounded-2xl border border-border bg-surface hover:border-border-strong transition-colors flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-xl bg-surface-muted text-foreground inline-flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                <PhoneCall className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Direct Call
                </p>
                <p className="text-base font-semibold text-foreground mt-0.5">
                  {SITE.phone}
                </p>
                <p className="text-xs text-ink-muted">Available 9 AM – 9 PM IST</p>
              </div>
            </a>

            <a
              href={SITE.emailHref}
              className="group p-5 sm:p-6 rounded-2xl border border-border bg-surface hover:border-border-strong transition-colors flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-xl bg-surface-muted text-foreground inline-flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Email
                </p>
                <p className="text-base font-semibold text-foreground mt-0.5 truncate">
                  {SITE.email}
                </p>
                <p className="text-xs text-ink-muted">Replies within 24 hours</p>
              </div>
            </a>

            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 sm:p-6 rounded-2xl border border-border bg-surface hover:border-border-strong transition-colors flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-xl bg-surface-muted text-foreground inline-flex items-center justify-center flex-shrink-0 group-hover:bg-status group-hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  WhatsApp Chat
                </p>
                <p className="text-base font-semibold text-foreground mt-0.5">
                  {SITE.phone}
                </p>
                <p className="text-xs text-status font-medium">Quick text response</p>
              </div>
            </a>

            <a
              href={SITE.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 sm:p-6 rounded-2xl border border-border bg-surface hover:border-border-strong transition-colors flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-xl bg-surface-muted text-foreground inline-flex items-center justify-center flex-shrink-0 group-hover:bg-[#0A66C2] group-hover:text-white transition-colors">
                <LinkedInIcon size={20} />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  LinkedIn
                </p>
                <p className="text-base font-semibold text-foreground mt-0.5 truncate">
                  {SITE.name}
                </p>
                <p className="text-xs text-ink-muted">Connect professionally</p>
              </div>
            </a>

            <a
              href={SITE.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 sm:p-6 rounded-2xl border border-border bg-surface hover:border-border-strong transition-colors flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-xl bg-surface-muted text-foreground inline-flex items-center justify-center flex-shrink-0 group-hover:bg-foreground group-hover:text-background transition-colors">
                <Github className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  GitHub
                </p>
                <p className="text-base font-semibold text-foreground mt-0.5 truncate">
                  {SITE.githubHandle}
                </p>
                <p className="text-xs text-ink-muted">{SITE.location}</p>
              </div>
            </a>

            <a
              href={SITE.resumeHref}
              download={SITE.resumeFilename}
              className="group p-5 sm:p-6 rounded-2xl border border-border bg-surface hover:border-accent transition-colors flex items-center gap-4"
            >
              <span className="w-12 h-12 rounded-xl bg-accent-soft text-accent inline-flex items-center justify-center flex-shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                <Download className="w-5 h-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  Résumé (PDF)
                </p>
                <p className="text-base font-semibold text-foreground mt-0.5 truncate">
                  Download CV
                </p>
                <p className="text-xs text-ink-muted">Updated 4 yrs experience</p>
              </div>
            </a>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-10 rounded-2xl border border-border bg-surface">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-border mb-7">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  Send a Message
                </h2>
                <p className="text-xs sm:text-sm text-ink-muted mt-1">
                  Delivered directly to {SITE.email}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-status">
                <span className="w-2 h-2 rounded-full bg-status" />
                Active inbox
              </span>
            </div>

            {isSuccess ? (
              <div className="p-6 sm:p-10 text-center bg-background rounded-xl border border-[#16a34a]/30">
                <div className="w-14 h-14 rounded-full bg-[#16a34a]/15 text-status flex items-center justify-center mx-auto mb-4">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-2">
                  Message Sent Successfully!
                </h3>
                <p className="text-ink-2 max-w-md mx-auto text-sm sm:text-base mb-6 leading-relaxed">
                  Thank you for reaching out! Your message has been sent to{" "}
                  <span className="text-foreground font-medium">{SITE.email}</span>. I will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="keycap-btn px-6 py-2.5 rounded-full text-sm font-medium inline-block cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-[#e04f1f]/40 bg-accent-soft px-4 py-3.5 text-sm text-foreground"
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
                          Chat on WhatsApp
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2"
                    >
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g. John Doe"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="e.g. john@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 6355744550"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2"
                    >
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="Web Design & Development">Web Design &amp; Development</option>
                      <option value="React / Next.js Web App">React / Next.js Web App</option>
                      <option value="Figma to Code">Figma to Pixel-Perfect Code</option>
                      <option value="Landing Page & Conversion">Landing Page &amp; Conversion</option>
                      <option value="Full Redesign / Mobile Optimization">Full Redesign / Mobile Optimization</option>
                      <option value="Other Consultation">Other Consultation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted mb-2"
                  >
                    Your Message or Project Details *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about your project, target audience, timeline, or any specific requirements..."
                    className="p-4 text-foreground bg-background border border-border focus:border-foreground focus:ring-1 focus:ring-foreground outline-none rounded-xl w-full block transition-colors text-sm resize-y placeholder:text-ink-muted"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="keycap-btn w-full sm:w-auto font-medium py-3 px-8 rounded-full disabled:opacity-60 cursor-pointer text-sm sm:text-[15px] inline-flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      "Submit Message"
                    )}
                  </button>
                  <CallFreeBtn
                    label="Or call directly"
                    className="!bg-surface-muted !text-foreground !border-border !shadow-none hover:!border-foreground"
                  />
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
