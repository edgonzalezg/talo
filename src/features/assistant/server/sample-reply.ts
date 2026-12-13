import { setTimeout as wait } from "node:timers/promises";
import { createUIMessageStream } from "ai";
import type { AssistantMessage, SourceId } from "../model/types";

/** Section of the workspace summary that answers a kind of question. */
export interface Topic {
  id: SourceId;
  keywords: readonly string[];
  answer: string;
}

const READ_DELAY_MS = 500;
const WORD_DELAY_MS = 22;
const NO_ANSWER =
  "I can only answer from sample data right now. Ask about late invoices, this month's numbers, today's schedule or what needs your attention. If you turned off a source, turn it on again.";

/** Picks the topic that matches a question, if there is one. */
export function findTopic(question: string, topics: readonly Topic[]) {
  const text = question.toLowerCase();
  return topics.find(({ keywords }) =>
    keywords.some((keyword) => text.includes(keyword)),
  );
}

/** Streams a prepared answer word by word, marked as a sample. */
export function streamSampleReply(
  topic: Topic | undefined,
  signal: AbortSignal,
) {
  return createUIMessageStream<AssistantMessage>({
    async execute({ writer }) {
      const id = "answer";
      writer.write({ type: "start", messageMetadata: { sample: true } });
      if (topic) {
        writer.write({ type: "data-source", data: { id: topic.id } });
        await wait(READ_DELAY_MS);
      }
      writer.write({ type: "text-start", id });
      for (const delta of (topic?.answer ?? NO_ANSWER).match(/\S+\s*/g) ?? []) {
        if (signal.aborted) break;
        writer.write({ type: "text-delta", id, delta });
        await wait(WORD_DELAY_MS);
      }
      writer.write({ type: "text-end", id });
      writer.write({ type: "finish" });
    },
  });
}
