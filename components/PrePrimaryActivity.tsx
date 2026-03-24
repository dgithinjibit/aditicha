import React from 'react';
import { Subject, Grade } from '../types.ts';
import { SparklesIcon } from './icons.tsx';

interface PrePrimaryActivityProps {
  subject: Subject;
  grade: Grade;
}

export const PrePrimaryActivity: React.FC<PrePrimaryActivityProps> = ({ subject, grade }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center bg-emerald-50">
        <SparklesIcon className="w-20 h-20 text-amber-400 animate-pulse" />
        <h2 className="text-4xl font-bold text-emerald-800 mt-6 mb-2">Let's Play a Game! 🎉</h2>
        <p className="text-xl text-emerald-700 max-w-lg mx-auto">
            Get ready for a fun <span className="font-bold text-amber-500">{grade}</span> learning adventure in{' '}
            <span className="font-bold text-amber-500">{subject}</span>!
        </p>
        <div className="mt-8 p-6 bg-white/50 rounded-2xl">
            <p className="text-emerald-900">
                (This is where a fun, interactive game or coloring activity would appear!)
            </p>
        </div>
    </div>
  );
};