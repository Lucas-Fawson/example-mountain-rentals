"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { heroImage } from "@/lib/data";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 140]);
  const overlayOpacity = useTransform(scrollY, [0, 400], [1, 0.75]);
  const indicatorOpacity = useTransform(scrollY, [0, 200], [1, 0]);

  return (
    <section className="relative h-[100svh] min-h-[620px] w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 scale-[1.08]">
        <Image
          src={heroImage}
          alt="Mountain cabin at golden hour in the Blue Ridge Mountains"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/35 to-ink/90"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-6 text-center md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent-soft md:text-xs"
        >
          Boone · Banner Elk · Blowing Rock
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-5xl leading-[1.05] tracking-tight text-foreground md:text-7xl lg:text-[88px]"
        >
          Your Mountain
          <br />
          <span className="italic text-accent-soft">Escape</span> Starts Here
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-foreground/80 md:text-lg"
        >
          Luxury cabin rentals in Boone, Banner Elk, and Blowing Rock. Book
          direct and save up to 20%.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4"
        >
          <Link
            href="/cabins"
            className="inline-flex min-w-[220px] items-center justify-center rounded-full bg-accent px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-accent-soft hover:shadow-[0_0_40px_rgba(200,149,108,0.4)]"
          >
            Browse Our Cabins
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-w-[220px] items-center justify-center rounded-full border border-foreground/30 bg-foreground/[0.06] px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-foreground backdrop-blur-md transition-all duration-300 hover:border-foreground/60 hover:bg-foreground/10"
          >
            Plan Your Stay
          </Link>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity: indicatorOpacity }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/30 text-foreground/70"
        >
          <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
