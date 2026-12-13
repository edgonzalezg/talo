import type { Position } from "./map-context";

const STEPS = 48;
const CURVE = 0.18;

/** Returns the points of a curve between two places, bent to one side. */
export function createArc(from: Position, to: Position): [number, number][] {
  const [startX, startY] = from;
  const [endX, endY] = to;
  const bendX = (startX + endX) / 2 - (endY - startY) * CURVE;
  const bendY = (startY + endY) / 2 + (endX - startX) * CURVE;

  return Array.from({ length: STEPS + 1 }, (_, step) => {
    const t = step / STEPS;
    const rest = 1 - t;
    return [
      rest * rest * startX + 2 * rest * t * bendX + t * t * endX,
      rest * rest * startY + 2 * rest * t * bendY + t * t * endY,
    ];
  });
}

/** Returns the first part of a line, from 0 (its start) to 1 (all of it). */
export function cutLine<Point>(line: readonly Point[], progress: number) {
  const share = Math.min(Math.max(progress, 0), 1);
  return line.slice(0, Math.max(2, Math.round(share * line.length)));
}
