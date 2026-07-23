import Container from "@/components/layout/Container";
import { ShieldCheck } from "lucide-react";

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-900 via-blue-600 to-indigo-700 py-24">

      {/* Background Blur */}

      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

      <Container>

        <div className="mx-auto max-w-4xl text-center text-white">

          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2 backdrop-blur">

            <ShieldCheck size={18} />

            <span className="font-semibold">
              PAN Card Services
            </span>

          </div>

          <h1 className="mt-8 text-4xl font-semibold leading-tight md:text-5xl">
            Complete PAN Card
            <br />
            Services Under One Roof
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            Apply for a new PAN Card, correction,
            duplicate PAN, e-PAN download,
            Aadhaar linking and track your application
            with our secure online platform.
          </p>

        </div>

      </Container>

    </section>
  );
}