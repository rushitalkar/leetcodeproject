import React, { useState } from 'react';
import { X, LogIn, UserPlus, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthModal() {
  const { showAuthModal, activeAuthTab, closeAuthModal, setActiveAuthTab, login, register } = useAuth();
  
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!showAuthModal) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (activeAuthTab === 'login') {
        await login(email, password);
      } else {
        await register(username, email, password);
      }
      // Reset fields
      setEmail('');
      setUsername('');
      setPassword('');
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-dark-border bg-dark-surface p-8 shadow-2xl transition-all duration-300">
        
        {/* Close Button */}
        <button 
          onClick={closeAuthModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Logo/Header */}
        <div className="mb-6 text-center">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand mb-2">
            <span className="text-2xl font-black">{'</>'}</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Welcome to CodeCore</h2>
          <p className="text-sm text-gray-400 mt-1">Level up your coding skills today</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-dark-border mb-6">
          <button
            onClick={() => { setActiveAuthTab('login'); setError(''); }}
            className={`flex-1 pb-3 text-center font-medium transition-colors cursor-pointer ${
              activeAuthTab === 'login'
                ? 'border-b-2 border-brand text-brand font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => { setActiveAuthTab('signup'); setError(''); }}
            className={`flex-1 pb-3 text-center font-medium transition-colors cursor-pointer ${
              activeAuthTab === 'signup'
                ? 'border-b-2 border-brand text-brand font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-400 border border-red-500/20">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {activeAuthTab === 'signup' && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full rounded-lg border border-dark-border bg-dark-bg px-4 py-2.5 text-white outline-none focus:border-brand transition-all"
                placeholder="Username"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-lg border border-dark-border bg-dark-bg px-4 py-2.5 text-white outline-none focus:border-brand transition-all"
              placeholder="Your Email Address"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-lg border border-dark-border bg-dark-bg px-4 py-2.5 text-white outline-none focus:border-brand transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-bold text-dark-bg hover:bg-brand-hover active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-dark-bg border-t-transparent" />
            ) : activeAuthTab === 'login' ? (
              <>
                <LogIn size={18} />
                <span>Log In</span>
              </>
            ) : (
              <>
                <UserPlus size={18} />
                <span>Create Account</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
