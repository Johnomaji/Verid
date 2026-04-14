import Hero from "@/components/landing/Hero";
import Ticker from "@/components/landing/Ticker";
import Problem from "@/components/landing/Problem";
import Solution from "@/components/landing/Solution";
import HowItWorks from "@/components/landing/HowItWorks";
import WhySolana from "@/components/landing/WhySolana";
import Roadmap from "@/components/landing/Roadmap";
import Team from "@/components/landing/Team";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <Problem />
      <Solution />
      <HowItWorks />
      <WhySolana />
      <Roadmap />
      <Team />
      <CTA />
      <Footer />
    </>
  );
}
