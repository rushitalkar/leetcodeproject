import React, { useEffect, useState } from 'react';
import { Trophy, Medal, Star, Calendar } from 'lucide-react';
import { api } from '../utils/api.js';

export default function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const data = await api.getLeaderboard();
        setUsers(data);
      } catch (err) {
        console.error('Error fetching leaderboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  // Top 3 users for the podium
  const topThree = users.slice(0, 3);
  const restUsers = users.slice(3);

  // Position slots for podium: [2nd, 1st, 3rd] for classic visual display layout
  const podiumOrder = [];
  if (topThree[1]) podiumOrder.push({ ...topThree[1], rank: 2 });
  if (topThree[0]) podiumOrder.push({ ...topThree[0], rank: 1 });
  if (topThree[2]) podiumOrder.push({ ...topThree[2], rank: 3 });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="text-center mb-12">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand mb-3">
          <Trophy size={28} />
        </div>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">Global Leaderboard</h1>
        <p className="text-sm text-gray-400 mt-1.5 max-w-md mx-auto">
          See where you stand among top developers. Earn +10 points for every unique problem solved!
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand border-t-transparent" />
        </div>
      ) : users.length === 0 ? (
        <div className="text-center text-gray-500 py-12">No users registered yet.</div>
      ) : (
        <>
          {/* Podium for Top 3 */}
          <div className="flex flex-col sm:flex-row items-end justify-center gap-6 mb-16 px-4">
            
            {podiumOrder.map((user) => {
              const isFirst = user.rank === 1;
              const isSecond = user.rank === 2;
              const isThird = user.rank === 3;

              return (
                <div
                  key={user._id}
                  className={`flex flex-col items-center w-full sm:w-48 transition-all duration-500 ${
                    isFirst ? 'order-1 sm:order-2 sm:-translate-y-4' : isSecond ? 'order-2 sm:order-1' : 'order-3 sm:order-3'
                  }`}
                >
                  {/* Avatar */}
                  <div className="relative mb-3 group">
                    <div className={`h-16 w-16 rounded-full flex items-center justify-center font-bold text-xl uppercase border-2 shadow-lg ${
                      isFirst ? 'bg-amber-500/20 border-amber-500 text-amber-400' :
                      isSecond ? 'bg-slate-400/20 border-slate-400 text-slate-300' :
                      'bg-amber-700/20 border-amber-800 text-amber-700'
                    }`}>
                      {user.username.substring(0, 2)}
                    </div>
                    {/* Badge Icon */}
                    <div className={`absolute -top-3 -right-2 h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold border shadow ${
                      isFirst ? 'bg-amber-500 border-amber-400 text-dark-bg' :
                      isSecond ? 'bg-slate-400 border-slate-300 text-dark-bg' :
                      'bg-amber-800 border-amber-700 text-white'
                    }`}>
                      {user.rank}
                    </div>
                  </div>

                  {/* Username & Score */}
                  <div className="text-center mb-2">
                    <h3 className="font-bold text-white text-sm truncate max-w-[150px]">{user.username}</h3>
                    <p className="text-xs text-gray-400 mt-0.5">{user.solvedProblems?.length || 0} Solved</p>
                  </div>

                  {/* Pedestal */}
                  <div className={`w-full rounded-t-xl border border-b-0 border-dark-border flex flex-col items-center justify-center p-4 shadow-xl ${
                    isFirst ? 'h-36 bg-amber-500/5 border-amber-500/30' :
                    isSecond ? 'h-28 bg-slate-400/5 border-slate-400/20' :
                    'h-24 bg-amber-800/5 border-amber-800/20'
                  }`}>
                    <span className={`text-xl font-black ${
                      isFirst ? 'text-amber-400' : isSecond ? 'text-slate-300' : 'text-amber-600'
                    }`}>
                      {user.points}
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500 mt-1">
                      Points
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* List Table for the rest */}
          {restUsers.length > 0 && (
            <div className="overflow-hidden rounded-2xl border border-dark-border bg-dark-surface/35 backdrop-blur-md max-w-4xl mx-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-dark-border bg-dark-surface/80 text-xs font-bold uppercase tracking-wider text-gray-400">
                    <th className="py-4 px-6 w-20 text-center">Rank</th>
                    <th className="py-4 px-6">Developer</th>
                    <th className="py-4 px-6 w-36 text-center">Problems Solved</th>
                    <th className="py-4 px-6 w-32 text-center">Total Points</th>
                    <th className="py-4 px-6 w-40 text-center hidden md:table-cell">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-border/40 text-sm">
                  {restUsers.map((user, idx) => {
                    const rank = idx + 4;
                    return (
                      <tr key={user._id} className="hover:bg-dark-surface/40 transition-colors">
                        {/* Rank */}
                        <td className="py-4 px-6 text-center font-bold text-gray-400">
                          {rank}
                        </td>

                        {/* Name */}
                        <td className="py-4 px-6 font-semibold text-white">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-brand/10 text-brand flex items-center justify-center font-bold text-xs uppercase border border-brand/20">
                              {user.username.substring(0, 2)}
                            </div>
                            <span>{user.username}</span>
                          </div>
                        </td>

                        {/* Solved Problems */}
                        <td className="py-4 px-6 text-center font-medium text-gray-300">
                          {user.solvedProblems?.length || 0}
                        </td>

                        {/* Total Points */}
                        <td className="py-4 px-6 text-center font-bold text-brand">
                          {user.points}
                        </td>

                        {/* Joined Date */}
                        <td className="py-4 px-6 text-center text-xs text-gray-500 hidden md:table-cell">
                          <span className="inline-flex items-center gap-1">
                            <Calendar size={12} />
                            {new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}

    </div>
  );
}
