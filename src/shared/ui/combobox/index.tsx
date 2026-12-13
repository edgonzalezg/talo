"use client";

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { CaretUpDownIcon, CheckIcon } from "@phosphor-icons/react";
import { cn } from "@/shared/lib/cn";
import { controlStyles } from "../field";
import type { SelectOption } from "../select";

interface ComboboxProps<Value extends string> {
  options: readonly SelectOption<Value>[];
  value: Value;
  onValueChange: (value: Value) => void;
  /** Accessible name when no `Field` provides one. */
  label?: string;
  /** Shown when nothing matches what was typed. */
  emptyText?: string;
  className?: string;
}

/** Picks one value from a long list by typing part of it. */
export function Combobox<Value extends string>({
  options,
  value,
  onValueChange,
  label,
  emptyText = "Nothing matches.",
  className,
}: ComboboxProps<Value>) {
  return (
    <BaseCombobox.Root
      items={options}
      value={options.find((option) => option.value === value) ?? null}
      onValueChange={(next: SelectOption<Value> | null) =>
        next && onValueChange(next.value)
      }
      isItemEqualToValue={(item, selected) => item?.value === selected?.value}
      autoHighlight
    >
      <BaseCombobox.InputGroup className={cn("relative", className)}>
        <BaseCombobox.Input
          aria-label={label}
          className={cn(controlStyles, "h-control pe-9")}
        />
        <BaseCombobox.Trigger
          aria-label="Show options"
          className="absolute inset-y-0 end-1.5 my-auto flex size-6 items-center justify-center rounded-sm text-ink-subtle hover:bg-hover hover:text-ink"
        >
          <CaretUpDownIcon size={14} />
        </BaseCombobox.Trigger>
      </BaseCombobox.InputGroup>
      <BaseCombobox.Portal>
        <BaseCombobox.Positioner sideOffset={4} className="z-50">
          <BaseCombobox.Popup className="popup max-h-[min(var(--available-height),18rem)] w-(--anchor-width) overflow-y-auto rounded-md border border-line bg-raised p-1 shadow-raised outline-none">
            <BaseCombobox.Empty className="px-2 py-1.5 text-sm text-ink-subtle empty:hidden">
              {emptyText}
            </BaseCombobox.Empty>
            <BaseCombobox.List>
              {(option: SelectOption<Value>) => (
                <BaseCombobox.Item
                  key={option.value}
                  value={option}
                  className="flex h-8 cursor-default items-center justify-between gap-6 rounded-sm px-2 text-sm text-ink-muted outline-none select-none data-highlighted:bg-hover data-highlighted:text-ink data-selected:text-ink"
                >
                  <span className="truncate">{option.label}</span>
                  <BaseCombobox.ItemIndicator>
                    <CheckIcon size={14} weight="bold" />
                  </BaseCombobox.ItemIndicator>
                </BaseCombobox.Item>
              )}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
    </BaseCombobox.Root>
  );
}
