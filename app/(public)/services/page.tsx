import Container from "@/components/layout/Container";

import ServicesHero from "@/components/services/ServicesHero";
import ServiceCards from "@/components/services/ServiceCards";
import ProcessSection from "@/components/services/ProcessSection";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import PricingSection from "@/components/services/PricingSection";
import FAQ from "@/components/services/FAQ";
import CTA from "@/components/services/CTA";

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <ServicesHero />

      <main className="bg-slate-50">

        {/* Service Cards */}
        <ServiceCards />

        {/* Process */}
        <ProcessSection />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Pricing */}
        <PricingSection />

        {/* FAQ */}
        {/* <FAQ /> */}

        {/* CTA */}
        {/* <CTA /> */}

      </main>
    </>
  );
}