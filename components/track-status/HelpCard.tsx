import {
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";

export default function HelpCard() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-blue-900 to-indigo-700 p-8 text-white shadow-xl">

      <h3 className="text-3xl font-bold">
        Need Help?
      </h3>

      <p className="mt-3 text-blue-100">
        Our support team is available to assist you with your PAN application.
      </p>

      <div className="mt-8 space-y-5">

        <div className="flex items-center gap-4">
          <Phone size={20} />
          <span>+91 9876543210</span>
        </div>

        <div className="flex items-center gap-4">
          <Mail size={20} />
          <span>support@panportal.com</span>
        </div>

        <div className="flex items-center gap-4">
          <MessageCircle size={20} />
          <span>Live Chat Available</span>
        </div>

      </div>

      <button className="mt-8 rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-slate-100">
        Contact Support
      </button>

    </div>
  );
}