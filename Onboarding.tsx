
import React, { useState } from 'react';
import { AppRoute, USAGE_OPTIONS } from '../types';

interface OnboardingProps {
  onComplete: (goals: string[]) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleOption = (opt: string) => {
    if (selected.includes(opt)) {
      setSelected(selected.filter(i => i !== opt));
    } else if (selected.length < 3) {
      setSelected([...selected, opt]);
    }
  };

  return (
    <div className="max-w-2xl mx-auto pt-12 text-center">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">One Last Step!</h1>
      <p className="text-lg text-slate-600 mb-12">What are you planning to use Quiz4You for? Pick exactly 3 options.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
        {USAGE_OPTIONS.map((opt) => (
          <button
            key={opt}
            onClick={() => toggleOption(opt)}
            className={`p-5 rounded-2xl border-2 font-bold transition-all text-left flex items-center justify-between group ${
              selected.includes(opt)
                ? 'border-indigo-600 bg-indigo-50 text-indigo-900 ring-4 ring-indigo-50 shadow-md'
                : selected.length >= 3 
                  ? 'border-slate-100 bg-slate-50 text-slate-400 opacity-50 cursor-not-allowed'
                  : 'border-slate-100 hover:border-indigo-200 hover:bg-slate-50 text-slate-600'
            }`}
          >
            {opt}
            {selected.includes(opt) && (
              <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </button>
        ))}
      </div>

      <button
        disabled={selected.length !== 3}
        onClick={() => onComplete(selected)}
        className={`px-12 py-4 rounded-xl text-lg font-bold transition-all ${
          selected.length === 3
            ? 'bg-indigo-600 text-white shadow-xl hover:bg-indigo-700 hover:shadow-indigo-200'
            : 'bg-slate-200 text-slate-400 cursor-not-allowed'
        }`}
      >
        Get Started
      </button>
    </div>
  );
};
