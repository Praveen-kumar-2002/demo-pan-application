import Image from "next/image";
import {
  Mail,
} from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";

import Container from "../layout/Container";

const teamMembers = [
  {
    name: "Rahul Sharma",
    role: "Chief Executive Officer",
    image: "/images/team/team-1.jpg",
  },
  {
    name: "Priya Patel",
    role: "Customer Support Manager",
    image: "/images/team/team-2.jpg",
  },
  {
    name: "Amit Verma",
    role: "Technical Lead",
    image: "/images/team/team-3.jpg",
  },
  {
    name: "Neha Shah",
    role: "Operations Manager",
    image: "/images/team/team-4.jpg",
  },
];

export default function TeamSection() {
  return (
    <section className="bg-white py-24">

      <Container>

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            OUR TEAM
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900 lg:text-5xl">
            Meet Our Professional Team
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Experienced professionals dedicated to providing fast,
            secure and reliable PAN Card services.
          </p>

        </div>

        {/* Team */}

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">

          {teamMembers.map((member) => (

            <div
              key={member.name}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl"
            >

              {/* Image */}

              <div className="relative h-72 w-full overflow-hidden bg-slate-100">

                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

              </div>

              {/* Content */}

              <div className="p-6">

                <h3 className="text-2xl font-bold text-slate-900">
                  {member.name}
                </h3>

                <p className="mt-2 text-blue-600">
                  {member.role}
                </p>

                <div className="mt-6 flex gap-4">

                  <button className="rounded-full bg-slate-100 p-3 transition hover:bg-blue-600 hover:text-white">

                    <Mail size={18} />

                  </button>

                  <button className="rounded-full bg-slate-100 p-3 transition hover:bg-blue-600 hover:text-white">

                    <FaLinkedinIn size={18} />

                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </Container>

    </section>
  );
}