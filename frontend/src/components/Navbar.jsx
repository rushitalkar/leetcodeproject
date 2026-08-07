import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Code2, Award, User, LogOut, LogIn, Trophy } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout, openAuthModal } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-dark-border bg-dark-bg/85 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 text-xl font-black text-white hover:opacity-90">
              
              <span className="tracking-tight">
                Code<span className="text-brand">Leet</span>
              </span>
            </Link>

            {/* Nav links */}
            <div className="hidden md:flex items-center gap-6">
              <Link
                to="/problems"
                className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-white ${
                  isActive('/problems') ? 'text-brand font-semibold' : 'text-gray-400'
                }`}
              >
                <Code2 size={16} />
                Problems
              </Link>
              {user && (
                <Link
                  to="/problems/create"
                  className={`flex items-center gap-1.5 rounded-xl border border-brand/30 bg-brand/10 px-3 py-2 text-sm font-semibold text-brand transition-all hover:bg-brand/15 ${
                    isActive('/problems/create') ? 'bg-brand/15' : ''
                  }`}
                >
                  Create Problem
                </Link>
              )}
            </div>
          </div>

          {/* User actions */}
          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                {/* Stats badge */}
                <div className="hidden sm:flex items-center gap-1 rounded-full bg-brand/10 border border-brand/20 px-3 py-1 text-xs font-bold text-brand">
                  <Award size={14} />
                  <span>{user.points || 0} pts</span>
                </div>

                {/* Profile Link */}
                <Link
                  to="/profile"
                  className={`flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-dark-surface hover:text-white transition-all ${
                    isActive('/profile') ? 'text-brand bg-dark-surface' : 'text-gray-400'
                  }`}
                >
                  <div className="h-6 w-6 rounded-full bg-brand/20 text-brand flex items-center justify-center font-bold text-xs uppercase">
                    {user.username.substring(0, 2)}
                  </div>
                  <span className="hidden sm:inline">{user.username}</span>
                </Link>

                {/* Logout */}
                <button
                  onClick={logout}
                  title="Logout"
                  className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 active:scale-95 transition-all cursor-pointer"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openAuthModal('login')}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-gray-300 hover:text-white hover:bg-dark-surface transition-all cursor-pointer"
                >
                  <LogIn size={16} />
                  Log In
                </button>
                <button
                  onClick={() => openAuthModal('signup')}
                  className="px-4 py-2 rounded-lg text-sm font-bold bg-brand text-dark-bg hover:bg-brand-hover active:scale-[0.97] transition-all cursor-pointer"
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
