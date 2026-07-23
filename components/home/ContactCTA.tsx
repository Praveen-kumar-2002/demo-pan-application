import Link from "next/link";
import {
  ArrowRight,
  PhoneCall,
  ShieldCheck,
  Clock3,
  CheckCircle2,
} from "lucide-react";

import Container from "../layout/Container";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden py-24">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500" />

      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

      <Container>

        <div className="relative z-10">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* Left */}

            <div>

              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white">
                APPLY TODAY
              </span>

              <h2 className="mt-6 text-4xl font-bold leading-tight text-white lg:text-5xl">
                Ready To Apply For
                <br />
                Your PAN Card?
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-blue-100">
                Complete your PAN Card application online in just a
                few minutes with our fast, secure and reliable
                platform.
              </p>

              <div className="mt-10 flex flex-wrap gap-5">

                <Link
                  href="/apply-pan/step-1"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 transition hover:scale-105"
                >
                  Apply Now

                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/track-status"
                  className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-blue-700"
                >
                  Track Status
                </Link>

              </div>

            </div>

            {/* Right */}

            <div>

              <div className="rounded-3xl bg-white p-8 shadow-2xl">

                <h3 className="text-2xl font-bold text-slate-900">
                  Why Apply With Us?
                </h3>

                <div className="mt-8 space-y-6">

                  <div className="flex items-center gap-4">

                    <ShieldCheck className="text-green-600" />

                    <span className="font-medium text-slate-700">
                      Secure & Encrypted Application
                    </span>

                  </div>

                  <div className="flex items-center gap-4">

                    <Clock3 className="text-orange-500" />

                    <span className="font-medium text-slate-700">
                      Fast Processing
                    </span>

                  </div>

                  <div className="flex items-center gap-4">

                    <CheckCircle2 className="text-blue-600" />

                    <span className="font-medium text-slate-700">
                      Real-Time Status Tracking
                    </span>

                  </div>

                  <div className="flex items-center gap-4">

                    <PhoneCall className="text-purple-600" />

                    <span className="font-medium text-slate-700">
                      Dedicated Customer Support
                    </span>

                  </div>

                </div>

                {/* Card */}

                <div className="mt-10 rounded-2xl bg-slate-100 p-6">

                  <h4 className="text-xl font-bold text-slate-900">
                    Need Help?
                  </h4>

                  <p className="mt-3 leading-7 text-slate-600">
                    Our support team is available to assist you during
                    every step of your PAN Card application.
                  </p>

                  <div className="mt-6 flex items-center gap-4">

                    <PhoneCall className="text-blue-600" />

                    <span className="font-bold text-slate-900">
                      +91 98765 43210
                    </span>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </Container>

    </section>
  );
}