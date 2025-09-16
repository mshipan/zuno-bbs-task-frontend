import AnimationSectionFour from "@/components/modules/homepage/AnimationSectionFour";
import AnimationSectionOne from "@/components/modules/homepage/AnimationSectionOne";
import AnimationSectionThree from "@/components/modules/homepage/AnimationSectionThree";
import AnimationSectionTwo from "@/components/modules/homepage/AnimationSectionTwo";
import Faq from "@/components/modules/homepage/Faq";
import GridSection from "@/components/modules/homepage/GridSection";
import Hero from "@/components/modules/homepage/Hero";

export default function Home() {
  return (
    <main className="relative z-10 pb-[100vh] ">
      <Hero />
      <AnimationSectionOne />
      <AnimationSectionTwo />
      <AnimationSectionThree />
      <AnimationSectionFour />
      <GridSection />
      <Faq />
    </main>
  );
}
