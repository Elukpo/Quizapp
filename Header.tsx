
import React from 'react';
import { User, AppRoute } from '../types';

interface HeaderProps {
  user: User | null;
  onNavigate: (route: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ user, onNavigate }) => {
  // If the user is on the landing page, we might want a different or hidden header
  // For now, let's keep it but make it clean
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel shadow-sm px-6 py-4 flex items-center justify-between">
      <div 
        className="flex items-center gap-2 cursor-pointer group"
        onClick={() => onNavigate(user ? AppRoute.DASHBOARD : AppRoute.LANDING)}
      >
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:bg-indigo-700 transition-all hover:scale-105">
          Q
        </div>
        <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
          Quiz4You
        </span>
      </div>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <nav className="hidden md:flex items-center gap-6 text-slate-600 font-bold mr-4">
              <button onClick={() => onNavigate(AppRoute.DASHBOARD)} className="hover:text-indigo-600 transition-colors">Dashboard</button>
              <button onClick={() => onNavigate(AppRoute.LEADERBOARD)} className="hover:text-indigo-600 transition-colors">Leaderboard</button>
            </nav>
            
            <button 
              onClick={() => onNavigate(AppRoute.PROFILE)}
              className="flex items-center gap-3 p-1 pr-3 rounded-full hover:bg-slate-100 transition-colors group"
            >
              <div className="relative">
                <img 
                  src={user.avatar} 
                  alt={user.name} 
                  className="w-10 h-10 rounded-xl border-2 border-white shadow-sm object-cover"
                />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full"></div>
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-bold text-slate-900 leading-tight">{user.name.split(' ')[0]}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Pro Student</p>
              </div>
            </button>
          </>
        ) : (
          <div className="flex gap-4">
             <button 
              onClick={() => onNavigate(AppRoute.LOGIN)}
              className="text-slate-600 font-bold hover:text-indigo-600 transition-colors"
            >
              Log In
            </button>
            <button 
              onClick={() => onNavigate(AppRoute.SIGNUP)}
              className="px-5 py-2 bg-indigo-600 text-white rounded-xl font-bold shadow-md hover:bg-indigo-700 transition-all"
            >
              Join Free
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
