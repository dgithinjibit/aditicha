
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

  const activeTabClass = 'border-yellow-300 text-yellow-300';
  const inactiveTabClass = 'border-transparent text-white/60 hover:text-white';

  return (
    <div className="flex flex-col w-full h-screen sm:h-[90vh] max-w-5xl mx-auto overflow-hidden bg-black/20 backdrop-blur-md sm:rounded-2xl shadow-2xl ring-1 ring-white/20">
      <header className="flex-shrink-0 flex items-center justify-center p-4 border-b border-white/20">
        <div className="flex items-center gap-2">
            <SparklesIcon className="w-7 h-7 text-yellow-300"/>
            <h1 className="text-xl md:text-2xl font-bold text-white">Mwalimu AI</h1>
        </div>
      </header>
      <main className="flex-grow overflow-y-auto flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
            <div className="mb-6">
                <h2 className="text-3xl font-bold text-center text-white">Karibu! Welcome Back</h2>
                <p className="text-center text-white/80 mt-1">Sign in or create an account to begin your journey.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6 bg-white/10 p-1 rounded-lg">
                <button onClick={() => setRole('student')} className={`py-2 px-4 rounded transition-colors duration-200 font-semibold border-b-2 flex items-center justify-center gap-2 ${role === 'student' ? activeTabClass : inactiveTabClass}`}>
                    <UserIcon className="w-5 h-5" />
                    I'm a Student
                </button>
                <button onClick={() => setRole('teacher')} className={`py-2 px-4 rounded transition-colors duration-200 font-semibold border-b-2 flex items-center justify-center gap-2 ${role === 'teacher' ? activeTabClass : inactiveTabClass}`}>
                    <AcademicCapIcon className="w-5 h-5" />
                    I'm a Teacher
                </button>
            </div>

            <form onSubmit={handleAuthAction} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-white/80" htmlFor="email">Email</label>
                <input
                  id="email"
                  className="w-full p-3 mt-1 bg-white/20 border border-transparent rounded-xl text-white placeholder-white/70 focus:ring-2 focus:ring-yellow-300 focus:border-yellow-300 transition-all duration-200"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-white/80" htmlFor="password">Password</label>
                <input
                  id="password"
                  className="w-full p-3 mt-1 bg-white/20 border border-transparent rounded-xl text-white placeholder-white/70 focus:ring-2 focus:ring-yellow-300 focus:border-yellow-300 transition-all duration-200"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {isSignUp && role === 'student' && (
                <div>
                    <label className="text-sm font-medium text-white/80" htmlFor="class-code">Class Code (Optional)</label>
                    <input
                    id="class-code"
                    className="w-full p-3 mt-1 bg-white/20 border border-transparent rounded-xl text-white placeholder-white/70 focus:ring-2 focus:ring-yellow-300 focus:border-yellow-300 transition-all duration-200"
                    type="text"
                    placeholder="Enter code from your teacher"
                    value={classCode}
                    onChange={(e) => setClassCode(e.target.value)}
                    />
                </div>
              )}

              {error && <p className="text-yellow-300 bg-red-500/50 rounded-lg p-2 text-sm text-center">{error}</p>}
              
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 bg-pink-500 text-white font-bold py-3 px-6 rounded-xl text-lg hover:bg-pink-600 transition-all duration-300 transform hover:scale-105 disabled:bg-pink-400 disabled:cursor-wait"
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
                  className="text-sm text-white/70 hover:text-white hover:underline"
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