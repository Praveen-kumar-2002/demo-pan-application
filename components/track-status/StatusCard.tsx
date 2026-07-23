import {
  Calendar,
  User,
  CreditCard,
} from "lucide-react";

export default function StatusCard() {
  return (
    <div className="rounded-3xl border border-blue-200 bg-white p-8 shadow-lg">
      <h3 className="mb-8 text-2xl font-bold text-blue-900">
        Application Details
      </h3>

      <div className="grid gap-6 md:grid-cols-2">

        <div className="flex items-center gap-4">
          <User className="text-blue-900" />
          <div>
            <p className="text-sm text-blue-900">
              Applicant
            </p>
            <p className="font-semibold text-blue-900">
              Atul Sanghani
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <CreditCard className="text-blue-900" />
          <div>
            <p className="text-sm text-blue-900">
              Application ID
            </p>
            <p className="font-semibold text-blue-900">
              PAN202600001
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Calendar className="text-blue-900" />
          <div>
            <p className="text-sm text-blue-900">
              Applied Date
            </p>
            <p className="font-semibold text-blue-900">
              11 July 2026
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Calendar className="text-green-600" />
          <div>
            <p className="text-sm text-blue-900">
              Estimated Delivery
            </p>
            <p className="font-semibold text-blue-900">
              18 July 2026
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}