"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import Container from "../layout/Container";

export default function LoginForm() {

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    const { name, value, checked, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

  };

  const handleSubmit = (
    e: React.FormEvent
  ) => {

    e.preventDefault();

    console.log(formData);

  };

  return (

    <section className="py-12">

      <Container>

        <div className="mx-auto max-w-6xl">

          <div className="grid overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">

            {/* Left Side */}

            <div className="hidden bg-gradient-to-br from-blue-700 via-blue-900 to-sky-500 p-12 text-white lg:flex lg:flex-col lg:justify-center">

              <span className="inline-flex w-fit rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                Welcome Back
              </span>

              <h1 className="mt-8 text-4xl font-bold leading-tight">
                Login To Your
                <br />
                PAN Portal
              </h1>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                Access your dashboard, track your PAN application,
                upload documents and manage your profile securely.
              </p>

              <div className="mt-12 space-y-5">

                <div className="flex items-center gap-3">

                  <ShieldCheck />

                  <span>100% Secure Login</span>

                </div>

                <div className="flex items-center gap-3">

                  <ShieldCheck />

                  <span>Track Applications</span>

                </div>

                <div className="flex items-center gap-3">

                  <ShieldCheck />

                  <span>Download e-PAN</span>

                </div>

              </div>

            </div>

            {/* Right Side */}

            <div className="p-10 lg:p-14">

              <h2 className="text-4xl font-bold text-blue-900">
                Sign In
              </h2>

              <p className="mt-3 text-blue-900">
                Enter your email and password to continue.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-10 space-y-6"
              >
                                {/* Email */}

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
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-900 pl-12 pr-4 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />

                  </div>

                </div>

                {/* Password */}

                <div>

                  <label className="mb-2 block text-sm font-semibold text-blue-900">
                    Password
                  </label>

                  <div className="relative">

                    <Lock
                      size={20}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
                    />

                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-900 pl-12 pr-14 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-900 hover:text-blue-900"
                    >
                      {showPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>

                  </div>

                </div>

                {/* Remember & Forgot */}

                <div className="flex items-center justify-between">

                  <label className="flex cursor-pointer items-center gap-2">

                    <input
                      type="checkbox"
                      name="remember"
                      checked={formData.remember}
                      onChange={handleChange}
                      className="h-4 w-4 rounded border-blue-300 text-blue-900 focus:ring-blue-500"
                    />

                    <span className="text-sm text-blue-900">
                      Remember Me
                    </span>

                  </label>

                  <Link
                    href="/auth/forgot-password"
                    className="text-sm font-semibold text-blue-900 transition hover:text-blue-900"
                  >
                    Forgot Password?
                  </Link>

                </div>
                                {/* Login Button */}

                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-900 font-semibold text-white transition hover:bg-blue-900"
                >
                  Login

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

                {/* Register */}

                <div className="text-center">

                  <p className="text-blue-900">

                    Don't have an account?{" "}

                    <Link
                      href="/auth/register"
                      className="font-semibold text-blue-900 transition hover:text-blue-900"
                    >
                      Create Account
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