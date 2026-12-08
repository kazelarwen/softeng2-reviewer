export type QuestionType = "mc" | "identification" | "true-false";
export type Question = {
  id: string;
  conceptId: string;
  chapter: 4 | 5 | 6;
  topic: string;
  type: QuestionType;
  prompt: string;
  choices?: { id: string; text: string }[];
  correctChoiceId?: string;
  correctAnswer: string;
  acceptedAnswers: string[];
  explanation: string;
  difficulty: "easy" | "medium" | "hard";
  source: "TXT" | "PDF";
  sourceFile: string;
  reference: string;
  originalNumber?: number;
};
export type Progress = {
  xp: number; xpAwarded: string[]; answered: number; correct: number; sessions: number; best: number;
  streak: number; longestStreak: number; dailyGoal: number; todayAnswered: number;
  bookmarks: string[]; mistakes: string[]; seen: string[]; mastery: Record<string, number>;
  achievements: string[]; masteredConcepts: string[]; dailyDate: string; recent: { score: number; total: number; date: string }[];
};
export const EMPTY_PROGRESS: Progress = {
  xp: 0, xpAwarded: [], answered: 0, correct: 0, sessions: 0, best: 0, streak: 0, longestStreak: 0,
  dailyGoal: 10, todayAnswered: 0, bookmarks: [], mistakes: [], seen: [], mastery: {}, achievements: [], masteredConcepts: [], dailyDate: new Date().toLocaleDateString("en-CA"), recent: []
};
export const chapterName = (n: number) => n === 4 ? "Chapter 4: Software Testing Strategies – Integration Level" : n === 5 ? "Chapter 5: Software Testing Strategies – Component Level" : "Chapter 6: Maintenance and Reengineering";
