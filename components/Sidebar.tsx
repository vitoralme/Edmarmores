import React from 'react';
import { Step, StepId } from '../types';
import { Check } from 'lucide-react';

interface SidebarProps {
  currentStep: StepId;
  steps: Step[];
  onStepChange: (stepId: StepId) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentStep, steps, onStepChange }) => {
  return (
    <div className="hidden lg:flex w-64 bg-white border-r border-gray-100 flex-col h-full z-20">
      <div className="p-6 border-b border-gray-50">
        <h1 className="text-xl font-black uppercase tracking-tight text-gray-900 leading-[1.1]">
          Monte <br /><span className="text-[#FE6C23]">Sua Mesa.</span>
        </h1>
      </div>

      <nav className="flex-1 py-6 overflow-y-auto">
        <ul className="flex flex-col space-y-1 px-3">
          {steps.map((step) => {
            const isActive = currentStep === step.id;
            const currentIndex = steps.findIndex(s => s.id === currentStep);
            const stepIndex = steps.findIndex(s => s.id === step.id);
            const isCompleted = stepIndex < currentIndex;

            return (
              <li key={step.id}>
                <button
                  onClick={() => onStepChange(step.id)}
                  className={`w-full text-left px-5 py-4 flex items-center justify-between group transition-all duration-200 rounded-lg
                    ${isActive ? 'bg-gray-50 text-gray-900 shadow-sm ring-1 ring-gray-100' : 'bg-transparent text-gray-500 hover:text-gray-800 hover:bg-gray-50'}
                  `}
                >
                  <div className="flex items-center">
                    {isCompleted && !isActive ? (
                      <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center mr-3 border border-green-200">
                        <Check className="w-3 h-3 text-green-600" strokeWidth={3} />
                      </div>
                    ) : (
                      <span className={`text-xs font-bold mr-3 border rounded px-1.5 py-0.5 ${isActive ? 'border-[#FE6C23] text-[#FE6C23]' : 'border-gray-200 text-gray-400'}`}>
                        0{step.number}
                      </span>
                    )}
                    <span className={`text-sm uppercase tracking-wide font-bold ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                      {step.label}
                    </span>
                  </div>
                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FE6C23]"></div>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-6 border-t border-gray-50 flex items-center justify-center">
        <img src="imagens/logo.png" alt="Logo" className="w-48 h-auto max-h-20 object-contain" />
      </div>
    </div>
  );
};