import {
  Mail,
  Phone,
  MapPin,
  Clock3,
} from "lucide-react";

const cards = [
  {
    icon: Phone,
    title: "Phone",
    value: "+91 9876543210",
  },
  {
    icon: Mail,
    title: "Email",
    value: "support@panportal.com",
  },
  {
    icon: MapPin,
    title: "Office",
    value: "Surat, Gujarat, India",
  },
  {
    icon: Clock3,
    title: "Working Hours",
    value: "Mon - Sat : 9 AM - 7 PM",
  },
];

export default function ContactInfo() {
  return (
    <div className="grid gap-6 md:grid-cols-2">

      {cards.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-3xl border border-slate-200 bg-white p-7 shadow-lg transition hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="mb-5 inline-flex rounded-2xl bg-blue-100 p-4">
              <Icon className="text-blue-900" />
            </div>

            <h3 className="text-xl font-bold text-blue-900">
              {item.title}
            </h3>

            <p className="mt-3 text-blue-900">
              {item.value}
            </p>
          </div>
        );
      })}

    </div>
  );
}