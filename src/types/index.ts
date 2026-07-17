export interface User {
  id: string;
  email: string;
  phone?: string;
  username: string;
  avatar?: string;
  level: number;
  experience: number;
  vip: boolean;
  created_at: string;
  last_login?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  created_at: string;
}

export interface QuestionOption {
  id: string;
  question_id: string;
  label: string;
  content: string;
}

export interface Question {
  id: string;
  category_id: string;
  type: 'single' | 'multiple' | 'judge' | 'fill';
  difficulty: 'easy' | 'medium' | 'hard';
  content: string;
  answer: string;
  analysis: string;
  created_at: string;
  options?: QuestionOption[];
}

export interface AnswerRecord {
  id: string;
  user_id: string;
  question_id: string;
  user_answer: string;
  is_correct: boolean;
  time_spent: number;
  answered_at: string;
}

export interface Collection {
  id: string;
  user_id: string;
  question_id: string;
  created_at: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition_type: string;
  condition_value: number;
  reward: number;
}

export interface AchievementUser {
  id: string;
  user_id: string;
  achievement_id: string;
  unlocked: boolean;
  unlocked_at?: string;
  current_progress: number;
}

export interface LearningRecord {
  id: string;
  user_id: string;
  date: string;
  duration: number;
  questions_count: number;
  correct_count: number;
}

export interface DailyChallenge {
  id: string;
  question_id: string;
  date: string;
}

export interface UserChallenge {
  id: string;
  user_id: string;
  challenge_id: string;
  completed: boolean;
  completed_at?: string;
}

export interface LevelInfo {
  level: number;
  name: string;
  min_experience: number;
  features: string[];
}

export interface RankingUser {
  id: string;
  username: string;
  avatar?: string;
  level: number;
  experience: number;
  total_answers: number;
  correct_rate: number;
}
