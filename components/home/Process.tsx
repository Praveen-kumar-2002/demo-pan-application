import {
  FileText,
  Upload,
  CreditCard,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

import Container from "../layout/Container";

const steps = [
  {
    id: "01",
    title: "Fill Application",
    description:
      "Complete the online PAN Card application form with accurate personal details.",
    icon: FileText,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: "02",
    title: "Upload Documents",
    description:
      "Upload Aadhaar Card, Photo, Signature and other required documents securely.",
    icon: Upload,
    color: "bg-green-100 text-green-600",
  },
  {
    id: "03",
    title: "Secure Payment",
    description:
      "Pay securely using multiple payment methods with encrypted transactions.",
    icon: CreditCard,
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: "04",
    title: "Application Complete",
    description:
      "Your application is submitted successfully. Track the status anytime online.",
    icon: CheckCircle2,
    color: "bg-purple-100 text-purple-600",
  },
];

export default function Process() {
  return (
    <section className="bg-white py-12">
      <Container>
        {/* Heading */}

        <div className="mx-auto mb-20 max-w-3xl text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
            APPLICATION PROCESS
          </span>

          <h2 className="mt-5 text-4xl font-bold text-blue-900 lg:text-5xl">
            Simple 4 Step Process
          </h2>

          <p className="mt-6 text-lg leading-8 text-blue-900">
            Apply for your PAN Card in just a few simple steps with a secure and
            hassle-free experience.
          </p>
        </div>

        {/* Timeline */}

        <div className="relative grid gap-8 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className="group relative rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl"
              >
                {/* Step Number */}

                <div className="mb-6 flex items-center justify-between">
                  <span className="text-4xl font-black text-blue-900">
                    {step.id}
                  </span>

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${step.color}`}
                  >
                    <Icon size={30} />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-blue-900">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-blue-900">
                  {step.description}
                </p>

                {/* Arrow */}

                {index !== steps.length - 1 && (
                  <div className="absolute -right-5 top-1/2 hidden -translate-y-1/2 lg:block">
                    <ArrowRight
                      size={32}
                      className="text-blue-900"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Card */}

        <div className="mt-20 rounded-3xl bg-gradient-to-r from-blue-900 to-sky-500 p-10 text-center text-white shadow-xl">
          <h3 className="text-3xl font-bold">
            Start Your PAN Card Application Today
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-blue-100">
            Join thousands of satisfied users who trust our secure and reliable
            PAN Card application platform.
          </p>

          <a
            href="/apply-pan/step-1"
            className="mt-8 inline-flex rounded-xl bg-white px-8 py-4 font-semibold text-blue-900 transition hover:scale-105"
          >
            Apply Now
          </a>
        </div>
      </Container>
    </section>
  );
}