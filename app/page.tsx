import Hero from "../components/Hero/Hero";
import Services from "../components/Services/Services";
import Marquee from "../components/Marquee/Marquee";
import CTA from "../components/CTA/CTA";
import ImageMarquee from "../components/ImageMarquee/ImageMarquee";
import About from "../components/About/About";
import StackingCards from "../components/StackingCards/StackingCards";
import InnovationMarquee from "../components/InnovationMarquee/InnovationMarquee";
import BottomCTA from "../components/BottomCTA/BottomCTA";

export const metadata = {
  title: "Medhawk Innovatives | Medical & Assistive Machinery Distributor",
  description: "Specialized B2B supplier of high-precision scientific, medical, and surgical equipment headquartered in Bhubaneswar, Odisha. Explore our 35 certified products across 5 categories.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Marquee />
      <CTA />
      <ImageMarquee />
      <About />
      <StackingCards />
      <InnovationMarquee />
      <BottomCTA />
    </>
  );
}
