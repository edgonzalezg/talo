"use client";

import { Button, type ButtonProps } from "../button";
import { Tooltip } from "../tooltip";

interface IconButtonProps extends ButtonProps {
  /** Accessible name, also shown as the tooltip. */
  label: string;
  size?: "icon" | "icon-sm";
}

/** Square button with a single icon and a tooltip that names it. */
export function IconButton({
  label,
  size = "icon",
  variant = "ghost",
  ...props
}: IconButtonProps) {
  return (
    <Tooltip label={label}>
      <Button aria-label={label} size={size} variant={variant} {...props} />
    </Tooltip>
  );
}
