import { type AnthropicLanguageModelOptions, anthropic } from "@ai-sdk/anthropic";
import { convertToModelMessages, streamText } from "ai";
import type { AssistantMessage } from "../model/types";

const MODEL = "claude-opus-5-5";

/** Streams an answer from Claude, limited to the facts of the workspace. */
export async function streamModelReply(
  messages: AssistantMessage[],
  workspace: { name: string; facts: string },
  abortSignal: AbortSignal,
) {
  return streamText({
    model: anthropic(MODEL),
    maxOutputTokens: 4000,
    abortSignal,
    instructions: `You are the assistant in the workspace of ${workspace.name}, a small company. Answer from the workspace facts below. When they do not cover a question, say so. Keep answers short and use a table only to compare several items.

<workspace_facts>
${workspace.facts}
</workspace_facts>`,
    messages: await convertToModelMessages(messages),
    providerOptions: {
      anthropic: {
        effort: "low",
        // Streams a summary of the reasoning, shown above the answer.
        thinking: { type: "adaptive", display: "summarized" },
        fallbacks: "default",
      } satisfies AnthropicLanguageModelOptions,
    },
  });
}
