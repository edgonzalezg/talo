import { Sheet, SheetSection } from "@/shared/ui/sheet";
import { Skeleton } from "@/shared/ui/skeleton";

/** Workspace loading placeholder matching the single-sheet page geometry. */
export default function WorkspaceLoading() {
  return (
    <div aria-busy="true" aria-label="Loading workspace page" className="flex flex-1 flex-col gap-inset">
      <div className="panel flex h-16 items-center gap-3 px-4 lg:h-18">
        <Skeleton className="hidden size-11 rounded-avatar lg:block" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-3 w-64 max-sm:hidden" />
        </div>
        <Skeleton className="h-control w-24 rounded-md" />
      </div>
      <Sheet>
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <Skeleton className="h-5 w-44" />
          <Skeleton className="h-control w-32 rounded-md" />
        </div>
        <SheetSection className="space-y-4">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-2/3" />
          <div className="grid gap-4 pt-2 sm:grid-cols-3">
            <Skeleton className="h-24 w-full rounded-md" />
            <Skeleton className="h-24 w-full rounded-md" />
            <Skeleton className="h-24 w-full rounded-md" />
          </div>
        </SheetSection>
      </Sheet>
    </div>
  );
}
