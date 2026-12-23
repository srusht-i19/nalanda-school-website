import { CampusStrip } from "@/components/sections/campus-strip";
import { CtaBand } from "@/components/sections/cta-band";
import { HomeHero } from "@/components/sections/home-hero";
import { HomePhilosophy } from "@/components/sections/home-philosophy";
import { ProgramCards } from "@/components/sections/program-cards";
import { StatsStrip } from "@/components/sections/stats-strip";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyUs } from "@/components/sections/why-us";

export default function Home() {
  return (
    <>
      <HomeHero />
      <StatsStrip />
      <HomePhilosophy />
      <WhyUs />
      <ProgramCards />
      <CampusStrip />
      <Testimonials />
      <CtaBand />
    </>
  );
}
