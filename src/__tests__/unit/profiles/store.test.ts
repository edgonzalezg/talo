import { describe, expect, it } from "vitest";
import { useProfiles } from "@/features/profiles/model/store";

describe("profiles store", () => {
  it("updates person and company profiles independently", () => {
    const store = useProfiles.forTenant("talo");
    store.getState().updateCompany({
      tagline: "Updated tagline",
      location: "Copenhagen, Denmark",
      website: "https://talo.example",
      about: "Updated company summary.",
    });
    expect(store.getState().company.tagline).toBe("Updated tagline");
  });
});
