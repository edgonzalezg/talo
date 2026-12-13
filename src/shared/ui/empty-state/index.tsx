import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

/** Explains why a list has nothing to show and offers the next step. */
export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-1 px-5 py-16 sm:ps-16">
      <p className="font-display text-lg font-title tracking-title">{title}</p>
      <p className="max-w-prose text-sm text-ink-subtle">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
