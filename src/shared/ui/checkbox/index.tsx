"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";

type CheckboxProps = Omit<BaseCheckbox.Root.Props, "className">;

/** Marks one item as chosen or done; the tick draws itself. */
export function Checkbox(props: CheckboxProps) {
  return (
    <BaseCheckbox.Root
      className="group press inline-flex size-4 shrink-0 items-center justify-center rounded-sm border border-line-control bg-surface hover:border-ink-subtle data-checked:border-accent data-checked:bg-accent"
      {...props}
    >
      <BaseCheckbox.Indicator keepMounted className="text-on-accent">
        <svg aria-hidden viewBox="0 0 12 12" fill="none" className="size-3">
          <path
            d="M2.5 6.2 5 8.7l4.5-5"
            pathLength={1}
            stroke="currentColor"
            strokeWidth={1.75}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={1}
            className="opacity-0 transition-[stroke-dashoffset,opacity] duration-200 ease-out [stroke-dashoffset:1] group-data-checked:opacity-100 group-data-checked:[stroke-dashoffset:0]"
          />
        </svg>
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}
