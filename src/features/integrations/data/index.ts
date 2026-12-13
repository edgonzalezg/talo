import type { TenantId } from "@/shared/tenancy/tenants";
import type { IntegrationItem } from "../model/types";

const baseIntegrations: readonly IntegrationItem[] = [
  {
    id: "int-slack",
    name: "Slack",
    category: "messaging",
    description: "Route invoice reminders, approvals and daily briefs into channels.",
    connected: true,
    lastSync: "2 minutes ago",
    endpoint: "https://hooks.slack.example/services/northfold",
    eventsPerDay: 342,
  },
  {
    id: "int-stripe",
    name: "Stripe",
    category: "finance",
    description: "Reconcile subscriptions, failed charges and payouts automatically.",
    connected: true,
    lastSync: "6 minutes ago",
    endpoint: "https://api.stripe.example/v2/webhooks/northfold",
    eventsPerDay: 184,
  },
  {
    id: "int-github",
    name: "GitHub",
    category: "engineering",
    description: "Link pull requests and release tags directly to board cards.",
    connected: true,
    lastSync: "14 minutes ago",
    endpoint: "https://api.github.example/hooks/northfold",
    eventsPerDay: 96,
  },
  {
    id: "int-xero",
    name: "Xero",
    category: "finance",
    description: "Export approved expenses and paid invoices to your ledger.",
    connected: false,
    lastSync: "Never",
    endpoint: "https://api.xero.example/sync/northfold",
    eventsPerDay: 0,
  },
  {
    id: "int-s3",
    name: "Cloud Storage",
    category: "storage",
    description: "Mirror file vault uploads to an encrypted bucket with lifecycle rules.",
    connected: true,
    lastSync: "31 minutes ago",
    endpoint: "https://storage.example/northfold-vault",
    eventsPerDay: 58,
  },
  {
    id: "int-linear",
    name: "Linear",
    category: "engineering",
    description: "Keep support escalations synced with engineering cycles.",
    connected: false,
    lastSync: "Never",
    endpoint: "https://api.linear.example/webhooks/northfold",
    eventsPerDay: 0,
  },
];

/** Initial integration states per workspace. */
export const initialIntegrations: Record<TenantId, readonly IntegrationItem[]> = {
  northfold: baseIntegrations,
  "harbour-pine": baseIntegrations.map((item) =>
    item.id === "int-xero"
      ? { ...item, connected: true, lastSync: "9 minutes ago", eventsPerDay: 112 }
      : item.id === "int-github"
        ? { ...item, connected: false, lastSync: "Never", eventsPerDay: 0 }
        : item,
  ),
  lumen: baseIntegrations.map((item) => ({
    ...item,
    connected: item.id === "int-stripe" || item.id === "int-s3",
    lastSync:
      item.id === "int-stripe" || item.id === "int-s3" ? "18 minutes ago" : "Never",
    eventsPerDay: item.id === "int-stripe" ? 24 : item.id === "int-s3" ? 19 : 0,
  })),
};
