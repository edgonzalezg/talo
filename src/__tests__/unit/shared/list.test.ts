import { describe, expect, it } from "vitest";
import { matchesTerm, paginate } from "@/shared/lib/list";

describe("paginate", () => {
  it("returns the items of the requested page", () => {
    expect(paginate([1, 2, 3, 4, 5], 2, 2)).toEqual({
      items: [3, 4],
      page: 2,
      totalPages: 3,
    });
  });

  it("stays inside the pages that exist", () => {
    expect(paginate([1, 2, 3], 9, 2).items).toEqual([3]);
    expect(paginate([], 3)).toEqual({ items: [], page: 1, totalPages: 1 });
  });
});

describe("matchesTerm", () => {
  it("ignores case and surrounding spaces", () => {
    expect(matchesTerm(" OAK ", "Pine", "Solid oak")).toBe(true);
    expect(matchesTerm("ash", "Pine", "Solid oak")).toBe(false);
  });

  it("accepts everything without a term", () => {
    expect(matchesTerm("  ", "Pine")).toBe(true);
  });
});
