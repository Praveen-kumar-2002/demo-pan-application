"use client";

import {
  Search,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

interface SearchResultProps {
  status: "idle" | "loading" | "success" | "error";
}

export default function SearchResult({
  status,
}: SearchResultProps) {
  if (status === "idle") {
    return (
      <div className="mt-8 rounded-3xl border-2 border-dashed border-blue-300 bg-white p-12 text-center">
        <Search
          className="mx-auto mb-5 text-blue-900"
          size={60}
        />

        <h3 className="text-2xl font-bold text-blue-900">
          Search Your PAN Application
        </h3>

        <p className="mt-3 text-blue-900">
          Enter your Application ID to view complete application details.
        </p>
      </div>
    );
  }

  if (status === "loading") {
    return (
      <div className="mt-8 rounded-3xl bg-white p-16 shadow-lg text-center">

        <Loader2
          size={60}
          className="mx-auto animate-spin text-blue-900"
        />

        <h3 className="mt-6 text-2xl font-bold">
          Searching...
        </h3>

        <p className="mt-3 text-blue-900">
          Please wait while we fetch your application.
        </p>

      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="mt-8 rounded-3xl border border-red-200 bg-red-50 p-12 text-center">

        <AlertCircle
          size={60}
          className="mx-auto text-red-600"
        />

        <h3 className="mt-6 text-2xl font-bold text-red-700">
          Application Not Found
        </h3>

        <p className="mt-3 text-red-500">
          Please check your Application ID and try again.
        </p>

      </div>
    );
  }

  return (
    <div className="mt-8 rounded-3xl border border-green-200 bg-green-50 p-12 text-center">

      <CheckCircle2
        size={60}
        className="mx-auto text-green-600"
      />

      <h3 className="mt-6 text-2xl font-bold text-green-700">
        Application Found
      </h3>

      <p className="mt-3 text-green-600">
        Scroll down to view application details.
      </p>

    </div>
  );
}