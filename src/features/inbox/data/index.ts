import type { TenantId } from "@/shared/tenancy/tenants";
import type { MailThread } from "../model/types";

/** Sample conversations of each workspace, newest first. */
export const mailThreads: Record<TenantId, readonly MailThread[]> = {
  northfold: [
    {
      id: "m1", subject: "Invoice NF-2041", contact: "Joost de Wit", company: "Calder Freight", unread: true, archived: false,
      messages: [
        { id: "m1a", from: "Nadia Karim", at: "2026-12-09T11:30:00", sent: true, body: "Hello Joost,\n\nNF-2041 was due on December 2. Could you tell me when we can expect it?" },
        { id: "m1b", from: "Joost de Wit", at: "2026-12-14T09:41:00", body: "Hello Nadia,\n\nSorry for the silence. The invoice has no purchase order number, so our system holds it back. The number is PO-7718.\n\nIf you send it again with the number, we pay it this week." },
      ],
    },
    {
      id: "m2", subject: "Adding two schools in January", contact: "Orla Keane", company: "Brightwater Schools", unread: true, archived: false,
      messages: [
        { id: "m2a", from: "Orla Keane", at: "2026-12-14T08:15:00", body: "Good morning,\n\nTwo more schools join us on January 11. That is about 30 new people. Do we need another plan, or can they share the one we have?" },
      ],
    },
    {
      id: "m3", subject: "Security questions before we renew", contact: "Isla Moray", company: "Fenwick Labs", unread: false, archived: false,
      messages: [
        { id: "m3a", from: "Isla Moray", at: "2026-12-11T15:20:00", body: "Hi Maren,\n\nOur auditors ask where files are stored and who can read them. Do you have a page I can forward?" },
        { id: "m3b", from: "Maren Holt", at: "2026-12-11T16:05:00", sent: true, body: "Hi Isla,\n\nFiles stay in the Dublin region and only people of your workspace can open them. I am putting the details in one document for you." },
        { id: "m3c", from: "Isla Moray", at: "2026-12-11T16:32:00", body: "Perfect, thank you. Before Thursday would be ideal." },
      ],
    },
    {
      id: "m4", subject: "Trial feedback", contact: "Duarte Pinto", company: "Alder Hotels", unread: false, archived: false,
      messages: [
        { id: "m4a", from: "Duarte Pinto", at: "2026-12-10T10:02:00", body: "The front desk uses the schedule every day now. The one thing they miss is a printed week for the wall. Is that planned?" },
      ],
    },
    {
      id: "m5", subject: "Closing our account", contact: "Annika Roth", company: "Tidewater Print", unread: false, archived: true,
      messages: [
        { id: "m5a", from: "Annika Roth", at: "2026-11-20T13:44:00", body: "We finished moving our files. Thank you for the two good years." },
      ],
    },
  ],
  "harbour-pine": [
    {
      id: "m1", subject: "Panels arrive Thursday", contact: "Marek Zielinski", company: "Baltyk Timber", unread: true, archived: false,
      messages: [
        { id: "m1a", from: "Marek Zielinski", at: "2026-12-14T07:25:00", body: "The truck left this morning with 48 oak panels. The driver calls one hour before arrival. Please have the side gate open." },
      ],
    },
    {
      id: "m2", subject: "Lobby tables, second floor", contact: "Duarte Pinto", company: "Alder Hotels", unread: false, archived: false,
      messages: [
        { id: "m2a", from: "Duarte Pinto", at: "2026-12-12T12:10:00", body: "We like the sample. Can you quote 14 tables, same oak, 5 cm lower?" },
      ],
    },
  ],
  lumen: [
    {
      id: "m1", subject: "Portraits for the website", contact: "Priya Nair", company: "Osprey Dental Group", unread: true, archived: false,
      messages: [
        { id: "m1a", from: "Priya Nair", at: "2026-12-14T09:10:00", body: "The team loves the previews. Could we have the final files before Friday?" },
      ],
    },
  ],
};
