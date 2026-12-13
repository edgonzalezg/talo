import { describe, expect, it } from "vitest";
import { getBrief, overviewAreas } from "@/features/overview/data";

describe("overview areas", () => {
  it("keeps tenant-specific executive briefs and area overrides", () => {
    const talo = getBrief("talo", "executive");
    const lumen = getBrief("lumen", "executive");
    expect(talo.metrics[0].label).not.toBe(lumen.metrics[0].label);

    for (const area of overviewAreas) {
      const brief = getBrief("talo", area.value);
      expect(brief.metrics.length).toBeGreaterThanOrEqual(3);
      expect(brief.revenue).toHaveLength(12);
    }
  });
});
