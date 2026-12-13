import { describe, expect, it } from "vitest";
import { findTopic, type Topic } from "@/features/assistant/server/sample-reply";

const topics: Topic[] = [
  { id: "invoices", keywords: ["late", "owe"], answer: "Two invoices are late." },
  { id: "schedule", keywords: ["schedule"], answer: "Four events today." },
];

describe("findTopic", () => {
  it("matches keywords in any case", () => {
    expect(findTopic("Who OWES money?", topics)?.id).toBe("invoices");
    expect(findTopic("My schedule", topics)?.id).toBe("schedule");
  });

  it("finds nothing when no keyword matches", () => {
    expect(findTopic("Tell me a joke", topics)).toBeUndefined();
  });
});
