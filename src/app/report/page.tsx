'use client';

import { useReportStore } from '@/lib/store/reportStore';
import { InputStep, ReviewStep, ExportStep } from './components';

function StepIndicator() {
  const step = useReportStore((state) => state.step);

  const steps = [
    { id: 'input', label: 'Saisie' },
    { id: 'review', label: 'Révision' },
    { id: 'export', label: 'Export' },
  ];

  const currentIndex = steps.findIndex((s) => s.id === step);

  return (
    <div className="max-w-4xl mx-auto mb-8 px-6">
      <div className="flex items-center justify-between">
        {steps.map((s, index) => {
          const isActive = index === currentIndex;
          const isCompleted = index < currentIndex;

          return (
            <div key={s.id} className="flex items-center flex-1">
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#8cc63f] text-white'
                      : isCompleted
                      ? 'bg-[#0096c9] text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {isCompleted ? (
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>
                <span
                  className={`mt-2 text-sm font-medium ${
                    isActive ? 'text-[#8cc63f]' : isCompleted ? 'text-[#0096c9]' : 'text-gray-500'
                  }`}
                >
                  {s.label}
                </span>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-4 transition-colors ${
                    isCompleted ? 'bg-[#0096c9]' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ReportPage() {
  const step = useReportStore((state) => state.step);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
      <div className="container mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-[#8cc63f]">Diaeta</span>{' '}
            <span className="text-[#0096c9]">Report Generator</span>
          </h1>
          <p className="text-muted-foreground">
            Générez des rapports diététiques personnalisés
          </p>
        </div>

        <StepIndicator />

        {step === 'input' && <InputStep />}
        {step === 'review' && <ReviewStep />}
        {step === 'export' && <ExportStep />}
      </div>
    </div>
  );
}
