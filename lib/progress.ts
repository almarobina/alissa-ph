import { kanaList } from "@/data/kana";
import { PAKSA } from "@/data/bokabularyo";
import { ARALIN } from "@/data/grammar";
import { PER_SEKSYON, SEKSYON } from "@/data/mocktest";

export type ProgressId = "hiragana" | "katakana" | "salita" | "grammar" | "mock";

export const PROGRESS_TOTAL: Record<ProgressId, number> = {
  hiragana: kanaList("hiragana").length,
  katakana: kanaList("katakana").length,
  salita: PAKSA.reduce((n, p) => n + p.words.length, 0),
  grammar: ARALIN.length,
  mock: SEKSYON.length * PER_SEKSYON,
};

/** Binabasa ang progress mula sa localStorage. Browser lang; 0 kapag wala. */
export function readProgress(id: ProgressId): number {
  try {
    if (id === "mock") return Number(localStorage.getItem("mocktest-best") ?? 0) || 0;
    return (JSON.parse(localStorage.getItem(`known-${id}`) || "[]") as unknown[]).length;
  } catch {
    return 0;
  }
}
