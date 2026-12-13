import { SAMPLE_NOW } from "@/shared/lib/clock";
import { createTenantStore } from "@/shared/tenancy/tenant-store";

/** Key of a program; only its last letters are kept. */
export interface ApiKey {
  id: string;
  name: string;
  ending: string;
  /** Local ISO dates. */
  created: string;
  lastUsed: string | null;
}

interface KeyState {
  keys: ApiKey[];
  /** Adds a key and returns its full text, which is not kept. */
  create: (name: string) => string;
  revoke: (id: string) => void;
}

/** API keys of a workspace. They are made up and open nothing. */
export const useApiKeys = createTenantStore<KeyState>((tenantId) => (set) => ({
  keys:
    tenantId === "lumen"
      ? []
      : [
          { id: "k1", name: "Accounting export", ending: "w4tq", created: "2026-03-18", lastUsed: "2026-12-14" },
          { id: "k2", name: "Website form", ending: "9zbe", created: "2026-08-05", lastUsed: "2026-12-11" },
        ],
  create: (name) => {
    const id = crypto.randomUUID();
    const secret = `sample_${id.replaceAll("-", "")}`;
    set(({ keys }) => ({
      keys: [
        {
          id,
          name,
          ending: secret.slice(-4),
          created: SAMPLE_NOW.slice(0, 10),
          lastUsed: null,
        },
        ...keys,
      ],
    }));
    return secret;
  },
  revoke: (id) =>
    set(({ keys }) => ({ keys: keys.filter((key) => key.id !== id) })),
}));
