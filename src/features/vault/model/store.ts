import { SAMPLE_NOW } from "@/shared/lib/clock";
import { currentPerson } from "@/shared/lib/people";
import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { getTenant, planLimits } from "@/shared/tenancy/tenants";
import { vaults } from "../data";
import type { FolderId, VaultFile } from "./types";

interface VaultState {
  files: VaultFile[];
  /** Space taken by older versions, which are not listed. */
  archivedBytes: number;
  /** Space that the plan includes. */
  limit: number;
  /** Adds files that were dropped or picked, newest first. */
  add: (files: readonly File[], folder: FolderId) => void;
  update: (id: string, changes: Pick<VaultFile, "name" | "folder">) => void;
  remove: (id: string) => void;
  /** Puts back a file that was removed. */
  restore: (file: VaultFile) => void;
}

/** Files of the workspace; contents stay in this browser tab. */
export const useVault = createTenantStore<VaultState>((tenantId) => (set) => ({
  ...vaults[tenantId],
  limit: planLimits[getTenant(tenantId).plan].storage,
  add: (files, folder) =>
    set((state) => ({
      files: [
        ...files.map((file) => ({
          id: crypto.randomUUID(),
          name: file.name,
          folder,
          size: file.size,
          modified: SAMPLE_NOW,
          owner: currentPerson.id,
          content: file,
        })),
        ...state.files,
      ],
    })),
  update: (id, changes) =>
    set(({ files }) => ({
      files: files.map((file) => (file.id === id ? { ...file, ...changes } : file)),
    })),
  remove: (id) =>
    set(({ files }) => ({ files: files.filter((file) => file.id !== id) })),
  restore: (file) => set(({ files }) => ({ files: [file, ...files] })),
}));

type VaultUsage = Pick<VaultState, "files" | "archivedBytes" | "limit">;

/** Adds the space in use, including archived versions. */
export function getUsedBytes({
  files,
  archivedBytes,
}: Omit<VaultUsage, "limit">) {
  return files.reduce((total, { size }) => total + size, archivedBytes);
}

/** Tells whether new files fit in the space that is left. */
export function fits(vault: VaultUsage, added: readonly File[]) {
  const incoming = added.reduce((total, { size }) => total + size, 0);
  return getUsedBytes(vault) + incoming <= vault.limit;
}
