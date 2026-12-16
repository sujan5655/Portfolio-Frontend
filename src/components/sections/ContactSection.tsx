"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { CheckCircle2, Loader2, Mail, AlertCircle } from "lucide-react";
import FadeIn from "@/components/ui/FadeIn";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialLinks from "@/components/ui/SocialLinks";
import { portfolio } from "@/content/portfolio";
import { getApiErrorMessage } from "@/lib/axios";
import { submitContactMessage } from "@/lib/portfolioApi";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "sent" | "error";

const EMPTY: Fields = { name: "", email: "", subject: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Limits match the backend validation in backend/src/controllers/contact.controller.ts
function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter your name.";
  else if (f.name.trim().length > 120) e.name = "Keep your name under 120 characters.";
  if (!f.email.trim()) e.email = "Enter your email address.";
  else if (!EMAIL_RE.test(f.email.trim())) e.email = "Enter a valid email, like name@example.com.";
  if (f.subject.trim().length > 200) e.subject = "Keep the subject under 200 characters.";
  if (f.message.trim().length < 10) e.message = "Write at least 10 characters.";
  else if (f.message.trim().length > 5000) e.message = "Keep the message under 5,000 characters.";
  return e;
}

const inputBase =
  "w-full rounded-xl border bg-raised px-4 py-3 text-[15px] text-fg placeholder:text-subtle transition focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/15";

export default function ContactSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" } = {}) {
  const { email } = portfolio.personal;
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  // The free API server sleeps when idle; if sending takes a while, say why.
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    if (status !== "sending") {
      setSlow(false);
      return;
    }
    const timer = window.setTimeout(() => setSlow(true), 4000);
    return () => window.clearTimeout(timer);
  }, [status]);

  function update(key: keyof Fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
    if (status === "sent" || status === "error") setStatus("idle");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }

    setStatus("sending");
    setServerError(null);
    try {
      await submitContactMessage({
        name: fields.name.trim(),
        email: fields.email.trim(),
        subject: fields.subject.trim() || undefined,
        message: fields.message.trim(),
      });
      setStatus("sent");
      setFields(EMPTY);
    } catch (err) {
      setStatus("error");
      const unreachable = axios.isAxiosError(err) && !err.response;
      setServerError(
        unreachable
          ? "The message server can't be reached right now. Try again in a few minutes."
          : getApiErrorMessage(err, "The message wasn't sent. Check the fields and try again.")
      );
    }
  }

  const field = (key: keyof Fields) => ({
    id: `contact-${key}`,
    name: key,
    value: fields[key],
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
    onChange: (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => update(key, e.target.value),
    className: `${inputBase} ${errors[key] ? "border-danger" : "border-line hover:border-line-strong"}`,
  });

  const errorText = (key: keyof Fields) =>
    errors[key] ? (
      <p id={`contact-${key}-error`} className="mt-1.5 text-[13px] text-danger">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-line bg-gradient-to-b from-canvas to-sky/80"
    >
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-32">
        <div>
          <SectionHeading
            as={headingAs}
            id="contact"
            title="Let's build something useful"
            lead="Have an AI feature, an automation idea or a full-stack project in mind? Send a message and I'll reply by email."
          />
          <FadeIn delay={0.06} className="mt-8 space-y-5">
            {email && (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2.5 text-[15px] text-fg underline-offset-4 hover:underline"
              >
                <Mail className="h-4 w-4 text-clay" aria-hidden />
                {email}
              </a>
            )}
            <SocialLinks />
          </FadeIn>
        </div>

        <FadeIn delay={0.08}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="relative overflow-hidden rounded-3xl border border-line bg-raised p-6 shadow-[0_30px_70px_-30px_rgba(29,38,33,0.28)] sm:p-8"
          >
            <span aria-hidden className="absolute inset-x-0 top-0 h-1.5 bg-accent" />
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-fg">
                  Name
                </label>
                <input type="text" autoComplete="name" placeholder="Your name" {...field("name")} />
                {errorText("name")}
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-fg">
                  Email
                </label>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  {...field("email")}
                />
                {errorText("email")}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-fg">
                Subject <span className="font-normal text-subtle">(optional)</span>
              </label>
              <input
                type="text"
                placeholder="Project idea, collaboration or question"
                {...field("subject")}
              />
              {errorText("subject")}
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-fg">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="What are you working on, and how can I help?"
                {...field("message")}
              />
              {errorText("message")}
            </div>

            <div aria-live="polite" className="mt-5 empty:hidden">
              {status === "sending" && slow && (
                <p className="rounded-xl border border-line bg-surface px-4 py-3 text-sm text-muted">
                  The server is starting up after being idle. This can take up to a minute; keep
                  this page open.
                </p>
              )}
              {status === "sent" && (
                <p className="flex items-start gap-2 rounded-xl border border-success/30 bg-success/10 px-4 py-3 text-sm text-success">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  Message sent. Thanks for reaching out — I&apos;ll reply by email.
                </p>
              )}
              {status === "error" && serverError && (
                <p className="flex items-start gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span>
                    {serverError}
                    {email && (
                      <>
                        {" "}You can also email{" "}
                        <a href={`mailto:${email}`} className="underline">
                          {email}
                        </a>
                        .
                      </>
                    )}
                  </span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-7 text-sm font-semibold text-accent-fg shadow-[0_14px_28px_-12px_rgba(29,38,33,0.28)] transition hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
            >
              {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
              {status === "sending" ? "Sending message…" : "Send message"}
            </button>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
