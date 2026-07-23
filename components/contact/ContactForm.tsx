"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  MessageSquare,
  Send,
} from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log(formData);

    alert("Message sent successfully!");
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">

      <div className="mb-8">

        <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-900">
          SEND MESSAGE
        </span>

        <h2 className="mt-5 text-4xl font-bold text-blue-900">
          Get In Touch
        </h2>

        <p className="mt-3 text-blue-900">
          Fill out the form below and our team will contact you shortly.
        </p>

      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        <div className="grid gap-6 md:grid-cols-2">

          {/* Name */}

          <div>

            <label className="mb-2 block text-sm font-semibold text-blue-900">
              Full Name *
            </label>

            <div className="relative">

              <User
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
              />

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="h-12 w-full rounded-xl border border-blue-300  text-blue-900 placeholder:text-blue-900 pl-11 pr-4 outline-none transition focus:border-blue-600"
              />

            </div>

          </div>

          {/* Email */}

          <div>

            <label className="mb-2 block text-sm font-semibold text-blue-900">
              Email Address *
            </label>

            <div className="relative">

              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter email"
                className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-900 pl-11 pr-4 outline-none transition focus:border-blue-600"
              />

            </div>

          </div>

          {/* Phone */}

          <div>

            <label className="mb-2 block text-sm font-semibold text-blue-900">
              Mobile Number *
            </label>

            <div className="relative">

              <Phone
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-900"
              />

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter mobile number"
                className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-900 pl-11 pr-4 outline-none transition focus:border-blue-600"
              />

            </div>

          </div>

          {/* Subject */}

          <div>

            <label className="mb-2 block text-sm font-semibold text-blue-900">
              Subject *
            </label>

            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
              className="h-12 w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-900 px-4 outline-none transition focus:border-blue-600"
            />

          </div>

        </div>

        {/* Message */}

        <div>

          <label className="mb-2 block text-sm font-semibold text-blue-900">
            Message *
          </label>

          <div className="relative">

            <MessageSquare
              size={18}
              className="absolute left-4 top-5 text-blue-900"
            />

            <textarea
              rows={6}
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              className="w-full rounded-xl border border-blue-300 text-blue-900 placeholder:text-blue-900 pl-11 pr-4 pt-4 outline-none transition focus:border-blue-600"
            />

          </div>

        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-900 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <Send size={18} />
          Send Message
        </button>

      </form>

    </div>
  );
}