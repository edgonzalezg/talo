import { cn } from "@/shared/lib/cn";

const WIDTH = 96;
const HEIGHT = 24;

interface SparklineProps {
  values: readonly number[];
  className?: string;
}

/** Inline trend line. Decorative: the figures sit beside it as text. */
export function Sparkline({ values, className }: SparklineProps) {
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const points = values.map((value, index) => {
    const x = (index / (values.length - 1)) * (WIDTH - 6) + 2;
    const y = HEIGHT - 3 - ((value - min) / span) * (HEIGHT - 6);
    return [x, y] as const;
  });
  const [endX, endY] = points[points.length - 1];

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={cn("h-6 w-24 overflow-visible", className)}
    >
      <polyline
        points={points.map((point) => point.join(",")).join(" ")}
        fill="none"
        strokeWidth={1.5}
        strokeLinejoin="round"
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        className="animate-draw stroke-ink-subtle"
      />
      <circle
        cx={endX}
        cy={endY}
        r={2.5}
        className="origin-center animate-dot fill-accent-mark transform-fill"
      />
    </svg>
  );
}
