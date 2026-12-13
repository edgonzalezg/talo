"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/shared/lib/cn";
import { buttonVariants } from "../button-variants";

export interface ButtonProps
  extends Omit<BaseButton.Props, "className">,
    VariantProps<typeof buttonVariants> {
  className?: string;
}

/** Triggers an action. Use `buttonVariants` to style a link the same way. */
export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <BaseButton
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
