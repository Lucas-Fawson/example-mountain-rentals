"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { contactHeroImage } from "@/lib/data";

export function ContactHero() {
  return (
    <section className="relative h-[45svh] min-h-[360px] w-full overflow-hidden">
      <Image
        src={contactHeroImage}
        alt="Misty mountain morning in the High Country"
        fill
        priority
        sizes="100vw"
        className="object-cover scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/50 to-ink/90" />

      <div className="relative z-10 mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-6 text-center md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent-soft"
        >
          Get In Touch
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-display text-5xl leading-[1.05] tracking-tight text-foreground md:text-7xl"
        >
          Plan Your <span className="italic text-accent-soft">Stay</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-foreground/80 md:text-lg"
        >
          Tell us what you&apos;re looking for and we&apos;ll help you find
          the perfect cabin.
        </motion.p>
      </div>
    </section>
  );
}
