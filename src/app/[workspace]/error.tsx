"use client";

import { WorkspaceLink } from "@/shared/tenancy/tenant-context";
import { Banner } from "@/shared/ui/banner";
import { Button } from "@/shared/ui/button";
import { buttonVariants } from "@/shared/ui/button-variants";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";

interface WorkspaceErrorProps {
  error: unknown;
  retry: () => void;
}

/** Workspace error boundary that keeps the shell usable and lets people retry. */
export default function WorkspaceError({ error, retry }: WorkspaceErrorProps) {
  const detail =
    error instanceof Error && error.message
      ? error.message
      : "This section could not finish rendering.";

  return (
    <Sheet>
      <SheetBar title="Unable to load this page" meta="Error boundary" />
      <Banner
        tone="danger"
        title="Something went wrong while opening this section"
        description={detail}
      />
      <SheetSection>
        <p className="max-w-xl text-sm text-ink-subtle">
          Try loading the view again. If the problem stays, return to the
          workspace overview.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button variant="primary" onClick={retry}>
            Try again
          </Button>
          <WorkspaceLink
            href="/"
            className={buttonVariants({ variant: "outline" })}
          >
            Back to overview
          </WorkspaceLink>
        </div>
      </SheetSection>
    </Sheet>
  );
}
