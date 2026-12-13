"use client";

import { CheckIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { formatMoney } from "@/shared/lib/format";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { Accordion } from "@/shared/ui/accordion";
import { Banner } from "@/shared/ui/banner";
import { Beam } from "@/shared/ui/beam";
import { Button } from "@/shared/ui/button";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Slider } from "@/shared/ui/slider";
import { Status } from "@/shared/ui/status";
import {
  estimateTierCost,
  type PricingCycle,
  pricingFaq,
  pricingTiers,
} from "./data";

const cycles: readonly { value: PricingCycle; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly, 2 months free" },
];

/** Standalone pricing comparison page with seat estimator and billing FAQ. */
export function Pricing() {
  const tenant = useTenant();
  const [cycle, setCycle] = useState<PricingCycle>("yearly");
  const [seats, setSeats] = useState(12);
  const [selectedPlan, setSelectedPlan] = useState(tenant.plan);

  return (
    <Sheet>
      <SheetBar
        title="Plans & seat calculator"
        meta={`Current workspace plan: ${tenant.plan}`}
      >
        <Segmented
          label="Billing cycle"
          value={cycle}
          onValueChange={setCycle}
          options={cycles}
        />
      </SheetBar>
      <Banner
        tone="accent"
        title="Every tier includes full multi-tenant isolation and unlimited workspaces"
        description="Adjust seat count below to preview exact monthly spend before changing plans."
      />
      <SheetSection className="border-b border-line">
        <div className="max-w-md">
          <Slider
            label="Estimated team size"
            tone="accent"
            min={1}
            max={60}
            step={1}
            value={seats}
            onValueChange={setSeats}
            valueText={`${seats} ${seats === 1 ? "seat" : "seats"}`}
          />
        </div>
      </SheetSection>
      <div className="grid divide-y divide-line border-b border-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {pricingTiers.map((tier) => {
          const price = estimateTierCost(tier, seats, cycle);
          const isCurrent = selectedPlan === tier.id;
          const cardBody = (
            <div className="flex h-full flex-col justify-between gap-6 p-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl">{tier.name}</h2>
                  {tier.recommended && (
                    <Status tone="accent" className="text-xs">
                      Recommended
                    </Status>
                  )}
                </div>
                <p className="text-sm text-ink-subtle">{tier.summary}</p>
                <div className="pt-2">
                  <p className="font-display text-3xl font-title tracking-title tabular-nums">
                    {formatMoney(price)}
                    <span className="font-sans text-sm font-normal text-ink-subtle">
                      {" "}
                      / mo
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-ink-subtle">
                    Includes {tier.includedSeats} seats · {tier.storage} storage
                  </p>
                </div>
                <ul className="space-y-2 border-t border-line-faint pt-4 text-sm text-ink-muted">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <CheckIcon
                        size={15}
                        aria-hidden
                        className="mt-0.5 shrink-0 text-accent-ink"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                variant={tier.recommended ? "primary" : "outline"}
                disabled={isCurrent}
                onClick={() => {
                  setSelectedPlan(tier.id);
                  toast(`Selected the ${tier.name} plan (${formatMoney(price)}/mo)`);
                }}
              >
                {isCurrent ? "Current selection" : `Choose ${tier.name}`}
              </Button>
            </div>
          );

          return tier.recommended ? (
            <div key={tier.id} className="p-3">
              <Beam className="h-full">
                <div className="h-full rounded-lg border border-line bg-surface">
                  {cardBody}
                </div>
              </Beam>
            </div>
          ) : (
            <div key={tier.id}>{cardBody}</div>
          );
        })}
      </div>
      <SheetSection title="Frequently asked questions" className="pb-2" />
      <Accordion
        defaultValue={[pricingFaq[0].value]}
        items={pricingFaq.map((item) => ({
          value: item.value,
          title: item.title,
          content: <p className="leading-6">{item.content}</p>,
        }))}
      />
    </Sheet>
  );
}
