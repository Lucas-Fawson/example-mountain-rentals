import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";

export const metadata: Metadata = {
  title: "Contact | Example Mountain Rentals",
  description:
    "Plan your stay in the NC High Country. Tell us what you're looking for and we'll help you find the perfect cabin.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <section className="bg-ink py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-5 md:gap-14 md:px-10">
          <div className="md:col-span-3">
            <ContactForm />
          </div>
          <div className="md:col-span-2">
            <ContactInfo />
          </div>
        </div>
      </section>
    </>
  );
}
