import { describe, expect, it } from "vitest";
import { getPageRange } from "@/shared/ui/pagination";

describe("getPageRange", () => {
  it("lists every page when total is seven or fewer", () => {
    expect(getPageRange(2, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  it("inserts ellipses around the active middle window", () => {
    expect(getPageRange(5, 10)).toEqual([1, "ellipsis", 4, 5, 6, "ellipsis", 10]);
  });
});
