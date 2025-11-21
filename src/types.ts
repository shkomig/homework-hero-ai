export interface MemoryGameData {
  pairs: string[];
}

export interface QuizGameData {
  questions: {
    question: string;
    options: string[];
    answer: string;
  }[];
}

export interface FlashcardsGameData {
  cards: {
    front: string;
    back: string;
  }[];
}

export interface OrderingGameData {
  question: string;
  items: string[];
  correctOrder: string[];
}

export type ActivityData = MemoryGameData | QuizGameData | FlashcardsGameData | OrderingGameData;

export interface Activity {
  id: string;
  type: 'memory' | 'quiz' | 'flashcards' | 'ordering';
  title: string;
  description: string;
  icon: string;
  color: string;
  data?: ActivityData;
}

export interface WorksheetAnalysis {
  activities: Activity[];
  subject: string;
  grade: string;
  topics: string[];
}
