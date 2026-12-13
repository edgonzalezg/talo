import { describe, expect, it } from "vitest";
import { estimateTierCost, pricingTiers } from "@/features/pricing/data";

describe("pricing estimator", () => {
  it("applies yearly discount and extra seat pricing", () => {
    const team = pricingTiers.find((tier) => tier.id === "team")!;
    const monthly = estimateTierCost(team, 12, "monthly");
    const yearly = estimateTierCost(team, 12, "yearly");
    const expanded = estimateTierCost(team, 20, "monthly");
    expect(yearly).toBeLessThan(monthly);
    expect(expanded).toBe(monthly + 8 * team.perSeat);
  });
});
