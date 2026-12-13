export const roles = [
  { value: "owner", label: "Owner", summary: "Full control, including billing and deletion" },
  { value: "admin", label: "Admin", summary: "Manages people, files and integrations" },
  { value: "member", label: "Member", summary: "Works on the board, schedule and files" },
  { value: "guest", label: "Guest", summary: "Sees only what is shared with them" },
] as const;

export type Role = (typeof roles)[number]["value"];

export const teams = ["Product", "Operations", "Customers"] as const;

export type TeamName = (typeof teams)[number];

export interface Member {
  id: string;
  name: string;
  email: string;
  title: string;
  role: Role;
  team: TeamName;
  /** ISO date of the last visit, or null while the invitation is pending. */
  lastActive: string | null;
}
