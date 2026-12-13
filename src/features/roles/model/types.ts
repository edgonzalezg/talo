export interface PermissionGroup {
  id: string;
  label: string;
  permissions: readonly { id: string; label: string; detail: string }[];
}

/** Role definition holding granted permission ids for a workspace. */
export interface RoleDefinition {
  id: string;
  name: string;
  description: string;
  members: number;
  builtIn: boolean;
  permissions: readonly string[];
}
