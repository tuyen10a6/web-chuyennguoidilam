import type { QuizPathKey } from "@/types";

/** Points one answer adds to each path, e.g. `{ vibe: 1, video: 1 }`. */
export type QuizScore = Partial<Record<QuizPathKey, number>>;

const PATH_KEYS: readonly QuizPathKey[] = ["ai", "vibe", "video"];

/**
 * Returns the path with the highest total. Ties go to the `goal` path, then to
 * the order in `PATH_KEYS`.
 */
export function scoreQuiz(answers: readonly QuizScore[], goal: QuizPathKey): QuizPathKey {
  const totals: Record<QuizPathKey, number> = { ai: 0, vibe: 0, video: 0 };
  for (const answer of answers) {
    for (const key of PATH_KEYS) {
      totals[key] += answer[key] ?? 0;
    }
  }
  const ranked = [...PATH_KEYS].sort(
    (a, b) => totals[b] - totals[a] || Number(b === goal) - Number(a === goal),
  );
  return ranked[0];
}
