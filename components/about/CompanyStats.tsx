import {
  Users,
  FileText,
  BadgeCheck,
  Award,
} from "lucide-react";

import Container from "../layout/Container";

const stats = [
  {
    title: "25,000+",
    subtitle: "Happy Customers",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "50,000+",
    subtitle: "Applications Submitted",
    icon: FileText,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "99%",
    subtitle: "Success Rate",
    icon: BadgeCheck,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "5+",
    subtitle: "Years Experience",
    icon: Award,
    color: "bg-orange-100 text-orange-600",
  },
];

export default function CompanyStats() {
  return (
    <section className="bg-slate-50 py-12">
      <Container>

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
            COMPANY STATISTICS
          </span>

          <h2 className="mt-5 text-4xl font-bold text-blue-900 lg:text-5xl">
            Trusted By Thousands Across India
          </h2>

          <p className="mt-6 text-lg leading-8 text-blue-900">
            We continuously help thousands of users with secure,
            reliable and hassle-free PAN Card services.
          </p>

        </div>

        {/* Stats */}

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

          {stats.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="group rounded-3xl border border-blue-900 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2"
              >

                <div
                  className={`mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl ${item.color}`}
                >

                  <Icon size={38} />

                </div>

                <h3 className="text-3xl font-extrabold text-blue-900">
                  {item.title}
                </h3>

                <p className="mt-4 text-md text-blue-900">
                  {item.subtitle}
                </p>

              </div>

            );

          })}

        </div>

        {/* Bottom Banner */}

        <div className="mt-20 rounded-3xl bg-gradient-to-r from-blue-600 via-blue-900 to-sky-500 p-10 text-center text-white shadow-xl">

          <h3 className="text-3xl font-bold">
            We Believe In Transparency & Trust
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-100">
            Every application is handled with complete security,
            transparency and professional support to provide the best
            digital PAN Card experience.
          </p>

        </div>

      </Container>
    </section>
  );
}