import type { Progress } from "./types";
import { EMPTY_PROGRESS } from "./types";
export const KEY = "se-reviewer-progress-v1";
const dayKey=()=>new Date().toLocaleDateString("en-CA");
export function readProgress(): Progress {
  if (typeof window === "undefined") throw new Error("Progress is client-only");
  try {
    const raw=localStorage.getItem(KEY); if(!raw) return {...EMPTY_PROGRESS,dailyDate:dayKey()};
    const value=JSON.parse(raw) as Partial<Progress>; const today=dayKey();
    return {...EMPTY_PROGRESS,...value,dailyDate:today,todayAnswered:value.dailyDate===today?(value.todayAnswered||0):0,bookmarks:value.bookmarks||[],mistakes:value.mistakes||[],seen:value.seen||[],mastery:value.mastery||{},achievements:value.achievements||[],masteredConcepts:value.masteredConcepts||[],xpAwarded:value.xpAwarded||[],recent:value.recent||[]};
  } catch { return {...EMPTY_PROGRESS,dailyDate:dayKey()}; }
}
export function saveProgress(progress: Progress) { localStorage.setItem(KEY, JSON.stringify(progress)); }
