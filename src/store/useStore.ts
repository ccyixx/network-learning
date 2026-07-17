import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Question, Collection, AnswerRecord, AchievementUser } from '@/types';
import { levels, questions as mockQuestions } from '@/data/mockData';

interface AppState {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  register: (email: string, username: string, password: string) => void;
  addExperience: (amount: number) => void;
  levelUp: () => void;
  questions: Question[];
  currentQuestionIndex: number;
  setCurrentQuestionIndex: (index: number) => void;
  userAnswers: Record<string, string>;
  setUserAnswer: (questionId: string, answer: string) => void;
  collections: Collection[];
  addCollection: (questionId: string) => void;
  removeCollection: (questionId: string) => void;
  answerRecords: AnswerRecord[];
  addAnswerRecord: (record: Omit<AnswerRecord, 'id' | 'answered_at'>) => void;
  achievementUsers: AchievementUser[];
  unlockAchievement: (achievementId: string) => void;
  streakDays: number;
  lastCheckInDate: string;
  checkIn: () => void;
  completedDailyChallenge: boolean;
  completeDailyChallenge: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoggedIn: false,
      login: (email: string, password: string) => {
        if (email === 'test@example.com' && password === '123456') {
          set({
            user: {
              id: '1',
              email,
              username: '测试用户',
              level: 3,
              experience: 450,
              vip: false,
              created_at: '2024-01-01',
            },
            isLoggedIn: true,
          });
        }
      },
      logout: () => {
        set({ user: null, isLoggedIn: false });
      },
      register: (email: string, username: string, password: string) => {
        set({
          user: {
            id: 'new_user_id',
            email,
            username,
            level: 1,
            experience: 0,
            vip: false,
            created_at: new Date().toISOString(),
          },
          isLoggedIn: true,
        });
      },
      addExperience: (amount: number) => {
        set((state) => {
          if (!state.user) return state;
          const newExperience = state.user.experience + amount;
          let newLevel = state.user.level;
          
          const nextLevel = levels.find(l => l.min_experience > newExperience);
          if (nextLevel) {
            newLevel = nextLevel.level - 1;
          } else if (newExperience >= levels[levels.length - 1].min_experience) {
            newLevel = levels[levels.length - 1].level;
          }
          
          return {
            user: {
              ...state.user,
              experience: newExperience,
              level: newLevel,
            },
          };
        });
      },
      levelUp: () => {
        set((state) => {
          if (!state.user) return state;
          const nextLevel = levels.find(l => l.level === state.user.level + 1);
          if (nextLevel && state.user.experience >= nextLevel.min_experience) {
            return {
              user: {
                ...state.user,
                level: nextLevel.level,
              },
            };
          }
          return state;
        });
      },
      questions: mockQuestions,
      currentQuestionIndex: 0,
      setCurrentQuestionIndex: (index: number) => set({ currentQuestionIndex: index }),
      userAnswers: {},
      setUserAnswer: (questionId: string, answer: string) => {
        set((state) => ({
          userAnswers: {
            ...state.userAnswers,
            [questionId]: answer,
          },
        }));
      },
      collections: [],
      addCollection: (questionId: string) => {
        const state = get();
        if (!state.user) return;
        const exists = state.collections.find(c => c.question_id === questionId);
        if (!exists) {
          set((state) => ({
            collections: [
              ...state.collections,
              {
                id: `coll_${Date.now()}`,
                user_id: state.user!.id,
                question_id: questionId,
                created_at: new Date().toISOString(),
              },
            ],
          }));
        }
      },
      removeCollection: (questionId: string) => {
        set((state) => ({
          collections: state.collections.filter(c => c.question_id !== questionId),
        }));
      },
      answerRecords: [],
      addAnswerRecord: (record) => {
        const state = get();
        if (!state.user) return;
        set((state) => ({
          answerRecords: [
            ...state.answerRecords,
            {
              ...record,
              id: `record_${Date.now()}`,
              answered_at: new Date().toISOString(),
            },
          ],
        }));
        if (record.is_correct) {
          const question = mockQuestions.find(q => q.id === record.question_id);
          if (question) {
            let exp = 10;
            if (question.difficulty === 'medium') exp = 20;
            if (question.difficulty === 'hard') exp = 30;
            get().addExperience(exp);
          }
        }
      },
      achievementUsers: [],
      unlockAchievement: (achievementId: string) => {
        const state = get();
        if (!state.user) return;
        const exists = state.achievementUsers.find(a => a.achievement_id === achievementId);
        if (!exists || !exists.unlocked) {
          set((state) => {
            const updated = state.achievementUsers.map(a =>
              a.achievement_id === achievementId
                ? { ...a, unlocked: true, unlocked_at: new Date().toISOString() }
                : a
            );
            if (!exists) {
              updated.push({
                id: `au_${Date.now()}`,
                user_id: state.user!.id,
                achievement_id: achievementId,
                unlocked: true,
                unlocked_at: new Date().toISOString(),
                current_progress: 0,
              });
            }
            return { achievementUsers: updated };
          });
        }
      },
      streakDays: 0,
      lastCheckInDate: '',
      checkIn: () => {
        const today = new Date().toISOString().split('T')[0];
        const state = get();
        
        if (state.lastCheckInDate === today) return;
        
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        let newStreak = 1;
        if (state.lastCheckInDate === yesterdayStr) {
          newStreak = state.streakDays + 1;
        }
        
        set({
          streakDays: newStreak,
          lastCheckInDate: today,
        });
        
        if (newStreak === 1) {
          get().addExperience(10);
        } else if (newStreak === 7) {
          get().addExperience(100);
        } else if (newStreak === 30) {
          get().addExperience(500);
        }
      },
      completedDailyChallenge: false,
      completeDailyChallenge: () => {
        set({ completedDailyChallenge: true });
        get().addExperience(50);
      },
    }),
    {
      name: 'computer-learning-app',
    }
  )
);
