/** One message of a conversation. */
export interface Mail {
  id: string;
  from: string;
  /** Local ISO date and time. */
  at: string;
  body: string;
  /** Set when someone of the workspace wrote it. */
  sent?: boolean;
}

/** Messages about one subject with one person outside the workspace. */
export interface MailThread {
  id: string;
  subject: string;
  contact: string;
  company: string;
  unread: boolean;
  archived: boolean;
  messages: readonly Mail[];
}
