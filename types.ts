
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  pin: string; // 4-digit security PIN
  usageGoals: string[];
  joinedAt: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface QuizRecord {
  id: string;
  date: string;
  score: number;
  totalQuestions: number;
  topic: string;
  improvement?: number; // percentage change from previous quiz
}

export enum AppRoute {
  LANDING = 'landing',
  LOGIN = 'login',
  SIGNUP = 'signup',
  ONBOARDING = 'onboarding',
  DASHBOARD = 'dashboard',
  PROFILE = 'profile',
  QUIZ_CONFIG = 'quiz-config',
  QUIZ_SESSION = 'quiz-session',
  LEADERBOARD = 'leaderboard'
}

export const USAGE_OPTIONS = [
  'Studying',
  'Teaching',
  'Professional Development',
  'General Knowledge',
  'Exam Preparation',
  'Content Creation',
  'Interview Prep',
  'Language Learning'
];

export const QUESTION_LIMIT_OPTIONS = [10, 20, 30, 40, 50];
