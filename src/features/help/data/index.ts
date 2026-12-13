import type { TenantId } from "@/shared/tenancy/tenants";
import type { FaqArticle, SupportTicket } from "../model/types";

export const faqTopics = [
  { id: "billing", label: "Billing & invoices" },
  { id: "access", label: "Roles & security" },
  { id: "integrations", label: "Webhooks & sync" },
] as const;

export const faqArticles: readonly FaqArticle[] = [
  {
    id: "faq-1",
    topic: "billing",
    question: "How does switching between monthly and yearly billing work?",
    answer: "Switching to yearly billing applies two free months immediately on the next renewal cycle. Existing credits prorate automatically on your next invoice.",
    updatedAt: "2026-12-10",
  },
  {
    id: "faq-2",
    topic: "billing",
    question: "Where can finance download PDF receipts for past charges?",
    answer: "Open Billing or Invoices to view every settled charge and export a formatted invoice PDF with your workspace prefix.",
    updatedAt: "2026-12-08",
  },
  {
    id: "faq-3",
    topic: "access",
    question: "Why can a workspace member not edit integrations or roles?",
    answer: "Only owners and admins hold administrative write permissions. Owners can grant module access to custom roles inside Roles & permissions.",
    updatedAt: "2026-12-12",
  },
  {
    id: "faq-4",
    topic: "access",
    question: "Does switching workspaces keep my unfinished drafts separate?",
    answer: "Yes. Every workspace runs its own isolated client store, so drafts, filters and theme overrides never leak across companies.",
    updatedAt: "2026-12-14",
  },
  {
    id: "faq-5",
    topic: "integrations",
    question: "How are webhook deliveries verified?",
    answer: "Every webhook event is signed with your workspace HMAC secret and retried up to six times with exponential backoff if your endpoint times out.",
    updatedAt: "2026-12-11",
  },
];

/** Seed support tickets separated by workspace. */
export const initialTickets: Record<TenantId, readonly SupportTicket[]> = {
  northfold: [
    { id: "tk-1", number: "SUP-412", subject: "Clarify seat proration on yearly upgrade", topic: "Billing & invoices", requester: "nadia", priority: "normal", status: "open", createdAt: "2026-12-14", summary: "Need confirmation on whether mid-month seats prorate daily before upgrading to Company." },
    { id: "tk-2", number: "SUP-411", subject: "Webhook signature mismatch on staging relay", topic: "Webhooks & sync", requester: "teodor", priority: "high", status: "waiting", createdAt: "2026-12-13", summary: "Staging endpoint rotated its secret key and needs header timestamp format confirmed." },
    { id: "tk-3", number: "SUP-409", subject: "Add auditor role without billing write access", topic: "Roles & security", requester: "maren", priority: "normal", status: "resolved", createdAt: "2026-12-11", summary: "Confirmed custom role setup with read-only money permissions." },
    { id: "tk-4", number: "SUP-405", subject: "Export full Q4 invoice archive as PDF", topic: "Billing & invoices", requester: "rafael", priority: "normal", status: "resolved", createdAt: "2026-12-09", summary: "Generated quarterly export for renewal package." },
    { id: "tk-5", number: "SUP-401", subject: "Delayed Slack digest on Monday morning", topic: "Webhooks & sync", requester: "owen", priority: "urgent", status: "open", createdAt: "2026-12-14", summary: "Digest arrived 18 minutes after the scheduled 08:00 CET window." },
  ],
  "harbour-pine": [
    { id: "hp-tk1", number: "SUP-204", subject: "Map carrier tracking status to customs step", topic: "Webhooks & sync", requester: "emeka", priority: "high", status: "open", createdAt: "2026-12-14", summary: "Need freight webhook status codes aligned with Rotterdam hub clearance." },
    { id: "hp-tk2", number: "SUP-201", subject: "Add Bergen showroom staff seats", topic: "Roles & security", requester: "greta", priority: "normal", status: "resolved", createdAt: "2026-12-10", summary: "Added two seats under the Member role." },
  ],
  lumen: [
    { id: "lu-tk1", number: "SUP-108", subject: "Increase vault retention for RAW portrait archives", topic: "Billing & invoices", requester: "hana", priority: "normal", status: "open", createdAt: "2026-12-13", summary: "Checking storage quota before uploading Q1 editorial batches." },
  ],
};
