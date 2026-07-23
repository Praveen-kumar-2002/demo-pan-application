"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Users,
  ArrowRight,
} from "lucide-react";

import Container from "../layout/Container";
import Stepper from "./Stepper";
import ProgressBar from "./ProgressBar";

export default function PersonalInfo() {
  const [formData, setFormData] = useState({
    firstName: "",
    middleName: "",
    lastName: "",
    fatherName: "",
    email: "",
    mobile: "",
    dob: "",
    gender: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section className="py-16 bg-slate-50 min-h-screen">
      <Container>

        <Stepper currentStep={1} />

        <div className="mt-8">
          <ProgressBar progress={25} />
        </div>

        <div className="mt-10 rounded-3xl bg-white shadow-xl border border-blue-900 p-8">

          <div className="mb-8">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
              STEP 1 OF 4
            </span>

            <h2 className="mt-5 text-4xl font-bold text-blue-900">
              Personal Information
            </h2>

            <p className="mt-3 text-blue-900">
              Fill your personal details exactly as per your Aadhaar Card.
            </p>

          </div>

          <form>

            <div className="grid gap-6 md:grid-cols-2">
                            {/* First Name */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  First Name *
                </label>

                <div className="relative">

                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
                  />

                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter First Name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-blue-300 pl-11 pr-4 text-blue-900 placeholder:text-blue-300 outline-none transition focus:border-blue-600"
                  />

                </div>

              </div>

              {/* Middle Name */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Middle Name
                </label>

                <div className="relative">

                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
                  />

                  <input
                    type="text"
                    name="middleName"
                    placeholder="Enter Middle Name"
                    value={formData.middleName}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-300 pl-11 pr-4 outline-none transition focus:border-blue-600"
                  />

                </div>

              </div>

              {/* Last Name */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Last Name *
                </label>

                <div className="relative">

                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
                  />

                  <input
                    type="text"
                    name="lastName"
                    placeholder="Enter Last Name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-300 pl-11 pr-4 outline-none transition focus:border-blue-600"
                  />

                </div>

              </div>

              {/* Father's Name */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Father's Name *
                </label>

                <div className="relative">

                  <Users
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
                  />

                  <input
                    type="text"
                    name="fatherName"
                    placeholder="Enter Father's Name"
                    value={formData.fatherName}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-300 pl-11 pr-4 outline-none transition focus:border-blue-600"
                  />

                </div>

              </div>

              {/* Email */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Email Address *
                </label>

                <div className="relative">

                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-300 pl-11 pr-4 outline-none transition focus:border-blue-600"
                  />

                </div>

              </div>

              {/* Mobile */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Mobile Number *
                </label>

                <div className="relative">

                  <Phone
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
                  />

                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Enter Mobile Number"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-300 pl-11 pr-4 outline-none transition focus:border-blue-600"
                  />

                </div>

              </div>
                            {/* Date of Birth */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Date of Birth *
                </label>

                <div className="relative">

                  <Calendar
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
                  />

                  <input
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-300 pl-11 pr-4 outline-none transition focus:border-blue-600"
                  />

                </div>

              </div>

              {/* Gender */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Gender *
                </label>

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="h-12 w-full rounded-xl border border-blue-300 px-4 text-blue-900 placeholder:text-blue-300 outline-none transition focus:border-blue-600"
                >
                  <option value="">
                    Select Gender
                  </option>

                  <option value="Male">
                    Male
                  </option>

                  <option value="Female">
                    Female
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>

            </div>

            {/* Buttons */}

            <div className="mt-10 flex flex-col-reverse gap-4 sm:flex-row sm:justify-between">

              <Link
                href="/"
                className="rounded-xl border border-blue-300 px-8 py-3 text-center font-semibold text-blue-900 transition hover:bg-slate-100"
              >
                Cancel
              </Link>

              <Link
                href="/apply-pan/step-2"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-900 px-8 py-3 font-semibold text-white transition hover:bg-blue-900"
              >
                Continue

                <ArrowRight size={18} />

              </Link>

            </div>

          </form>

        </div>

      </Container>

    </section>
  );
}