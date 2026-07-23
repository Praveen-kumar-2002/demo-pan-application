import Container from "@/components/layout/Container";

import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";
import FAQ from "@/components/contact/FAQ";
import ContactCTA from "@/components/contact/ContactCTA";

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <main className="bg-slate-50 py-16">

        <Container>

          {/* Contact Info */}

          <ContactInfo />

          {/* Contact Form */}

          <div className="mt-14">
            <ContactForm />
          </div>

          {/* FAQ */}

          {/* <div className="mt-20">
            <FAQ />
          </div> */}

          {/* CTA */}

          {/* <div className="mt-20">
            <ContactCTA />
          </div> */}

        </Container>

      </main>
    </>
  );
}