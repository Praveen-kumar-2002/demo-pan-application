interface StepperProps {
  currentStep: number;
}

const steps = [
  {
    id: 1,
    title: "Personal",
  },
  {
    id: 2,
    title: "Address",
  },
  {
    id: 3,
    title: "Documents",
  },
  {
    id: 4,
    title: "Review",
  },
];

export default function Stepper({
  currentStep,
}: StepperProps) {
  return (
    <div className="w-full">

      <div className="flex items-center justify-between">

        {steps.map((step, index) => {

          const isActive = currentStep === step.id;

          const isCompleted = currentStep > step.id;

          return (

            <div
              key={step.id}
              className="flex flex-1 items-center"
            >

              {/* Circle */}
              <div className="flex flex-1 flex-col">
                {/* Circle + Line */}
                <div className="flex items-center">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-all
      ${isCompleted
                        ? "border-green-600 bg-green-600 text-white"
                        : isActive
                          ? "border-blue-900 bg-blue-900 text-white"
                          : "border-slate-300 bg-white text-slate-500"
                      }`}
                  >
                    {step.id}
                  </div>

                  {index !== steps.length - 1 && (
                    <div
                      className={`mx-4 h-1 flex-1 rounded-full
        ${currentStep > step.id
                          ? "bg-green-600"
                          : "bg-slate-300"
                        }`}
                    />
                  )}
                </div>

                {/* Title */}
                <span
                  className={`mt-3 text-center text-sm font-medium
    ${isActive
                      ? "text-blue-900"
                      : isCompleted
                        ? "text-green-600"
                        : "text-slate-500"
                    }`}
                >
                  {step.title}
                </span>
              </div>

            </div>

          );

        })}

      </div>

    </div>
  );
}