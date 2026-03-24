import React from 'react';
import { SubLevel, Grade } from '../types.ts';
import { GRADE_OPTIONS_BY_LEVEL } from '../constants.ts';

interface SpecificGradeSelectorProps {
  level: SubLevel | 'Senior School';
  onSelectGrade: (grade: Grade) => void;
}

export const SpecificGradeSelector: React.FC<SpecificGradeSelectorProps> = ({ level, onSelectGrade }) => {
  const grades = GRADE_OPTIONS_BY_LEVEL[level];

  return (
    <div className="flex flex-col items-center justify-center h-full p-4">
        <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">Now, which grade? 🤔</h2>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
              Almost there! Pick your grade so I can tune my brain just right.
            </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5 w-full max-w-md">
            {grades.map((option) => (
            <button
                key={option.id}
                onClick={() => onSelectGrade(option.id)}
                className="group flex flex-col items-center justify-center text-center p-5 bg-white rounded-2xl border border-slate-200 hover:border-emerald-500 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                aria-label={`Select grade: ${option.label}`}
            >
                <span className="text-2xl font-bold text-slate-700 transition-colors group-hover:text-emerald-600">{option.label}</span>
            </button>
            ))}
        </div>
    </div>
  );
};