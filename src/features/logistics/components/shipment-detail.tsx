"use client";

import { toast } from "sonner";
import { cities } from "@/shared/customers/types";
import { Button } from "@/shared/ui/button";
import { SheetSection } from "@/shared/ui/sheet";
import { Stepper } from "@/shared/ui/stepper";
import { deliveryStages } from "../data";
import { useLogistics } from "../model/store";
import type { Shipment } from "../model/types";

/** One delivery with the steps of its route. */
export function ShipmentDetail({ shipment }: { shipment: Shipment }) {
  const setStage = useLogistics((state) => state.setStage);
  const { id, code, recipient, carrier, weightKg, eta, stage } = shipment;
  const next = deliveryStages.at(stage + 1);

  return (
    <SheetSection className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg">{recipient}</h2>
          <p className="mt-1 text-sm text-ink-subtle">
            {code}, {cities[shipment.origin].name} to{" "}
            {cities[shipment.destination].name}. {weightKg} kg with {carrier}.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-ink-muted">
          {next && (
            <>
              Arrives {eta}
              <Button
                size="sm"
                onClick={() => {
                  setStage(id, stage + 1);
                  toast(`${code}: ${next.label}`, {
                    action: { label: "Undo", onClick: () => setStage(id, stage) },
                  });
                }}
              >
                Advance stage
              </Button>
            </>
          )}
        </div>
      </div>
      <Stepper
        steps={deliveryStages}
        current={stage}
        onStepClick={(step) => setStage(id, step)}
      />
    </SheetSection>
  );
}
