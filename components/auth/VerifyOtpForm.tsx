"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

import Container from "../layout/Container";

export default function VerifyOtpForm() {

  const [otp, setOtp] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

  const [timer, setTimer] = useState(60);

  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {

    if (timer === 0) return;

    const interval = setInterval(() => {

      setTimer((prev) => prev - 1);

    }, 1000);

    return () => clearInterval(interval);

  }, [timer]);

  const handleChange = (
    value: string,
    index: number
  ) => {

    if (!/^[0-9]?$/.test(value)) return;

    const updatedOtp = [...otp];

    updatedOtp[index] = value;

    setOtp(updatedOtp);

    if (value && index < 5) {

      inputs.current[index + 1]?.focus();

    }

  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {

    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {

      inputs.current[index - 1]?.focus();

    }

  };

  const handleSubmit = (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    console.log("OTP :", otp.join(""));

  };

  const resendOtp = () => {

    setTimer(60);

    console.log("OTP Resent");

  };

  return (

    <section className="py-20">

      <Container>

        <div className="mx-auto max-w-6xl">

          <div className="grid overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">

            {/* Left */}

            <div className="hidden bg-gradient-to-br from-blue-700 via-blue-600 to-sky-500 p-12 text-white lg:flex lg:flex-col lg:justify-center">

              <span className="inline-flex w-fit rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                Email Verification
              </span>

              <h1 className="mt-8 text-5xl font-bold leading-tight">
                Verify
                <br />
                Your OTP
              </h1>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                Enter the 6-digit verification code sent to your
                registered email address.
              </p>

              <div className="mt-12 space-y-5">

                <div className="flex items-center gap-3">

                  <ShieldCheck />

                  <span>Secure Verification</span>

                </div>

                <div className="flex items-center gap-3">

                  <ShieldCheck />

                  <span>OTP Valid For 60 Seconds</span>

                </div>

                <div className="flex items-center gap-3">

                  <ShieldCheck />

                  <span>Fast Authentication</span>

                </div>

              </div>

            </div>

            {/* Right */}

            <div className="p-10 lg:p-14">

              <Link
                href="/auth/login"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
              >
                <ArrowLeft size={18} />

                Back to Login
              </Link>

              <h2 className="mt-8 text-4xl font-bold text-slate-900">
                Verify OTP
              </h2>

              <p className="mt-3 text-slate-600">
                Enter the verification code sent to your email.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-10"
              >
                                {/* OTP Input Boxes */}

                <div className="flex justify-center gap-3">

                  {otp.map((digit, index) => (

                    <input
                      key={index}
                      ref={(element) => {
                        inputs.current[index] = element;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) =>
                        handleChange(e.target.value, index)
                      }
                      onKeyDown={(e) =>
                        handleKeyDown(e, index)
                      }
                      className="h-14 w-14 rounded-xl border border-slate-300 text-center text-2xl font-bold outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />

                  ))}

                </div>

                {/* Email */}

                <p className="mt-6 text-center text-slate-600">

                  Verification code sent to

                  <span className="ml-1 font-semibold text-blue-600">
                    atul@gmail.com
                  </span>

                </p>

                {/* Timer */}

                <div className="mt-8 text-center">

                  {timer > 0 ? (

                    <p className="text-slate-600">

                      Resend OTP in{" "}

                      <span className="font-bold text-blue-600">
                        {timer}s
                      </span>

                    </p>

                  ) : (

                    <button
                      type="button"
                      onClick={resendOtp}
                      className="font-semibold text-blue-600 transition hover:text-blue-700"
                    >
                      Resend OTP
                    </button>

                  )}

                </div>
                                {/* Verify Button */}

                <button
                  type="submit"
                  disabled={otp.some((digit) => digit === "")}
                  className={`mt-8 inline-flex h-12 w-full items-center justify-center rounded-xl font-semibold text-white transition

                  ${
                    otp.every((digit) => digit !== "")
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "cursor-not-allowed bg-slate-300"
                  }
                  `}
                >
                  Verify OTP
                </button>

                {/* Divider */}

                <div className="relative mt-8">

                  <div className="absolute inset-0 flex items-center">

                    <div className="w-full border-t border-slate-200" />

                  </div>

                  <div className="relative flex justify-center">

                    <span className="bg-white px-4 text-sm text-slate-500">
                      OR
                    </span>

                  </div>

                </div>

                {/* Back To Login */}

                <div className="mt-8 text-center">

                  <p className="text-slate-600">

                    Didn't receive the OTP?{" "}

                    <Link
                      href="/auth/login"
                      className="font-semibold text-blue-600 transition hover:text-blue-700"
                    >
                      Back to Login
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