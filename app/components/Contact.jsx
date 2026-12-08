"use client";

import { useState } from "react";
import { Mail, MapPin, GraduationCap, Send, Copy, Check, AlertCircle, CheckCircle2 } from "lucide-react";
import Reveal from "./Reveal";
import { handleContactSubmission } from "@/app/actions/contact";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    bot_field: "",
  });
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("mehdi.datasci@outlook.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    const nameTrimmed = formData.name.trim();
    if (!nameTrimmed || nameTrimmed.length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    const msgTrimmed = formData.message.trim();
    if (!msgTrimmed || msgTrimmed.length < 5) {
      newErrors.message = "Message must be at least 5 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const triggerMailtoFallback = (name, email, message) => {
    const mailtoSubject = `Portfolio Inquiry from ${name.trim() || "Visitor"}`;
    const mailtoBody = `Sender: ${name.trim()} (${email.trim()})\n\nMessage:\n${message.trim()}`;
    const mailtoUrl = `mailto:mehdi.datasci@outlook.com?subject=${encodeURIComponent(
      mailtoSubject
    )}&body=${encodeURIComponent(mailtoBody)}`;
    window.location.href = mailtoUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const result = await handleContactSubmission({
        name: formData.name,
        email: formData.email,
        message: formData.message,
        bot_field: formData.bot_field,
      });

      if (result.success) {
        setFeedback({
          type: "success",
          message: result.message || "Thank you. Your message has been recorded.",
        });
        setFormData({ name: "", email: "", message: "", bot_field: "" });
      } else if (!result.configured) {
        setFeedback({
          type: "unconfigured",
          message:
            "Database storage is not connected. Send your message directly via your email client instead.",
        });
      } else {
        setFeedback({
          type: "error",
          message: result.error || "Submission failed. Please use direct email instead.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        message: "An unexpected error occurred. Please use direct email instead.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Reveal delay={0}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="mono text-xs text-accent">06. Contact</span>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl text-balance">
                Start a{" "}
                <span className="font-editorial italic font-normal text-accent">
                  conversation.
                </span>
              </h2>
            </div>

            <p className="max-w-sm text-sm text-muted">
              Available for summer internships, academic collaborations, and data science discussions.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2">
          {/* Direct Channels */}
          <Reveal delay={40} duration={460}>
            <div className="flex h-full flex-col justify-between rounded-[2px] border border-border bg-surface p-6">
              <div>
                <h3 className="mono text-xs font-medium text-muted-2">
                  Direct Channels
                </h3>

                <div className="mt-4 divide-y divide-border-muted">
                  <div className="flex items-center justify-between gap-3 py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="grid size-8 shrink-0 place-items-center rounded-[2px] border border-border bg-background-soft text-accent">
                        <Mail size={14} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="mono block text-[11px] text-muted-2">
                          Email
                        </span>
                        <a
                          href="mailto:mehdi.datasci@outlook.com"
                          className="block truncate text-sm font-medium text-foreground transition-colors hover:text-accent"
                        >
                          mehdi.datasci@outlook.com
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border border-border bg-background-soft px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-border-strong hover:text-foreground cursor-pointer"
                      title="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check size={12} className="text-accent" aria-hidden="true" />
                          <span className="font-medium text-accent">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 py-3.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[2px] border border-border bg-background-soft text-accent">
                      <MapPin size={14} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="mono block text-[11px] text-muted-2">
                        Location
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        Algiers, Algeria
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 py-3.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-[2px] border border-border bg-background-soft text-accent">
                      <GraduationCap size={14} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="mono block text-[11px] text-muted-2">
                        Program
                      </span>
                      <span className="text-sm font-medium text-foreground">
                        USTHB · Licence 2 Data Science
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-6 border-t border-border-muted pt-4 text-xs leading-relaxed text-muted-2">
                Inquiries are stored when database credentials are present, or can be drafted directly in your email client.
              </p>
            </div>
          </Reveal>

          {/* Inquiry Form */}
          <Reveal delay={80} duration={460}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex h-full flex-col justify-between rounded-[2px] border border-border bg-surface p-6"
            >
              <input
                type="text"
                name="bot_field"
                value={formData.bot_field}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mono block text-xs text-muted-2"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`mt-1.5 w-full rounded-[2px] border bg-background-soft px-3 py-2 text-sm text-foreground transition-colors placeholder:text-muted-2 focus:outline-hidden ${
                        errors.name
                          ? "border-red-600/80 dark:border-red-400/80 focus:border-red-600 dark:focus:border-red-400"
                          : "border-border focus:border-accent"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mono block text-xs text-muted-2"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={`mt-1.5 w-full rounded-[2px] border bg-background-soft px-3 py-2 text-sm text-foreground transition-colors placeholder:text-muted-2 focus:outline-hidden ${
                        errors.email
                          ? "border-red-600/80 dark:border-red-400/80 focus:border-red-600 dark:focus:border-red-400"
                          : "border-border focus:border-accent"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mono block text-xs text-muted-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Inquiry, internship opportunity, or project discussion…"
                    className={`mt-1.5 w-full resize-y rounded-[2px] border bg-background-soft px-3 py-2 text-sm text-foreground transition-colors placeholder:text-muted-2 focus:outline-hidden ${
                      errors.message
                        ? "border-red-600/80 dark:border-red-400/80 focus:border-red-600 dark:focus:border-red-400"
                        : "border-border focus:border-accent"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex flex-1 items-center justify-center gap-2 rounded-[2px] bg-accent px-4 py-2.5 text-xs font-semibold text-accent-fg transition-colors hover:bg-accent-hover disabled:opacity-60 cursor-pointer whitespace-nowrap"
                  >
                    <span>{isSubmitting ? "Sending..." : "Submit Inquiry"}</span>
                    <Send size={13} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      triggerMailtoFallback(formData.name, formData.email, formData.message)
                    }
                    className="flex items-center justify-center gap-1.5 rounded-[2px] border border-border bg-background-soft px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-border-strong cursor-pointer whitespace-nowrap"
                  >
                    <Mail size={13} aria-hidden="true" />
                    <span>Email Client</span>
                  </button>
                </div>

                {feedback && feedback.type === "success" && (
                  <div className="flex items-start gap-2 rounded-[2px] border border-accent/40 bg-background-soft p-3 text-xs leading-relaxed text-foreground">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                    <span>{feedback.message}</span>
                  </div>
                )}

                {feedback && feedback.type === "unconfigured" && (
                  <div className="space-y-2 rounded-[2px] border border-amber-700/30 dark:border-amber-400/30 bg-background-soft p-3 text-xs leading-relaxed">
                    <div className="flex items-start gap-2 text-amber-900 dark:text-amber-200">
                      <AlertCircle
                        size={15}
                        className="mt-0.5 shrink-0 text-amber-700 dark:text-amber-400"
                        aria-hidden="true"
                      />
                      <span>{feedback.message}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        triggerMailtoFallback(formData.name, formData.email, formData.message)
                      }
                      className="inline-flex items-center gap-1.5 rounded-[2px] bg-accent px-3 py-1.5 text-xs font-semibold text-accent-fg hover:bg-accent-hover cursor-pointer"
                    >
                      <Mail size={12} aria-hidden="true" />
                      <span>Open Email Draft</span>
                    </button>
                  </div>
                )}

                {feedback && feedback.type === "error" && (
                  <div className="flex items-start gap-2 rounded-[2px] border border-red-600/30 dark:border-red-400/30 bg-background-soft p-3 text-xs leading-relaxed text-red-700 dark:text-red-300">
                    <AlertCircle
                      size={15}
                      className="mt-0.5 shrink-0 text-red-600 dark:text-red-400"
                      aria-hidden="true"
                    />
                    <span>{feedback.message}</span>
                  </div>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
