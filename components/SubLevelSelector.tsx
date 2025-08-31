import React from 'react';
import { MajorLevel, SubLevel } from '../types.ts';
import { LEVEL_HIERARCHY } from '../constants.ts';
import { AcademicCapIcon, BookOpenIcon, ChildIcon } from './icons.tsx';

interface SubLevelSelectorProps {
  majorLevel: MajorLevel;
  onSelectSubLevel: (subLevel: SubLevel) => void;
}

const getIconForSubLevel = (subLevel: SubLevel) => {
    const className = "w-10 h-10 mb-3 text-yellow-300";
    switch(subLevel) {
        case 'Pre-Primary': return <ChildIcon className={className} />;
        case 'Lower Primary': return <BookOpenIcon className={className} />;
        case 'Upper Primary': return <BookOpenIcon className={className} />;
        case 'Junior Secondary': return <AcademicCapIcon className={className} />;
        default: return <BookOpenIcon className={className} />;
    }
}

export const SubLevelSelector: React.FC<SubLevelSelectorProps> = ({ majorLevel, onSelectSubLevel }) => {
  const subLevels = LEVEL_HIERARCHY[majorLevel].subLevels;

  return (
    <div className="flex flex-col items-center justify-center h-full p-4">
        <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Great! Which part? 🎯</h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Now select your section within <span className="font-bold text-yellow-300">{majorLevel}</span>.
            </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 w-full max-w-lg">
            {subLevels.map((subLevelId) => (
            <button
                key={subLevelId}
                onClick={() => onSelectSubLevel(subLevelId)}
                className="group flex flex-col items-center justify-center text-center p-5 bg-white/20 rounded-2xl border-2 border-white/30 hover:border-white hover:bg-white/30 transition-all duration-300 transform hover:scale-105 shadow-lg"
                aria-label={`Select section: ${subLevelId}`}
            >
                 {getIconForSubLevel(subLevelId)}
                <span className="text-2xl font-bold text-white transition-colors">{subLevelId}</span>
            </button>
            ))}
        </div>
    </div>
  );
};