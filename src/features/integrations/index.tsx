"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { canManage } from "@/shared/tenancy/tenants";
import { Banner } from "@/shared/ui/banner";
import { Beam } from "@/shared/ui/beam";
import { Button } from "@/shared/ui/button";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Status } from "@/shared/ui/status";
import { Switch } from "@/shared/ui/switch";
import { ConfigDrawer } from "./components/config-drawer";
import { useIntegrations } from "./model/store";
import type { IntegrationCategory, IntegrationItem } from "./model/types";

type CategoryFilter = "all" | IntegrationCategory;

const categories: readonly { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "messaging", label: "Messaging" },
  { value: "finance", label: "Finance" },
  { value: "engineering", label: "Engineering" },
  { value: "storage", label: "Storage" },
];

/** Connected workspace tools, webhook pipeline status and configuration. */
export function Integrations() {
  const tenant = useTenant();
  const manager = canManage(tenant.role);
  const { items, setConnected, updateEndpoint } = useIntegrations();
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<IntegrationItem | null>(null);

  const connectedCount = items.filter((item) => item.connected).length;
  const totalEvents = items
    .filter((item) => item.connected)
    .reduce((sum, item) => sum + item.eventsPerDay, 0);

  const visible = items.filter((item) => {
    if (category !== "all" && item.category !== category) return false;
    const term = query.trim().toLowerCase();
    if (!term) return true;
    return (
      item.name.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term)
    );
  });

  const handleToggle = (item: IntegrationItem, next: boolean) => {
    setConnected(item.id, next);
    toast(next ? `Connected ${item.name}` : `Disconnected ${item.name}`, {
      action: {
        label: "Undo",
        onClick: () => setConnected(item.id, !next),
      },
    });
  };

  return (
    <Sheet>
      <SheetBar
        title="Connected tools"
        meta={`${connectedCount} of ${items.length} active`}
      >
        <SearchField
          label="Filter tools"
          value={query}
          onValueChange={setQuery}
          className="w-48"
        />
        <Segmented
          label="Integration category"
          value={category}
          onValueChange={setCategory}
          options={categories}
        />
      </SheetBar>
      {!manager && (
        <Banner
          tone="warning"
          title="Read-only access"
          description="Only workspace owners and admins can change connections or webhook URLs."
        />
      )}
      <SheetSection className="border-b border-line">
        <Beam active={connectedCount > 0} shape="line">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-surface px-5 py-4">
            <div className="space-y-1">
              <Status tone={connectedCount > 0 ? "success" : "neutral"} className="text-xs">
                {connectedCount > 0 ? "Webhook relay healthy" : "Relay idle"}
              </Status>
              <p className="text-sm font-medium text-ink">
                {totalEvents.toLocaleString()} signed deliveries in the last 24
                hours
              </p>
              <p className="text-xs text-ink-subtle">
                Automatic exponential backoff retries up to 6 times with HMAC
                signatures.
              </p>
            </div>
            <p className="font-mono text-xs text-ink-subtle">
              v2/webhooks · {tenant.id}
            </p>
          </div>
        </Beam>
      </SheetSection>
      <ul className="divide-y divide-line">
        {visible.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
          >
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-medium text-ink">{item.name}</p>
                <Status
                  tone={item.connected ? "success" : "neutral"}
                  className="text-xs"
                >
                  {item.connected ? `Synced ${item.lastSync}` : "Not connected"}
                </Status>
              </div>
              <p className="text-sm text-ink-subtle">{item.description}</p>
              <p className="truncate font-mono text-xs text-ink-subtle">
                {item.endpoint}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                size="sm"
                variant="outline"
                disabled={!manager}
                onClick={() => setEditing(item)}
              >
                Configure
              </Button>
              <Switch
                aria-label={`Toggle ${item.name}`}
                checked={item.connected}
                disabled={!manager}
                onCheckedChange={(checked) => handleToggle(item, checked)}
              />
            </div>
          </li>
        ))}
      </ul>
      <ConfigDrawer
        item={editing}
        onClose={() => setEditing(null)}
        onSave={(id, endpoint) => {
          updateEndpoint(id, endpoint);
          toast("Saved webhook endpoint");
        }}
      />
    </Sheet>
  );
}
