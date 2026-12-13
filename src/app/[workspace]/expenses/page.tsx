import { Expenses } from "@/features/expenses";
import { expensesManifest } from "@/features/expenses/manifest";
import { Page } from "@/shell/page";

/** Expenses route. */
export default function ExpensesPage() {
  return (
    <Page app={expensesManifest}>
      <Expenses />
    </Page>
  );
}
