import type { UIMessage } from "ai";

export interface ReplyMetadata {
  /** True when the reply was written from sample text, without a model. */
  sample?: boolean;
}

/** Parts of the workspace the assistant can read. */
export const sources = [
  { id: "invoices", label: "Invoices", href: "/invoices" },
  { id: "numbers", label: "Numbers", href: "/analytics" },
  { id: "schedule", label: "Schedule", href: "/schedule" },
  { id: "attention", label: "Needs attention", href: "/" },
] as const;

export type SourceId = (typeof sources)[number]["id"];

export const sourceIds = sources.map(({ id }) => id);

/** Messages may say which part of the workspace they were read from. */
export type AssistantMessage = UIMessage<
  ReplyMetadata,
  { source: { id: SourceId } }
>;

/** Longest question the composer and the server accept. */
export const MAX_QUESTION_LENGTH = 4000;

/** Questions shown before the first message. */
export const starters = [
  "Which invoices are late?",
  "Summarize this month's numbers",
  "What is on my schedule today?",
  "What needs my attention?",
] as const;

/** Questions offered while typing. */
export const questions = [
  ...starters,
  "Which customers owe us the most?",
  "How much is sent and not due yet?",
  "How did churn change this month?",
  "What meetings are left today?",
  "What is pending review?",
] as const;
