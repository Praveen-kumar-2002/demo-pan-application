"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import Container from "../layout/Container";

const faqs = [
  {
    question: "What is a PAN Card?",
    answer:
      "PAN (Permanent Account Number) is a unique 10-character alphanumeric identification number issued for tax-related purposes in India.",
  },
  {
    question: "Who can apply for a PAN Card?",
    answer:
      "Any Indian citizen, company, partnership firm, trust, NGO, or foreign citizen doing business in India can apply for a PAN Card.",
  },
  {
    question: "What documents are required?",
    answer:
      "Generally Aadhaar Card, Address Proof, Passport Size Photograph, Signature, and Date of Birth proof are required.",
  },
  {
    question: "How long does PAN Card processing take?",
    answer:
      "Usually the application is processed within 7–15 working days after successful verification.",
  },
  {
    question: "Can I track my application?",
    answer:
      "Yes. You can track your application status anytime using your Application ID.",
  },
  {
    question: "Can I apply for PAN correction?",
    answer:
      "Yes. You can update your name, date of birth, address, father's name, photograph and signature.",
  },
  {
    question: "Is online payment secure?",
    answer:
      "Absolutely. All payment transactions are encrypted using secure payment gateways.",
  },
  {
    question: "Will I receive an e-PAN?",
    answer:
      "Yes. After successful processing, you can download your e-PAN from your dashboard.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-24">
      <Container>
        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            FAQ
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900 lg:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Find answers to the most common questions about PAN Card
            applications and services.
          </p>
        </div>

        {/* FAQ List */}

        <div className="mx-auto max-w-4xl space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-lg"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-lg font-semibold text-slate-900">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ${
                  activeIndex === index
                    ? "grid-rows-[1fr]"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 leading-8 text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}