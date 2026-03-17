import React from 'react';
import { useRef, useEffect } from 'react';
import { Step, StepId } from '../types';
import { Check } from 'lucide-react';

interface MobileNavProps {
  currentStep: StepId;
  steps: Step[];
  onStepChange: (stepId: StepId) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentStep, steps, onStepChange }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
        const activeEl = scrollContainerRef.current.querySelector('[data-active="true"]');
        if (activeEl) {
            activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    }
  }, [currentStep]);

  return (
    <div className="bg-white border-b border-gray-200 sticky top-[53px] z-40 lg:hidden shadow-sm">
      <div 
        ref={scrollContainerRef}
        className="flex overflow-x-auto hide-scrollbar py-0 px-2 scroll-smooth"
      >
        {steps.map((step, index) => {
           const isActive = currentStep === step.id;
           const currentIndex = steps.findIndex(s => s.id === currentStep);
           const isCompleted = index < currentIndex;
           
           return (
             <button
                key={step.id}
                data-active={isActive}
                onClick={() => onStepChange(step.id)}
                className={`flex-shrink-0 flex items-center px-5 py-4 text-xs font-bold uppercase transition-colors whitespace-nowrap tracking-wider
                    ${isActive ? 'text-[#FE6C23] border-b-2 border-[#FE6C23]' : 'text-gray-500 border-b-2 border-transparent'}
                `}
             >
                {isCompleted ? (
                    <Check className="w-3 h-3 text-green-500 mr-2" strokeWidth={3} />
                ) : (
                    <span className={`mr-2 font-mono ${isActive ? 'text-[#FE6C23]' : 'text-gray-400'}`}>0{step.number}</span>
                )}
                {step.label}
             </button>
           );
        })}
      </div>
    </div>
  );
};