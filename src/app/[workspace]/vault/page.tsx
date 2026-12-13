import { Vault } from "@/features/vault";
import { vaultManifest } from "@/features/vault/manifest";
import { Page } from "@/shell/page";

/** File vault route. */
export default function VaultPage() {
  return (
    <Page app={vaultManifest}>
      <Vault />
    </Page>
  );
}
