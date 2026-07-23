import {
  ShieldCheck,
  Clock3,
  BadgeCheck,
  Headphones,
  FileCheck2,
  Wallet,
  CheckCircle2,
} from "lucide-react";

import Container from "../layout/Container";

const features = [
  {
    title: "100% Secure Process",
    description:
      "Your personal information is protected with advanced security.",
    icon: ShieldCheck,
    color: "text-blue-600 bg-blue-100",
  },
  {
    title: "Fast Processing",
    description:
      "Quick verification and faster application processing.",
    icon: Clock3,
    color: "text-green-600 bg-green-100",
  },
  {
    title: "Government Compliance",
    description:
      "Application process follows official guidelines.",
    icon: BadgeCheck,
    color: "text-purple-600 bg-purple-100",
  },

  {
    title: "Secure Payments",
    description:
      "Multiple secure payment methods with encrypted checkout.",
    icon: Wallet,
    color: "text-pink-600 bg-pink-100",
  },
];

const stats = [
  {
    value: "25K+",
    label: "Applications",
  },
  {
    value: "99%",
    label: "Success Rate",
  },
  {
    value: "24x7",
    label: "Support",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-slate-50 py-24">
      <Container>

        {/* Section Heading */}
        <div className="mx-auto mb-20 max-w-4xl text-center">

          <span className="inline-flex rounded-full bg-blue-100 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-blue-700">
            WHY CHOOSE US
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight text-blue-900 md:text-4xl lg:text-5xl">
            Trusted PAN Card Service Platform
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-900">
            We make the PAN Card application process faster,
            simpler and more secure with expert guidance and
            reliable online support.
          </p>

        </div>

        {/* Content */}
        <div className="grid gap-16 lg:grid-cols-2">

          {/* Left */}
          <div>

            <div className="space-y-6">

              {features.map((feature) => {

                const Icon = feature.icon;

                return (

                  <div
                    key={feature.title}
                    className="flex items-start gap-5 rounded-3xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >

                    <div
                      className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${feature.color}`}
                    >
                      <Icon size={30} />
                    </div>

                    <div>

                      <h3 className="text-2xl font-bold text-blue-900">
                        {feature.title}
                      </h3>

                      <p className="mt-2 leading-8 text-blue-900">
                        {feature.description}
                      </p>

                    </div>

                  </div>

                );

              })}

            </div>

          </div>

          {/* Right */}
          <div>

            <div className="rounded-3xl bg-white p-10 shadow-2xl">

              <h3 className="text-3xl font-bold text-blue-900">
                Why Thousands Trust Us
              </h3>

              <p className="mt-4 leading-8 text-blue-900">
                Experience a modern, secure and hassle-free
                application process from start to finish.
              </p>

              <div className="mt-10 space-y-5">

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-600" />
                  <span className="text-blue-900">Easy Online Application</span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-600" />
                  <span className="text-blue-900">Document Verification</span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-600" />
                  <span className="text-blue-900">Real-Time Status Tracking</span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-600" />
                  <span className="text-blue-900">Secure Online Payment</span>
                </div>

                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-green-600" />
                  <span className="text-blue-900">Expert Customer Support</span>
                </div>

              </div>

              <div className="mt-12 grid grid-cols-3 gap-5">

                {stats.map((item) => (

                  <div
                    key={item.label}
                    className="rounded-2xl bg-blue-900 p-4 text-center text-white"
                  >

                    <h4 className="text-3xl font-bold ">
                      {item.value}
                    </h4>

                    <p className="mt-2 text-sm text-blue-100">
                      {item.label}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}