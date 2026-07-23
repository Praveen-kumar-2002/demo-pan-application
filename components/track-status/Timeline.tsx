import {
  CheckCircle2,
  Clock3,
} from "lucide-react";

const steps = [
  {
    title: "Application Submitted",
    done: true,
  },
  {
    title: "Documents Verified",
    done: true,
  },
  {
    title: "Payment Successful",
    done: true,
  },
  {
    title: "Under Processing",
    done: false,
  },
  {
    title: "PAN Dispatched",
    done: false,
  },
];

export default function Timeline() {
  return (
    <div className="rounded-3xl border border-blue-200 bg-white p-8 shadow-lg">
      <h3 className="mb-8 text-2xl font-bold text-blue-900">
        Status Timeline
      </h3>

      <div className="space-y-6">
        {steps.map((step) => (
          <div
            key={step.title}
            className="flex items-center gap-4"
          >
            {step.done ? (
              <CheckCircle2 className="text-green-600" />
            ) : (
              <Clock3 className="text-orange-500" />
            )}

            <span className="text-md font-medium text-blue-900">
              {step.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}