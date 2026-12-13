"use client";

import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { CaretRightIcon, CheckIcon } from "@phosphor-icons/react";
import type { ReactElement, ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

const popupStyles =
  "popup min-w-44 rounded-md border border-line bg-raised p-1 shadow-raised outline-none";

const itemStyles =
  "flex h-8 cursor-default items-center justify-between gap-6 rounded-sm px-2 text-sm text-ink-muted outline-none select-none data-disabled:opacity-50 data-highlighted:bg-hover data-highlighted:text-ink";

interface MenuProps {
  trigger: ReactElement;
  children: ReactNode;
  side?: "top" | "bottom" | "right";
  align?: "start" | "end";
  className?: string;
}

/** List of actions that opens from a trigger. */
export function Menu({
  trigger,
  children,
  side = "bottom",
  align = "end",
  className,
}: MenuProps) {
  return (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={trigger} />
      <BaseMenu.Portal>
        <BaseMenu.Positioner
          side={side}
          align={align}
          sideOffset={4}
          className="z-50"
        >
          <BaseMenu.Popup className={cn(popupStyles, className)}>
            {children}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}

interface ContextMenuProps {
  /** Element that opens the menu on right click or long press. */
  trigger: ReactElement;
  /** The same items a `Menu` takes. */
  children: ReactNode;
}

/** Actions of an element at the pointer; keep another way to reach them. */
export function ContextMenu({ trigger, children }: ContextMenuProps) {
  return (
    <BaseContextMenu.Root>
      <BaseContextMenu.Trigger render={trigger} />
      <BaseContextMenu.Portal>
        <BaseContextMenu.Positioner className="z-50">
          <BaseContextMenu.Popup className={popupStyles}>
            {children}
          </BaseContextMenu.Popup>
        </BaseContextMenu.Positioner>
      </BaseContextMenu.Portal>
    </BaseContextMenu.Root>
  );
}

interface MenuItemProps extends Omit<BaseMenu.Item.Props, "className"> {
  tone?: "default" | "danger";
}

/** Action inside a `Menu`. */
export function MenuItem({ tone = "default", ...props }: MenuItemProps) {
  return (
    <BaseMenu.Item
      className={cn(
        itemStyles,
        tone === "danger" && "text-danger-ink data-highlighted:text-danger-ink",
      )}
      {...props}
    />
  );
}

/** Navigation target inside a `Menu`; pass the link through `render`. */
export function MenuLinkItem({
  className,
  ...props
}: Omit<BaseMenu.LinkItem.Props, "className"> & { className?: string }) {
  return (
    <BaseMenu.LinkItem
      closeOnClick
      className={cn(itemStyles, className)}
      {...props}
    />
  );
}

interface MenuCheckboxItemProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  children: ReactNode;
  disabled?: boolean;
}

/** Option that turns on or off and keeps the menu open. */
export function MenuCheckboxItem({ children, ...props }: MenuCheckboxItemProps) {
  return (
    <BaseMenu.CheckboxItem className={itemStyles} {...props}>
      {children}
      <BaseMenu.CheckboxItemIndicator>
        <CheckIcon size={14} weight="bold" />
      </BaseMenu.CheckboxItemIndicator>
    </BaseMenu.CheckboxItem>
  );
}

interface MenuRadioGroupProps<Value extends string> {
  value: Value;
  onValueChange: (value: Value) => void;
  options: readonly { value: Value; label: string }[];
}

/** Options of which one is chosen. */
export function MenuRadioGroup<Value extends string>({
  value,
  onValueChange,
  options,
}: MenuRadioGroupProps<Value>) {
  return (
    <BaseMenu.RadioGroup value={value} onValueChange={onValueChange}>
      {options.map((option) => (
        <BaseMenu.RadioItem
          key={option.value}
          value={option.value}
          closeOnClick
          className={itemStyles}
        >
          {option.label}
          <BaseMenu.RadioItemIndicator>
            <CheckIcon size={14} weight="bold" />
          </BaseMenu.RadioItemIndicator>
        </BaseMenu.RadioItem>
      ))}
    </BaseMenu.RadioGroup>
  );
}

interface SubmenuProps {
  label: string;
  children: ReactNode;
}

/** Item that opens another menu beside it. */
export function Submenu({ label, children }: SubmenuProps) {
  return (
    <BaseMenu.SubmenuRoot>
      <BaseMenu.SubmenuTrigger
        className={cn(itemStyles, "data-popup-open:bg-hover data-popup-open:text-ink")}
      >
        {label}
        <CaretRightIcon size={12} weight="bold" aria-hidden />
      </BaseMenu.SubmenuTrigger>
      <BaseMenu.Portal>
        <BaseMenu.Positioner sideOffset={2} alignOffset={-5} className="z-50">
          <BaseMenu.Popup className={popupStyles}>{children}</BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.SubmenuRoot>
  );
}

/** Hairline between groups of items. */
export function MenuSeparator() {
  return <BaseMenu.Separator className="-mx-1 my-1 h-px bg-line" />;
}
