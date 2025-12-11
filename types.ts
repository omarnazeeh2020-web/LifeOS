
export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface Goal {
  id: string;
  text: string;
  type: 'small' | 'big';
  completed: boolean;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  type: 'business' | 'content';
  createdAt: Date;
}

export interface Script {
  id: string;
  title: string; // User's topic or final title
  suggestedTitle?: string; // AI Suggested Title
  platform: string;
  content: string; // The script content
  caption?: string; // AI Suggested Caption
  hashtags?: string[]; // AI Suggested Hashtags
  status: 'draft' | 'ready' | 'published';
  date: Date; // For calendar
}

export interface Client {
  id: string;
  name: string;
  email: string;
  company?: string;
}

export interface Project {
  id: string;
  clientId: string;
  name: string;
  status: 'todo' | 'in-progress' | 'review' | 'done';
  deadline: string;
  budget: number;
}

export interface Transaction {
  id: string;
  projectId?: string; // Optional link to project
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: 'freelance' | 'personal';
  date: string;
}

export interface Investment {
  id: string;
  name: string;
  amount: number; // Current value
  type: 'stock' | 'crypto' | 'real-estate' | 'other';
  change: number; // Percentage change
}

export interface LearningResource {
  id: string;
  title: string;
  authorOrPlatform: string; // Author for books, Platform for courses
  type: 'book' | 'course';
  category: 'business' | 'editing' | 'other';
  status: 'todo' | 'in-progress' | 'completed';
  progress: number; // 0-100%
  image?: string; // Optional cover image placeholder
}

export enum Tab {
  ROUTINE = 'Routine',
  GOALS = 'Goals',
  IDEAS = 'Ideas',
  CONTENT = 'Content',
  FREELANCE = 'Freelance',
  FINANCE = 'Finance',
  LEARNING = 'Learning',
}
