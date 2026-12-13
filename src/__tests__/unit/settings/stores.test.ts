import { describe, expect, it } from "vitest";
import { useAccount } from "@/features/settings/model/account-store";
import { useApiKeys } from "@/features/settings/model/key-store";

describe("account", () => {
  it("keeps only this device when the others are signed out", () => {
    useAccount.getState().endOtherSessions();
    expect(useAccount.getState().sessions.map(({ id }) => id)).toEqual(["s1"]);
  });

  it("turns one notice off and on again", () => {
    const { toggleNotice } = useAccount.getState();
    toggleNotice("late:email");
    expect(useAccount.getState().notices).not.toContain("late:email");
    toggleNotice("late:email");
    expect(useAccount.getState().notices).toContain("late:email");
  });
});

describe("API keys", () => {
  it("keeps only the ending of a new key", () => {
    const store = useApiKeys.forTenant("lumen");
    const secret = store.getState().create("Shop");
    const [key] = store.getState().keys;
    expect(secret.endsWith(key.ending)).toBe(true);
    expect(JSON.stringify(store.getState().keys)).not.toContain(secret);
  });

  it("stays inside its workspace", () => {
    const names = useApiKeys.forTenant("northfold").getState().keys.map(({ name }) => name);
    expect(names).not.toContain("Shop");
  });
});
