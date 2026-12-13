import { describe, expect, it } from "vitest";
import { findColumn, moveCard } from "@/features/board/model/order";
import type { BoardOrder } from "@/features/board/model/types";

const order: BoardOrder = {
  todo: ["a", "b", "c"],
  doing: ["d"],
  review: [],
  done: [],
};

describe("findColumn", () => {
  it("accepts a card id or a column id", () => {
    expect(findColumn(order, "d")).toBe("doing");
    expect(findColumn(order, "review")).toBe("review");
    expect(findColumn(order, "missing")).toBeNull();
  });
});

describe("moveCard", () => {
  it("reorders inside a column in both directions", () => {
    expect(moveCard(order, "a", "c").todo).toEqual(["b", "c", "a"]);
    expect(moveCard(order, "c", "a").todo).toEqual(["c", "a", "b"]);
  });

  it("inserts before the card it lands on in another column", () => {
    const next = moveCard(order, "b", "d");
    expect(next.todo).toEqual(["a", "c"]);
    expect(next.doing).toEqual(["b", "d"]);
  });

  it("appends when it lands on an empty column", () => {
    expect(moveCard(order, "a", "review").review).toEqual(["a"]);
  });

  it("keeps the same object when nothing moves", () => {
    expect(moveCard(order, "a", "a")).toBe(order);
    expect(moveCard(order, "a", "todo")).toBe(order);
    expect(moveCard(order, "missing", "a")).toBe(order);
  });

  it("does not change its input", () => {
    moveCard(order, "a", "d");
    expect(order.todo).toEqual(["a", "b", "c"]);
  });
});
