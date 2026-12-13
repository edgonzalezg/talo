"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input } from "@/shared/ui/field";
import { FormNumberField, FormSelect } from "@/shared/ui/form-fields";
import type { ProductStatus, StoreProduct } from "../model/types";

const productSchema = z.object({
  sku: z.string().trim().min(3, "Enter a SKU code"),
  name: z.string().trim().min(3, "Enter a product name"),
  category: z.string().trim().min(2, "Enter a category"),
  price: z.number().min(1, "Price must be at least $1"),
  stock: z.number().min(0, "Stock cannot be negative"),
  status: z.enum(["active", "low-stock", "draft"]),
});

type ProductValues = z.infer<typeof productSchema>;

const statusOptions: readonly { value: ProductStatus; label: string }[] = [
  { value: "active", label: "Active" },
  { value: "low-stock", label: "Low stock" },
  { value: "draft", label: "Draft" },
];

interface ProductDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (product: StoreProduct) => void;
}

/** Side drawer form to add a new product to the workspace store catalog. */
export function ProductDrawer({ open, onOpenChange, onSave }: ProductDrawerProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      sku: "",
      name: "",
      category: "Add-ons",
      price: 120,
      stock: 25,
      status: "active",
    },
  });

  const submit = handleSubmit((values) => {
    onSave({
      id: `pr-${crypto.randomUUID()}`,
      ...values,
    });
    reset();
    onOpenChange(false);
  });

  return (
    <Drawer open={open} onOpenChange={onOpenChange} title="New product">
      <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="SKU" required error={errors.sku?.message}>
            <Input {...register("sku")} placeholder="TL-KEY-08" />
          </Field>
          <Field label="Category" required error={errors.category?.message}>
            <Input {...register("category")} placeholder="Security" />
          </Field>
        </div>
        <Field label="Product name" required error={errors.name?.message}>
          <Input {...register("name")} placeholder="Hardware backup key" />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormNumberField
            control={control}
            name="price"
            label="Price (USD)"
            min={1}
            steppers
            required
          />
          <FormNumberField
            control={control}
            name="stock"
            label="In stock"
            min={0}
            steppers
            required
          />
        </div>
        <FormSelect
          control={control}
          name="status"
          label="Status"
          required
          options={statusOptions}
        />
        <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Add product
          </Button>
        </div>
      </form>
    </Drawer>
  );
}
