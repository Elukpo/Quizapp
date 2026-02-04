
import React, { useState, useRef } from 'react';
import { AppRoute, QUESTION_LIMIT_OPTIONS } from '../types';

interface DashboardProps {
  onStartQuiz: (file: File, count: number) => void;
  onNavigate: (route: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onStartQuiz, onNavigate }) => {
  const [file, setFile] = useState<File | null>(null);
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDeployGuide, setShowDeployGuide] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    
    setError(null);
    setIsUploading(true);
    try {
      await onStartQuiz(file, questionCount);
    } catch (err: any) {
      setError(err.message || "Failed to start quiz. Make sure the file is valid and try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pt-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
          Create Your Next Quiz
        </h1>
        <p className="text-lg text-slate-600">
          Upload any document and let our AI generate a personalized quiz for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
            {error && (
              <div className="mb-6 p-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-sm font-medium flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            )}

            <div 
              className={`mb-8 border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
                file ? 'border-indigo-400 bg-indigo-50' : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
              }`}
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden" 
                accept=".pdf,image/*,text/plain,text/csv,.docx,.xlsx,.xls,.pptx"
              />
              <div className="flex flex-col items-center">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform ${
                  file ? 'bg-indigo-600 text-white scale-110' : 'bg-slate-100 text-slate-400'
                }`}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                {file ? (
                  <div>
                    <p className="text-lg font-bold text-slate-900">{file.name}</p>
                    <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                ) : (
                  <>
                    <p className="text-lg font-bold text-slate-900 mb-1">Click to upload document</p>
                    <p className="text-sm text-slate-500">Supported: PDF, Word, Excel, PowerPoint, Images</p>
                  </>
                )}
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-700 mb-4">Number of Questions</label>
              <div className="grid grid-cols-5 gap-3">
                {QUESTION_LIMIT_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setQuestionCount(opt)}
                    className={`py-3 rounded-xl font-bold transition-all ${
                      questionCount === opt 
                        ? 'bg-indigo-600 text-white shadow-lg scale-105' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <button
              disabled={!file || isUploading}
              className={`w-full py-4 rounded-xl text-lg font-bold flex items-center justify-center gap-3 transition-all ${
                !file || isUploading
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl hover:shadow-indigo-200'
              }`}
            >
              {isUploading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Analyzing with AI...
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Generate Quiz
                </>
              )}
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-3xl text-white shadow-xl">
            <h3 className="text-xl font-bold mb-6">Your Stats</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm opacity-80">Quizzes Done</p>
                  <p className="text-2xl font-bold">12</p>
                </div>
              </div>
              <div className="pt-4 border-t border-white/20">
                <button 
                  onClick={() => onNavigate(AppRoute.LEADERBOARD)}
                  className="w-full py-3 bg-white text-indigo-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors"
                >
                  View Leaderboard
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Go Official
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Ready to share this app with the world? You can deploy it for free!
            </p>
            <button 
              onClick={() => setShowDeployGuide(true)}
              className="w-full py-3 border-2 border-slate-100 rounded-xl text-slate-600 font-bold text-sm hover:bg-slate-50 transition-colors"
            >
              Learn How to Deploy
            </button>
          </div>
        </div>
      </div>

      {/* Deployment Modal */}
      {showDeployGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] max-w-2xl w-full p-10 shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">Deploy to the Web</h2>
                <p className="text-slate-500 font-medium">Make Quiz4You official in 3 simple steps.</p>
              </div>
              <button onClick={() => setShowDeployGuide(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-8">
              <div className="flex gap-5">
                <div className="w-10 h-10 shrink-0 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center font-bold">1</div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Push to GitHub</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Create a free account on GitHub and upload your code files. This stores your project securely in the cloud.</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="w-10 h-10 shrink-0 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center font-bold">2</div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Connect to Vercel</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">Sign up for Vercel (free) and import your GitHub repo. They will automatically build and host your site.</p>
                </div>
              </div>
              <div className="flex gap-5">
                <div className="w-10 h-10 shrink-0 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center font-bold">3</div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Add your API Key</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">In Vercel settings, add an Environment Variable named <code>API_KEY</code> with your Gemini key. Now your app is live at your-name.vercel.app!</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowDeployGuide(false)}
              className="w-full mt-10 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl hover:bg-slate-800 transition-all"
            >
              Got it, let's build!
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
