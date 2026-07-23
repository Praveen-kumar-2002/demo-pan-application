import {
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const plans = [
  {
    title: "New PAN Card",
    price: "₹299",
    popular: false,
    features: [
      "New PAN Application",
      "Document Verification",
      "Application Tracking",
      "Email Support",
    ],
  },
  {
    title: "PAN Correction",
    price: "₹399",
    popular: true,
    features: [
      "Correction Request",
      "Document Verification",
      "Priority Processing",
      "Application Tracking",
    ],
  },
  {
    title: "Duplicate PAN",
    price: "₹349",
    popular: false,
    features: [
      "Duplicate PAN Request",
      "Fast Processing",
      "Application Tracking",
      "Customer Support",
    ],
  },
];

export default function PricingSection() {
  return (
    <section className="bg-white py-12">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900 text-blue-900">
            PRICING
          </span>

          <h2 className="mt-5 text-4xl font-bold text-blue-900">
            Affordable PAN Card Services
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-lg text-blue-900">
            Transparent pricing with no hidden charges.
          </p>

        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {plans.map((plan) => (

            <div
              key={plan.title}
              className={`relative rounded-3xl border p-8 shadow-lg transition hover:-translate-y-2 hover:shadow-2xl
                ${
                  plan.popular
                    ? "border-blue-600 bg-blue-900 text-white"
                    : "border-blue-200 bg-white text-blue-900"
                }`}
            >

              {plan.popular && (

                <span className="absolute right-6 top-6 rounded-full bg-white px-4 py-1 text-sm font-bold text-blue-600">
                  MOST POPULAR
                </span>

              )}

              <h3 className="text-2xl font-bold">
                {plan.title}
              </h3>

              <div className="mt-6">

                <span className="text-3xl font-extrabold">
                  {plan.price}
                </span>

              </div>

              <div className="mt-8 space-y-4">

                {plan.features.map((feature) => (

                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >

                    <CheckCircle2
                      size={20}
                      className={
                        plan.popular
                          ? "text-white"
                          : "text-green-600"
                      }
                    />

                    <span className={
                        plan.popular
                          ? "text-white"
                          : "text-blue-900"
                      }>{feature}</span>

                  </div>

                ))}

              </div>

              <Link
                href="/apply-pan/step-1"
                className={`mt-10 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 font-semibold transition
                  ${
                    plan.popular
                      ? "bg-white text-blue-600 hover:bg-slate-100"
                      : "bg-blue-600 text-white hover:bg-blue-700"
                  }`}
              >
                Apply Now

                <ArrowRight size={18} />

              </Link>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}