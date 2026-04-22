export type UserRole = 'teacher' | 'student';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  category: string;
  content?: string;
  authorId?: string;
  type: 'text' | 'video' | 'pdf';
  url?: string;
}

export interface Article {
  id: string;
  title: string;
  preview: string;
  image: string;
  category: string;
  date: string;
}

export interface TestQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Test {
  id: string;
  title: string;
  questions: TestQuestion[];
  authorId: string;
}

export interface PracticalExercise {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface VideoLesson {
  id: string;
  title: string;
  description: string;
  youtubeId: string;
  authorId?: string;
}

export interface PsychologistTip {
  id: string;
  title: string;
  content: string;
  icon: string;
}
