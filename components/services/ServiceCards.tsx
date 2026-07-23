import Link from "next/link";
import {
  CreditCard,
  FilePenLine,
  Copy,
  Download,
  Link2,
  Search,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    title: "New PAN Card",
    description:
      "Apply online for a brand new PAN Card with quick verification and fast processing.",
    icon: CreditCard,
    color: "bg-blue-100 text-blue-600",
    href: "/apply-pan/step-1",
  },
  {
    title: "PAN Correction",
    description:
      "Update your name, DOB, address, father's name or any incorrect details.",
    icon: FilePenLine,
    color: "bg-green-100 text-green-600",
    href: "/apply-pan/step-1",
  },
  {
    title: "Duplicate PAN",
    description:
      "Lost or damaged PAN Card? Request a duplicate PAN Card online.",
    icon: Copy,
    color: "bg-purple-100 text-purple-600",
    href: "/apply-pan/step-1",
  },
  {
    title: "e-PAN Download",
    description:
      "Download your digitally signed e-PAN instantly after approval.",
    icon: Download,
    color: "bg-orange-100 text-orange-600",
    href: "/track-status",
  },
  {
    title: "Aadhaar Link",
    description:
      "Link your Aadhaar with your PAN Card to comply with government regulations.",
    icon: Link2,
    color: "bg-pink-100 text-pink-600",
    href: "/apply-pan/step-1",
  },
  {
    title: "Track Status",
    description:
      "Check the latest status of your PAN Card application in real time.",
    icon: Search,
    color: "bg-cyan-100 text-cyan-600",
    href: "/track-status",
  },
];

export default function ServiceCards() {
  return (
    <section className="bg-slate-50 py-12">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-14 text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
            OUR SERVICES
          </span>

          <h2 className="mt-5 text-4xl font-bold text-blue-900">
            Everything You Need
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-blue-900">
            We provide complete PAN Card related services with secure,
            transparent and hassle-free processing.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => {

            const Icon = service.icon;

            return (

              <div
                key={service.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-600 hover:shadow-2xl"
              >

                <div
                  className={`inline-flex rounded-2xl p-4 ${service.color}`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-blue-900">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-blue-900">
                  {service.description}
                </p>

                <Link
                  href={service.href}
                  className="mt-8 inline-flex items-center gap-2 font-semibold text-blue-900 transition group-hover:gap-3"
                >
                  Learn More
                  <ArrowRight size={18} />
                </Link>

              </div>

            );
          })}

        </div>

      </div>

    </section>
  );
}