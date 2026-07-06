import { Nav } from "@/components/nav";
import { LumoraHero } from "@/components/lumora-hero";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Testimonials } from "@/components/testimonials";
import { Services } from "@/components/services";
import { Marquee } from "@/components/marquee";
import { CaseStudy } from "@/components/case-study";
import { Works } from "@/components/works";
import { CTA } from "@/components/cta";

export default function Home() {
  return (
    <main>
      <Nav />
      <LumoraHero />
      <Hero />
      <About />
      <Testimonials />
      <Services />
      <Marquee />
      <CaseStudy />
      <Works />
      <CTA />
    </main>
  );
}
