"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { site } from "@/lib/data";

const items = [
  { icon: Phone, label: "Phone", value: site.phone, href: site.phoneHref },
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  { icon: MapPin, label: "Address", value: site.address },
  { icon: Clock, label: "Hours", value: site.hours },
];

const mapEmbed =
  "https://www.google.com/maps?q=Banner%20Elk%2C%20NC&output=embed";

export function ContactInfo() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-divider/70 bg-surface/40 p-7 md:p-9"
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
          Details
        </p>
        <h2 className="mt-3 font-display text-2xl leading-tight text-foreground md:text-3xl">
          Talk to a real person.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          We answer every inquiry within 2 hours during business hours. Call
          or email — whichever is easier.
        </p>

        <ul className="mt-7 space-y-5">
          {items.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="flex items-start gap-4">
              <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon className="h-4 w-4" strokeWidth={1.5} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    className="mt-1 block break-words text-[15px] text-foreground transition-colors hover:text-accent"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-1 text-[15px] text-foreground">{value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative overflow-hidden rounded-3xl border border-divider/70"
      >
        <iframe
          src={mapEmbed}
          title="Banner Elk, NC map"
          width="100%"
          height="320"
          style={{ border: 0, display: "block" }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale contrast-[1.05]"
        />
        <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-divider/80" />
      </motion.div>
    </div>
  );
}
