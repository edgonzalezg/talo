import { cn } from "@/shared/lib/cn";

interface AvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
  /** Hides the name from assistive technology when it is written nearby. */
  decorative?: boolean;
  className?: string;
}

const sizes = {
  sm: "size-6 text-[0.625rem]",
  md: "size-8 text-xs",
  lg: "size-10 text-sm",
};

/** Returns the first letters of the first and last name. */
function getInitials(name: string) {
  const words = name.trim().split(/\s+/);
  const last = words.length > 1 ? words[words.length - 1] : "";
  return `${words[0]?.[0] ?? ""}${last[0] ?? ""}`.toUpperCase();
}

/** Initials of a person on a neutral tile. */
export function Avatar({
  name,
  size = "md",
  decorative,
  className,
}: AvatarProps) {
  return (
    <span
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-avatar border border-line bg-hover font-medium text-ink-muted select-none",
        sizes[size],
        className,
      )}
    >
      {getInitials(name)}
    </span>
  );
}
