
import React from 'react';
import { QuizRecord } from '../types';

interface LeaderboardProps {
  records: QuizRecord[];
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ records }) => {
  // Sort by score descending
  const sortedRecords = [...records].sort((a, b) => b.score - a.score);

  return (
    <div className="max-w-4xl mx-auto pt-12 pb-24">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Your Achievements</h1>
        <p className="text-lg text-slate-600">Track your progress and see your highest scores over time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-indigo-100 text-center">
          <p className="text-slate-500 text-sm font-bold uppercase mb-2">Personal Best</p>
          <p className="text-4xl font-black text-indigo-600">{sortedRecords[0]?.score || 0}%</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-purple-100 text-center">
          <p className="text-slate-500 text-sm font-bold uppercase mb-2">Quizzes Taken</p>
          <p className="text-4xl font-black text-purple-600">{records.length}</p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-lg border border-emerald-100 text-center">
          <p className="text-slate-500 text-sm font-bold uppercase mb-2">Avg. Improvement</p>
          <p className="text-4xl font-black text-emerald-600">+12%</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-xl font-bold text-slate-900">Score History</h3>
          <span className="text-sm font-medium text-slate-500">Sorted by Rank</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-sm uppercase">
                <th className="px-8 py-4 font-bold">Rank</th>
                <th className="px-8 py-4 font-bold">Topic / Document</th>
                <th className="px-8 py-4 font-bold">Date</th>
                <th className="px-8 py-4 font-bold">Score</th>
                <th className="px-8 py-4 font-bold">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sortedRecords.map((record, index) => (
                <tr key={record.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold ${
                      index === 0 ? 'bg-yellow-400 text-white' : 
                      index === 1 ? 'bg-slate-300 text-white' : 
                      index === 2 ? 'bg-orange-300 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {index + 1}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <p className="font-bold text-slate-900">{record.topic}</p>
                    <p className="text-xs text-slate-500">{record.totalQuestions} Questions</p>
                  </td>
                  <td className="px-8 py-6 text-slate-600 text-sm">
                    {new Date(record.date).toLocaleDateString()}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 w-24 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            record.score > 80 ? 'bg-emerald-500' : record.score > 60 ? 'bg-indigo-500' : 'bg-orange-500'
                          }`}
                          style={{ width: `${record.score}%` }}
                        />
                      </div>
                      <span className="font-bold text-slate-900">{record.score}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    {record.improvement ? (
                      <span className={`inline-flex items-center gap-1 text-sm font-bold ${record.improvement > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {record.improvement > 0 ? (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M12 13a1 1 0 100 2h5a1 1 0 001-1v-5a1 1 0 10-2 0v2.586l-4.293-4.293a1 1 0 00-1.414 0L8 9.586 3.707 5.293a1 1 0 00-1.414 1.414l5 5a1 1 0 001.414 0L11 9.414 14.586 13H12z" clipRule="evenodd" />
                          </svg>
                        )}
                        {Math.abs(record.improvement)}%
                      </span>
                    ) : (
                      <span className="text-slate-400 text-sm">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {records.length === 0 && (
            <div className="py-20 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-300">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <p className="text-slate-500 font-medium">No quiz results yet. Start your first quiz!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
