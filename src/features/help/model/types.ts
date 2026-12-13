export type TicketStatus = "open" | "waiting" | "resolved";
export type TicketPriority = "normal" | "high" | "urgent";

export interface FaqArticle {
  id: string;
  topic: string;
  question: string;
  answer: string;
  updatedAt: string;
}

/** Customer or internal support request tracked inside a workspace. */
export interface SupportTicket {
  id: string;
  number: string;
  subject: string;
  topic: string;
  requester: string;
  priority: TicketPriority;
  status: TicketStatus;
  createdAt: string;
  summary: string;
}
