export interface Option {
  key: string;
  text: string;
}

export interface Question {
  id: number;
  page: number;
  prompt: string;
  options: Option[];
  answer: string | null;
  audioFile?: string;
  imageUrl?: string;
  type?: 'oral' | 'ecrit' | 'langue';
}

export interface QuizState {
  questions: Question[];
  currentQuestionIndex: number;
  answers: { [questionId: number]: string };
  isCompleted: boolean;
  score: number;
  timeSpent: number;
  currentSection: 'oral' | 'ecrit' | 'langue' | 'devoir';
  isDevoirMode: boolean;
  oralCompleted: boolean;
  audioPlayed: boolean;
  sections?: {
    oral: { total: number; correct: number; score?: number; niveau?: string };
    ecrit: { total: number; correct: number; score?: number; niveau?: string };
    langue: { total: number; correct: number; score?: number; niveau?: string };
  };
}

export interface QuizResult {
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  percentage: number;
  timeSpent: number;
  answers: { [questionId: number]: string };
  sections: {
    oral: { total: number; correct: number; score?: number; niveau?: string };
    ecrit: { total: number; correct: number; score?: number; niveau?: string };
    langue: { total: number; correct: number; score?: number; niveau?: string };
  };
}

export interface SectionData {
  questions: Question[];
  title: string;
  description: string;
  icon: string;
  color: string;
}
