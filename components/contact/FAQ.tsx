import {
  ChevronDown,
} from "lucide-react";

const faqs = [
  {
    question: "How long does PAN Card processing take?",
    answer:
      "Generally it takes 7-15 working days after successful verification.",
  },
  {
    question: "Can I update my PAN Card details?",
    answer:
      "Yes, you can apply for PAN correction or update anytime.",
  },
  {
    question: "How can I track my PAN application?",
    answer:
      "Use the Track Status page with your Application ID or registered mobile number.",
  },
  {
    question: "What documents are required?",
    answer:
      "Aadhaar Card, Address Proof, Passport Size Photo and Signature.",
  },
];

export default function FAQ() {
  return (
    <section>

      <div className="mb-10 text-center">

        <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600">
          FAQ
        </span>

        <h2 className="mt-5 text-4xl font-bold text-slate-900">
          Frequently Asked Questions
        </h2>

      </div>

      <div className="space-y-5">

        {faqs.map((faq) => (

          <div
            key={faq.question}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md"
          >

            <div className="flex items-center justify-between">

              <h3 className="text-lg font-semibold text-slate-900">
                {faq.question}
              </h3>

              <ChevronDown className="text-blue-600" />

            </div>

            <p className="mt-4 text-slate-600 leading-7">
              {faq.answer}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}