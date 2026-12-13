import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

interface AuthCardProps {
  title: string;
  description?: ReactNode;
  children: ReactNode;
  /** Way out for whoever came to the wrong page. */
  footer?: ReactNode;
  className?: string;
}

/** Panel with the single task of an account page. */
export function AuthCard({
  title,
  description,
  children,
  footer,
  className,
}: AuthCardProps) {
  return (
    <section
      aria-labelledby="auth-title"
      className={cn("panel w-full max-w-sm animate-page", className)}
    >
      <title>{`${title} · Northfold`}</title>
      <div className="p-7">
        <h1 id="auth-title" className="text-xl">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-pretty text-ink-subtle">{description}</p>
        )}
        <div className="mt-6">{children}</div>
      </div>
      {footer && (
        <p className="border-t border-line px-7 py-4 text-sm text-ink-subtle">
          {footer}
        </p>
      )}
    </section>
  );
}

/** Link between account pages. */
export function AuthLink(props: ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className="font-medium text-accent-ink underline decoration-accent-line underline-offset-4 hover:decoration-current"
    />
  );
}
