import { Nav } from "@/components/Nav";
import { ScrollReveal } from "@/components/ScrollReveal";
import { AiResearch } from "@/components/sections/AiResearch";
import { Contact, Footer, WhyUs } from "@/components/sections/Closing";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { FactBand, Problem } from "@/components/sections/Overview";
import { Pricing } from "@/components/sections/Pricing";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Features />
        <FactBand />
        <Problem />
        <AiResearch />
        <Pricing />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
