import { describe, expect, it } from "vitest";
import { createArc, cutLine } from "@/shared/ui/map/arc";

describe("createArc", () => {
  it("starts and ends at the two places", () => {
    const arc = createArc([-0.13, 51.51], [12.57, 55.68]);
    expect(arc[0]).toEqual([-0.13, 51.51]);
    expect(arc.at(-1)).toEqual([12.57, 55.68]);
  });

  it("bends away from the straight line", () => {
    const arc = createArc([0, 0], [10, 0]);
    expect(arc[24][1]).toBeGreaterThan(0.5);
  });
});

describe("cutLine", () => {
  const line = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  it("keeps the share that was asked for", () => {
    expect(cutLine(line, 0.5)).toEqual([1, 2, 3, 4, 5]);
    expect(cutLine(line, 1)).toEqual(line);
  });

  it("always returns a line that can be drawn", () => {
    expect(cutLine(line, 0)).toHaveLength(2);
    expect(cutLine(line, 4)).toEqual(line);
  });
});
