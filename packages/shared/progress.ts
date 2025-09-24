import { LanguageCode } from "./lessons";

export interface UserProgress {
  language: LanguageCode;
  streak: number;
  dailyGoal: number;
  currentXp: number;
  weeklyXp: number;
  lastLessonId: string;
}

export const progressOverview: UserProgress[] = [
  {
    language: "pt",
    streak: 24,
    dailyGoal: 30,
    currentXp: 480,
    weeklyXp: 210,
    lastLessonId: "pt-food-1"
  },
  {
    language: "es",
    streak: 8,
    dailyGoal: 20,
    currentXp: 160,
    weeklyXp: 90,
    lastLessonId: "es-stories-1"
  },
  {
    language: "zh",
    streak: 12,
    dailyGoal: 25,
    currentXp: 320,
    weeklyXp: 150,
    lastLessonId: "zh-tones-1"
  }
];

export const streakTips: Record<LanguageCode, string> = {
  en: "Add a five-minute review to keep your streak alive!",
  zh: "Tone drills every morning lock in your pronunciation.",
  pt: "Use travel phrases in real conversations to stay motivated.",
  it: "Shadow native podcasts during your commute for extra XP.",
  es: "Switch your phone settings to Spanish for passive exposure."
};
