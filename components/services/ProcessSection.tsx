import {
  FileText,
  Upload,
  BadgeCheck,
  CreditCard,
} from "lucide-react";

const steps = [
  {
    id: "01",
    title: "Fill Application",
    description:
      "Complete the online PAN application form with your personal details.",
    icon: FileText,
  },
  {
    id: "02",
    title: "Upload Documents",
    description:
      "Upload Aadhaar Card, photo, signature and address proof securely.",
    icon: Upload,
  },
  {
    id: "03",
    title: "Verification",
    description:
      "Our experts verify your application and submitted documents.",
    icon: BadgeCheck,
  },
  {
    id: "04",
    title: "PAN Delivered",
    description:
      "Your PAN Card is processed and delivered to your registered address.",
    icon: CreditCard,
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-white py-12">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
            HOW IT WORKS
          </span>

          <h2 className="mt-5 text-4xl font-bold text-blue-900">
            Apply PAN In Just 4 Easy Steps
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-lg text-blue-900">
            Our application process is simple, secure and completely online.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {steps.map((step) => {

            const Icon = step.icon;

            return (

              <div
                key={step.id}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-600 hover:shadow-xl"
              >

                <span className="absolute right-6 top-6 text-3xl font-extrabold text-blue-900">
                  {step.id}
                </span>

                <div className="inline-flex rounded-2xl bg-blue-100 p-4 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">

                  <Icon size={30} />

                </div>

                <h3 className="mt-8 text-xl font-bold text-blue-900">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-blue-900">
                  {step.description}
                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}