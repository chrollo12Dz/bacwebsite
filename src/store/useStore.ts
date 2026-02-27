import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 'ar' | 'fr' | 'en';
export type Branch = 'mathelem' | 'sciences' | 'tech_math' | 'lettres' | 'gestion';

interface UserProgress {
  completedLessons: string[];
  completedExercises: string[];
  streak: number;
  lastLoginDate: string | null;
  isPremium: boolean;
}

interface AppState {
  language: Language;
  branch: Branch;
  progress: UserProgress;
  setLanguage: (lang: Language) => void;
  setBranch: (branch: Branch) => void;
  markLessonComplete: (lessonId: string) => void;
  markExerciseComplete: (exerciseId: string) => void;
  updateStreak: () => void;
  setPremium: (status: boolean) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      language: 'fr',
      branch: 'sciences',
      progress: {
        completedLessons: [],
        completedExercises: [],
        streak: 12,
        lastLoginDate: null,
        isPremium: false,
      },
      setLanguage: (language) => set({ language }),
      setBranch: (branch) => set({ branch }),
      markLessonComplete: (lessonId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            completedLessons: state.progress.completedLessons.includes(lessonId)
              ? state.progress.completedLessons
              : [...state.progress.completedLessons, lessonId],
          },
        })),
      markExerciseComplete: (exerciseId) =>
        set((state) => ({
          progress: {
            ...state.progress,
            completedExercises: state.progress.completedExercises.includes(exerciseId)
              ? state.progress.completedExercises
              : [...state.progress.completedExercises, exerciseId],
          },
        })),
      updateStreak: () => {
        const today = new Date().toISOString().split('T')[0];
        set((state) => {
          if (state.progress.lastLoginDate === today) return state;
          
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];
          
          const newStreak = state.progress.lastLoginDate === yesterdayStr 
            ? state.progress.streak + 1 
            : 1;
            
          return {
            progress: {
              ...state.progress,
              streak: newStreak,
              lastLoginDate: today,
            },
          };
        });
      },
      setPremium: (isPremium) => set((state) => ({
        progress: { ...state.progress, isPremium }
      })),
    }),
    {
      name: 'dz-bac-mastery-storage',
    }
  )
);
