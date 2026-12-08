"use client";

import { useState, type FormEvent } from "react";
import { contact } from "@/lib/content/home";
import { enquiryGuidance } from "@/lib/content/contact";

const fieldClass =
  "peer w-full border-b border-cement bg-transparent pb-2.5 pt-2 text-[0.9375rem] text-ink outline-none placeholder:text-slate/50 focus:border-transparent";

const ruleClass =
  "pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-navy transition-transform duration-200 ease-out peer-focus:scale-x-100";

const labelClass =
  "font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-slate/70";

export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);
  const [interest, setInterest] = useState(enquiryGuidance[0].type);

  const guidance =
    enquiryGuidance.find((entry) => entry.type === interest) ??
    enquiryGuidance[0];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") ?? ""),
      organisation: String(data.get("organisation") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      interest,
      brief: String(data.get("brief") ?? ""),
    };

    setStatus("sending");
    setError(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result: unknown = await response.json().catch(() => null);
      const message =
        typeof result === "object" &&
        result !== null &&
        "error" in result &&
        typeof result.error === "string"
          ? result.error
          : null;

      if (!response.ok) {
        throw new Error(message ?? "The enquiry could not be sent.");
      }

      setStatus("sent");
      form.reset();
      setInterest(enquiryGuidance[0].type);
    } catch (caught) {
      setStatus("error");
      setError(
        caught instanceof Error
          ? caught.message
          : "The enquiry could not be sent.",
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-cement bg-chalk p-6 lg:p-8"
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="font-mono text-[0.5625rem] uppercase tracking-[0.22em] text-slate/70">
          Project enquiry
        </p>
        <p className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-slate/50">
          * required
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className={labelClass}>
            Name <span aria-hidden="true">*</span>
          </label>
          <div className="relative mt-2">
            <input
              id="enquiry-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Full name"
              className={fieldClass}
            />
            <span aria-hidden="true" className={ruleClass} />
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-organisation" className={labelClass}>
            Organisation
          </label>
          <div className="relative mt-2">
            <input
              id="enquiry-organisation"
              name="organisation"
              type="text"
              autoComplete="organization"
              placeholder="Company or agency"
              className={fieldClass}
            />
            <span aria-hidden="true" className={ruleClass} />
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-email" className={labelClass}>
            Email <span aria-hidden="true">*</span>
          </label>
          <div className="relative mt-2">
            <input
              id="enquiry-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@organisation.com"
              className={fieldClass}
            />
            <span aria-hidden="true" className={ruleClass} />
          </div>
        </div>

        <div>
          <label htmlFor="enquiry-phone" className={labelClass}>
            Telephone
          </label>
          <div className="relative mt-2">
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="Include country code"
              className={fieldClass}
            />
            <span aria-hidden="true" className={ruleClass} />
          </div>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="enquiry-interest" className={labelClass}>
          What is this about?
        </label>
        <div className="relative mt-2">
          <select
            id="enquiry-interest"
            name="interest"
            value={interest}
            onChange={(event) => setInterest(event.target.value)}
            className={`${fieldClass} appearance-none pr-6`}
          >
            {enquiryGuidance.map((entry) => (
              <option key={entry.type} value={entry.type}>
                {entry.type}
              </option>
            ))}
          </select>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 font-mono text-[0.625rem] text-slate/60"
          >
            &#9662;
          </span>
          <span aria-hidden="true" className={ruleClass} />
        </div>
      </div>

      <div className="mt-6 border-l-2 border-navy/20 pl-4" aria-live="polite">
        <p
          key={guidance.desk}
          className="prompt-swap font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-navy"
        >
          This goes to {guidance.desk}
        </p>
        <p
          key={guidance.include}
          className="prompt-swap mt-2 min-h-[3.25rem] text-[0.8125rem] leading-[1.65] text-slate"
        >
          {guidance.include}
        </p>
      </div>

      <div className="mt-5">
        <label htmlFor="enquiry-brief" className={labelClass}>
          Project brief <span aria-hidden="true">*</span>
        </label>
        <div className="relative mt-2">
          <textarea
            id="enquiry-brief"
            name="brief"
            required
            rows={4}
            placeholder={guidance.placeholder}
            className={`${fieldClass} resize-none leading-relaxed`}
          />
          <span aria-hidden="true" className={ruleClass} />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-cement pt-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          aria-busy={status === "sending"}
          className="button button--primary h-12 rounded-none px-6 font-mono text-[0.6875rem] uppercase tracking-[0.18em] disabled:cursor-progress disabled:opacity-70"
        >
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <p className="max-w-[16rem] font-mono text-[0.5625rem] uppercase leading-relaxed tracking-[0.14em] text-slate/60">
          Sent directly to Weyra. Nothing is stored on this site.
        </p>
      </div>

      <p
        aria-live="polite"
        className={
          status === "sent" || status === "error"
            ? "mt-4 border-l-2 pl-3 text-[0.8125rem] leading-relaxed text-ink " +
              (status === "error" ? "border-danger" : "border-navy")
            : "sr-only"
        }
      >
        {status === "sent" ? (
          <>
            Thank you — the enquiry has been sent. We reply from a named
            address, so check {contact.emails[0]} if you do not hear back.
          </>
        ) : null}
        {status === "error" ? (
          <>
            {error} You can also write to{" "}
            <a
              href={`mailto:${contact.emails[0]}`}
              className="underline decoration-cement underline-offset-2 hover:decoration-navy"
            >
              {contact.emails[0]}
            </a>{" "}
            or call{" "}
            <a
              href={`tel:${contact.phoneHrefs[0]}`}
              className="underline decoration-cement underline-offset-2 hover:decoration-navy"
            >
              {contact.phones[0]}
            </a>
            .
          </>
        ) : null}
      </p>
    </form>
  );
}
