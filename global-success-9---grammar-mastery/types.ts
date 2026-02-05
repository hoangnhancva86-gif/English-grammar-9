
export interface GrammarPoint {
  id: string;
  title: string;
  description: string;
  content: string;
  videoUrl?: string;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'fill' | 'rewrite';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
}

export interface Unit {
  id: number;
  title: string;
  subtitle: string;
  grammarPoints: GrammarPoint[];
  quizzes: QuizQuestion[];
}

export interface UserProgress {
  unitId: number;
  score: number;
  completedAt: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export type View = 'dashboard' | 'lesson' | 'quiz' | 'notebook' | 'leaderboard' | 'stats' | 'challenge';
