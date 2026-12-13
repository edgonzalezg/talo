"use client";

import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import { CaretDownIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

export interface AccordionItem {
  value: string;
  title: ReactNode;
  meta?: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  items: readonly AccordionItem[];
  /** Values open by default when uncontrolled. */
  defaultValue?: string[];
  value?: string[];
  onValueChange?: (value: string[]) => void;
  multiple?: boolean;
  className?: string;
}

/** Stacked hairline rows that expand and collapse one section at a time or many. */
export function Accordion({
  items,
  defaultValue,
  value,
  onValueChange,
  multiple = false,
  className,
}: AccordionProps) {
  return (
    <BaseAccordion.Root
      defaultValue={defaultValue}
      value={value}
      onValueChange={onValueChange}
      multiple={multiple}
      className={cn("divide-y divide-line border-y border-line", className)}
    >
      {items.map((item) => (
        <BaseAccordion.Item key={item.value} value={item.value}>
          <BaseAccordion.Header>
            <BaseAccordion.Trigger className="group flex w-full items-center justify-between gap-4 px-5 py-3.5 text-start text-sm font-medium text-ink transition-colors duration-150 hover:bg-hover">
              <span className="min-w-0 flex-1">{item.title}</span>
              {item.meta && (
                <span className="shrink-0 text-xs font-normal text-ink-subtle">
                  {item.meta}
                </span>
              )}
              <CaretDownIcon
                size={15}
                aria-hidden
                className="shrink-0 text-ink-subtle transition-transform duration-200 ease-out group-data-panel-open:rotate-180"
              />
            </BaseAccordion.Trigger>
          </BaseAccordion.Header>
          <BaseAccordion.Panel className="overflow-hidden text-sm text-ink-muted transition-[height,opacity] duration-200 ease-out data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0">
            <div className="px-5 pt-1 pb-4">{item.content}</div>
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  );
}
