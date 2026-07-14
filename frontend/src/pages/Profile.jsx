import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Award, CheckCircle, Flame, Calendar, BookOpen, ExternalLink, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../utils/api.js';

export default function Profile() {
  const { user, openAuthModal, logout } = useAuth();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Sync details from backend
  useEffect(() => {
    if (user) {
      const fetchProfile = async () => {
        setLoading(true);
        try {
          const data = await api.getProfile();
          setProfileData(data);
        } catch (err) {
          console.error('Error fetching profile detail:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchProfile();
    }
  }, [user]);

  // Generate mock submission heatmap data (last 105 days, 15 weeks)
  const generateHeatmap = () => {
    const days = 105;
    const heatmapData = [];
    const seed = user ? user.username.charCodeAt(0) + user.username.charCodeAt(user.username.length - 1) : 42;

    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      // Pseudo-random active days based on username seed
      const val = (seed * (i + 13)) % 10;
      let level = 0; // 0 = none, 1 = low, 2 = medium, 3 = high activity
      if (val === 1 || val === 5) level = 1;
      else if (val === 3) level = 2;
      else if (val === 7 && user?.solvedProblems?.length > 1) level = 3;

      heatmapData.push({
        date: date.toDateString(),
        level,
      });
    }
    return heatmapData;
  };

  const getHeatmapColor = (level) => {
    switch (level) {
      case 0: return 'bg-dark-border/40 hover:bg-dark-border/70';
      case 1: return 'bg-green-950/60 border border-green-900/30 hover:bg-green-900/50';
      case 2: return 'bg-green-800/70 hover:bg-green-700/80';
      case 3: return 'bg-brand hover:bg-brand-hover';
      default: return 'bg-dark-border/40';
    }
  };

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <div className="rounded-2xl border border-dark-border bg-dark-surface p-8 shadow-xl space-y-6">
          <div className="mx-auto h-14 w-14 rounded-xl bg-brand/10 text-brand flex items-center justify-center">
            <User size={32} />
          </div>
          <h2 className="text-2xl font-bold text-white">Access Denied</h2>
          <p className="text-sm text-gray-400">
            Please log in or create an account to view your coding statistics, streak calendar, and solve history.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => openAuthModal('login')}
              className="flex-1 rounded-xl bg-brand py-3 text-sm font-bold text-dark-bg hover:bg-brand-hover active:scale-95 transition-all cursor-pointer"
            >
              Log In
            </button>
            <button
              onClick={() => openAuthModal('signup')}
              className="flex-1 rounded-xl border border-dark-border bg-dark-bg py-3 text-sm font-bold text-white hover:bg-dark-surface active:scale-95 transition-all cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    );
  }

  const heatmap = generateHeatmap();
  const solvedCount = profileData?.solvedProblems?.length || 0;
  
  // Total seeded problems is 5
  const totalProblemsCount = 5;
  const progressPercent = Math.min(Math.round((solvedCount / totalProblemsCount) * 100), 100);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      
      {/* Top Banner Profile Summary */}
      <div className="relative overflow-hidden rounded-2xl border border-dark-border bg-dark-surface/40 backdrop-blur-md p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center gap-6">
        
        {/* Glow decoration */}
        <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-brand/10 blur-2xl" />

        {/* User initials avatar */}
        <div className="h-20 w-20 rounded-2xl bg-brand text-dark-bg flex items-center justify-center font-black text-3xl uppercase shadow-lg">
          {user.username.substring(0, 2)}
        </div>

        {/* User Info */}
        <div className="text-center sm:text-left flex-1 space-y-2">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl font-bold text-white">{user.username}</h1>
            <span className="inline-flex items-center gap-1 rounded bg-dark-bg border border-dark-border px-2.5 py-0.5 text-2xs font-extrabold text-brand uppercase">
              <Shield size={10} />
              {user.role}
            </span>
          </div>
          <p className="text-sm text-gray-400">{user.email}</p>
          <p className="text-xs text-gray-500">Member since {new Date(user.createdAt || Date.now()).toLocaleDateString()}</p>
        </div>

        {/* Stats Summary Cards */}
        <div className="flex gap-4 shrink-0">
          <div className="rounded-xl bg-dark-bg border border-dark-border p-4 text-center min-w-[90px]">
            <Award className="text-brand mx-auto mb-1" size={20} />
            <span className="text-lg font-black text-white">{profileData?.points || 0}</span>
            <span className="text-[9px] uppercase font-bold tracking-wider text-gray-500 block">Score</span>
          </div>
          <div className="rounded-xl bg-dark-bg border border-dark-border p-4 text-center min-w-[90px]">
            <CheckCircle className="text-green-400 mx-auto mb-1" size={20} />
            <span className="text-lg font-black text-white">{solvedCount}</span>
            <span className="text-[9px] uppercase font-bold tracking-wider text-gray-500 block">Solved</span>
          </div>
          <div className="rounded-xl bg-dark-bg border border-dark-border p-4 text-center min-w-[90px]">
            <Flame className="text-orange-500 mx-auto mb-1" size={20} />
            <span className="text-lg font-black text-white">{solvedCount > 0 ? 1 : 0}</span>
            <span className="text-[9px] uppercase font-bold tracking-wider text-gray-500 block">Streak</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Stats/Streaks: col-span-8 */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Submission Streak Calendar Heatmap */}
          <div className="rounded-2xl border border-dark-border bg-dark-surface/30 p-6 shadow-md">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen size={18} className="text-brand" />
              Solved Challenges
            </h3>

            {loading ? (
              <div className="space-y-3">
                {[1, 2].map(i => (
                  <div key={i} className="h-12 w-full animate-pulse rounded bg-dark-border/40" />
                ))}
              </div>
            ) : !profileData || !profileData.solvedProblems || profileData.solvedProblems.length === 0 ? (
              <div className="text-center py-8 text-sm text-gray-500">
                You haven't solved any problems yet. <Link to="/problems" className="text-brand hover:underline font-bold">Solve your first challenge!</Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profileData.solvedProblems.map((prob) => (
                  <div
                    key={prob._id}
                    className="border border-dark-border/40 bg-dark-bg/40 p-4 rounded-xl flex justify-between items-center hover:border-dark-border transition-colors group"
                  >
                    <div>
                      <h4 className="font-bold text-white text-sm group-hover:text-brand transition-colors">
                        {prob.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 text-2xs text-gray-500 font-semibold">
                        <span className={`px-2 py-0.5 rounded-full border ${
                          prob.difficulty === 'Easy' ? 'text-green-400 border-green-500/20 bg-green-500/10' :
                          prob.difficulty === 'Medium' ? 'text-amber-400 border-amber-500/20 bg-amber-500/10' :
                          'text-red-400 border-red-500/20 bg-red-500/10'
                        }`}>
                          {prob.difficulty}
                        </span>
                        <span>{prob.category}</span>
                      </div>
                    </div>
                    <Link
                      to={`/problems/${prob.slug}`}
                      className="p-2 rounded bg-dark-surface text-gray-400 hover:text-white hover:bg-dark-border cursor-pointer transition-colors"
                      title="Review Problem"
                    >
                      <ExternalLink size={14} />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Solved Problems Log */}
          
        </div>

        {/* Right Stats/Analytics: col-span-4 */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Progress Circular visual */}
          <div className="rounded-2xl border border-dark-border bg-dark-surface/30 p-2 shadow-md text-center">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">Overall Progress</h3>
            
            <div className="relative inline-flex items-center justify-center mb-2">
              {/* SVG Ring */}
              <svg className="w-36 h-36">
                <circle
                  className="text-dark-border"
                  strokeWidth="8"
                  stroke="currentColor"
                  fill="transparent"
                  r="50"
                  cx="72"
                  cy="72"
                />
                <circle
                  className="text-brand transition-all duration-1000 ease-out"
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 64}
                  strokeDashoffset={2 * Math.PI * 64 * (1 - progressPercent / 100)}
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="transparent"
                  r="50"
                  cx="72"
                  cy="72"
                />
              </svg>
              {/* Inner details */}
              <div className="absolute text-center">
                <span className="text-3xl font-black text-white">{solvedCount}</span>
                <span className="text-gray-500 text-xs block mt-0.5">/ {totalProblemsCount} solved</span>
              </div>
            </div>

            <div className="space-y-3 text-left border-t border-dark-border/40 pt-4">
              <div className="flex justify-between text-xs font-semibold text-gray-400">
                <span>Completed Percentage</span>
                <span className="text-brand font-bold">{progressPercent}%</span>
              </div>
              <div className="w-full bg-dark-bg h-2 rounded-full overflow-hidden border border-dark-border/40">
                <div className="bg-brand h-full transition-all duration-1000" style={{ width: `${progressPercent}%` }} />
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
    </div>
  );
}
