"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { AmenityIcon } from "@/components/shared/AmenityIcon";
import type { Property } from "@/lib/data";

export function CabinListItem({
  property,
  index,
  imageFirst,
}: {
  property: Property;
  index: number;
  imageFirst: boolean;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group grid overflow-hidden rounded-3xl border border-divider/60 bg-surface/50 transition-colors duration-500 hover:border-accent/40 md:grid-cols-12"
    >
      <div
        className={`relative aspect-[4/3] w-full md:col-span-6 md:aspect-auto md:min-h-[360px] ${
          imageFirst ? "md:order-1" : "md:order-2"
        }`}
      >
        <Image
          src={property.image}
          alt={`${property.name} in ${property.location}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute left-5 top-5 rounded-full bg-ink/70 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-foreground backdrop-blur-sm">
          {property.location}
        </div>
      </div>

      <div
        className={`flex flex-col justify-center p-8 md:col-span-6 md:p-12 ${
          imageFirst ? "md:order-2" : "md:order-1"
        }`}
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
          {property.bedrooms} BR / {property.bathrooms} BA · Sleeps {property.sleeps}
        </p>
        <h2 className="mt-3 font-display text-3xl leading-tight text-foreground md:text-4xl">
          {property.name}
        </h2>
        <p className="mt-5 text-[15px] leading-relaxed text-muted md:text-base">
          {property.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {property.amenities.map((a) => (
            <span
              key={a.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-divider bg-ink/40 px-3 py-1.5 text-[11px] font-medium text-foreground/80"
            >
              <AmenityIcon name={a.icon} className="h-3 w-3 text-accent" />
              {a.label}
            </span>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-divider pt-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
              From
            </p>
            <p className="font-display text-3xl text-accent">
              ${property.priceFrom}
              <span className="text-sm text-muted">/night</span>
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-accent px-6 py-3 text-sm font-medium uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-accent-soft hover:shadow-[0_0_28px_rgba(200,149,108,0.35)]"
          >
            Check Availability
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
