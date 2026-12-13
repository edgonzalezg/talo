import { beforeEach, describe, expect, it } from "vitest";
import { fits, getUsedBytes, useVault } from "@/features/vault/model/store";

const vault = useVault.forTenant("northfold");
const initial = vault.getState();

beforeEach(() => vault.setState(initial, true));

describe("getUsedBytes", () => {
  it("matches the 91% shown in billing", () => {
    const share = getUsedBytes(initial) / initial.limit;
    expect(Math.round(share * 100)).toBe(91);
  });
});

describe("fits", () => {
  it("rejects files larger than the space left", () => {
    const small = new File(["hello"], "note.txt");
    const huge = { size: 20e9 } as File;
    expect(fits(initial, [small])).toBe(true);
    expect(fits(initial, [huge])).toBe(false);
  });
});

describe("useVault", () => {
  it("adds files with their contents to the chosen folder", () => {
    vault.getState().add([new File(["hello"], "note.txt")], "reports");
    const [added] = vault.getState().files;
    expect(added).toMatchObject({ name: "note.txt", folder: "reports", size: 5 });
    expect(added.content).toBeInstanceOf(Blob);
  });

  it("renames and moves a file", () => {
    vault.getState().update("f1", { name: "renewal.pdf", folder: "reports" });
    expect(vault.getState().files[0]).toMatchObject({
      name: "renewal.pdf",
      folder: "reports",
    });
  });
});
