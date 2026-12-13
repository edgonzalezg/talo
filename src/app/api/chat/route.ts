import {
  createUIMessageStreamResponse,
  safeValidateUIMessages,
  toUIMessageStream,
} from "ai";
import { z } from "zod";
import {
  type AssistantMessage,
  MAX_QUESTION_LENGTH,
  sourceIds,
} from "@/features/assistant/model/types";
import { streamModelReply } from "@/features/assistant/server/model-reply";
import {
  findTopic,
  streamSampleReply,
} from "@/features/assistant/server/sample-reply";
import { getTenant, isTenantId, type TenantId } from "@/shared/tenancy/tenants";
import { getWorkspaceTopics } from "./workspace-topics";

const MAX_MESSAGES = 40;

// The workspace decides which facts are read, so only known ones pass.
const bodySchema = z.object({
  workspace: z.custom<TenantId>(isTenantId),
  sources: z.array(z.enum(sourceIds)).default([...sourceIds]),
  messages: z.unknown(),
});

/** Returns the text of a message. */
function getText(message: AssistantMessage) {
  return message.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join("");
}

/** Answers a conversation with Claude, or with sample text without a key. */
export async function POST(request: Request) {
  const body = bodySchema.safeParse(await request.json().catch(() => null));
  if (!body.success) {
    return Response.json({ error: "Unknown workspace or source." }, { status: 400 });
  }
  const { workspace, sources } = body.data;
  const validation = await safeValidateUIMessages<AssistantMessage>({
    messages: body.data.messages,
  });
  if (!validation.success) {
    return Response.json({ error: "Invalid conversation." }, { status: 400 });
  }

  const messages = validation.data;
  const question = messages.at(-1);
  if (
    question?.role !== "user" ||
    messages.length > MAX_MESSAGES ||
    messages.some(
      (message) =>
        message.role === "user" && getText(message).length > MAX_QUESTION_LENGTH,
    )
  ) {
    return Response.json({ error: "Conversation not accepted." }, { status: 400 });
  }

  const topics = getWorkspaceTopics(workspace).filter(({ id }) =>
    sources.includes(id),
  );

  if (!process.env.ANTHROPIC_API_KEY) {
    const topic = findTopic(getText(question), topics);
    return createUIMessageStreamResponse({
      stream: streamSampleReply(topic, request.signal),
    });
  }

  const facts = topics.map(({ answer }) => answer).join("\n\n");
  const result = await streamModelReply(
    messages,
    { name: getTenant(workspace).name, facts },
    request.signal,
  );
  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
