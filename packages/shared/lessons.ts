export type LanguageCode = "en" | "zh" | "pt" | "it" | "es";

export interface LessonSummary {
  id: string;
  language: LanguageCode;
  title: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced";
  xp: number;
  focus: "vocabulary" | "grammar" | "listening" | "speaking" | "culture";
}

export const languageLabels: Record<LanguageCode, string> = {
  en: "English",
  zh: "Chinese",
  pt: "Portuguese",
  it: "Italian",
  es: "Spanish"
};

export const lessonCatalog: LessonSummary[] = [
  {
    id: "en-basics-1",
    language: "en",
    title: "Daily Greetings",
    description: "Master friendly hellos, goodbyes, and polite small talk.",
    level: "beginner",
    xp: 20,
    focus: "speaking"
  },
  {
    id: "zh-tones-1",
    language: "zh",
    title: "Mandarin Tones",
    description: "Train your ear for the four Mandarin tones with interactive drills.",
    level: "beginner",
    xp: 25,
    focus: "listening"
  },
  {
    id: "pt-food-1",
    language: "pt",
    title: "Sabor Brasileiro",
    description: "Learn food essentials and order confidently at a cafe.",
    level: "intermediate",
    xp: 30,
    focus: "vocabulary"
  },
  {
    id: "it-travel-1",
    language: "it",
    title: "Viaggio in Italia",
    description: "Plan routes, ask for directions, and explore Italy like a local.",
    level: "intermediate",
    xp: 35,
    focus: "speaking"
  },
  {
    id: "es-stories-1",
    language: "es",
    title: "Historias Cortas",
    description: "Boost comprehension with mini stories and listening prompts.",
    level: "advanced",
    xp: 40,
    focus: "listening"
  }
];
