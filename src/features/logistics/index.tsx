"use client";

import { PlusIcon } from "@phosphor-icons/react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { toast } from "sonner";
import { cities } from "@/shared/customers/types";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { PickList } from "@/shared/ui/pick-list";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { Skeleton } from "@/shared/ui/skeleton";
import { Status, type StatusTone } from "@/shared/ui/status";
import { ShipmentDetail } from "./components/shipment-detail";
import { ShipmentDrawer } from "./components/shipment-drawer";
import { useLogistics } from "./model/store";
import type { DeliveryStatus } from "./model/types";

const RouteMap = dynamic(() => import("./components/route-map"), {
  ssr: false,
  loading: () => <Skeleton className="h-full min-h-96 rounded-none" />,
});

const states: Record<DeliveryStatus, { label: string; tone: StatusTone }> = {
  "in-transit": { label: "In transit", tone: "accent" },
  customs: { label: "At the hub", tone: "warning" },
  delivered: { label: "Delivered", tone: "success" },
};

const filters = [
  { value: "all", label: "All" },
  { value: "in-transit", label: states["in-transit"].label },
  { value: "customs", label: states.customs.label },
  { value: "delivered", label: states.delivered.label },
] as const;

/** Deliveries on the map, with the step each one has reached. */
export function Logistics() {
  const { shipments, addShipment } = useLogistics();
  const [filter, setFilter] = useState<DeliveryStatus | "all">("all");
  const [selectedId, setSelectedId] = useState(shipments[0]?.id);
  const [adding, setAdding] = useState(false);

  const visible = shipments.filter(
    ({ status }) => filter === "all" || status === filter,
  );
  const selected = visible.find(({ id }) => id === selectedId) ?? visible[0];
  const moving = shipments.filter(({ status }) => status !== "delivered").length;

  return (
    <Sheet>
      <SheetBar
        title={`${moving} on the way`}
        meta={`${shipments.length - moving} delivered`}
      >
        <Segmented
          label="State"
          value={filter}
          onValueChange={setFilter}
          options={filters}
        />
        <Button variant="primary" onClick={() => setAdding(true)}>
          <PlusIcon size={16} aria-hidden />
          New delivery
        </Button>
      </SheetBar>
      <div className="grid border-b border-line lg:h-112 lg:grid-cols-[1fr_21rem]">
        <RouteMap
          shipments={visible}
          selected={selected}
          onSelect={setSelectedId}
        />
        <ScrollArea axis="y" className="border-line max-lg:border-t lg:border-s">
          {visible.length > 0 ? (
            <PickList
              label="Deliveries"
              items={visible}
              selectedId={selected?.id}
              onSelect={setSelectedId}
              renderItem={({ recipient, origin, destination, status }) => (
                <span className="grid gap-1">
                  <span className="font-medium text-ink">{recipient}</span>
                  <span className="flex items-center justify-between gap-2 text-xs text-ink-subtle">
                    {cities[origin].name} to {cities[destination].name}
                    <Status tone={states[status].tone}>
                      {states[status].label}
                    </Status>
                  </span>
                </span>
              )}
            />
          ) : (
            <EmptyState
              title="No deliveries here"
              description="Nothing has this state right now."
            />
          )}
        </ScrollArea>
      </div>
      {selected && <ShipmentDetail shipment={selected} />}
      <ShipmentDrawer
        open={adding}
        onOpenChange={setAdding}
        nextCode={`DEL-${910 + shipments.length}`}
        onSave={(shipment) => {
          addShipment(shipment);
          setFilter("all");
          setSelectedId(shipment.id);
          toast(`Delivery to ${cities[shipment.destination].name} created`);
        }}
      />
    </Sheet>
  );
}
