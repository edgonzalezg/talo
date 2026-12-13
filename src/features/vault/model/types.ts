export const folders = [
  { value: "contracts", label: "Contracts" },
  { value: "brand", label: "Brand" },
  { value: "reports", label: "Reports" },
  { value: "imports", label: "Customer imports" },
] as const;

export type FolderId = (typeof folders)[number]["value"];

export interface VaultFile {
  id: string;
  name: string;
  folder: FolderId;
  size: number;
  /** Local ISO date and time. */
  modified: string;
  owner: string;
  /** Only files added in this session have contents to download. */
  content?: Blob;
}
