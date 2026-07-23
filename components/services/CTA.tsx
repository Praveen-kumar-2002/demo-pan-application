import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 py-24">

      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="mx-auto max-w-5xl px-6 text-center text-white">

        <span className="rounded-full bg-white/20 px-5 py-2 text-sm font-semibold backdrop-blur">
          GET STARTED TODAY
        </span>

        <h2 className="mt-6 text-5xl font-bold leading-tight">
          Apply For Your PAN Card
          <br />
          In Just A Few Minutes
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
          Fast, secure and hassle-free PAN Card services.
          Our experts are ready to assist you throughout the
          application process.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">

          <Link
            href="/apply-pan/step-1"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 transition hover:bg-slate-100"
          >
            Apply Now
            <ArrowRight size={20} />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-blue-700"
          >
            <Phone size={20} />
            Contact Us
          </Link>

        </div>

      </div>

    </section>
  );
}