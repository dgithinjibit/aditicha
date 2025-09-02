import React from 'react';
import { MajorLevel } from '../types.ts';
import { MAJOR_LEVEL_OPTIONS } from '../constants.ts';
import { ChildIcon, BookOpenIcon, AcademicCapIcon } from './icons.tsx';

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
    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">🎉 Karibu! Welcome!</h1>
        <h2 className="text-2xl font-semibold text-white/90 mb-4">I’m Mwalimu AI — your friendly Socratic Mentor. 🦉</h2>
        <p className="text-base text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Think of me as your thinking partner, here to guide you through learning by asking questions that spark curiosity and help you discover answers on your own.
          <br/><br/>
          Together, we’ll explore ideas, connect concepts, and build deep understanding — not just memorize facts.
          <br/><br/>
          To get started, just pick your learning level below. Let’s begin the journey! 💡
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