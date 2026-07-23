import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 px-10 py-16 text-center text-white shadow-2xl">

      <h2 className="text-4xl font-bold">
        Need Instant Assistance?
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100">
        Our PAN experts are available to help you with
        application, correction, reprint and status related queries.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-5 sm:flex-row">

        <Link
          href="/apply-pan/step-1"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 transition hover:bg-slate-100"
        >
          Apply PAN
          <ArrowRight size={18} />
        </Link>

        <Link
          href="/track-status"
          className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-blue-700"
        >
          Track Status
        </Link>

      </div>

    </section>
  );
}