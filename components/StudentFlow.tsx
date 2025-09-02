
import React, { useState, useCallback, useEffect } from 'react';
import { Subject, ChatMessage, Grade, MajorLevel, SubLevel } from '../types.ts';
import { createChatSession } from '../services/geminiService.ts';
import { AssignmentInput } from './AssignmentInput.tsx';
import { AnalysisOutput } from './AnalysisOutput.tsx';
import { MajorLevelSelector } from './MajorLevelSelector.tsx';
import { SubLevelSelector } from './SubLevelSelector.tsx';
import { SpecificGradeSelector } from './SpecificGradeSelector.tsx';
import { PrePrimaryActivity } from './PrePrimaryActivity.tsx';
import { SparklesIcon, ArrowUturnLeftIcon, ArrowRightOnRectangleIcon } from './icons.tsx';
import { LEVEL_HIERARCHY } from '../constants.ts';
import { supabase } from '../services/supabase.ts';
import type { Chat } from '@google/genai';

export const StudentFlow: React.FC = () => {
  // App State
  const [majorLevel, setMajorLevel] = useState<MajorLevel | null>(null);
  const [subLevel, setSubLevel] = useState<SubLevel | null>(null);
  const [grade, setGrade] = useState<Grade | null>(null);
  const [subject, setSubject] = useState<Subject | null>(null);
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [classCode, setClassCode] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
        if (user) {
            setClassCode(user.user_metadata?.class_code || null);
        }
    });
  }, []);

  const handleSelectMajorLevel = useCallback((level: MajorLevel) => {
    setMajorLevel(level);
    setError(null);
  }, []);

  const handleSelectSubLevel = useCallback((level: SubLevel) => {
    setSubLevel(level);
    setError(null);
  }, []);
  
  const handleSelectGrade = useCallback((selectedGrade: Grade) => {
    setGrade(selectedGrade);
    setError(null);
  }, []);
  
  const handleSelectSubject = useCallback(async (selectedSubject: Subject) => {
    if (!grade) {
        setError("Something went wrong, grade is not selected.");
        return;
    }
    setSubject(selectedSubject);
    
    if (grade === 'PP1' || grade === 'PP2') {
        return;
    }

    setMessages([]);
    setError(null);
    setIsLoading(true);

    try {
        const chat = createChatSession(selectedSubject, grade, classCode);
        setChatSession(chat);
        const initialMessage = "Hello";
        const response = await chat.sendMessage({ message: initialMessage });
        setMessages([{ role: 'model', content: response.text }]);
    } catch (e: any) {
        console.error(e);
        setError(`Uh oh! There was a problem reaching my brain. Please check your connection and API Key setup. Error: ${e.message}`);
    } finally {
        setIsLoading(false);
    }
  }, [grade, classCode]);

  const handleSendMessage = useCallback(async (message: string) => {
    if (!chatSession) return;
    
    const userMessage: ChatMessage = { role: 'user', content: message };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
        const response = await chatSession.sendMessage({ message });
        const modelMessage: ChatMessage = { role: 'model', content: response.text };
        setMessages(prev => [...prev, modelMessage]);
    } catch(e: any) {
        console.error("Error sending message:", e);
        setError("Uh oh! 🧠 There seems to be a little network hiccup. Please check your internet connection and try sending your message again!");
    } finally {
        setIsLoading(false);
    }
  }, [chatSession]);

  const handleGoBack = useCallback(() => {
    setError(null);
    if (subject) {
      setSubject(null);
      setChatSession(null);
      setMessages([]);
    } else if (grade) {
      setGrade(null);
    } else if (subLevel) {
      setSubLevel(null);
    } else if (majorLevel) {
      setMajorLevel(null);
    }
  }, [subject, grade, subLevel, majorLevel]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const renderContent = () => {
    if (grade && subject) {
        if (grade === 'PP1' || grade === 'PP2') {
            return <PrePrimaryActivity grade={grade} subject={subject} />;
        }
        return <AnalysisOutput messages={messages} onSendMessage={handleSendMessage} isLoading={isLoading} error={error} />;
    }

    if (grade) {
      return <AssignmentInput onSelectSubject={handleSelectSubject} grade={grade} />;
    }

    if (majorLevel && subLevel) {
        return <SpecificGradeSelector level={subLevel} onSelectGrade={handleSelectGrade} />;
    }
    
    if (majorLevel) {
        const subLevels = LEVEL_HIERARCHY[majorLevel].subLevels;
        if (subLevels.length === 0) {
            return <SpecificGradeSelector level='Senior School' onSelectGrade={handleSelectGrade} />;
        }
        return <SubLevelSelector majorLevel={majorLevel} onSelectSubLevel={handleSelectSubLevel} />;
    }

    return <MajorLevelSelector onSelectLevel={handleSelectMajorLevel} />;
  };

  const canGoBack = !!(subject || grade || subLevel || majorLevel);
  const showHeader = !!majorLevel;

  return (
    <div className="flex flex-col w-full h-screen sm:h-[90vh] max-w-5xl mx-auto overflow-hidden bg-black/20 backdrop-blur-md sm:rounded-2xl shadow-2xl ring-1 ring-white/20">
      <header className="flex-shrink-0 flex items-center justify-between p-4 border-b border-white/20">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center">
              {canGoBack && (
                 <button onClick={handleGoBack} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10" aria-label="Go Back">
                    <ArrowUturnLeftIcon className="w-6 h-6" />
                 </button>
              )}
            </div>
            { showHeader && (
                 <div className="flex items-center gap-2">
                    <SparklesIcon className="w-7 h-7 text-yellow-300"/>
                    <h1 className="text-xl md:text-2xl font-bold text-white">Mwalimu AI</h1>
                </div>
            )}
        </div>
        <button onClick={handleLogout} className="flex items-center gap-2 text-white/80 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10" aria-label="Log Out">
            <span className="hidden sm:inline">Log Out</span>
            <ArrowRightOnRectangleIcon className="w-6 h-6" />
        </button>
    </header>
      <main className="flex-grow overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};