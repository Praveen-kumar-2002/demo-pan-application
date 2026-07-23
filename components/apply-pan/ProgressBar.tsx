interface ProgressBarProps {
  progress: number;
}

export default function ProgressBar({
  progress,
}: ProgressBarProps) {
  return (
    <div className="w-full">

      {/* Header */}

      <div className="mb-3 flex items-center justify-between">

        <span className="text-sm font-semibold text-blue-900">
          Application Progress
        </span>

        <span className="text-sm font-bold text-blue-900">
          {progress}%
        </span>

      </div>

      {/* Progress */}

      <div className="h-3 overflow-hidden rounded-full bg-slate-200">

        <div
          style={{
            width: `${progress}%`,
          }}
          className="h-full rounded-full bg-gradient-to-r from-blue-900 to-sky-500 transition-all duration-500"
        />

      </div>

    </div>
  );
}