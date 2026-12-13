"use client";

import { useState } from "react";
import { toast } from "sonner";
import { matchesTerm } from "@/shared/lib/list";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { canManage } from "@/shared/tenancy/tenants";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { Switch } from "@/shared/ui/switch";
import { ConfigDrawer } from "./components/config-drawer";
import { useIntegrations } from "./model/store";
import type { IntegrationCategory, IntegrationItem } from "./model/types";

const categories: readonly {
  value: IntegrationCategory | "all";
  label: string;
}[] = [
  { value: "all", label: "All" },
  { value: "messaging", label: "Messaging" },
  { value: "finance", label: "Finance" },
  { value: "engineering", label: "Engineering" },
  { value: "storage", label: "Storage" },
];

/** Tools the workspace can connect to, each one with its switch. */
export function Integrations() {
  const manager = canManage(useTenant().role);
  const { items, setConnected, updateEndpoint } = useIntegrations();
  const [category, setCategory] = useState<IntegrationCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<IntegrationItem | null>(null);

  const connected = items.filter((item) => item.connected).length;
  const visible = items.filter(
    (item) =>
      (category === "all" || item.category === category) &&
      matchesTerm(query, item.name, item.description),
  );

  const toggle = ({ id, name }: IntegrationItem, next: boolean) => {
    setConnected(id, next);
    toast(`${name} ${next ? "connected" : "disconnected"}`, {
      action: { label: "Undo", onClick: () => setConnected(id, !next) },
    });
  };

  return (
    <Sheet>
      <SheetBar
        title={`${connected} of ${items.length} connected`}
        meta={manager ? undefined : "Only owners and admins can change them."}
      >
        <SearchField
          label="Search tools"
          value={query}
          onValueChange={setQuery}
          className="w-48"
        />
        <Segmented
          label="Category"
          value={category}
          onValueChange={setCategory}
          options={categories}
        />
      </SheetBar>
      {visible.length === 0 && (
        <EmptyState
          title="No tools found"
          description="Try another word or category."
        />
      )}
      <ul className="divide-y divide-line-faint">
        {visible.map((item) => (
          <li
            key={item.id}
            className="flex items-center justify-between gap-6 px-5 py-4 text-sm"
          >
            <div className="min-w-0">
              <p className="font-medium">{item.name}</p>
              <p className="text-ink-subtle">{item.description}</p>
            </div>
            <div className="flex shrink-0 items-center gap-4">
              {item.connected && (
                <span className="text-ink-subtle max-md:hidden">
                  Synced {item.lastSync.toLowerCase()}
                </span>
              )}
              {manager && (
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={`Configure ${item.name}`}
                  onClick={() => setEditing(item)}
                >
                  Configure
                </Button>
              )}
              <Switch
                aria-label={`Connect ${item.name}`}
                checked={item.connected}
                disabled={!manager}
                onCheckedChange={(next) => toggle(item, next)}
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
          toast("Saved the webhook address");
        }}
      />
    </Sheet>
  );
}
