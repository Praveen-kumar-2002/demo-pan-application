import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  BadgeCheck,
  Users,
} from "lucide-react";

import Container from "../layout/Container";

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-100 py-12">

      {/* Background Blur */}

      <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />

      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />

      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left */}

          <div>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
              ABOUT OUR COMPANY
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-blue-800 lg:text-5xl">
              India's Trusted
              <span className="text-blue-900">
                {" "}PAN Card{" "}
              </span>
              Service Portal
            </h1>

            <p className="mt-8 text-lg leading-8 text-blue-900">
              Our mission is to make PAN Card applications simple,
              secure and hassle-free. We provide a modern online
              platform where users can easily apply for a new PAN
              Card, correction, duplicate PAN and track their
              application status.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">

                <CheckCircle2 className="text-green-600" />

                <span className="text-blue-900">
                  Secure Online Application
                </span>

              </div>

              <div className="flex items-center gap-4">

                <CheckCircle2 className="text-green-600" />

                <span className="text-blue-900">
                  Government Guideline Based Process
                </span>

              </div>

              <div className="flex items-center gap-4">

                <CheckCircle2 className="text-green-600" />

                <span className="text-blue-900">
                  Real-Time Application Tracking
                </span>

              </div>

              <div className="flex items-center gap-4">

                <CheckCircle2 className="text-green-600" />

                <span className="text-blue-900">
                  Dedicated Customer Support
                </span>

              </div>

            </div>

            <div className="mt-12 flex flex-wrap gap-5">

              <Link
                href="/apply-pan/step-1"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-900 px-8 py-4 font-semibold text-white transition"
              >
                Apply PAN Card

                <ArrowRight size={18} />

              </Link>

              <Link
                href="/contact"
                className="rounded-xl border border-blue-900 px-8 py-4 font-semibold text-blue-900 transition "
              >
                Contact Us
              </Link>

            </div>

          </div>

          {/* Right */}

          <div>

            <div className="rounded-3xl bg-white p-10 shadow-2xl">

              <div className="grid gap-6">

                <div className="flex items-start gap-5 rounded-2xl bg-slate-50 p-6">

                  <div className="rounded-2xl bg-blue-100 p-4">

                    <ShieldCheck
                      className="text-blue-600"
                      size={30}
                    />

                  </div>

                  <div>

                    <h3 className="text-xl font-bold text-blue-900">
                      Safe & Secure
                    </h3>

                    <p className="mt-2 text-blue-900">
                      Advanced security to protect your personal
                      information and uploaded documents.
                    </p>

                  </div>

                </div>

                <div className="flex items-start gap-5 rounded-2xl bg-slate-50 p-6">

                  <div className="rounded-2xl bg-green-100 p-4">

                    <BadgeCheck
                      className="text-green-600"
                      size={30}
                    />

                  </div>

                  <div>

                    <h3 className="text-xl font-bold text-blue-900">
                      Trusted Service
                    </h3>

                    <p className="mt-2 text-blue-900">
                      Thousands of customers trust our professional
                      PAN Card application service.
                    </p>

                  </div>

                </div>

                <div className="flex items-start gap-5 rounded-2xl bg-slate-50 p-6">

                  <div className="rounded-2xl bg-purple-100 p-4">

                    <Users
                      className="text-purple-600"
                      size={30}
                    />

                  </div>

                  <div>

                    <h3 className="text-xl font-bold text-blue-900">
                      Expert Support
                    </h3>

                    <p className="mt-2 text-blue-900">
                      Friendly support team ready to help you during
                      every step of your application.
                    </p>

                  </div>

                </div>

              </div>

              {/* Bottom Card */}

              <div className="mt-10 rounded-2xl bg-gradient-to-r from-blue-900 to-sky-500 p-4 text-white text-center">

                <h3 className="text-3xl font-bold">
                  25,000+
                </h3>

                <p className="mt-2 text-blue-100">
                  Successfully Processed Applications
                </p>

              </div>

            </div>

          </div>

        </div>

      </Container>

    </section>
  );
}