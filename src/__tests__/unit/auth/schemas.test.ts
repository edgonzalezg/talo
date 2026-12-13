import { describe, expect, it } from "vitest";
import { resetSchema, toAddress, workspaceSchema } from "@/features/auth/model/schemas";

describe("toAddress", () => {
  it("turns a name into an address the form accepts", () => {
    const address = toAddress("  Café & Söhne GmbH! ");
    expect(address).toBe("cafe-sohne-gmbh");
    expect(workspaceSchema.safeParse({ name: "Café", address }).success).toBe(true);
  });
});

describe("resetSchema", () => {
  it("points at the second password when they differ", () => {
    const result = resetSchema.safeParse({
      password: "a long password",
      repeat: "another password",
    });
    expect(result.error?.issues[0].path).toEqual(["repeat"]);
  });
});
