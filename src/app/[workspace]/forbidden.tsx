import Link from "next/link";
import { buttonVariants } from "@/shared/ui/button-variants";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Status } from "@/shared/ui/status";

/** Workspace 403 state rendered inside the app shell when access is denied. */
export default function WorkspaceForbidden() {
  return (
    <Sheet>
      <SheetBar title="No permission" meta="403" />
      <SheetSection>
        <Status tone="warning" className="text-xs">
          Restricted to owners and admins
        </Status>
        <h2 className="mt-3 text-xl">You cannot view this section</h2>
        <p className="mt-2 max-w-xl text-sm text-pretty text-ink-subtle">
          Your current workspace role does not include permission for this page.
          Switch to a workspace where you are an owner or admin, or request
          access from your team lead.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/" className={buttonVariants({ variant: "primary" })}>
            Back to overview
          </Link>
          <Link
            href="/workspaces"
            className={buttonVariants({ variant: "outline" })}
          >
            Switch workspace
          </Link>
        </div>
      </SheetSection>
    </Sheet>
  );
}
