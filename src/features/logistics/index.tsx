"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon } from "@phosphor-icons/react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { cities, type CityId, cityIds } from "@/shared/customers/types";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input } from "@/shared/ui/field";
import { FormNumberField, FormSelect } from "@/shared/ui/form-fields";
import { PickList } from "@/shared/ui/pick-list";
import { Progress } from "@/shared/ui/progress";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Skeleton } from "@/shared/ui/skeleton";
import { Status, type StatusTone } from "@/shared/ui/status";
import { Stepper } from "@/shared/ui/stepper";
import { deliveryStages } from "./data";
import { useLogistics } from "./model/store";
import type { DeliveryStatus } from "./model/types";

const RouteMap = dynamic(() => import("./components/route-map"), {
  ssr: false,
  loading: () => <Skeleton className="h-full min-h-96 rounded-none" />,
});

type StatusFilter = "all" | DeliveryStatus;

const statusFilters: readonly { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "in-transit", label: "In transit" },
  { value: "customs", label: "Hub" },
  { value: "delivered", label: "Delivered" },
];

const statusTone: Record<DeliveryStatus, StatusTone> = {
  "in-transit": "accent",
  customs: "warning",
  delivered: "success",
};

const statusLabel: Record<DeliveryStatus, string> = {
  "in-transit": "In transit",
  customs: "Hub clearance",
  delivered: "Delivered",
};

const shipmentSchema = z.object({
  recipient: z.string().trim().min(2, "Enter recipient company"),
  carrier: z.string().trim().min(2, "Enter carrier name"),
  origin: z.enum(cityIds),
  destination: z.enum(cityIds),
  weightKg: z.number().min(1, "Enter parcel weight in kg"),
});

type ShipmentValues = z.infer<typeof shipmentSchema>;

const cityOptions = cityIds.map((id) => ({
  value: id,
  label: `${cities[id].name}, ${cities[id].country}`,
}));

/** Delivery route tracker combining MapLibre arcs with milestone controls. */
export function Logistics() {
  const { shipments, setStage, addShipment } = useLogistics();
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [selectedId, setSelectedId] = useState<string>(shipments[0]?.id ?? "");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const visible =
    filter === "all"
      ? shipments
      : shipments.filter((item) => item.status === filter);
  const selected =
    visible.find((item) => item.id === selectedId) ?? visible[0];

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ShipmentValues>({
    resolver: zodResolver(shipmentSchema),
    defaultValues: {
      recipient: "",
      carrier: "Nordic Freight",
      origin: "copenhagen",
      destination: "amsterdam",
      weightKg: 24,
    },
  });

  const submit = handleSubmit((values) => {
    const id = `sh-${crypto.randomUUID()}`;
    addShipment({
      id,
      code: `DEL-${910 + shipments.length}`,
      recipient: values.recipient,
      carrier: values.carrier,
      origin: values.origin as CityId,
      destination: values.destination as CityId,
      eta: "Dec 17, 15:00",
      stage: 0,
      status: "in-transit",
      weightKg: values.weightKg,
    });
    setSelectedId(id);
    setDrawerOpen(false);
    reset();
    toast(`Scheduled delivery to ${cities[values.destination].name}`);
  });

  return (
    <Sheet>
      <SheetBar
        title="Active routes"
        meta={`${shipments.length} deliveries tracked`}
      >
        <Segmented
          label="Filter deliveries"
          value={filter}
          onValueChange={setFilter}
          options={statusFilters}
        />
        <Button variant="primary" onClick={() => setDrawerOpen(true)}>
          <PlusIcon size={15} aria-hidden />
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
          <PickList
            label="Deliveries"
            items={visible}
            selectedId={selected?.id}
            onSelect={setSelectedId}
            renderItem={(item) => (
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-ink">{item.recipient}</span>
                  <span className="font-mono text-xs text-ink-subtle">
                    {item.code}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-ink-subtle">
                    {cities[item.origin].name} &rarr; {cities[item.destination].name}
                  </span>
                  <Status tone={statusTone[item.status]}>
                    {statusLabel[item.status]}
                  </Status>
                </div>
              </div>
            )}
          />
        </ScrollArea>
      </div>
      {selected && (
        <SheetSection className="space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-ink-subtle">
                {selected.code} · {selected.carrier} · {selected.weightKg} kg
              </p>
              <h2 className="mt-1 text-lg">
                {selected.recipient} ({cities[selected.origin].name} to{" "}
                {cities[selected.destination].name})
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-ink-subtle">ETA: {selected.eta}</span>
              {selected.stage < deliveryStages.length - 1 && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setStage(selected.id, selected.stage + 1);
                    toast(`Advanced ${selected.code} to next milestone`);
                  }}
                >
                  Advance stage
                </Button>
              )}
            </div>
          </div>
          <Progress
            label="Route completion"
            value={Math.round(((selected.stage + 1) / deliveryStages.length) * 100)}
            tone={selected.status === "delivered" ? "success" : "accent"}
          />
          <Stepper
            steps={deliveryStages}
            current={selected.stage}
            onStepClick={(stage) => setStage(selected.id, stage)}
          />
        </SheetSection>
      )}
      <Drawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title="Schedule delivery"
      >
        <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6">
          <Field label="Recipient" required error={errors.recipient?.message}>
            <Input {...register("recipient")} placeholder="Nordic Print House" />
          </Field>
          <Field label="Carrier" required error={errors.carrier?.message}>
            <Input {...register("carrier")} placeholder="Nordic Freight" />
          </Field>
          <FormSelect
            control={control}
            name="origin"
            label="Origin city"
            required
            options={cityOptions}
          />
          <FormSelect
            control={control}
            name="destination"
            label="Destination city"
            required
            options={cityOptions}
          />
          <FormNumberField
            control={control}
            name="weightKg"
            label="Weight (kg)"
            min={1}
            steppers
            required
          />
          <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDrawerOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create delivery
            </Button>
          </div>
        </form>
      </Drawer>
    </Sheet>
  );
}
