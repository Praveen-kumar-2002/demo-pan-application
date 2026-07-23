import Container from "@/components/layout/Container";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-blue-600 to-indigo-700 py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center text-white">

          <span className="rounded-full bg-white/20 px-5 py-2 text-sm font-semibold backdrop-blur">
            CONTACT US
          </span>

          <h1 className="mt-6 text-4xl font-bold">
            We're Here To Help
          </h1>

          <p className="mt-5 text-lg text-blue-100">
            Have questions regarding PAN Card services?
            Contact our expert support team and we'll assist you quickly.
          </p>

        </div>
      </Container>
    </section>
  );
}