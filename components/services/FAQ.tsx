"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
} from "lucide-react";

const faqs = [
  {
    question: "How long does it take to get a PAN Card?",
    answer:
      "Generally it takes 7–15 working days after successful document verification.",
  },
  {
    question: "Which documents are required for a new PAN Card?",
    answer:
      "Aadhaar Card, Address Proof, Passport Size Photograph and Signature are generally required.",
  },
  {
    question: "Can I update my PAN Card details later?",
    answer:
      "Yes. You can apply for PAN correction anytime to update your name, DOB, address or other details.",
  },
  {
    question: "How can I track my PAN application?",
    answer:
      "Visit the Track Status page and enter your Application ID to view the latest status.",
  },
  {
    question: "Is my personal information secure?",
    answer:
      "Yes. We use secure encryption and follow industry best practices to protect your data.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-slate-50 py-24">

      <div className="mx-auto max-w-5xl px-6">

        <div className="mb-16 text-center">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
            FAQ
          </span>

          <h2 className="mt-5 text-4xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-4 text-lg text-slate-600">
            Everything you need to know about PAN Card services.
          </p>

        </div>

        <div className="space-y-5">

          {faqs.map((faq, index) => {

            const isOpen = activeIndex === index;

            return (

              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >

                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-slate-50"
                >

                  <span className="text-lg font-semibold text-slate-900">
                    {faq.question}
                  </span>

                  {isOpen ? (
                    <ChevronUp className="text-blue-600" />
                  ) : (
                    <ChevronDown className="text-slate-500" />
                  )}

                </button>

                {isOpen && (

                  <div className="border-t border-slate-200 px-6 py-5">

                    <p className="leading-7 text-slate-600">
                      {faq.answer}
                    </p>

                  </div>

                )}

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}