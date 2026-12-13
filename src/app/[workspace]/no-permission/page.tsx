import { forbidden } from "next/navigation";

/** Route that triggers the workspace 403 forbidden boundary. */
export default function NoPermissionPage() {
  forbidden();
}
