import { cva } from "class-variance-authority";

/** Classes of a button, to style a link the same way. */
export const buttonVariants = cva(
  "press inline-flex shrink-0 select-none items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-accent text-on-accent shadow-control hover:bg-accent-hover",
        outline:
          "border border-line-control bg-surface text-ink-muted shadow-control hover:bg-hover hover:text-ink",
        ghost: "text-ink-muted hover:bg-hover hover:text-ink",
        danger: "bg-danger text-white shadow-control hover:brightness-90",
      },
      size: {
        sm: "h-8 px-2.5",
        md: "h-control px-3.5",
        icon: "size-control",
        "icon-sm": "size-7",
      },
    },
    defaultVariants: { variant: "outline", size: "md" },
  },
);
