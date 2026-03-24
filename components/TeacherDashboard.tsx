

import React, { useState, useRef } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../services/supabase.ts';
import { 
    SparklesIcon, 
    ArrowRightOnRectangleIcon,
    ClipboardDocumentIcon,
    CheckIcon,
    ArrowUpTrayIcon,
    LoadingSpinner
} from './icons.tsx';

interface TeacherDashboardProps {
  user: User;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ user }) => {
    const [classCode, setClassCode] = useState('MWALIMU-A2B4C6'); // Example static code
    const [copied, setCopied] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState<string | null>(null);
    const [uploadSuccess, setUploadSuccess] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);


    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    const handleCopyCode = () => {
        navigator.clipboard.writeText(classCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleFileSelect = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setUploading(true);
        setUploadSuccess(false);
        setUploadError(null);
        setFileName(file.name);
        
        // Mock upload process for demonstration
        // In a real app, this would be an API call to a backend service.
        setTimeout(() => {
            // Simulate a random success or failure
            if (Math.random() > 0.1) { // 90% success rate
                setUploading(false);
                setUploadSuccess(true);
                 setTimeout(() => {
                    setUploadSuccess(false);
                    setFileName(null);
                }, 4000);
            } else {
                setUploading(false);
                setUploadError("Upload failed. Please try a different file.");
                setFileName(null);
            }
        }, 2500);
    };

    return (
        <div className="flex flex-col w-full h-screen sm:h-[90vh] max-w-5xl mx-auto overflow-hidden bg-white sm:rounded-2xl shadow-xl border border-slate-200">
            <header className="flex-shrink-0 flex items-center justify-between p-4 border-b border-slate-200">
                <div className="flex items-center gap-2">
                    <SparklesIcon className="w-7 h-7 text-amber-400"/>
                    <h1 className="text-xl md:text-2xl font-bold text-slate-800">Teacher Dashboard</h1>
                </div>
                <button onClick={handleLogout} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors p-2 rounded-lg hover:bg-slate-100" aria-label="Log Out">
                    <span className="hidden sm:inline">Log Out</span>
                    <ArrowRightOnRectangleIcon className="w-6 h-6" />
                </button>
            </header>
            <main className="flex-grow overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-50/50">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-slate-800">Welcome, Teacher!</h2>
                    <p className="text-slate-600 mt-1">Manage your class and customize your AI learning assistant here.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Class Code Card */}
                    <div className="bg-white p-6 rounded-2xl ring-1 ring-slate-200 flex flex-col shadow-sm">
                        <h3 className="text-xl font-bold text-emerald-600 mb-2">Your Class Code</h3>
                        <p className="text-slate-500 text-sm mb-4">Share this code with your students so they can join your class and use your fine-tuned AI.</p>
                        <div className="flex-grow flex items-center justify-center bg-slate-800 p-4 rounded-lg">
                            <span className="text-3xl font-mono tracking-widest text-white">{classCode}</span>
                        </div>
                        <button 
                            onClick={handleCopyCode}
                            className="mt-4 w-full flex items-center justify-center gap-2 bg-emerald-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-emerald-600 transition-all duration-200"
                        >
                            {copied ? (
                                <>
                                    <CheckIcon className="w-5 h-5" />
                                    <span>Copied!</span>
                                </>
                            ) : (
                                <>
                                    <ClipboardDocumentIcon className="w-5 h-5" />
                                    <span>Copy Code</span>
                                </>
                            )}
                        </button>
                    </div>

                    {/* Fine-tune AI Card */}
                    <div className="bg-white p-6 rounded-2xl ring-1 ring-slate-200 flex flex-col justify-between shadow-sm">
                        <div>
                            <h3 className="text-xl font-bold text-emerald-600 mb-2">Fine-Tune Your AI</h3>
                            <p className="text-slate-500 text-sm mb-4">Upload your class resources like PDFs or lesson notes to create a personalized AI mentor for your students.</p>
                        </div>
                        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept=".pdf,.txt,.md,.docx" />
                        <button 
                            onClick={handleFileSelect}
                            disabled={uploading || uploadSuccess}
                            className="mt-4 border-2 border-dashed border-slate-300 rounded-lg p-8 flex flex-col items-center justify-center text-center text-slate-500 hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-600 transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {uploading ? (
                                <>
                                    <LoadingSpinner className="w-10 h-10 mb-2"/>
                                    <p className="font-semibold">Uploading {fileName}...</p>
                                </>
                            ) : uploadSuccess ? (
                                <>
                                    <CheckIcon className="w-10 h-10 mb-2 text-green-500" />
                                    <p className="font-semibold text-green-600">{fileName} uploaded!</p>
                                    <p className="text-xs">The AI is now training.</p>
                                </>
                            ) : (
                                <>
                                    <ArrowUpTrayIcon className="w-10 h-10 mb-2" />
                                    <p className="font-semibold">Click to upload resources</p>
                                    <p className="text-xs">PDF, TXT, DOCX</p>
                                </>
                            )}
                        </button>
                         {uploadError && <p className="text-red-700 bg-red-100 rounded-lg p-2 text-sm text-center mt-4">{uploadError}</p>}
                    </div>
                </div>
            </main>
        </div>
    );
};