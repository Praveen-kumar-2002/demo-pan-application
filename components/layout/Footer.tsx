import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";

import {
  Mail,
  Phone,
  MapPin,
  CreditCard,
} from "lucide-react";

import Container from "./Container";

const quickLinks = [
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

const services = [
  "New PAN Card",
  "PAN Correction",
  "Duplicate PAN",
  "e-PAN Download",
  "PAN Status",
];

export default function Footer() {
  return (
    <footer className="bg-white">

      <Container>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo */}

          <div>

            <div className="mb-5 flex items-center gap-3">

              <div className="rounded-xl bg-blue-900 p-3">

                <CreditCard size={24} />

              </div>

              <div>

                <h2 className="text-2xl font-bold text-blue-900">
                  PAN Portal
                </h2>

                <p className="text-sm text-blue-900">
                  Apply PAN Card Online
                </p>

              </div>

            </div>

            <p className="leading-7 text-blue-900">
              Fast, secure and reliable PAN Card application
              platform with a premium online experience.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="mb-6 text-xl font-semibold text-blue-900">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {quickLinks.map((item) => (

                <li key={item.title}>

                  <Link
                    href={item.href}
                    className="text-blue-900 transition"
                  >
                    {item.title}
                  </Link>

                </li>

              ))}

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="mb-6 text-xl font-semibold text-blue-900">
              Our Services
            </h3>

            <ul className="space-y-4">

              {services.map((item) => (

                <li
                  key={item}
                  className="text-blue-900"
                >
                  {item}
                </li>

              ))}

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-6 text-xl font-semibold text-blue-900">
              Contact Us
            </h3>

            <div className="space-y-5">

              <div className="flex items-center gap-3">

                <Phone
                  size={18}
                  className="text-blue-900"
                />

                <span className="text-blue-900">
                  +91 9492398011
                </span>

              </div>

              <div className="flex items-center gap-3">

                <Mail
                  size={18}
                  className="text-blue-900"
                />

                <span className="text-blue-900">
                  support@panportal.com
                </span>

              </div>

              <div className="flex items-start gap-3">

                <MapPin
                  size={18}
                  className="mt-1 text-blue-900"
                />

                <span className="text-blue-900">
                  Eluru, Andhra Pradesh, India
                </span>

              </div>

            </div>

            {/* Social */}

            <div className="mt-8 flex gap-4">

              <a
                href="#"
                className="rounded-full bg-blue-900 p-3 transition"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="rounded-full bg-blue-900 p-3 transition "
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="rounded-full bg-blue-900 p-3 transition "
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="rounded-full bg-blue-900 p-3 transition "
              >
                <FaLinkedinIn />
              </a>

            </div>

          </div>

        </div>

      </Container>

      {/* Bottom */}

      <div className="border-t border-slate-800">

        <Container>

          <div className="flex flex-col items-center justify-between gap-4 py-6 text-center text-sm text-blue-900 md:flex-row">

            <p>
              © {new Date().getFullYear()} PAN Portal. All Rights Reserved.
            </p>

            <div className="flex gap-6">

              <Link href="/privacy-policy">
                Privacy Policy
              </Link>

              <Link href="/terms">
                Terms & Conditions
              </Link>

            </div>

          </div>

        </Container>

      </div>

    </footer>
  );
}