import { describe, expect, it } from "vitest";
import { getPlanPrice, plans } from "@/features/billing/data";

describe("getPlanPrice", () => {
  it.each(plans)("gives two months free on the yearly $name plan", (plan) => {
    const saved = getPlanPrice(plan, "monthly") * 12 - getPlanPrice(plan, "yearly");
    expect(saved).toBe(plan.monthly * 2);
  });
});
