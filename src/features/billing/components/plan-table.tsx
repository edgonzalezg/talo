"use client";

import NumberFlow from "@number-flow/react";
import { cn } from "@/shared/lib/cn";
import { Button } from "@/shared/ui/button";
import { ScrollArea } from "@/shared/ui/scroll-area";
import type { PlanId } from "@/shared/tenancy/tenants";
import { type BillingCycle, getPlanPrice, type Plan } from "../data";

const features = [
  { key: "seats", label: "Seats" },
  { key: "storage", label: "Storage" },
  { key: "history", label: "History" },
  { key: "support", label: "Support" },
] as const;

interface PlanTableProps {
  plans: readonly Plan[];
  currentPlan: PlanId;
  cycle: BillingCycle;
  /** Missing when the person may not change the plan. */
  onChoose?: (plan: PlanId) => void;
}

/** Plans side by side, so the differences read across each row. */
export function PlanTable({
  plans,
  currentPlan,
  cycle,
  onChoose,
}: PlanTableProps) {
  const columnStyle = (plan: Plan) =>
    cn("px-5 text-start", plan.id === currentPlan && "bg-sunken");

  return (
    <ScrollArea role="region" aria-label="Compare plans" tabIndex={0}>
      <table className="w-full min-w-160 table-fixed border-collapse text-sm">
        <caption className="sr-only">Plans and what they include</caption>
        <thead>
          <tr className="border-b border-line align-bottom">
            <th scope="col" className="w-36 ps-5">
              <span className="sr-only">Feature</span>
            </th>
            {plans.map((plan) => (
              <th
                key={plan.id}
                scope="col"
                className={cn(columnStyle(plan), "py-4 font-normal")}
              >
                <span className="block text-ink-muted">{plan.name}</span>
                <NumberFlow
                  value={getPlanPrice(plan, cycle)}
                  format={{
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  }}
                  className="font-display text-2xl font-title tracking-title"
                />
                <span className="ms-1.5 text-xs text-ink-subtle">
                  {cycle === "monthly" ? "a month" : "a year"}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((feature) => (
            <tr key={feature.key} className="border-b border-line-faint">
              <th
                scope="row"
                className="h-11 ps-5 text-start font-normal text-ink-subtle"
              >
                {feature.label}
              </th>
              {plans.map((plan) => (
                <td key={plan.id} className={columnStyle(plan)}>
                  {plan[feature.key]}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td />
            {plans.map((plan) => (
              <td key={plan.id} className={cn(columnStyle(plan), "h-16")}>
                {plan.id === currentPlan ? (
                  <span className="text-ink-subtle">Your plan</span>
                ) : (
                  <Button
                    size="sm"
                    disabled={!onChoose}
                    onClick={() => onChoose?.(plan.id)}
                  >
                    Switch to {plan.name}
                  </Button>
                )}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </ScrollArea>
  );
}
