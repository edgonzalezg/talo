import type { TenantId } from "@/shared/tenancy/tenants";
import type { Thread } from "../model/store";

/** Builds a finished thread with one question and its sample answer. */
function createThread(
  id: string,
  startedAt: string,
  question: string,
  answer: string,
): Thread {
  return {
    id,
    title: question,
    startedAt,
    messages: [
      {
        id: `${id}-question`,
        role: "user",
        parts: [{ type: "text", text: question }],
      },
      {
        id: `${id}-answer`,
        role: "assistant",
        metadata: { sample: true },
        parts: [{ type: "text", text: answer }],
      },
    ],
  };
}

/** Conversations from earlier days. */
export const threadsByTenant: Record<TenantId, Thread[]> = {
  northfold: [
    createThread(
      "offsite",
      "2026-12-13T16:40:00",
      "Draft an agenda for the January offsite",
      "Here is a first version for one day:\n\n1. **Morning:** what worked in 2026 and what to stop.\n2. **Before lunch:** three goals for the first quarter.\n3. **Afternoon:** one owner and one date for each goal.",
    ),
    createThread(
      "reseller",
      "2026-12-09T11:05:00",
      "Write a short reply about reseller discounts",
      "> Thank you for asking. We agree reseller discounts case by case, based on yearly volume. Could you share how many seats you expect to sell?",
    ),
    createThread(
      "reminder",
      "2026-11-20T09:30:00",
      "Rewrite the payment reminder so it sounds kinder",
      "> Hi, a quick note that your invoice is now past its due date. If it is already on its way, please ignore this message.",
    ),
  ],
  "harbour-pine": [
    createThread(
      "supplier",
      "2026-12-13T10:15:00",
      "List questions for a new timber supplier",
      "- Which certificates come with each batch?\n- What is the lead time in winter?\n- Who pays for damage in transit?",
    ),
    createThread(
      "returns",
      "2026-12-08T14:20:00",
      "Explain our returns policy in two sentences",
      "Draft to check against your own terms: customers can return unused furniture within the agreed period. Made to measure pieces are not included.",
    ),
  ],
  lumen: [
    createThread(
      "brief",
      "2026-12-10T12:00:00",
      "What should a photo shoot brief include?",
      "The subject, where the pictures will be used, the formats, the date and one person who approves them.",
    ),
  ],
};
