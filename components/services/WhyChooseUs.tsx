import {
  ShieldCheck,
  Clock3,
  Headphones,
  BadgeIndianRupee,
  Lock,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    title: "100% Secure Process",
    description:
      "Your personal information is protected with enterprise-grade security.",
    icon: ShieldCheck,
  },
  {
    title: "Fast Processing",
    description:
      "Quick document verification and faster PAN application processing.",
    icon: Clock3,
  },
  {
    title: "Expert Support",
    description:
      "Our PAN specialists are available to assist you at every step.",
    icon: Headphones,
  },
  {
    title: "Affordable Pricing",
    description:
      "Transparent pricing with no hidden charges or unexpected fees.",
    icon: BadgeIndianRupee,
  },
  {
    title: "Encrypted Data",
    description:
      "All documents and personal information are securely encrypted.",
    icon: Lock,
  },
  {
    title: "Trusted Platform",
    description:
      "Thousands of customers trust our reliable PAN application service.",
    icon: CheckCircle2,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-12">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
            WHY CHOOSE US
          </span>

          <h2 className="mt-5 text-4xl font-bold text-blue-900">
            Trusted PAN Card Service Platform
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-lg text-blue-900">
            We provide secure, reliable and hassle-free PAN Card services
            with dedicated customer support.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {

            const Icon = feature.icon;

            return (

              <div
                key={feature.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-600 hover:shadow-xl"
              >

                <div className="inline-flex rounded-2xl bg-blue-100 p-4 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">

                  <Icon size={30} />

                </div>

                <h3 className="mt-6 text-2xl font-bold text-blue-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-blue-900">
                  {feature.description}
                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}