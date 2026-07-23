"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Mail,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import Container from "../layout/Container";

export default function ForgotPasswordForm() {

  const [email, setEmail] = useState("");

  const handleSubmit = (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    console.log(email);

  };

  return (

    <section className="py-20">

      <Container>

        <div className="mx-auto max-w-6xl">

          <div className="grid overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">

            {/* Left Side */}

            <div className="hidden bg-gradient-to-br from-blue-700 via-blue-900 to-sky-500 p-12 text-white lg:flex lg:flex-col lg:justify-center">

              <span className="inline-flex w-fit rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                Password Recovery
              </span>

              <h1 className="mt-8 text-4xl font-bold leading-tight">
                Forgot Your
                <br />
                Password?
              </h1>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                Enter your registered email address and we'll send
                you a password reset link to regain access to your
                PAN Portal account.
              </p>

              <div className="mt-12 space-y-5">

                <div className="flex items-center gap-3">

                  <ShieldCheck />

                  <span>Secure Password Reset</span>

                </div>

                <div className="flex items-center gap-3">

                  <ShieldCheck />

                  <span>Email Verification</span>

                </div>

                <div className="flex items-center gap-3">

                  <ShieldCheck />

                  <span>Fast Recovery Process</span>

                </div>

              </div>

            </div>

            {/* Right Side */}

            <div className="p-10 lg:p-14">

              <Link
                href="/auth/login"
                className="inline-flex items-center gap-2 text-blue-900 transition hover:text-blue-900"
              >
                <ArrowLeft size={18} />

                Back to Login
              </Link>

              <h2 className="mt-8 text-4xl font-bold text-blue-900">
                Forgot Password
              </h2>

              <p className="mt-3 text-blue-900">
                Enter your registered email address below.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-10 space-y-6"
              >
                                {/* Email Address */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-blue-900">
                    Email Address
                  </label>

                  <div className="relative">

                    <Mail
                      size={20}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
                    />

                    <input
                      type="email"
                      placeholder="Enter your registered email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-900 pl-12 pr-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />

                  </div>

                </div>

                {/* Information Box */}

                <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">

                  <h3 className="font-semibold text-blue-900">
                    Need Help?
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-blue-900">
                    We'll send a password reset link to your registered
                    email address. Please check your inbox and spam
                    folder after submitting.
                  </p>

                </div>

                {/* Send Reset Link */}

                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-900 font-semibold text-white transition hover:bg-blue-700"
                >
                  Send Reset Link

                  <ArrowRight size={18} />

                </button>
                                {/* Divider */}

                <div className="relative">

                  <div className="absolute inset-0 flex items-center">

                    <div className="w-full border-t border-blue-200" />

                  </div>

                  <div className="relative flex justify-center">

                    <span className="bg-white px-4 text-sm text-blue-900">
                      OR
                    </span>

                  </div>

                </div>

                {/* Back To Login */}

                <div className="text-center">

                  <p className="text-blue-900">

                    Remember your password?{" "}

                    <Link
                      href="/auth/login"
                      className="font-semibold text-blue-900 transition hover:text-blue-900"
                    >
                      Sign In
                    </Link>

                  </p>

                </div>

              </form>

            </div>

          </div>

        </div>

      </Container>

    </section>

  );
}