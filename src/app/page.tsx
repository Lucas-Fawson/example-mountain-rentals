import { Hero } from "@/components/home/Hero";
import { WhyBookDirect } from "@/components/home/WhyBookDirect";
import { FeaturedCabins } from "@/components/home/FeaturedCabins";
import { Experience } from "@/components/home/Experience";
import { Reviews } from "@/components/home/Reviews";
import { HomeCTA } from "@/components/home/HomeCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyBookDirect />
      <FeaturedCabins />
      <Experience />
      <Reviews />
      <HomeCTA />
    </>
  );
}
