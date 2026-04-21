"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { reviews } from "@/lib/data";

export function Reviews() {
  return (
    <section className="relative bg-cream py-24 text-ink-text md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
            Guest Stories
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-tight text-ink-text md:text-6xl">
            What Our Guests Say
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:mt-16 md:grid-cols-3 md:gap-8">
          {reviews.map((review, i) => (
            <motion.figure
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col rounded-2xl border border-ink-text/10 bg-white p-8 shadow-[0_1px_2px_rgba(26,29,35,0.04)] md:p-10"
            >
              <div className="flex gap-1 text-accent">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-accent"
                    strokeWidth={1.5}
                  />
                ))}
              </div>
              <blockquote className="mt-6 flex-1 font-display text-xl italic leading-relaxed text-ink-text/90 md:text-[1.35rem]">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-7 border-t border-ink-text/10 pt-5 text-sm">
                <p className="font-medium text-ink-text">{review.name}</p>
                <p className="mt-0.5 text-ink-text/60">
                  {review.location} · {review.date}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.18em] text-accent">
                  {review.property}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
