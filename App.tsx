
import React, { useState, useEffect } from 'react';
import { supabase } from './services/supabase.ts';
import { Auth } from './components/Auth.tsx';
import { TeacherDashboard } from './components/TeacherDashboard.tsx';
import { StudentFlow } from './components/StudentFlow.tsx';
import { LoadingSpinner } from './components/icons.tsx';
import type { Session } from '@supabase/supabase-js';

const App: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription?.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center w-full h-screen bg-gradient-to-br from-pink-400 via-fuchsia-500 to-purple-500">
        <LoadingSpinner className="w-12 h-12 text-white" />
      </div>
    );
  }
  
  if (!session) {
    return <Auth />;
  }

  const user = session.user;
  if (!user) {
    return <Auth />;
  }
  
  const userRole = user.user_metadata?.role || 'student';
  
  if (userRole === 'teacher') {
    return <TeacherDashboard user={user} />;
  } else {
    return <StudentFlow />;
  }
};

export default App;