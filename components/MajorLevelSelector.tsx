import React from 'react';
import { MajorLevel } from '../types.ts';
import { MAJOR_LEVEL_OPTIONS } from '../constants.ts';
import { ChildIcon, BookOpenIcon, AcademicCapIcon, SparklesIcon } from './icons.tsx';

interface MajorLevelSelectorProps {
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

export const MajorLevelSelector: React.FC<MajorLevelSelectorProps> = ({ onSelectLevel }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 text-center">
        <SparklesIcon className="w-24 h-24 text-yellow-300 drop-shadow-[0_5px_15px_rgba(253,224,71,0.5)] mb-4 animate-float" />
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Karibu! I'm your Socratic Mentor. 🦉</h1>
        <h2 className="text-xl md:text-2xl font-semibold text-white/90 mb-4">You can call me Mwalimu AI. I'm your personal thinking partner.</h2>
        <p className="text-base text-white/80 mb-10 max-w-xl mx-auto">
          Instead of giving answers, I'll ask questions to help you explore ideas, connect concepts, and build deep understanding. To begin our dialogue, please select your learning level.
        </p>
        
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