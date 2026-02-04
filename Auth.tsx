
import React, { useState, useRef, useEffect } from 'react';
import { AppRoute, User } from '../types';

interface AuthProps {
  type: 'login' | 'signup';
  onAuthSuccess: (user: User) => void;
  onNavigate: (route: string) => void;
}

export const Auth: React.FC<AuthProps> = ({ type, onAuthSuccess, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState(['', '', '', '']);
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const pinRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  const handlePinChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const newPin = [...pin];
    newPin[index] = value.slice(-1);
    setPin(newPin);

    // Move to next input
    if (value && index < 3) {
      pinRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      pinRefs[index - 1].current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const fullPin = pin.join('');

    if (fullPin.length !== 4) {
      setError("Please enter your 4-digit PIN.");
      return;
    }

    if (type === 'signup') {
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: name || 'Explorer',
        email: email,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        pin: fullPin,
        usageGoals: [],
        joinedAt: new Date().toISOString()
      };
      
      const usersJson = localStorage.getItem('q4y_all_users') || '[]';
      const users = JSON.parse(usersJson);
      if (users.find((u: any) => u.email.toLowerCase() === email.toLowerCase())) {
        setError("User already exists. Please log in.");
        return;
      }
      users.push(newUser);
      localStorage.setItem('q4y_all_users', JSON.stringify(users));
      
      onAuthSuccess(newUser);
      onNavigate(AppRoute.ONBOARDING);
    } else {
      const usersJson = localStorage.getItem('q4y_all_users') || '[]';
      const users: User[] = JSON.parse(usersJson);
      const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

      if (foundUser) {
        if (foundUser.pin === fullPin) {
          onAuthSuccess(foundUser);
          onNavigate(AppRoute.DASHBOARD);
        } else {
          setError("Incorrect PIN. Please try again.");
          setPin(['', '', '', '']);
          pinRefs[0].current?.focus();
        }
      } else {
        setError("User not found. Try signing up!");
      }
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-xl mx-auto mb-6 transform hover:rotate-12 transition-transform">
            Q
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
            {type === 'login' ? 'Welcome Back!' : 'Create Account'}
          </h1>
          <p className="text-slate-500">
            {type === 'login' ? 'Access your quizzes with your secure PIN.' : 'Join the community and start learning.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 space-y-6">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-sm font-medium text-center animate-shake">
              {error}
            </div>
          )}
          
          {type === 'signup' && (
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
              <input 
                required
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="How should we call you?"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              />
            </div>
          )}
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-4 text-center">4-Digit Access PIN</label>
            <div className="flex justify-center gap-3">
              {pin.map((digit, i) => (
                <input
                  key={i}
                  ref={pinRefs[i]}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handlePinChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className="w-14 h-16 text-center text-2xl font-bold bg-slate-50 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                />
              ))}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg hover:bg-indigo-700 hover:shadow-indigo-200 transition-all active:scale-95 flex items-center justify-center gap-2 group"
          >
            {type === 'login' ? 'Enter Dashboard' : 'Get Started Free'}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </button>

          <div className="text-center pt-2">
            <button 
              type="button"
              onClick={() => {
                setError(null);
                onNavigate(type === 'login' ? AppRoute.SIGNUP : AppRoute.LOGIN);
              }}
              className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors"
            >
              {type === 'login' ? "New to Quiz4You? Create an account" : "Already have an account? Log in"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
