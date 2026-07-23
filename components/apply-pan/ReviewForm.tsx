"use client";

import { useState } from "react";
import Link from "next/link";
import {
  User,
  MapPin,
  FileText,
  CheckCircle2,
  ArrowLeft,
  Send,
} from "lucide-react";

import Container from "../layout/Container";
import Stepper from "./Stepper";
import ProgressBar from "./ProgressBar";

export default function ReviewForm() {

  const [accepted, setAccepted] = useState(false);

  const personalInfo = {
    firstName: "Atul",
    middleName: "",
    lastName: "Sanghani",
    fatherName: "Rameshbhai",
    email: "atul@gmail.com",
    mobile: "9876543210",
    dob: "01/01/2000",
    gender: "Male",
  };

  const addressInfo = {
    address1: "ABC Society",
    address2: "Near Bus Stand",
    landmark: "City Mall",
    city: "Surat",
    state: "Gujarat",
    pincode: "395006",
    country: "India",
  };

  const documents = [
    "Aadhaar Card.pdf",
    "Passport Photo.jpg",
    "Signature.png",
    "Address Proof.pdf",
  ];

  return (

    <section className="min-h-screen bg-slate-50 py-12">

      <Container>

        <Stepper currentStep={4} />

        <div className="mt-8">

          <ProgressBar progress={100} />

        </div>

        <div className="mt-10 rounded-3xl border border-blue-200 bg-white p-8 shadow-xl">

          <div className="mb-8 text-center">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
              STEP 4 OF 4
            </span>

            <h2 className="mt-5 text-3xl font-bold text-blue-900">
              Review Application
            </h2>

            <p className="mt-3 text-blue-900">
              Verify your details carefully before submitting the application.
            </p>

          </div>

          <div className="space-y-8">
                        {/* Personal Information */}

            <div className="rounded-2xl border border-slate-200">

              <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 p-5">

                <User className="text-blue-900" />

                <h3 className="text-xl font-bold text-blue-900">
                  Personal Information
                </h3>

              </div>

              <div className="grid gap-5 p-6 md:grid-cols-2">

                <div>
                  <p className="text-sm text-blue-500">
                    Full Name
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.firstName} {personalInfo.middleName}{" "}
                    {personalInfo.lastName}
                  </h4>
                </div>

                <div>
                  <p className="text-sm text-blue-500">
                    Father's Name
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.fatherName}
                  </h4>
                </div>

                <div>
                  <p className="text-sm text-blue-500">
                    Email
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.email}
                  </h4>
                </div>

                <div>
                  <p className="text-sm text-blue-500">
                    Mobile
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.mobile}
                  </h4>
                </div>

                <div>
                  <p className="text-sm text-blue-500">
                    Date of Birth
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.dob}
                  </h4>
                </div>

                <div>
                  <p className="text-sm text-blue-500">
                    Gender
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.gender}
                  </h4>
                </div>

              </div>

            </div>

            {/* Address Information */}

            <div className="rounded-2xl border border-blue-200">

              <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 p-5">

                <MapPin className="text-green-600" />

                <h3 className="text-xl font-bold text-blue-900">
                  Address Information
                </h3>

              </div>

              <div className="grid gap-5 p-6 md:grid-cols-2">

                <div className="md:col-span-2">

                  <p className="text-sm text-blue-500">
                    Address
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.address1},
                    {addressInfo.address2}
                  </h4>

                </div>

                <div>

                  <p className="text-sm text-blue-500">
                    Landmark
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.landmark}
                  </h4>

                </div>

                <div>

                  <p className="text-sm text-blue-500">
                    City
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.city}
                  </h4>

                </div>

                <div>

                  <p className="text-sm text-blue-500">
                    State
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.state}
                  </h4>

                </div>

                <div>

                  <p className="text-sm text-blue-500">
                    Pincode
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.pincode}
                  </h4>

                </div>

                <div>

                  <p className="text-sm text-blue-500">
                    Country
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.country}
                  </h4>

                </div>

              </div>

            </div>

            {/* Uploaded Documents */}

            <div className="rounded-2xl border border-blue-200">

              <div className="flex items-center gap-3 border-b border-blue-200 bg-blue-50 p-5">

                <FileText className="text-purple-600" />

                <h3 className="text-xl font-bold text-blue-900">
                  Uploaded Documents
                </h3>

              </div>

              <div className="space-y-4 p-6">

                {documents.map((document) => (

                  <div
                    key={document}
                    className="flex items-center justify-between rounded-xl border border-blue-200 p-4 text-blue-900"
                  >

                    <span className="font-medium text-blue-900">
                      {document}
                    </span>

                    <CheckCircle2 className="text-green-600" />

                  </div>

                ))}

              </div>

            </div>
                        {/* Personal Information */}

            <div className="rounded-2xl border border-blue-200">

              <div className="flex items-center gap-3 border-b border-blue-200 bg-slate-50 p-5">

                <User className="text-blue-900" />

                <h3 className="text-xl font-bold text-blue-900">
                  Personal Information
                </h3>

              </div>

              <div className="grid gap-5 p-6 md:grid-cols-2">

                <div>
                  <p className="text-sm text-blue-500">
                    Full Name
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.firstName} {personalInfo.middleName}{" "}
                    {personalInfo.lastName}
                  </h4>
                </div>

                <div>
                  <p className="text-sm text-blue-500">
                    Father's Name
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.fatherName}
                  </h4>
                </div>

                <div>
                  <p className="text-sm text-blue-500">
                    Email
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.email}
                  </h4>
                </div>

                <div>
                  <p className="text-sm text-blue-500">
                    Mobile
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.mobile}
                  </h4>
                </div>

                <div>
                  <p className="text-sm text-blue-500">
                    Date of Birth
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.dob}
                  </h4>
                </div>

                <div>
                  <p className="text-sm text-blue-500">
                    Gender
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {personalInfo.gender}
                  </h4>
                </div>

              </div>

            </div>

            {/* Address Information */}

            <div className="rounded-2xl border border-blue-200">

              <div className="flex items-center gap-3 border-b border-blue-200 bg-slate-50 p-5">

                <MapPin className="text-green-600" />

                <h3 className="text-xl font-bold text-blue-900">
                  Address Information
                </h3>

              </div>

              <div className="grid gap-5 p-6 md:grid-cols-2">

                <div className="md:col-span-2">

                  <p className="text-sm text-blue-500">
                    Address
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.address1},
                    {addressInfo.address2}
                  </h4>

                </div>

                <div>

                  <p className="text-sm text-blue-500">
                    Landmark
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.landmark}
                  </h4>

                </div>

                <div>

                  <p className="text-sm text-blue-500">
                    City
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.city}
                  </h4>

                </div>

                <div>

                  <p className="text-sm text-blue-500">
                    State
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.state}
                  </h4>

                </div>

                <div>

                  <p className="text-sm text-blue-500">
                    Pincode
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.pincode}
                  </h4>

                </div>

                <div>

                  <p className="text-sm text-blue-500">
                    Country
                  </p>

                  <h4 className="font-semibold text-blue-900">
                    {addressInfo.country}
                  </h4>

                </div>

              </div>

            </div>

            {/* Uploaded Documents */}

            <div className="rounded-2xl border border-blue-200">

              <div className="flex items-center gap-3 border-b border-blue-200 bg-blue-50 p-5">

                <FileText className="text-purple-600" />

                <h3 className="text-xl font-bold text-blue-900">
                  Uploaded Documents
                </h3>

              </div>

              <div className="space-y-4 p-6">

                {documents.map((document) => (

                  <div
                    key={document}
                    className="flex items-center justify-between rounded-xl border border-blue-200 p-4"
                  >

                    <span className="font-medium text-blue-900">
                      {document}
                    </span>

                    <CheckCircle2 className="text-green-600" />

                  </div>

                ))}

              </div>

            </div>
                        {/* Declaration */}

            <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">

              <label className="flex items-start gap-3">

                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="mt-1 h-5 w-5 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
                />

                <span className="leading-7 text-blue-900">
                  I hereby declare that all the information provided in this
                  application is true and correct to the best of my knowledge.
                  I understand that providing incorrect information may lead to
                  rejection of my PAN Card application.
                </span>

              </label>

            </div>

            {/* Action Buttons */}

            <div className="flex flex-col-reverse gap-4 pt-6 sm:flex-row sm:justify-between">

              <Link
                href="/apply-pan/step-3"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-300 px-8 py-3 font-semibold text-blue-900 transition"
              >
                <ArrowLeft size={18} />

                Previous
              </Link>

              <button
                type="button"
                disabled={!accepted}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-8 py-3 font-semibold text-white transition

                ${
                  accepted
                    ? "bg-blue-900 hover:bg-blue-900"
                    : "cursor-not-allowed bg-slate-300"
                }
                `}
              >
                <Send size={18} />

                Submit Application
              </button>

            </div>

          </div>

        </div>

      </Container>

    </section>

  );
}