import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import { User } from "@supabase/supabase-js";
import CertificateUpload from "./CertificateUpload";

export default function AdminDashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        // Automatically redirect back to the admin route
        redirectTo: `${window.location.origin}/admin`
      }
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (!supabase) return <h1 className="text-center py-20">Administration is unavailable</h1>;
  if (loading) {
    return <div className="text-white text-center py-20">Loading Authentication...</div>;
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center px-4">
        <h2 className="text-3xl font-bold text-white tracking-tight">Admin Gateway</h2>
        <p className="text-gray-400 font-sans max-w-sm">
          Restricted access. Please authenticate using your authorized administrator account.
        </p>
        <button
          onClick={handleLogin}
          className="px-6 py-3 bg-white text-black font-bold text-sm rounded-xl hover:bg-gray-200 transition-colors"
        >
          Sign in with Google
        </button>
      </div>
    );
  }

  if (user.app_metadata?.portfolio_admin !== true) {
    return <div className="text-center py-20"><h1>Access restricted</h1>
      <button onClick={handleLogout}>Sign out</button></div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">System Administration</h2>
          <p className="text-xs text-gray-400 mt-1 font-mono">Authenticated as {user.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-white/5 border border-white/10 text-white font-semibold text-xs rounded-lg hover:bg-white/10 transition-colors"
        >
          Sign Out
        </button>
      </div>

      <CertificateUpload />
      
    </div>
  );
}
