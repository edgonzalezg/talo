"use client";

import { DotsThreeIcon } from "@phosphor-icons/react";
import { formatDistance, parseISO } from "date-fns";
import { toast } from "sonner";
import { sampleNow } from "@/shared/lib/clock";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { canManage } from "@/shared/tenancy/tenants";
import { Avatar } from "@/shared/ui/avatar";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import { IconButton } from "@/shared/ui/icon-button";
import { Menu, MenuItem } from "@/shared/ui/menu";
import { Select } from "@/shared/ui/select";
import { isLastOwner, useTeams } from "../model/store";
import { type Member, roles } from "../model/types";

/** Name and email, or only the email while the invitation is pending. */
function MemberIdentity({ member }: { member: Member }) {
  return (
    <span className="flex items-center gap-3 py-2.5">
      <Avatar name={member.name} decorative />
      <span className="leading-5">
        <span className="block font-medium text-ink">{member.name}</span>
        <span className="text-ink-subtle">
          {member.lastActive ? member.email : "Invitation pending"}
        </span>
      </span>
    </span>
  );
}

/** Role selector; the last owner keeps the role. */
function MemberRole({ member }: { member: Member }) {
  const { role } = useTenant();
  const locked = useTeams((state) => isLastOwner(state.members, member.id));
  const setRole = useTeams((state) => state.setRole);

  return (
    <Select
      label={`Role of ${member.name}`}
      options={roles}
      value={member.role}
      onValueChange={(next) => setRole(member.id, next)}
      disabled={locked || !canManage(role)}
      className="w-28 border-transparent bg-transparent shadow-none"
    />
  );
}

/** Actions for one member. */
function MemberActions({ member }: { member: Member }) {
  const { role } = useTenant();
  const { members, remove, restore } = useTeams();

  const removeMember = () => {
    remove(member.id);
    toast(`${member.name} removed`, {
      action: { label: "Undo", onClick: () => restore(members) },
    });
  };

  return (
    <Menu
      trigger={
        <IconButton label={`Actions for ${member.name}`} size="icon-sm">
          <DotsThreeIcon size={18} weight="bold" />
        </IconButton>
      }
    >
      <MenuItem
        onClick={() => {
          void navigator.clipboard.writeText(member.email);
          toast("Email copied");
        }}
      >
        Copy email
      </MenuItem>
      <MenuItem
        tone="danger"
        disabled={!canManage(role) || isLastOwner(members, member.id)}
        onClick={removeMember}
      >
        Remove from workspace
      </MenuItem>
    </Menu>
  );
}

const columns: DataTableColumn<Member>[] = [
  {
    accessorKey: "name",
    header: "Person",
    sortFn: "text",
    cell: ({ row }) => <MemberIdentity member={row.original} />,
  },
  { accessorKey: "title", header: "Title", sortFn: "text" },
  { accessorKey: "team", header: "Team", sortFn: "text" },
  {
    accessorKey: "lastActive",
    header: "Last active",
    sortFn: "text",
    cell: ({ row }) =>
      row.original.lastActive
        ? formatDistance(parseISO(row.original.lastActive), sampleNow(), {
            addSuffix: true,
          })
        : "Not yet",
  },
  {
    accessorKey: "role",
    header: "Role",
    sortFn: "text",
    cell: ({ row }) => <MemberRole member={row.original} />,
  },
  {
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    enableSorting: false,
    cell: ({ row }) => <MemberActions member={row.original} />,
  },
];

/** People in the workspace with their role and last visit. */
export function MemberTable({ members }: { members: Member[] }) {
  return (
    <DataTable
      caption="Workspace members"
      columns={columns}
      data={members}
      getRowId={(member) => member.id}
      numeric={["actions"]}
      secondary={["title", "team", "lastActive"]}
      empty={
        <EmptyState
          title="No one matches"
          description="Try another name, or pick a different team."
        />
      }
    />
  );
}
