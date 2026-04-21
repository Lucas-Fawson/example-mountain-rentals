"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ctaBackgroundImage } from "@/lib/data";

export function HomeCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={ctaBackgroundImage}
          alt="Blue Ridge Parkway at sunset"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/75 to-ink/95" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-28 text-center md:px-10 md:py-40">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl leading-tight tracking-tight text-foreground md:text-6xl"
        >
          Ready to Find Your
          <br />
          <span className="italic text-accent-soft">Perfect Cabin</span>?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-foreground/80 md:text-lg"
        >
          Browse all properties or contact us to find the ideal mountain
          getaway for your group.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <Link
            href="/cabins"
            className="inline-flex min-w-[210px] items-center justify-center rounded-full bg-accent px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-accent-soft hover:shadow-[0_0_40px_rgba(200,149,108,0.4)]"
          >
            View All Cabins
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-w-[210px] items-center justify-center rounded-full border border-foreground/30 bg-foreground/[0.06] px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-foreground backdrop-blur-md transition-all duration-300 hover:border-foreground/60 hover:bg-foreground/10"
          >
            Contact Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
