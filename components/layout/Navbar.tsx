"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Container from "./Container";
import Image from "next/image";

const navLinks = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Services",
    href: "/services",
  },
  {
    title: "Apply PAN",
    href: "/apply-pan/step-1",
  },
  {
    title: "Track Status",
    href: "/track-status",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white backdrop-blur">
      <Container>
        <div className="flex h-28 items-center justify-between">
          {/* Logo */}

          <Link
            href="/"
            className="flex items-center gap-3"
          >
<Image
  src="/images/ambika-logo.png"
  alt="Ambika Communications"
  width={350}
  height={120}
  priority
  className="w-[300px] h-auto"
/>
          </Link>

          {/* Desktop Menu */}

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="font-medium text-blue-900 transition "
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {/* Buttons */}

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/auth/login"
              className="rounded-lg border border-blue-900 px-5 py-2 text-sm font-semibold text-blue-900 transition"
            >
              Login
            </Link>

            <Link
              href="/apply-pan/step-1"
              className="rounded-lg bg-blue-900 px-5 py-2 text-sm font-semibold text-white transition "
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile */}

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}

      {open && (
        <div className="border-t bg-white lg:hidden">
          <Container>
            <div className="flex flex-col gap-5 py-6">
              {navLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="font-medium text-blue-900"
                >
                  {item.title}
                </Link>
              ))}

              <Link
                href="/auth/login"
                className="rounded-lg border border-blue-900 py-3 text-center font-semibold text-blue-900"
              >
                Login
              </Link>

              <Link
                href="/apply-pan/step-1"
                className="rounded-lg bg-blue-900 py-3 text-center font-semibold text-white"
              >
                Apply Now
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}