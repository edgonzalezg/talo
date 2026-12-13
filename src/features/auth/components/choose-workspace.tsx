import { CaretRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { getPeople } from "@/shared/lib/people";
import { tenants, workspacePath } from "@/shared/tenancy/tenants";
import { AuthCard, AuthLink } from "./auth-card";

const roleLabels = {
  owner: "Owner",
  admin: "Admin",
  member: "Member",
  guest: "Guest",
} as const;

/** Workspaces of the person who just signed in. */
export function ChooseWorkspace() {
  return (
    <AuthCard
      title="Choose a workspace"
      description={`You belong to ${tenants.length}.`}
      footer={
        <>
          Starting something new?{" "}
          <AuthLink href="/welcome">Create a workspace</AuthLink>
        </>
      }
    >
      <ul className="stagger -mx-7 -mb-7 border-t border-line">
        {tenants.map(({ id, name, role }) => (
          <li key={id} className="border-b border-line-faint last:border-b-0">
            <Link
              href={workspacePath(id, "/")}
              className="group flex items-center gap-4 px-7 py-4 text-sm -outline-offset-2 transition-colors duration-150 hover:bg-hover"
            >
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{name}</span>
                <span className="block text-ink-subtle">
                  {roleLabels[role]}, {getPeople(id).length} people
                </span>
              </span>
              <CaretRightIcon
                size={16}
                aria-hidden
                className="text-ink-subtle transition-transform duration-200 ease-out group-hover:translate-x-1"
              />
            </Link>
          </li>
        ))}
      </ul>
    </AuthCard>
  );
}
