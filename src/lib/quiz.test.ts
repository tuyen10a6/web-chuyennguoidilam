import { describe, expect, it } from "vitest";
import { scoreQuiz } from "./quiz";

describe("scoreQuiz", () => {
  it("returns the path with the highest total", () => {
    expect(scoreQuiz([{ ai: 2 }, { video: 1 }, { video: 2 }], "ai")).toBe("video");
  });

  it("gives a tie to the goal path", () => {
    expect(scoreQuiz([{ ai: 1, vibe: 1 }], "vibe")).toBe("vibe");
  });

  it("gives a tie to the goal path even when it is last in key order", () => {
    expect(scoreQuiz([{ ai: 1, video: 1, vibe: 1 }], "video")).toBe("video");
  });

  it("falls back to key order when the goal is not part of the tie", () => {
    expect(scoreQuiz([{ vibe: 1, video: 1 }], "ai")).toBe("vibe");
  });
});
