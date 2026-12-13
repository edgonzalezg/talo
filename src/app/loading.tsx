import { Skeleton } from "@/shared/ui/skeleton";

/** Root loading state shown while a route segment streams in. */
export default function RootLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading page"
      className="grid min-h-dvh place-items-center p-inset"
    >
      <div className="panel w-full max-w-lg space-y-4 p-8">
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="mt-4 h-control w-36 rounded-md" />
      </div>
    </main>
  );
}
