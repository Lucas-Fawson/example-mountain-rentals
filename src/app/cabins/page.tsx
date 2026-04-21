import Link from "next/link";
import type { Metadata } from "next";
import { CabinsHero } from "@/components/cabins/CabinsHero";
import { CabinListItem } from "@/components/cabins/CabinListItem";
import { properties } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Cabins | Example Mountain Rentals",
  description:
    "Hand-picked luxury cabin rentals across Boone, Banner Elk, Blowing Rock, and the NC High Country.",
};

export default function CabinsPage() {
  return (
    <>
      <CabinsHero />
      <section className="bg-ink py-20 md:py-28">
        <div className="mx-auto max-w-6xl space-y-8 px-6 md:space-y-10 md:px-10">
          {properties.map((property, index) => (
            <CabinListItem
              key={property.id}
              property={property}
              index={index}
              imageFirst={index % 2 === 0}
            />
          ))}
        </div>

        <div className="mx-auto mt-20 max-w-3xl px-6 text-center md:mt-24 md:px-10">
          <p className="font-display text-2xl leading-tight text-foreground md:text-3xl">
            Don&apos;t see what you&apos;re looking for?
          </p>
          <p className="mt-4 text-base text-muted md:text-lg">
            Tell us what you need and we&apos;ll match you with the perfect
            cabin.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex items-center rounded-full bg-accent px-8 py-4 text-sm font-medium uppercase tracking-[0.18em] text-ink transition-all duration-300 hover:bg-accent-soft hover:shadow-[0_0_32px_rgba(200,149,108,0.35)]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
