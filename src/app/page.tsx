import { redirect } from "next/navigation";
import { tenants, workspacePath } from "@/shared/tenancy/tenants";

/** Sends the bare address to the first workspace of the person. */
export default function RootPage() {
  redirect(workspacePath(tenants[0].id, "/"));
}
