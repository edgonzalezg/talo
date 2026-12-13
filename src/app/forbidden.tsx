import Link from "next/link";
import { buttonVariants } from "@/shared/ui/button-variants";
import { Status } from "@/shared/ui/status";

/** Shown when a route calls `forbidden()` because the role lacks access. */
export default function Forbidden() {
  return (
    <main className="grid min-h-dvh place-items-center p-inset">
      <title>No permission</title>
      <div className="panel w-full max-w-lg animate-page p-8">
        <Status tone="warning" className="text-xs">
          403 · Restricted area
        </Status>
        <h1 className="mt-3 text-2xl">You do not have permission</h1>
        <p className="mt-2 text-sm text-pretty text-ink-subtle">
          Your role in this workspace cannot open this page. Ask a workspace
          owner or admin to update your access in Roles and permissions.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/" className={buttonVariants({ variant: "primary" })}>
            Go to your workspace
          </Link>
          <Link
            href="/workspaces"
            className={buttonVariants({ variant: "outline" })}
          >
            Switch workspace
          </Link>
        </div>
      </div>
    </main>
  );
}
