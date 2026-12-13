import Link from "next/link";
import { buttonVariants } from "@/shared/ui/button-variants";

/** Shown for unknown pages and for workspaces the person is not part of. */
export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center p-inset">
      <title>Not found</title>
      <div className="panel w-full max-w-lg animate-page p-8">
        <h1 className="text-2xl">There is nothing here</h1>
        <p className="mt-2 text-sm text-pretty text-ink-subtle">
          The page does not exist, or it belongs to a workspace you are not part
          of.
        </p>
        <Link href="/" className={buttonVariants({ className: "mt-6" })}>
          Go to your workspace
        </Link>
      </div>
    </main>
  );
}
