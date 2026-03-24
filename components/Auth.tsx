

import React, { useState } from 'react';
import { supabase } from '../services/supabase.ts';
import { UserRole } from '../types.ts';
import { SparklesIcon, LoadingSpinner, AcademicCapIcon, UserIcon } from './icons.tsx';

export const Auth: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [classCode, setClassCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [role, setRole] = useState<UserRole>('student');

  const handleAuthAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              role: role,
              class_code: role === 'student' && classCode.trim() ? classCode.trim().toUpperCase() : undefined,
            },
          },
        });
        if (error) throw error;
        alert('Success! Please check your email to verify your account.');

      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
    } catch (error: any) {
      setError(error.error_description || error.message);
    } finally {
      setLoading(false);
    }
  };

  const activeTabClass = 'border-emerald-500 text-emerald-600 bg-white';
  const inactiveTabClass = 'border-transparent text-slate-500 hover:text-slate-800';

  return (
    <div className="flex flex-col w-full h-screen sm:h-[90vh] max-w-5xl mx-auto overflow-hidden bg-white sm:rounded-2xl shadow-xl border border-slate-200">
      <header className="flex-shrink-0 flex items-center justify-center p-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
            <SparklesIcon className="w-7 h-7 text-amber-400"/>
            <h1 className="text-xl md:text-2xl font-bold text-slate-800">Mwalimu AI</h1>
        </div>
      </header>
      <main className="flex-grow overflow-y-auto flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
            <div className="mb-6">
                <h2 className="text-3xl font-bold text-center text-slate-800">Karibu! Welcome Back</h2>
                <p className="text-center text-slate-600 mt-1">Sign in or create an account to begin your journey.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2 mb-6 bg-slate-100 p-1 rounded-lg">
                <button onClick={() => setRole('student')} className={`py-2 px-4 rounded-md transition-all duration-200 font-semibold border-b-2 flex items-center justify-center gap-2 ${role === 'student' ? activeTabClass : inactiveTabClass}`}>
                    <UserIcon className="w-5 h-5" />
                    I'm a Student
                </button>
                <button onClick={() => setRole('teacher')} className={`py-2 px-4 rounded-md transition-all duration-200 font-semibold border-b-2 flex items-center justify-center gap-2 ${role === 'teacher' ? activeTabClass : inactiveTabClass}`}>
                    <AcademicCapIcon className="w-5 h-5" />
                    I'm a Teacher
                </button>
            </div>

            <form onSubmit={handleAuthAction} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-700" htmlFor="email">Email</label>
                <input
                  id="email"
                  className="w-full p-3 mt-1 bg-slate-100 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700" htmlFor="password">Password</label>
                <input
                  id="password"
                  className="w-full p-3 mt-1 bg-slate-100 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {isSignUp && role === 'student' && (
                <div>
                    <label className="text-sm font-medium text-slate-700" htmlFor="class-code">Class Code (Optional)</label>
                    <input
                    id="class-code"
                    className="w-full p-3 mt-1 bg-slate-100 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
                    type="text"
                    placeholder="Enter code from your teacher"
                    value={classCode}
                    onChange={(e) => setClassCode(e.target.value)}
                    />
                </div>
              )}

              {error && <p className="text-red-700 bg-red-100 rounded-lg p-2 text-sm text-center">{error}</p>}
              
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 bg-emerald-500 text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105 disabled:bg-emerald-300 disabled:cursor-wait"
                >
                  {loading && <LoadingSpinner className="w-6 h-6" />}
                  <span>{isSignUp ? 'Create Account' : 'Sign In'}</span>
                </button>
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setError(null);
                  }}
                  className="text-sm text-slate-500 hover:text-slate-800 hover:underline"
                >
                  {isSignUp
                    ? 'Already have an account? Sign In'
                    : "Don't have an account? Sign Up"}
                </button>
              </div>
            </form>
        </div>
      </main>
    </div>
  );
};