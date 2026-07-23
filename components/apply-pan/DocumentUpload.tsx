"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Upload,
  FileText,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import Container from "../layout/Container";
import Stepper from "./Stepper";
import ProgressBar from "./ProgressBar";

interface UploadFile {
  name: string;
  file: File | null;
}

export default function DocumentUpload() {

  const [aadhaar, setAadhaar] = useState<UploadFile>({
    name: "",
    file: null,
  });

  const [photo, setPhoto] = useState<UploadFile>({
    name: "",
    file: null,
  });

  const [signature, setSignature] = useState<UploadFile>({
    name: "",
    file: null,
  });

  const [proof, setProof] = useState<UploadFile>({
    name: "",
    file: null,
  });

  const handleUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "aadhaar" | "photo" | "signature" | "proof"
  ) => {

    const file = e.target.files?.[0];

    if (!file) return;

    const value = {
      name: file.name,
      file,
    };

    switch (type) {
      case "aadhaar":
        setAadhaar(value);
        break;

      case "photo":
        setPhoto(value);
        break;

      case "signature":
        setSignature(value);
        break;

      case "proof":
        setProof(value);
        break;
    }
  };

  return (

    <section className="min-h-screen bg-slate-50 py-12">

      <Container>

        <Stepper currentStep={3} />

        <div className="mt-8">

          <ProgressBar progress={75} />

        </div>

        <div className="mt-10 rounded-3xl border border-blue-200 bg-white p-8 shadow-xl">

          <div className="mb-8 text-center">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
              STEP 3 OF 4
            </span>

            <h2 className="mt-5 text-3xl font-bold text-blue-900">
              Upload Documents
            </h2>

            <p className="mt-3 text-blue-900">
              Upload all required documents in JPG, PNG or PDF format.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-2">
                        {/* Aadhaar Card */}

            <div className="rounded-2xl border border-dashed border-blue-300 p-6 transition hover:border-blue-500">

              <label className="mb-4 flex items-center gap-2 text-lg font-semibold text-blue-900">

                <FileText className="text-blue-900" />

                Aadhaar Card *

              </label>

              <label className="flex cursor-pointer flex-col items-center rounded-xl bg-slate-50 p-8 transition hover:bg-blue-50">

                <Upload className="mb-4 text-blue-900" size={40} />

                <span className="font-medium text-blue-900">
                  Click to Upload Aadhaar
                </span>

                <span className="mt-2 text-sm text-blue-900">
                  JPG, PNG or PDF
                </span>

                <input
                  type="file"
                  hidden
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={(e) => handleUpload(e, "aadhaar")}
                />

              </label>

              {aadhaar.file && (

                <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-green-700">

                  <CheckCircle2 size={18} />

                  <span className="text-sm">
                    {aadhaar.name}
                  </span>

                </div>

              )}

            </div>

            {/* Passport Photo */}

            <div className="rounded-2xl border border-dashed border-blue-300 p-6 transition hover:border-blue-500">

              <label className="mb-4 flex items-center gap-2 text-lg font-semibold text-blue-900">

                <FileText className="text-blue-900" />

                Passport Photo *

              </label>

              <label className="flex cursor-pointer flex-col items-center rounded-xl bg-slate-50 p-8 transition hover:bg-blue-50">

                <Upload className="mb-4 text-blue-900" size={40} />

                <span className="font-medium text-blue-900">
                  Click to Upload Photo
                </span>

                <span className="mt-2 text-sm text-blue-900">
                  JPG or PNG
                </span>

                <input
                  type="file"
                  hidden
                  accept=".jpg,.jpeg,.png"
                  onChange={(e) => handleUpload(e, "photo")}
                />

              </label>

              {photo.file && (

                <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-green-700">

                  <CheckCircle2 size={18} />

                  <span className="text-sm">
                    {photo.name}
                  </span>

                </div>

              )}

            </div>

            {/* Signature */}

            <div className="rounded-2xl border border-dashed border-blue-300 p-6 transition hover:border-blue-500">

              <label className="mb-4 flex items-center gap-2 text-lg font-semibold text-blue-900">

                <FileText className="text-blue-900" />

                Signature *

              </label>

              <label className="flex cursor-pointer flex-col items-center rounded-xl bg-slate-50 p-8 transition hover:bg-blue-50">

                <Upload className="mb-4 text-blue-900" size={40} />

                <span className="font-medium text-blue-900">
                  Click to Upload Signature
                </span>

                <span className="mt-2 text-sm text-blue-900">
                  JPG or PNG
                </span>

                <input
                  type="file"
                  hidden
                  accept=".jpg,.jpeg,.png"
                  onChange={(e) => handleUpload(e, "signature")}
                />

              </label>

              {signature.file && (

                <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-green-700">

                  <CheckCircle2 size={18} />

                  <span className="text-sm">
                    {signature.name}
                  </span>

                </div>

              )}

            </div>

            {/* Address Proof */}

            <div className="rounded-2xl border border-dashed border-blue-300 p-6 transition hover:border-blue-500">

              <label className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-800">

                <FileText className="text-blue-900" />

                Address Proof *

              </label>

              <label className="flex cursor-pointer flex-col items-center rounded-xl bg-slate-50 p-8 transition hover:bg-blue-50">

                <Upload className="mb-4 text-blue-900" size={40} />

                <span className="font-medium text-blue-900">
                  Click to Upload Proof
                </span>

                <span className="mt-2 text-sm text-blue-900">
                  JPG, PNG or PDF
                </span>

                <input
                  type="file"
                  hidden
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={(e) => handleUpload(e, "proof")}
                />

              </label>

              {proof.file && (

                <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-green-700">

                  <CheckCircle2 size={18} />

                  <span className="text-sm">
                    {proof.name}
                  </span>

                </div>

              )}

            </div>
                      </div>

          {/* Upload Instructions */}

          <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50 p-6">

            <h3 className="text-lg font-semibold text-blue-900">
              Upload Instructions
            </h3>

            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-blue-900">

              <li>
                Upload clear and readable scanned copies.
              </li>

              <li>
                Supported formats: JPG, JPEG, PNG and PDF.
              </li>

              <li>
                Maximum file size: 5 MB per document.
              </li>

              <li>
                Ensure your photograph and signature are clearly visible.
              </li>

            </ul>

          </div>

          {/* Action Buttons */}

          <div className="mt-10 flex flex-col-reverse gap-4 sm:flex-row sm:justify-between">

            <Link
              href="/apply-pan/step-2"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-300 px-8 py-3 font-semibold text-blue-900 transition"
            >
              <ArrowLeft size={18} />

              Previous
            </Link>

            <Link
              href="/apply-pan/review"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-900 px-8 py-3 font-semibold text-white transition"
            >
              Continue

              <ArrowRight size={18} />
            </Link>

          </div>

        </div>

      </Container>

    </section>

  );
}