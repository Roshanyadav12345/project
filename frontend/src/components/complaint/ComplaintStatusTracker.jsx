import { Check, AlertTriangle, ShieldCheck } from 'lucide-react';

export default function ComplaintStatusTracker({ status }) {
  const steps = [
    { label: 'Submitted', key: 'SUBMITTED' },
    { label: 'Under Investigation', key: 'UNDER_REVIEW' },
    { label: 'Resolved', key: 'RESOLVED' }
  ];

  const getStepIndex = (statusStr) => {
    const s = statusStr?.toUpperCase();
    if (s === 'SUBMITTED') return 0;
    if (s === 'UNDER_REVIEW') return 1;
    if (s === 'RESOLVED' || s === 'REJECTED') return 2;
    return 0;
  };

  const activeIdx = getStepIndex(status);

  return (
    <div className="py-4">
      {/* Stepper container */}
      <div className="flex items-center justify-between relative max-w-lg mx-auto">
        {/* Progress bar line */}
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -translate-y-1/2 rounded-full pointer-events-none z-0"></div>
        <div
          className="absolute top-1/2 left-0 h-1 bg-primary -translate-y-1/2 rounded-full pointer-events-none z-0 transition-all duration-500"
          style={{ width: `${(activeIdx / (steps.length - 1)) * 100}%` }}
        ></div>

        {/* Steps */}
        {steps.map((step, idx) => {
          const isDone = idx < activeIdx;
          const isActive = idx === activeIdx;
          const isRejected = step.key === 'RESOLVED' && status?.toUpperCase() === 'REJECTED';

          return (
            <div key={step.key} className="flex flex-col items-center relative z-10 space-y-2">
              {/* Stepper node circle */}
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center border font-bold text-xs shadow-sm transition-all duration-300 ${
                  isRejected && isActive
                    ? 'bg-red-50 border-red-200 text-red-600'
                    : isDone
                    ? 'bg-primary border-primary text-white'
                    : isActive
                    ? 'bg-white border-primary text-primary ring-4 ring-primary/10'
                    : 'bg-white border-gray-200 text-gray-400'
                }`}
              >
                {isRejected && isActive ? (
                  <AlertTriangle className="w-4 h-4" />
                ) : isDone ? (
                  <Check className="w-4.5 h-4.5" />
                ) : step.key === 'RESOLVED' && isActive ? (
                  <ShieldCheck className="w-4.5 h-4.5" />
                ) : (
                  <span>{idx + 1}</span>
                )}
              </div>
              <span className={`text-[10px] font-extrabold uppercase tracking-wider text-center ${
                isActive ? 'text-primary' : 'text-gray-400'
              }`}>
                {isRejected ? 'Declined' : step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
