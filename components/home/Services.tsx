import Link from "next/link";
import {
  CreditCard,
  RefreshCcw,
  Download,
  SearchCheck,
  Link2,
  FileText,
  ArrowRight,
} from "lucide-react";

import Container from "../layout/Container";

const services = [
  {
    title: "New PAN Card",
    description:
      "Apply for a new PAN Card with a simple and secure online process.",
    icon: CreditCard,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "PAN Correction",
    description:
      "Update or correct your PAN Card details quickly and securely.",
    icon: RefreshCcw,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Duplicate PAN",
    description:
      "Request a duplicate PAN Card if your original is lost or damaged.",
    icon: FileText,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Download e-PAN",
    description:
      "Download your digitally signed e-PAN anytime from your dashboard.",
    icon: Download,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Track Status",
    description:
      "Track your PAN application in real-time with your application ID.",
    icon: SearchCheck,
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "Aadhaar Linking",
    description:
      "Link your Aadhaar with your PAN Card quickly and safely.",
    icon: Link2,
    color: "bg-cyan-100 text-cyan-600",
  },
];

export default function Services() {
  return (
    <section className="bg-white py-12">

      <Container>

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
            OUR SERVICES
          </span>

          <h2 className="mt-5 text-4xl font-bold text-blue-900 lg:text-5xl">
            PAN Card Services
          </h2>

          <p className="mt-6 text-lg leading-8 text-blue-900">
            We provide complete PAN Card solutions with a
            secure, fast and user-friendly experience.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => {

            const Icon = service.icon;

            return (

              <div
                key={service.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl"
              >

                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${service.color}`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-bold text-blue-900">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-blue-900">
                  {service.description}
                </p>

                <Link
                  href="/apply-pan/step-1"
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-900 transition group-hover:gap-4"
                >
                  Apply Now

                  <ArrowRight size={18} />
                </Link>

              </div>

            );
          })}

        </div>

      </Container>

    </section>
  );
}