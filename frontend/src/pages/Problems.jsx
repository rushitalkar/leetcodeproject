import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle, Code, ChevronRight, Play } from 'lucide-react';
import { api } from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Problems() {
  const { user } = useAuth();
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [category, setCategory] = useState('');

  // Fetch problems on filters change
  useEffect(() => {
    const fetchProblems = async () => {
      setLoading(true);
      try {
        const data = await api.getProblems({ search, difficulty, category });
        setProblems(data);
      } catch (err) {
        console.error('Error fetching problems:', err);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchProblems();
    }, 300); // Debounce search input

    return () => clearTimeout(delayDebounce);
  }, [search, difficulty, category]);

  const getDifficultyColor = (diff) => {
    switch (diff) {
      case 'Easy': return 'text-green-400 bg-green-500/10 border-green-500/20';
      case 'Medium': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'Hard': return 'text-red-400 bg-red-500/10 border-red-500/20';
      default: return 'text-gray-400 bg-gray-500/10 border-gray-500/20';
    }
  };

  const isSolved = (problemId) => {
    if (!user || !user.solvedProblems) return false;
    // Solved problems is either a list of IDs or populated objects
    return user.solvedProblems.some(p => (p._id || p) === problemId);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Code Problems</h1>
          <p className="text-sm text-gray-400 mt-1">Select a challenge, run your tests, and submit to check your score.</p>
        </div>
        {user && (
          <Link
            to="/problems/create"
            className="inline-flex items-center justify-center rounded-2xl bg-brand px-4 py-2 text-sm font-semibold text-dark-bg transition hover:bg-brand-hover"
          >
            Create Problem
          </Link>
        )}
      </div>

      {/* Filters Panel */}
      <div className="mb-8 flex w-full justify-between">
        {/* Search */}
        <div className="relative ">
          <Search className="absolute top-3.5 left-3 text-gray-500" size={18} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-dark-border bg-dark-surface/60 py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-brand transition-all"
            placeholder="Search problems by name..."
          />
        </div>

        {/* Difficulty */}
        <div>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="w-full rounded-xl border border-dark-border bg-dark-surface/60 py-3 px-4 text-sm text-gray-300 outline-none focus:border-brand transition-all cursor-pointer"
          >
            <option value="">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        {/* Category */}
       
      </div>

      {/* Problems Table */}
      <div className="overflow-hidden rounded-2xl border border-dark-border bg-dark-surface/35 backdrop-blur-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-dark-border bg-dark-surface/80 text-xs font-bold uppercase tracking-wider text-gray-400">
                <th className="py-4 px-6 w-16 text-center">Status</th>
                <th className="py-4 px-6">Problem</th>
                <th className="py-4 px-6 w-44">Category</th>
                <th className="py-4 px-6 w-32">Difficulty</th>
                <th className="py-4 px-6 w-32 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-border/40">
              {loading ? (
                [1, 2, 3, 4, 5].map((i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="py-5 px-6"><div className="h-5 w-5 mx-auto rounded-full bg-dark-bg" /></td>
                    <td className="py-5 px-6"><div className="h-5 w-48 rounded bg-dark-bg" /></td>
                    <td className="py-5 px-6"><div className="h-5 w-24 rounded bg-dark-bg" /></td>
                    <td className="py-5 px-6"><div className="h-5 w-16 rounded bg-dark-bg" /></td>
                    <td className="py-5 px-6"><div className="h-8 w-20 mx-auto rounded bg-dark-bg" /></td>
                  </tr>
                ))
              ) : problems.length === 0 ? (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-gray-500 text-sm">
                    No problems match your query. Try clearing filters.
                  </td>
                </tr>
              ) : (
                problems.map((problem) => {
                  const solved = isSolved(problem._id);
                  return (
                    <tr
                      key={problem._id}
                      className="hover:bg-dark-surface/40 transition-colors group"
                    >
                      {/* Status */}
                      <td className="py-4 px-6 text-center">
                        {solved ? (
                          <CheckCircle className="mx-auto text-green-400" size={18} />
                        ) : (
                          <div className="mx-auto h-2 w-2 rounded-full bg-gray-600 group-hover:bg-gray-400 transition-colors" />
                        )}
                      </td>

                      {/* Title */}
                      <td className="py-4 px-6 font-semibold text-white">
                        <Link
                          to={`/problems/${problem.slug}`}
                          className="hover:text-brand transition-colors flex items-center gap-1.5"
                        >
                          {problem.title}
                        </Link>
                      </td>

                      {/* Category */}
                      <td className="py-4 px-6">
                        <span className="inline-flex items-center gap-1 rounded-md bg-dark-bg border border-dark-border px-2.5 py-0.5 text-xs font-medium text-gray-300">
                          <Code size={12} className="text-gray-500" />
                          {problem.category}
                        </span>
                      </td>

                      {/* Difficulty */}
                      <td className="py-4 px-6">
                        <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${getDifficultyColor(problem.difficulty)}`}>
                          {problem.difficulty}
                        </span>
                      </td>

                      {/* Solve Link */}
                      <td className="py-4 px-6 text-center">
                        <Link
                          to={`/problems/${problem.slug}`}
                          className="inline-flex items-center gap-1 rounded-lg bg-brand/10 hover:bg-brand border border-brand/20 hover:border-transparent px-3.5 py-1.5 text-xs font-bold text-brand hover:text-dark-bg active:scale-95 transition-all cursor-pointer"
                        >
                          <span>{solved ? 'Review' : 'Solve'}</span>
                          <ChevronRight size={14} />
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
