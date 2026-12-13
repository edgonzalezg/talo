"use client";

import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { buttonVariants } from "@/shared/ui/button-variants";

interface ErrorProps {
  error: unknown;
  retry: () => void;
}

/** Root fallback shown when an unhandled error occurs outside a workspace. */
export default function RootError({ error, retry }: ErrorProps) {
  const detail =
    error instanceof Error && error.message
      ? error.message
      : "An unexpected problem stopped this page from opening.";

  return (
    <main className="grid min-h-dvh place-items-center p-inset">
      <title>Something went wrong</title>
      <div className="panel w-full max-w-lg animate-page p-8">
        <h1 className="text-2xl">Something went wrong</h1>
        <p className="mt-2 text-sm text-pretty text-ink-subtle">{detail}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Button variant="primary" onClick={retry}>
            Try again
          </Button>
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            Go to your workspace
          </Link>
        </div>
      </div>
    </main>
  );
}
