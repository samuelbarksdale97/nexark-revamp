import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Promise } from "@/components/sections/Promise";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Proof } from "@/components/sections/Proof";
import { CTABand } from "@/components/sections/CTABand";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Promise />
      <HowItWorks />
      <Proof />
      <CTABand />
    </>
  );
}
