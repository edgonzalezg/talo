"use client";

import { UserPlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { canManage, planLimits } from "@/shared/tenancy/tenants";
import { Button } from "@/shared/ui/button";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { InviteDialog } from "./components/invite-dialog";
import { MemberTable } from "./components/member-table";
import { useTeams } from "./model/store";
import { roles, type TeamName, teams } from "./model/types";

const ALL = "all";

const teamFilters = [
  { value: ALL, label: "All" },
  ...teams.map((team) => ({ value: team, label: team })),
] as const;

/** Members directory with roles, search and invitations. */
export function Teams() {
  const tenant = useTenant();
  const { seats } = planLimits[tenant.plan];
  const members = useTeams((state) => state.members);
  const [team, setTeam] = useState<TeamName | typeof ALL>(ALL);
  const [query, setQuery] = useState("");
  const [inviting, setInviting] = useState(false);

  const needle = query.trim().toLowerCase();
  const visible = members.filter(
    (member) =>
      (team === ALL || member.team === team) &&
      `${member.name} ${member.email}`.toLowerCase().includes(needle),
  );

  return (
    <Sheet>
      <SheetBar title="People" meta={`${members.length} of ${seats} seats`}>
        <SearchField
          label="Search people"
          value={query}
          onValueChange={setQuery}
          className="w-52"
        />
        <Segmented
          label="Team"
          value={team}
          onValueChange={setTeam}
          options={teamFilters}
        />
        <Button
          variant="primary"
          disabled={!canManage(tenant.role) || members.length >= seats}
          onClick={() => setInviting(true)}
        >
          <UserPlusIcon size={16} aria-hidden />
          Invite
        </Button>
      </SheetBar>
      <MemberTable members={visible} />
      <SheetSection title="What each role can do" className="border-t border-line">
        <dl className="grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2 xl:grid-cols-4">
          {roles.map((role) => (
            <div key={role.value}>
              <dt className="font-medium">{role.label}</dt>
              <dd className="text-pretty text-ink-subtle">{role.summary}</dd>
            </div>
          ))}
        </dl>
      </SheetSection>
      <InviteDialog open={inviting} onOpenChange={setInviting} />
    </Sheet>
  );
}
