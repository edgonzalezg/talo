"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";

type SwitchProps = Omit<BaseSwitch.Root.Props, "className">;

/** Turns one setting on or off right away. */
export function Switch(props: SwitchProps) {
  return (
    <BaseSwitch.Root
      className="group inline-flex h-5 w-9 shrink-0 items-center rounded-avatar border border-line-control bg-active p-px transition-colors duration-150 data-checked:border-accent data-checked:bg-accent"
      {...props}
    >
      <BaseSwitch.Thumb className="size-4 rounded-avatar bg-white shadow-control transition-[translate,width] duration-200 ease-out group-active:w-5 data-checked:translate-x-4 group-active:data-checked:translate-x-3 data-checked:bg-on-accent" />
    </BaseSwitch.Root>
  );
}
