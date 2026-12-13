import { beforeEach, describe, expect, it } from "vitest";
import { tenants } from "@/shared/tenancy/tenants";
import { isLastOwner, useTeams } from "@/features/teams/model/store";

const teams = useTeams.forTenant("northfold");
const initial = teams.getState();

beforeEach(() => teams.setState(initial, true));

describe("useTeams", () => {
  it("adds invitations as pending members", () => {
    teams
      .getState()
      .invite({ email: "new@northfold.example", role: "guest", team: "Product" });
    expect(teams.getState().members.at(-1)).toMatchObject({
      email: "new@northfold.example",
      role: "guest",
      lastActive: null,
    });
  });

  it("restores a removed member", () => {
    const { members, remove, restore } = teams.getState();
    remove("owen");
    expect(teams.getState().members).toHaveLength(members.length - 1);
    restore(members);
    expect(teams.getState().members).toEqual(members);
  });

  it.each(tenants)("gives the signed-in person the role of $name", ({ id, role }) => {
    const { members } = useTeams.forTenant(id).getState();
    expect(members.find((member) => member.id === "maren")?.role).toBe(role);
  });
});

describe("isLastOwner", () => {
  it("protects the only owner until there is another one", () => {
    expect(isLastOwner(teams.getState().members, "maren")).toBe(true);
    teams.getState().setRole("nadia", "owner");
    expect(isLastOwner(teams.getState().members, "maren")).toBe(false);
  });
});
