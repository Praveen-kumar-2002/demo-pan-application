import {
  Star,
  Quote,
} from "lucide-react";

import Container from "../layout/Container";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Business Owner",
    image: "RS",
    review:
      "The PAN Card application process was incredibly smooth. I completed everything within minutes and received regular updates.",
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Software Engineer",
    image: "PP",
    review:
      "Excellent customer support and a very professional website. Document upload was simple and secure.",
  },
  {
    id: 3,
    name: "Amit Verma",
    role: "Freelancer",
    image: "AV",
    review:
      "Highly recommended! The application tracking feature kept me informed throughout the entire process.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-24">

      <Container>

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            TESTIMONIALS
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900 lg:text-5xl">
            What Our Customers Say
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Thousands of customers trust our secure and hassle-free
            PAN Card application platform.
          </p>

        </div>

        {/* Cards */}

        <div className="grid gap-8 lg:grid-cols-3">

          {testimonials.map((item) => (

            <div
              key={item.id}
              className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl"
            >

              {/* Quote */}

              <div className="mb-6 flex justify-between">

                <Quote
                  size={34}
                  className="text-blue-600"
                />

                <div className="flex">

                  {[1,2,3,4,5].map((star)=>(
                    <Star
                      key={star}
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}

                </div>

              </div>

              {/* Review */}

              <p className="leading-8 text-slate-600">
                "{item.review}"
              </p>

              {/* User */}

              <div className="mt-8 flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-lg font-bold text-white">

                  {item.image}

                </div>

                <div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {item.name}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {item.role}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom Stats */}

        <div className="mt-20 grid gap-8 rounded-3xl bg-gradient-to-r from-blue-600 to-sky-500 p-10 text-center text-white md:grid-cols-4">

          <div>

            <h3 className="text-4xl font-bold">
              25K+
            </h3>

            <p className="mt-2 text-blue-100">
              Applications
            </p>

          </div>

          <div>

            <h3 className="text-4xl font-bold">
              99%
            </h3>

            <p className="mt-2 text-blue-100">
              Success Rate
            </p>

          </div>

          <div>

            <h3 className="text-4xl font-bold">
              15K+
            </h3>

            <p className="mt-2 text-blue-100">
              Happy Customers
            </p>

          </div>

          <div>

            <h3 className="text-4xl font-bold">
              24×7
            </h3>

            <p className="mt-2 text-blue-100">
              Support
            </p>

          </div>

        </div>

      </Container>

    </section>
  );
}