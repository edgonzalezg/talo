import type { ReactNode } from "react";
import { SheetSection } from "@/shared/ui/sheet";

interface ProfileLayoutProps {
  name: string;
  headline: string;
  /** Short facts under the headline, such as a city. */
  facts: string;
  about: string;
  figures: readonly { label: string; value: string }[];
  children: ReactNode;
}

/** Public page: who it is on one side, its figures on the other. */
export function ProfileLayout({
  name,
  headline,
  facts,
  about,
  figures,
  children,
}: ProfileLayoutProps) {
  return (
    <div className="grid lg:grid-cols-[1fr_20rem]">
      <div className="min-w-0 divide-y divide-line border-line lg:border-e">
        <SheetSection>
          <h2 className="text-2xl">{name}</h2>
          <p className="mt-1 text-ink-muted">{headline}</p>
          <p className="mt-1 text-sm text-ink-subtle">{facts}</p>
          <p className="mt-5 max-w-prose text-sm leading-6 text-ink-muted">
            {about}
          </p>
        </SheetSection>
        {children}
      </div>
      <SheetSection
        title="In figures"
        className="max-lg:border-t max-lg:border-line"
      >
        <dl className="divide-y divide-line-faint text-sm">
          {figures.map(({ label, value }) => (
            <div
              key={label}
              className="flex justify-between gap-4 py-2.5 first:pt-0"
            >
              <dt className="text-ink-subtle">{label}</dt>
              <dd className="font-medium tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </SheetSection>
    </div>
  );
}

interface FactListProps {
  title: string;
  items: readonly { id: string; label: string; detail: string }[];
}

/** Titled rows with a name and a short detail. */
export function FactList({ title, items }: FactListProps) {
  return (
    <SheetSection title={title}>
      <ul className="divide-y divide-line-faint text-sm">
        {items.map(({ id, label, detail }) => (
          <li
            key={id}
            className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2.5 first:pt-0 last:pb-0"
          >
            <span className="font-medium">{label}</span>
            <span className="text-ink-subtle">{detail}</span>
          </li>
        ))}
      </ul>
    </SheetSection>
  );
}
