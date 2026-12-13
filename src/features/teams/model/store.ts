import { getPerson } from "@/shared/lib/people";
import { createTenantStore } from "@/shared/tenancy/tenant-store";
import type { TenantId } from "@/shared/tenancy/tenants";
import type { Member, Role, TeamName } from "./types";

type Membership = Pick<Member, "id" | "role" | "team" | "lastActive">;

const memberships: Record<TenantId, readonly Membership[]> = {
  northfold: [
    { id: "maren", role: "owner", team: "Operations", lastActive: "2026-12-14T10:12:00" },
    { id: "idris", role: "admin", team: "Product", lastActive: "2026-12-14T09:58:00" },
    { id: "paloma", role: "member", team: "Product", lastActive: "2026-12-14T09:41:00" },
    { id: "teodor", role: "member", team: "Product", lastActive: "2026-12-13T18:20:00" },
    { id: "aiko", role: "member", team: "Operations", lastActive: "2026-12-14T08:30:00" },
    { id: "rafael", role: "member", team: "Customers", lastActive: "2026-12-11T16:05:00" },
    { id: "nadia", role: "admin", team: "Operations", lastActive: "2026-12-12T12:44:00" },
    { id: "owen", role: "member", team: "Customers", lastActive: "2026-12-14T10:02:00" },
  ],
  "harbour-pine": [
    { id: "greta", role: "owner", team: "Operations", lastActive: "2026-12-14T09:20:00" },
    { id: "maren", role: "admin", team: "Operations", lastActive: "2026-12-11T11:30:00" },
    { id: "tomas", role: "member", team: "Product", lastActive: "2026-12-14T07:55:00" },
    { id: "lucia", role: "member", team: "Customers", lastActive: "2026-12-13T18:05:00" },
    { id: "emeka", role: "member", team: "Operations", lastActive: "2026-12-14T07:31:00" },
  ],
  lumen: [
    { id: "soren", role: "owner", team: "Operations", lastActive: "2026-12-13T20:10:00" },
    { id: "hana", role: "member", team: "Product", lastActive: "2026-12-14T09:48:00" },
    { id: "maren", role: "member", team: "Customers", lastActive: "2026-12-09T15:00:00" },
  ],
};

export interface Invitation {
  email: string;
  role: Role;
  team: TeamName;
}

interface TeamsState {
  members: Member[];
  invite: (invitation: Invitation) => void;
  setRole: (memberId: string, role: Role) => void;
  remove: (memberId: string) => void;
  /** Replaces the list, used to undo a removal. */
  restore: (members: Member[]) => void;
}

/** Members and pending invitations of the workspace. */
export const useTeams = createTenantStore<TeamsState>((tenantId) => (set) => ({
  members: memberships[tenantId].map((entry) => ({ ...getPerson(entry.id), ...entry })),
  invite: ({ email, role, team }) =>
    set(({ members }) => ({
      members: [
        ...members,
        { id: email, name: email, email, title: "", role, team, lastActive: null },
      ],
    })),
  setRole: (memberId, role) =>
    set(({ members }) => ({
      members: members.map((member) =>
        member.id === memberId ? { ...member, role } : member,
      ),
    })),
  remove: (memberId) =>
    set(({ members }) => ({
      members: members.filter((member) => member.id !== memberId),
    })),
  restore: (members) => set({ members }),
}));

/** Tells whether a member is the only owner left, who cannot be removed. */
export function isLastOwner(members: readonly Member[], memberId: string) {
  const owners = members.filter((member) => member.role === "owner");
  return owners.length === 1 && owners[0].id === memberId;
}
