import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  FileCheck,
  ShieldCheck,
  Clock3,
} from "lucide-react";

import Container from "../layout/Container";

const features = [
  "100% Secure Application",
  "Quick Verification",
  "Government Compliant",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-100">

      {/* Background Blur */}

      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />

      <Container>

        <div className="grid min-h-[85vh] items-center gap-14 py-16 lg:grid-cols-2">

          {/* Left */}

          <div>

            <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
              India's Trusted PAN Card Service
            </span>

            <h1 className="mt-6 text-4xl font-[600] leading-tight text-blue-900 lg:text-5xl">
              Apply Your
              <span className="text-blue-900"> PAN Card </span>
              Online In Minutes
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-blue-900">
              Fast, secure and hassle-free PAN Card application
              with real-time application tracking and expert
              support throughout the process.
            </p>

            {/* Features */}

            <div className="mt-8 space-y-4">

              {features.map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={22}
                    className="text-green-600"
                  />

                  <span className="font-medium text-blue-900">
                    {item}
                  </span>

                </div>

              ))}

            </div>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="/apply-pan/step-1"
                className="inline-flex items-center gap-2 rounded-xl text-white px-8 py-4  transition bg-blue-900"
              >
                Apply Now

                <ArrowRight size={18} />
              </Link>

              <Link
                href="/track-status"
                className="rounded-xl border border-blue-600 px-8 py-4 font-semibold text-blue-900 transition hover:bg-blue-600 hover:text-white"
              >
                Track Status
              </Link>

            </div>

          </div>

          {/* Right */}

          <div className="relative">

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">

              <div className="mb-8 flex items-center gap-4">

                <div className="rounded-xl bg-blue-900 p-4">

                  <CreditCard
                    size={36}
                    className="ttext-blue-900"
                  />

                </div>

                <div>

                  <h2 className="text-2xl font-bold text-blue-900">
                    PAN Card Application
                  </h2>

                  <p className="text-blue-900">
                    Start your application today
                  </p>

                </div>

              </div>

              <div className="space-y-6">

                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-5">

                  <div className="flex items-center gap-4">

                    <FileCheck className="text-blue-900" />

                    <span className="font-medium text-blue-900">
                      Documents Verification
                    </span>

                  </div>

                  <span className="font-semibold text-green-600">
                    Ready
                  </span>

                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-5">

                  <div className="flex items-center gap-4">

                    <ShieldCheck className="text-green-600" />

                    <span className="font-medium text-green-600">
                      Secure Submission
                    </span>

                  </div>

                  <span className="font-semibold text-green-600">
                    Active
                  </span>

                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-50 p-5">

                  <div className="flex items-center gap-4">

                    <Clock3 className="text-orange-500" />

                    <span className="font-medium text-orange-500">
                      Processing Time
                    </span>

                  </div>

                  <span className="font-semibold text-green-600">
                    24 - 48 Hours
                  </span>

                </div>

              </div>

              {/* Bottom Card */}

              <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-900 to-sky-500 p-4 text-white">

                <h3 className="text-xl font-bold">
                  Trusted by Thousands
                </h3>

                <p className="mt-2 text-blue-100">
                  Safe • Secure • Reliable PAN Application
                </p>

              </div>

            </div>

            {/* Floating Card */}

          

          </div>

        </div>

      </Container>

    </section>
  );
}