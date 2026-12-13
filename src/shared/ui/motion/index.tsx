"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

const ease = [0.23, 1, 0.32, 1] as const;

/** Shared timing for `motion`; follows the reduced motion setting of the system. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.24, ease }}>
      {children}
    </MotionConfig>
  );
}

interface MovingMarkProps {
  /** Marks with the same group slide into each other; make it unique per list. */
  group: string;
  className?: string;
}

/** Highlight of the chosen item that slides when the choice changes. */
export function MovingMark({ group, className }: MovingMarkProps) {
  return (
    <motion.span
      aria-hidden
      layoutId={group}
      initial={false}
      className={cn("pointer-events-none absolute inset-0", className)}
    />
  );
}

interface CollapseProps {
  open: boolean;
  children: ReactNode;
  className?: string;
}

/** Opens and closes content by its height. */
export function Collapse({ open, children, className }: CollapseProps) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className={cn("overflow-hidden", className)}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
