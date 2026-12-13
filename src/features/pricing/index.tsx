"use client";

import { useState } from "react";
import { toast } from "sonner";
import { formatMoney } from "@/shared/lib/format";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { Accordion } from "@/shared/ui/accordion";
import { Button } from "@/shared/ui/button";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Slider } from "@/shared/ui/slider";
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

/** What each plan costs for a team of a given size. */
export function Pricing() {
  const tenant = useTenant();
  const [cycle, setCycle] = useState<PricingCycle>("yearly");
  const [seats, setSeats] = useState(12);
  const [plan, setPlan] = useState(tenant.plan);

  return (
    <Sheet>
      <SheetBar title="Compare plans">
        <Segmented
          label="Billing cycle"
          value={cycle}
          onValueChange={setCycle}
          options={cycles}
        />
      </SheetBar>
      <SheetSection className="border-b border-line">
        <div className="max-w-sm">
          <Slider
            label="People in your team"
            tone="accent"
            min={1}
            max={60}
            step={1}
            value={seats}
            onValueChange={setSeats}
            valueText={`${seats}`}
          />
        </div>
      </SheetSection>
      <div className="grid divide-y divide-line border-b border-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {pricingTiers.map((tier) => (
          <SheetSection key={tier.id} className="flex flex-col gap-5 text-sm">
            <div>
              <h2 className="text-lg">{tier.name}</h2>
              <p className="mt-1 text-ink-subtle">{tier.summary}</p>
            </div>
            <p>
              <span className="font-display text-3xl font-title tracking-title tabular-nums">
                {formatMoney(estimateTierCost(tier, seats, cycle), { whole: true })}
              </span>{" "}
              <span className="text-ink-subtle">a month</span>
            </p>
            <ul className="space-y-1.5 text-ink-muted">
              {tier.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <div className="mt-auto flex h-control items-center">
              {plan === tier.id ? (
                <span className="text-ink-subtle">Your plan</span>
              ) : (
                <Button
                  onClick={() => {
                    setPlan(tier.id);
                    toast(`You are on the ${tier.name} plan`, {
                      action: { label: "Undo", onClick: () => setPlan(plan) },
                    });
                  }}
                >
                  Switch to {tier.name}
                </Button>
              )}
            </div>
          </SheetSection>
        ))}
      </div>
      <h2 className="px-5 pt-5 pb-3 text-lg">Questions</h2>
      <Accordion
        items={pricingFaq.map(({ value, title, content }) => ({
          value,
          title,
          content: <p className="max-w-prose leading-6">{content}</p>,
        }))}
      />
    </Sheet>
  );
}
