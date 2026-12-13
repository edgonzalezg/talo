import Link from "next/link";
import { getPeople } from "@/shared/lib/people";
import { getTenant } from "@/shared/tenancy/tenants";
import { Avatar } from "@/shared/ui/avatar";
import { buttonVariants } from "@/shared/ui/button-variants";
import { AuthCard } from "./auth-card";

const tenant = getTenant("harbour-pine");
const people = getPeople(tenant.id).filter(({ id }) => id !== "maren");
const [inviter] = people;

/** Invitation to a workspace, with who sent it and who is already there. */
export function Invitation() {
  return (
    <AuthCard
      title={`Join ${tenant.name}`}
      description={`${inviter.name} invited you as an admin. You can manage people, invoices and files there.`}
    >
      <ul aria-label="People in this workspace" className="mb-6 grid gap-3">
        {people.map(({ id, name, title }) => (
          <li key={id} className="flex items-center gap-3 text-sm">
            <Avatar name={name} decorative />
            <span className="min-w-0 flex-1 truncate">{name}</span>
            <span className="truncate text-ink-subtle">{title}</span>
          </li>
        ))}
      </ul>
      <div className="flex gap-2">
        <Link
          href={`/${tenant.id}`}
          className={buttonVariants({ variant: "primary", className: "flex-1" })}
        >
          Accept
        </Link>
        <Link href="/workspaces" className={buttonVariants()}>
          Not now
        </Link>
      </div>
    </AuthCard>
  );
}
