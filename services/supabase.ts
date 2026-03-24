import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hkvshcmppiqydyrutqsn.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhrdnNoY21wcGlxeWR5cnV0cXNuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY3MDI2MTQsImV4cCI6MjA3MjI3ODYxNH0.k7cBR-2GnFt5-v21kpY2jlTIL78e90_0D-kuvjHQy_c';

if (!supabaseUrl || !supabaseAnonKey) {
  // In a real app, you'd show this to the user in a more friendly way.
   document.body.innerHTML = `<div style="font-family: sans-serif; padding: 2rem; text-align: center; color: #b91c1c; background-color: #fee2e2; border: 1px solid #fecaca; border-radius: 0.5rem; margin: 1rem;">
    <h1 style="font-size: 1.5rem; margin-bottom: 1rem; font-weight: bold; color: #991b1b;">Configuration Error</h1>
    <p>Supabase credentials are missing. Please check the setup.</p>
    </div>`;
  throw new Error('Supabase URL or Anon Key is missing.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);