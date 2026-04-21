"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { properties, site } from "@/lib/data";

const guestOptions = ["1–2", "3–4", "5–8", "9–14", "15+"];

const fieldBase =
  "w-full rounded-xl border border-divider bg-ink/60 px-4 py-3.5 text-foreground text-[15px] placeholder:text-muted focus:outline-none focus:border-accent/60 focus:bg-ink/80 transition-colors duration-200";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  function reset() {
    setSubmitted(false);
  }

  return (
    <div className="rounded-3xl border border-divider/70 bg-surface/50 p-7 md:p-10">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center py-6 text-center md:py-10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
              <CheckCircle2 className="h-7 w-7" strokeWidth={1.5} />
            </div>
            <h3 className="mt-6 font-display text-3xl leading-tight text-foreground md:text-4xl">
              Thanks! We&apos;ll be in touch soon.
            </h3>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
              We typically respond within 2 hours with availability and
              pricing. If you need us sooner, give us a call.
            </p>
            <a
              href={site.phoneHref}
              className="mt-5 text-lg font-medium text-accent transition-colors hover:text-accent-soft"
            >
              {site.phone}
            </a>
            <button
              type="button"
              onClick={reset}
              className="mt-8 text-xs uppercase tracking-[0.22em] text-muted transition-colors hover:text-foreground"
            >
              Submit Another Inquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-5"
            noValidate
          >
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Jane Appleseed"
                className={fieldBase}
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="jane@example.com"
                  className={fieldBase}
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="(555) 123-4567"
                  className={fieldBase}
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="checkin"
                  className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
                >
                  Check-In
                </label>
                <input
                  id="checkin"
                  name="checkin"
                  type="date"
                  className={fieldBase}
                />
              </div>
              <div>
                <label
                  htmlFor="checkout"
                  className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
                >
                  Check-Out
                </label>
                <input
                  id="checkout"
                  name="checkout"
                  type="date"
                  className={fieldBase}
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <SelectField
                id="guests"
                label="Guests"
                placeholder="Select party size"
                options={guestOptions}
              />
              <SelectField
                id="property"
                label="Interested In"
                placeholder="Select a cabin"
                options={[
                  ...properties.map((p) => p.name),
                  "Not sure yet — help me choose",
                ]}
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
              >
                Special Requests{" "}
                <span className="text-muted/70 normal-case tracking-normal">
                  (optional)
                </span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                placeholder="Tell us about your trip, dates flexibility, group, or anything else..."
                className={`${fieldBase} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-accent px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-accent-soft hover:shadow-[0_0_32px_rgba(200,149,108,0.35)]"
            >
              Send Inquiry
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function SelectField({
  id,
  label,
  placeholder,
  options,
}: {
  id: string;
  label: string;
  placeholder: string;
  options: string[];
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-[11px] font-medium uppercase tracking-[0.18em] text-muted"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={id}
          defaultValue=""
          className={`${fieldBase} appearance-none pr-10`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          strokeWidth={1.5}
        />
      </div>
    </div>
  );
}
