import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function SuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">

      <div className="w-full max-w-xl rounded-3xl bg-white p-10 text-center shadow-xl">

        <CheckCircle2
          size={80}
          className="mx-auto text-green-600"
        />

        <h1 className="mt-6 text-4xl font-bold text-slate-900">
          Application Submitted
        </h1>

        <p className="mt-4 leading-7 text-slate-600">
          Your PAN Card application has been submitted successfully.
          You can track your application using your Application ID.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">

          <Link
            href="/track-status"
            className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Track Application
          </Link>

          <Link
            href="/"
            className="rounded-xl border border-slate-300 px-8 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Back To Home
          </Link>

        </div>

      </div>

    </main>
  );
}