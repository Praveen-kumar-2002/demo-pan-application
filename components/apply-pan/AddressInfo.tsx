"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Building,
  Home,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import Container from "../layout/Container";
import Stepper from "./Stepper";
import ProgressBar from "./ProgressBar";

export default function AddressInfo() {
  const [formData, setFormData] = useState({
    address1: "",
    address2: "",
    landmark: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section className="min-h-screen bg-slate-50 py-12">
      <Container>

        <Stepper currentStep={2} />

        <div className="mt-8">
          <ProgressBar progress={50} />
        </div>

        <div className="mt-10 rounded-3xl border border-blue-200 bg-white p-8 shadow-xl">

          <div className="mb-8">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
              STEP 2 OF 4
            </span>

            <h2 className="mt-5 text-4xl font-bold text-blue-900">
              Address Information
            </h2>

            <p className="mt-3 text-blue-900">
              Enter your complete residential address exactly as per your supporting documents.
            </p>

          </div>

          <form>

            <div className="grid gap-6 md:grid-cols-2">
                            {/* Address Line 1 */}

              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Address Line 1 *
                </label>

                <div className="relative">

                  <Home
                    size={18}
                    className="absolute left-4 top-4 text-blue-900"
                  />

                  <input
                    type="text"
                    name="address1"
                    placeholder="House No, Street Name"
                    value={formData.address1}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-300 pl-11 pr-4 outline-none transition focus:border-blue-600"
                  />

                </div>

              </div>

              {/* Address Line 2 */}

              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Address Line 2
                </label>

                <div className="relative">

                  <Building
                    size={18}
                    className="absolute left-4 top-4 text-blue-900"
                  />

                  <input
                    type="text"
                    name="address2"
                    placeholder="Apartment, Area, Village"
                    value={formData.address2}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-300 pl-11 pr-4 outline-none transition focus:border-blue-600"
                  />

                </div>

              </div>

              {/* Landmark */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Landmark
                </label>

                <div className="relative">

                  <MapPin
                    size={18}
                    className="absolute left-4 top-4 text-blue-900"
                  />

                  <input
                    type="text"
                    name="landmark"
                    placeholder="Nearby Landmark"
                    value={formData.landmark}
                    onChange={handleChange}
                    className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-300 pl-11 pr-4 outline-none transition focus:border-blue-600"
                  />

                </div>

              </div>

              {/* City */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  City *
                </label>

                <input
                  type="text"
                  name="city"
                  placeholder="Enter City"
                  value={formData.city}
                  onChange={handleChange}
                  className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-300 px-4 outline-none transition focus:border-blue-600"
                />

              </div>

              {/* State */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  State *
                </label>

                <select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-900 px-4 outline-none transition focus:border-blue-600"
                >
                  <option value="">
                    Select State
                  </option>

                  <option value="Gujarat">
                    Gujarat
                  </option>

                  <option value="Maharashtra">
                    Maharashtra
                  </option>

                  <option value="Rajasthan">
                    Rajasthan
                  </option>

                  <option value="Delhi">
                    Delhi
                  </option>

                  <option value="Karnataka">
                    Karnataka
                  </option>

                  <option value="Tamil Nadu">
                    Tamil Nadu
                  </option>

                  <option value="Uttar Pradesh">
                    Uttar Pradesh
                  </option>

                </select>

              </div>

              {/* Pincode */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Pincode *
                </label>

                <input
                  type="text"
                  name="pincode"
                  placeholder="Enter Pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-300 px-4 outline-none transition focus:border-blue-600"
                />

              </div>

              {/* Country */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-blue-900">
                  Country
                </label>

                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  readOnly
                  className="h-12 w-full rounded-xl border border-slate-300 text-blue-900 placeholder:text-blue-300 bg-blue-100 px-4 text-blue-900"
                />

              </div>
                          </div>

            {/* Action Buttons */}

            <div className="mt-10 flex flex-col-reverse gap-4 sm:flex-row sm:justify-between">

              {/* Previous */}

              <Link
                href="/apply-pan/step-1"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-300 px-8 py-3 font-semibold text-slate-700 transition hover:bg-blue-100"
              >
                <ArrowLeft size={18} />

                Previous
              </Link>

              {/* Continue */}

              <Link
                href="/apply-pan/step-3"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-900 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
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