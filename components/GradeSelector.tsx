import React from 'react';
import { MajorLevel } from '../types.ts';
import { MAJOR_LEVEL_OPTIONS } from '../constants.ts';
import { ChildIcon, BookOpenIcon, AcademicCapIcon } from './icons.tsx';

interface LevelSelectorProps {
  onSelectLevel: (level: MajorLevel) => void;
}

const getIconForLevel = (level: MajorLevel) => {
    const className = "w-10 h-10 mb-3 text-yellow-300";
    switch(level) {
        case 'Early Years Education': return <ChildIcon className={className} />;
        case 'Middle School': return <BookOpenIcon className={className} />;
        case 'Senior School': return <AcademicCapIcon className={className} />;
        default: return <AcademicCapIcon className={className} />;
    }
};

export const LevelSelector: React.FC<LevelSelectorProps> = ({ onSelectLevel }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4">
        <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Choose Your Level! 🎓</h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              This helps me be the best learning friend for you!
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 w-full max-w-4xl">
            {MAJOR_LEVEL_OPTIONS.map((option) => (
            <button
                key={option.id}
                onClick={() => onSelectLevel(option.id)}
                className="group flex flex-col items-center justify-center text-center p-6 bg-white/20 rounded-2xl border-2 border-white/30 hover:border-white hover:bg-white/30 transition-all duration-300 transform hover:scale-105 shadow-lg"
                aria-label={`Select level: ${option.label}`}
            >
                {getIconForLevel(option.id)}
                <span className="text-xl font-semibold text-white transition-colors">{option.label}</span>
                <span className="text-sm font-medium text-white/70 mt-1">{option.description}</span>
            </button>
            ))}
        </div>
    </div>
  );
};