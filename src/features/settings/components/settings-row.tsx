import type { ReactNode } from "react";

interface SettingsRowProps {
  title: string;
  description: string;
  children: ReactNode;
}

/** Setting with its explanation on one side and the controls on the other. */
export function SettingsRow({ title, description, children }: SettingsRowProps) {
  return (
    <section className="grid gap-x-12 gap-y-5 border-t border-line p-5 first:border-t-0 lg:grid-cols-[16rem_minmax(0,1fr)] lg:p-8">
      <header>
        <h2 className="text-base">{title}</h2>
        <p className="mt-1 text-sm text-pretty text-ink-subtle">{description}</p>
      </header>
      <div className="min-w-0 max-w-3xl">{children}</div>
    </section>
  );
}
