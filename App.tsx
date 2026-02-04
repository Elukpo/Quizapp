
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './views/Dashboard';
import { Profile } from './views/Profile';
import { Leaderboard } from './views/Leaderboard';
import { Auth } from './views/Auth';
import { Onboarding } from './views/Onboarding';
import { QuizSession } from './views/QuizSession';
import { Landing } from './views/Landing';
import { generateQuizFromDocument } from './services/geminiService';
import { User, QuizRecord, AppRoute, QuizQuestion } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.LANDING);
  const [quizRecords, setQuizRecords] = useState<QuizRecord[]>([]);
  const [activeQuiz, setActiveQuiz] = useState<QuizQuestion[] | null>(null);
  const [activeQuizTopic, setActiveQuizTopic] = useState("");

  // Restore session
  useEffect(() => {
    const savedUser = localStorage.getItem('q4y_user');
    const savedRecords = localStorage.getItem('q4y_records');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentRoute(AppRoute.DASHBOARD);
    } else {
      setCurrentRoute(AppRoute.LANDING);
    }
    if (savedRecords) {
      setQuizRecords(JSON.parse(savedRecords));
    }
  }, []);

  const handleNavigate = (route: string) => {
    setCurrentRoute(route as AppRoute);
    window.scrollTo(0, 0);
  };

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
    localStorage.setItem('q4y_user', JSON.stringify(userData));
    
    // Also sync the "database" entry
    const usersJson = localStorage.getItem('q4y_all_users') || '[]';
    const users: User[] = JSON.parse(usersJson);
    const index = users.findIndex(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (index === -1) {
      users.push(userData);
    } else {
      users[index] = userData;
    }
    localStorage.setItem('q4y_all_users', JSON.stringify(users));
  };

  const handleOnboardingComplete = (goals: string[]) => {
    if (user) {
      const updatedUser = { ...user, usageGoals: goals };
      handleAuthSuccess(updatedUser);
      setCurrentRoute(AppRoute.DASHBOARD);
    }
  };

  const handleStartQuiz = async (file: File, count: number) => {
    try {
      const questions = await generateQuizFromDocument(file, count);
      setActiveQuiz(questions);
      setActiveQuizTopic(file.name.replace(/\.[^/.]+$/, ""));
      setCurrentRoute(AppRoute.QUIZ_SESSION);
    } catch (err: any) {
      console.error(err);
      alert(err.message || "There was an error generating your quiz. Please try again with a different document.");
    }
  };

  const handleQuizComplete = (score: number) => {
    const lastScore = quizRecords.length > 0 ? quizRecords[0].score : null;
    const improvement = lastScore !== null ? score - lastScore : undefined;
    
    const newRecord: QuizRecord = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      score,
      totalQuestions: activeQuiz?.length || 0,
      topic: activeQuizTopic,
      improvement
    };

    const updatedRecords = [newRecord, ...quizRecords];
    setQuizRecords(updatedRecords);
    localStorage.setItem('q4y_records', JSON.stringify(updatedRecords));
    
    setTimeout(() => {
      setActiveQuiz(null);
      setCurrentRoute(AppRoute.LEADERBOARD);
    }, 1500);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('q4y_user');
    setCurrentRoute(AppRoute.LANDING);
  };

  const handleProfileUpdate = (updated: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updated };
      handleAuthSuccess(updatedUser);
    }
  };

  const renderView = () => {
    switch (currentRoute) {
      case AppRoute.LANDING:
        return <Landing onNavigate={handleNavigate as any} />;
      case AppRoute.LOGIN:
        return <Auth type="login" onAuthSuccess={handleAuthSuccess} onNavigate={handleNavigate} />;
      case AppRoute.SIGNUP:
        return <Auth type="signup" onAuthSuccess={handleAuthSuccess} onNavigate={handleNavigate} />;
      case AppRoute.ONBOARDING:
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case AppRoute.DASHBOARD:
        return <Dashboard onStartQuiz={handleStartQuiz} onNavigate={handleNavigate} />;
      case AppRoute.PROFILE:
        return user ? <Profile user={user} onUpdate={handleProfileUpdate} onLogout={handleLogout} /> : null;
      case AppRoute.LEADERBOARD:
        return <Leaderboard records={quizRecords} />;
      case AppRoute.QUIZ_SESSION:
        return activeQuiz ? (
          <QuizSession 
            questions={activeQuiz} 
            onComplete={handleQuizComplete}
            onExit={() => setCurrentRoute(AppRoute.DASHBOARD)} 
          />
        ) : null;
      default:
        return <Landing onNavigate={handleNavigate as any} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      <Header user={user} onNavigate={handleNavigate} />
      <main className={`container mx-auto px-6 ${currentRoute === AppRoute.LANDING ? 'pt-0' : 'pt-24'} pb-12 transition-opacity duration-300`}>
        {renderView()}
      </main>
    </div>
  );
};

export default App;
