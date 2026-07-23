import {
  Target,
  Eye,
  CheckCircle2,
} from "lucide-react";

import Container from "../layout/Container";

export default function MissionVision() {
  return (
    <section className="bg-white py-12">
      <Container>
        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
            OUR VALUES
          </span>

          <h2 className="mt-5 text-4xl font-bold text-blue-900 lg:text-5xl">
            Mission & Vision
          </h2>

          <p className="mt-6 text-lg leading-8 text-blue-900">
            We are committed to delivering secure, transparent and
            technology-driven PAN Card services for every citizen.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Mission */}

          <div className="group rounded-3xl border border-blue-900 shadow-2xl bg-white p-10 transition-all duration-300 hover:-translate-y-2 ">

            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-100">

              <Target
                size={40}
                className="text-blue-900"
              />

            </div>

            <h3 className="text-3xl font-bold text-blue-900">
              Our Mission
            </h3>

            <p className="mt-6 leading-8 text-blue-900">
              Our mission is to simplify PAN Card related services
              through a secure digital platform that allows users to
              apply, update and track their applications with complete
              transparency.
            </p>

            <div className="mt-8 space-y-5">

              <div className="flex items-center gap-3">

                <CheckCircle2 className="text-green-600" />

                <span className="text-blue-900">Simple Online Process</span>

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle2 className="text-green-600" />

                <span className="text-blue-900">Fast Application Processing</span>

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle2 className="text-green-600" />

                <span className="text-blue-900">Secure Document Handling</span>

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle2 className="text-green-600" />

                <span className="text-blue-900">Professional Customer Support</span>

              </div>

            </div>

          </div>

          {/* Vision */}

          <div className="group rounded-3xl border border-slate-200 bg-gradient-to-br from-blue-600 to-sky-500 p-10 text-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/20">

              <Eye
                size={40}
                className="text-white"
              />

            </div>

            <h3 className="text-3xl font-bold">
              Our Vision
            </h3>

            <p className="mt-6 leading-8 text-blue-100">
              To become India's most trusted and technology-driven
              digital PAN Card service platform by providing
              transparent, secure and customer-friendly solutions.
            </p>

            <div className="mt-8 space-y-5">

              <div className="flex items-center gap-3">

                <CheckCircle2 />

                <span>Digital First Experience</span>

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle2 />

                <span>Innovation & Automation</span>

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle2 />

                <span>Customer Satisfaction</span>

              </div>

              <div className="flex items-center gap-3">

                <CheckCircle2 />

                <span>Reliable Government Services</span>

              </div>

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}