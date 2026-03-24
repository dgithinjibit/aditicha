
import React from 'react';
import { Subject, Grade } from '../types.ts';
import { SUBJECTS_BY_GRADE } from '../constants.ts';
import { 
    CalculatorIcon, BookOpenIcon, GlobeAmericasIcon, BeakerIcon, ChurchIcon, 
    MosqueIcon, OmIcon, HomeIcon, PaintBrushIcon, MusicalNoteIcon, BoltIcon, LeafIcon,
    ArrowUturnLeftIcon, PuzzlePieceIcon, HeartIcon, BriefcaseIcon, SparklesIcon, AcademicCapIcon
} from './icons.tsx';

interface SubjectSelectorProps {
  onSelectSubject: (subject: Subject) => void;
  grade: Grade;
}

const getIconForSubject = (subject: Subject) => {
    const className = "w-10 h-10 mb-3 text-emerald-500";
    switch(subject) {
        // Pre-Primary & Lower Primary
        case 'Language Activities':
        case 'English Language Activities':
        case 'Kiswahili Language Activities':
        case 'Indigenous Language Activities':
        case 'Foreign Languages':
        case 'Kenyan Sign Language':
        case 'English':
        case 'Kiswahili':
        case 'History':
             return <BookOpenIcon className={className} />;
        case 'Mathematical Activities':
        case 'Mathematics':
            return <CalculatorIcon className={className} />;
        case 'Environmental Activities':
            return <LeafIcon className={className} />;
        case 'Psychomotor and Creative Activities':
        case 'Movement and Creative Activities':
            return <PuzzlePieceIcon className={className} />;
        case 'Religious Education Activities':
        case 'Religious Education':
            return <ChurchIcon className={className} />; // Generic RE icon
        case 'Pastoral Programme of Instruction (PPI)':
            return <HeartIcon className={className} />;

        // Upper Primary & Pathways
        case 'Science and Technology':
        case 'Integrated Science':
        case 'Chemistry':
            return <BeakerIcon className={className} />;
        case 'Physics':
            return <BoltIcon className={className} />;
        case 'Agriculture and Nutrition':
        case 'Agriculture':
        case 'Biology':
            return <LeafIcon className={className} />;
        case 'Social Studies':
        case 'Geography':
            return <GlobeAmericasIcon className={className} />;
        case 'Creative Arts':
        case 'Visual Arts':
        case 'Performing Arts':
            return <PaintBrushIcon className={className} />;

        // Junior Secondary
        case 'Health Education':
            return <HeartIcon className={className} />;
        case 'Pre-Technical and Pre-Career Education':
            return <BriefcaseIcon className={className} />;

        case 'Life Skills Education':
            return <PuzzlePieceIcon className={className} />;
        case 'Sports and Physical Education':
        case 'Physical Education':
        case 'Sports Science':
            return <BoltIcon className={className} />;
        case 'Business Studies':
            return <BriefcaseIcon className={className} />;
        case 'Home Science':
            return <HomeIcon className={className} />;
        case 'Computer Science':
            return <CalculatorIcon className={className} />;
            
        // Senior School
        case 'Community Service Learning':
            return <HeartIcon className={className}/>;

        default: return <SparklesIcon className={className}/>;
    }
}

const SubjectButton: React.FC<{option: {id: Subject, label: string}, onClick: (id: Subject) => void}> = ({ option, onClick }) => (
    <button
        key={option.id}
        onClick={() => onClick(option.id)}
        className="group flex flex-col items-center justify-center text-center p-4 bg-white rounded-2xl border border-slate-200 hover:border-emerald-500 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
        aria-label={`Start session in ${option.label}`}
    >
        {getIconForSubject(option.id)}
        <span className="text-base font-semibold text-slate-800 transition-colors">{option.label}</span>
    </button>
);


export const AssignmentInput: React.FC<SubjectSelectorProps> = ({ onSelectSubject, grade }) => {
  const subjectsForGrade = SUBJECTS_BY_GRADE[grade];
  const isSeniorSchool = ['Grade 10', 'Grade 11', 'Grade 12'].includes(grade);

  return (
    <div className="flex flex-col items-center h-full p-4 sm:p-6 overflow-y-auto">
        <div className="text-center pt-4 w-full">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">What adventure today? 🗺️✨</h2>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
              Pick a subject for <span className="font-bold text-emerald-600">{grade}</span> and let's start building your skills! 🚀
            </p>
        </div>
        
        {isSeniorSchool && (
            <div className="w-full max-w-4xl px-4 mb-8 bg-emerald-50 p-4 rounded-xl ring-1 ring-emerald-200">
                <h3 className="text-xl font-bold text-emerald-700 mb-2 text-center">Senior School Pathways</h3>
                <p className="text-emerald-900/90 text-sm text-center">
                    Welcome to Senior School! Your learning journey now focuses on one of three exciting pathways: 
                    <span className="font-semibold"> Arts & Sports Science</span>, 
                    <span className="font-semibold"> Social Sciences</span>, or 
                    <span className="font-semibold"> STEM</span>.
                    Explore a core subject or pick an optional one based on your pathway!
                </p>
            </div>
        )}

        <div className="w-full max-w-4xl px-4">
            {subjectsForGrade.core.length > 0 && (
                <>
                    {(subjectsForGrade.optional.length > 0 || isSeniorSchool) && (
                        <h3 className="text-2xl font-bold text-slate-800 mb-4 text-center">
                            {isSeniorSchool ? 'Core Subjects' : 'Core Subjects'}
                        </h3>
                    )}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">
                        {subjectsForGrade.core.map((option) => (
                           <SubjectButton key={option.id} option={option} onClick={onSelectSubject} />
                        ))}
                    </div>
                </>
            )}

            {subjectsForGrade.optional.length > 0 && (
                <>
                    <div className="w-full my-8 border-t border-slate-200"></div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-4 text-center">Optional Subjects</h3>
                     <p className="text-slate-600 mb-6 -mt-2 text-center text-sm max-w-md mx-auto">
                        Your teacher will guide you on these, but feel free to explore!
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">
                        {subjectsForGrade.optional.map((option) => (
                           <SubjectButton key={option.id} option={option} onClick={onSelectSubject} />
                        ))}
                    </div>
                </>
            )}
        </div>
    </div>
  );
};