import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";

import Process from "@/components/home/Process";
import FAQ from "@/components/home/FAQ";
import ContactCTA from "@/components/home/ContactCTA";
import WhyChooseUs from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Process />
      {/* <FAQ /> */}
      {/* <ContactCTA /> */}
    </>
  );
}