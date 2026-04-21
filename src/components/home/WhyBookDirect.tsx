"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
} from "framer-motion";
import { BadgeDollarSign, ShieldCheck, Phone } from "lucide-react";

type StatCard = {
  icon: typeof BadgeDollarSign;
  prefix?: string;
  to: number;
  suffix?: string;
  display?: string;
  label: string;
  description: string;
};

const cards: StatCard[] = [
  {
    icon: BadgeDollarSign,
    to: 20,
    suffix: "%",
    label: "Average savings vs. Airbnb",
    description:
      "No platform fees. No service charges. No inflated cleaning fees. Just the cabin and the mountains.",
  },
  {
    icon: ShieldCheck,
    prefix: "$",
    to: 0,
    display: "$0",
    label: "Hidden fees",
    description:
      "The price you see is the price you pay. No surprises at checkout.",
  },
  {
    icon: Phone,
    to: 2,
    display: "< 2hr",
    label: "Average response time",
    description:
      "Talk directly to our team. Real people who know every cabin by name, not a chatbot.",
  },
];

function Counter({
  value,
  inView,
  delay = 0,
  prefix,
  suffix,
  display,
}: {
  value: number;
  inView: boolean;
  delay?: number;
  prefix?: string;
  suffix?: string;
  display?: string;
}) {
  const mv = useMotionValue(0);
  const [rendered, setRendered] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const unsub = mv.on("change", (v) => setRendered(Math.round(v)));
    return unsub;
  }, [mv]);

  useEffect(() => {
    if (inView && !started.current) {
      started.current = true;
      const timer = setTimeout(() => {
        animate(mv, value, { duration: 1.6, ease: "easeOut" });
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [inView, value, delay, mv]);

  if (display) {
    return <span>{display}</span>;
  }

  return (
    <span className="tabular-nums">
      {prefix}
      {rendered}
      {suffix}
    </span>
  );
}

function PriceComparison({ inView }: { inView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-20 max-w-4xl overflow-hidden rounded-3xl border border-divider/70 bg-surface/60 backdrop-blur-sm md:mt-24"
    >
      <div className="grid grid-cols-1 md:grid-cols-2">
        {/* Airbnb side */}
        <div className="relative border-b border-divider/70 p-8 opacity-85 md:border-b-0 md:border-r md:p-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
            On Airbnb
          </p>
          <div className="mt-8 space-y-3.5">
            <AirbnbRow
              inView={inView}
              delay={0.1}
              label="Cabin"
              value="$245/night"
            />
            <AirbnbRow
              inView={inView}
              delay={0.4}
              label="+ Service fee"
              value="$68"
            />
            <AirbnbRow
              inView={inView}
              delay={0.7}
              label="+ Cleaning fee"
              value="$45"
            />
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 1.0 }}
            className="mt-7 border-t border-divider pt-5"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              Total per night
            </p>
            <p className="font-display text-4xl text-foreground/60 line-through decoration-accent/70 decoration-[3px] md:text-5xl">
              $358
            </p>
          </motion.div>
        </div>

        {/* Book Direct side */}
        <div className="relative bg-gradient-to-br from-accent/10 via-accent/5 to-transparent p-8 md:p-10">
          <div className="absolute right-6 top-6 rounded-full bg-accent px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-ink">
            Best Price
          </div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
            Book Direct
          </p>
          <div className="mt-8 space-y-3.5">
            <DirectRow
              inView={inView}
              delay={0.2}
              label="Cabin"
              value="$245/night"
            />
            <DirectRow
              inView={inView}
              delay={0.5}
              label="Service fee"
              value="$0"
              zero
            />
            <DirectRow
              inView={inView}
              delay={0.8}
              label="Cleaning fee"
              value="$0"
              zero
            />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.6,
              delay: 1.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-7 border-t border-accent/30 pt-5"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              Total per night
            </p>
            <p className="font-display text-4xl text-foreground md:text-5xl">
              $245
            </p>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 1.3 }}
        className="border-t border-divider/70 bg-ink/70 px-6 py-6 text-center md:px-10"
      >
        <p className="font-display text-xl text-foreground md:text-2xl">
          That&apos;s <span className="text-accent">$113 back</span> in your
          pocket.{" "}
          <span className="italic text-foreground/70">
            Every single night.
          </span>
        </p>
      </motion.div>
    </motion.div>
  );
}

function AirbnbRow({
  label,
  value,
  inView,
  delay,
}: {
  label: string;
  value: string;
  inView: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -8 }}
      transition={{ duration: 0.5, delay }}
      className="flex items-center justify-between text-sm text-foreground/80"
    >
      <span>{label}</span>
      <span className="font-medium">{value}</span>
    </motion.div>
  );
}

function DirectRow({
  label,
  value,
  zero,
  inView,
  delay,
}: {
  label: string;
  value: string;
  zero?: boolean;
  inView: boolean;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 8 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 8 }}
      transition={{ duration: 0.5, delay }}
      className="flex items-center justify-between text-sm"
    >
      <span className="text-foreground/80">{label}</span>
      <span
        className={`font-medium ${
          zero ? "font-display text-lg text-accent" : "text-foreground"
        }`}
      >
        {value}
      </span>
    </motion.div>
  );
}

export function WhyBookDirect() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative bg-ink py-24 md:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-divider/80 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
            The Better Way
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-tight text-foreground md:text-6xl">
            Why Book Direct?
          </h2>
          <p className="mt-5 text-base text-muted md:text-lg">
            Skip the platform. Save the money. Get the service.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-3 md:gap-8">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col rounded-2xl border border-divider/70 bg-surface/50 p-8 transition-colors duration-300 hover:border-accent/40 md:p-10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <p className="mt-8 font-display text-5xl text-foreground md:text-6xl">
                  <Counter
                    value={card.to}
                    inView={inView}
                    delay={300 + i * 150}
                    prefix={card.prefix}
                    suffix={card.suffix}
                    display={card.display}
                  />
                </p>
                <p className="mt-3 text-sm font-medium text-foreground">
                  {card.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <PriceComparison inView={inView} />
      </div>
    </section>
  );
}
