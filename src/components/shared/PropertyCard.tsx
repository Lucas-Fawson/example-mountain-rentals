"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { AmenityIcon } from "@/components/shared/AmenityIcon";
import type { Property } from "@/lib/data";

export function PropertyCard({
  property,
  index = 0,
}: {
  property: Property;
  index?: number;
}) {
  const amenities = property.amenities.slice(0, 4);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_1px_2px_rgba(26,29,35,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(26,29,35,0.25)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={property.image}
          alt={`${property.name} in ${property.location}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/40 to-transparent" />
        <div className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-text">
          {property.location}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="font-display text-2xl leading-tight text-ink-text">
          {property.name}
        </h3>
        <p className="mt-1.5 text-sm text-ink-text/60">
          {property.bedrooms} BR · Sleeps {property.sleeps}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {amenities.map((a) => (
            <span
              key={a.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink-text/10 bg-ink-text/[0.03] px-2.5 py-1 text-[11px] font-medium text-ink-text/75"
            >
              <AmenityIcon name={a.icon} className="h-3 w-3" />
              {a.label}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-end justify-between gap-4 border-t border-ink-text/10 pt-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-ink-text/50">
              From
            </p>
            <p className="font-display text-2xl text-accent">
              ${property.priceFrom}
              <span className="text-sm text-ink-text/50">/night</span>
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-text transition-colors hover:text-accent"
          >
            View Details
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
