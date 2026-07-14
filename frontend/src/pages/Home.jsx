import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Users, Trophy, Play, CheckCircle2 } from 'lucide-react';
import { api } from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Home() {
  const { user, openAuthModal } = useAuth();
  const [recentSubmissions, setRecentSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecent = async () => {
      try {
        const data = await api.getRecentSubmissions();
        setRecentSubmissions(data);
      } catch (err) {
        console.error('Error fetching recent submissions:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecent();
  }, []);

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-[40%] -left-[20%] h-[80%] w-[60%] rounded-full bg-brand/10 blur-[120px]" />
        <div className="absolute -bottom-[30%] -right-[10%] h-[70%] w-[50%] rounded-full bg-indigo-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Hero Left */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand/10 border border-brand/20 px-3 py-1 text-sm font-semibold text-brand">
              <span>🚀 Live compilation and testing</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              The Ultimate Space to <span className="bg-gradient-to-r from-brand to-amber-500 bg-clip-text text-transparent">Master Coding</span>.
            </h1>

            <p className="text-lg text-gray-400 max-w-xl">
              CodeLeet provides standard interview problems, a professional full Monaco IDE environment, real-time sandboxed JavaScript execution, rankings, and stats tracking.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/problems"
                className="flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-base font-bold text-dark-bg hover:bg-brand-hover hover:shadow-lg hover:shadow-brand/20 active:scale-[0.98] transition-all"
              >
                <span>Browse Problems</span>
                <ArrowRight size={18} />
              </Link>
              {!user && (
                <button
                  onClick={() => openAuthModal('signup')}
                  className="flex items-center gap-2 rounded-xl border border-dark-border bg-dark-surface/50 px-6 py-3.5 text-base font-bold text-white hover:bg-dark-surface active:scale-[0.98] transition-all cursor-pointer"
                >
                  Create Account
                </button>
              )}
            </div>

            {/* Quick stats */}
            
          </div>

         

        </div>
      </div>
    </div>
  );
}
