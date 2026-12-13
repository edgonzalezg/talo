"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { cities, cityIds } from "@/shared/customers/types";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input } from "@/shared/ui/field";
import { FormNumberField, FormSelect } from "@/shared/ui/form-fields";
import type { Shipment } from "../model/types";

const shipmentSchema = z
  .object({
    recipient: z.string().trim().min(2, "Enter who receives it"),
    carrier: z.string().trim().min(2, "Enter who carries it"),
    origin: z.enum(cityIds),
    destination: z.enum(cityIds),
    weightKg: z.number().min(1, "Enter the weight in kg"),
  })
  .refine(({ origin, destination }) => origin !== destination, {
    path: ["destination"],
    message: "Pick a different city",
  });

type ShipmentValues = z.infer<typeof shipmentSchema>;

const cityOptions = cityIds.map((id) => ({
  value: id,
  label: `${cities[id].name}, ${cities[id].country}`,
}));

interface ShipmentDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Code the new delivery gets. */
  nextCode: string;
  onSave: (shipment: Shipment) => void;
}

/** Side form that plans a delivery between two cities. */
export function ShipmentDrawer({
  open,
  onOpenChange,
  nextCode,
  onSave,
}: ShipmentDrawerProps) {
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
    onSave({
      ...values,
      id: `sh-${crypto.randomUUID()}`,
      code: nextCode,
      eta: "Dec 17, 15:00",
      stage: 0,
      status: "in-transit",
    });
    reset();
    onOpenChange(false);
  });

  return (
    <Drawer open={open} onOpenChange={onOpenChange} title="New delivery">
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
          label="From"
          required
          options={cityOptions}
        />
        <FormSelect
          control={control}
          name="destination"
          label="To"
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
          <Button type="button" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Create delivery
          </Button>
        </div>
      </form>
    </Drawer>
  );
}
