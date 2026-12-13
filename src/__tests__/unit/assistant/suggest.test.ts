import { describe, expect, it } from "vitest";
import { suggest } from "@/features/assistant/model/suggest";

const questions = ["Which invoices are late?", "What is late?", "Late fees"];

describe("suggest", () => {
  it("marks what was typed, with the closest match first", () => {
    const [first, ...rest] = suggest("late", questions);
    expect(first).toEqual({ text: "Late fees", start: 0, end: 4 });
    expect(rest).toHaveLength(2);
  });

  it("waits for a second letter", () => {
    expect(suggest("l", questions)).toEqual([]);
  });

  it("stops once the question is complete", () => {
    expect(suggest("What is late?", questions)).toEqual([]);
  });
});
