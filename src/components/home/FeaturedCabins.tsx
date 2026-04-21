"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PropertyCard } from "@/components/shared/PropertyCard";
import { properties } from "@/lib/data";

export function FeaturedCabins() {
  const featured = properties.slice(0, 3);

  return (
    <section className="relative bg-cream py-24 text-ink-text md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
              Featured
            </p>
            <h2 className="mt-4 font-display text-4xl tracking-tight text-ink-text md:text-6xl">
              Featured Cabins
            </h2>
            <p className="mt-5 text-base text-ink-text/65 md:text-lg">
              Hand-picked retreats across the High Country.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden md:block"
          >
            <Link
              href="/cabins"
              className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-ink-text/70 transition-colors hover:text-accent"
            >
              View All 6 Cabins
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </Link>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-7 lg:grid-cols-3">
          {featured.map((property, i) => (
            <PropertyCard key={property.id} property={property} index={i} />
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link
            href="/cabins"
            className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.18em] text-ink-text/70 transition-colors hover:text-accent"
          >
            View All 6 Cabins
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </section>
  );
}
