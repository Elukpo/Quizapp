
import React from 'react';
import { AppRoute } from '../types';

interface LandingProps {
  onNavigate: (route: AppRoute) => void;
}

export const Landing: React.FC<LandingProps> = ({ onNavigate }) => {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <div className="relative pt-16 pb-32 flex content-center items-center justify-center min-h-[85vh]">
        <div className="absolute top-0 w-full h-full bg-center bg-cover">
          <div className="absolute w-full h-full bg-slate-50 opacity-95"></div>
          {/* Decorative shapes */}
          <div className="absolute top-20 left-10 w-64 h-64 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float"></div>
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="container relative mx-auto px-4">
          <div className="items-center flex flex-wrap">
            <div className="w-full lg:w-8/12 px-4 ml-auto mr-auto text-center">
              <div className="pr-12">
                <span className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4 block">Powered by Gemini 2.5</span>
                <h1 className="text-slate-900 font-black text-6xl mb-6 leading-tight">
                  Turn your documents into <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Knowledge</span>
                </h1>
                <p className="mt-4 text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
                  Upload any PDF, Word doc, or slide deck. Our AI generates personalized quizzes in seconds to help you master any subject.
                </p>
                <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                    onClick={() => onNavigate(AppRoute.SIGNUP)}
                    className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-2xl hover:bg-indigo-700 transition-all hover:scale-105 active:scale-95"
                  >
                    Start Free Today
                  </button>
                  <button 
                    onClick={() => onNavigate(AppRoute.LOGIN)}
                    className="px-10 py-5 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg shadow-xl hover:bg-slate-50 transition-all hover:scale-105"
                  >
                    Log In
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <section className="pb-20 bg-slate-50 -mt-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap">
            {[
              {
                title: 'Multi-Format Support',
                desc: 'Upload PDFs, Word docs, PowerPoints, or even images of your notes.',
                icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
                color: 'bg-blue-500'
              },
              {
                title: 'AI Intelligence',
                desc: 'Context-aware questions that test understanding, not just memorization.',
                icon: 'M13 10V3L4 14h7v7l9-11h-7z',
                color: 'bg-amber-500'
              },
              {
                title: 'Progress Tracking',
                desc: 'Visualize your improvement over time with detailed leaderboard analytics.',
                icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 022 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
                color: 'bg-emerald-500'
              }
            ].map((f, i) => (
              <div key={i} className="lg:pt-12 pt-6 w-full md:w-4/12 px-4 text-center">
                <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-8 shadow-lg rounded-3xl border border-slate-100 hover:shadow-2xl transition-shadow p-8">
                  <div className={`text-white p-3 text-center inline-flex items-center justify-center w-14 h-14 mb-5 shadow-lg rounded-2xl ${f.color}`}>
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={f.icon}></path>
                    </svg>
                  </div>
                  <h6 className="text-xl font-bold">{f.title}</h6>
                  <p className="mt-2 mb-4 text-slate-500">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Trusted by 10,000+ Students</h2>
          <div className="flex flex-wrap justify-center gap-12 mt-12 grayscale opacity-50">
            {/* Logos placeholder */}
            <div className="text-2xl font-black text-slate-400">University A</div>
            <div className="text-2xl font-black text-slate-400">Academy B</div>
            <div className="text-2xl font-black text-slate-400">School C</div>
          </div>
        </div>
      </section>
    </div>
  );
};
