import { describe, expect, it } from "vitest";
import { customersByTenant } from "@/shared/customers/data";
import { filterContacts, filterCustomers } from "@/features/directory/model/filter";

const customers = customersByTenant.northfold;

describe("filterCustomers", () => {
  it("searches by city as well as by name", () => {
    const found = filterCustomers(customers, { query: " rotter", stage: "all" });
    expect(found.map(({ id }) => id)).toEqual(["calder"]);
  });

  it("combines the stage with the search", () => {
    const filter = { query: "hospitality", stage: "trial" } as const;
    expect(filterCustomers(customers, filter).map(({ id }) => id)).toEqual(["alder"]);
  });
});

describe("filterContacts", () => {
  it("finds people by their company", () => {
    const found = filterContacts(customers, { query: "osprey", stage: "all" });
    expect(found.map(({ name }) => name)).toEqual(["Priya Nair", "Tom Ashby"]);
  });
});
