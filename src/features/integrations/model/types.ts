export type IntegrationCategory =
  | "messaging"
  | "finance"
  | "engineering"
  | "storage";

/** External service linked to a workspace. */
export interface IntegrationItem {
  id: string;
  name: string;
  category: IntegrationCategory;
  description: string;
  connected: boolean;
  lastSync: string;
  endpoint: string;
  eventsPerDay: number;
}
