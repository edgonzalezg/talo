import type { TenantId } from "@/shared/tenancy/tenants";
import type { VaultFile } from "../model/types";

/** Files a workspace starts with. */
interface VaultSeed {
  /** Space taken by older versions and files outside the sample list. */
  archivedBytes: number;
  files: VaultFile[];
}

export const vaults: Record<TenantId, VaultSeed> = {
  northfold: {
    archivedBytes: 88.44e9,
    files: [
      { id: "f1", name: "harbour-pine-renewal.pdf", folder: "contracts", size: 412_000, modified: "2026-12-12T16:20:00", owner: "rafael" },
      { id: "f2", name: "calder-freight-2026.pdf", folder: "contracts", size: 388_000, modified: "2026-11-02T09:10:00", owner: "nadia" },
      { id: "f3", name: "data-processing-terms.docx", folder: "contracts", size: 96_000, modified: "2026-10-19T11:45:00", owner: "nadia" },
      { id: "f4", name: "logo-package.zip", folder: "brand", size: 48_200_000, modified: "2026-09-30T14:00:00", owner: "paloma" },
      { id: "f5", name: "product-film-master.mov", folder: "brand", size: 1_840_000_000, modified: "2026-12-03T18:32:00", owner: "paloma" },
      { id: "f6", name: "winter-release-screens.fig", folder: "brand", size: 126_000_000, modified: "2026-12-14T09:05:00", owner: "paloma" },
      { id: "f7", name: "november-close.xlsx", folder: "reports", size: 2_300_000, modified: "2026-12-04T17:12:00", owner: "nadia" },
      { id: "f8", name: "retention-by-cohort.csv", folder: "reports", size: 740_000, modified: "2026-12-11T15:30:00", owner: "aiko" },
      { id: "f9", name: "board-deck-q4.pptx", folder: "reports", size: 18_900_000, modified: "2026-12-10T08:50:00", owner: "maren" },
      { id: "f10", name: "brightwater-students.csv", folder: "imports", size: 522_000_000, modified: "2026-12-08T10:25:00", owner: "teodor" },
    ],
  },
  "harbour-pine": {
    archivedBytes: 338e9,
    files: [
      { id: "f1", name: "reading-chair-v3.step", folder: "brand", size: 1_420_000_000, modified: "2026-12-11T15:10:00", owner: "tomas" },
      { id: "f2", name: "timber-supply-2027.pdf", folder: "contracts", size: 510_000, modified: "2026-12-08T10:00:00", owner: "greta" },
      { id: "f3", name: "stock-count-december.xlsx", folder: "reports", size: 1_900_000, modified: "2026-12-12T17:40:00", owner: "emeka" },
      { id: "f4", name: "showroom-visits.csv", folder: "imports", size: 86_000, modified: "2026-12-13T18:05:00", owner: "lucia" },
    ],
  },
  lumen: {
    archivedBytes: 5.1e9,
    files: [
      { id: "f1", name: "osprey-portraits.zip", folder: "brand", size: 890_000_000, modified: "2026-12-14T09:45:00", owner: "hana" },
      { id: "f2", name: "studio-lease.pdf", folder: "contracts", size: 240_000, modified: "2026-03-02T12:00:00", owner: "soren" },
    ],
  },
};
