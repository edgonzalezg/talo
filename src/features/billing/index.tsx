"use client";

import { useState } from "react";
import { toast } from "sonner";
import { formatMoney } from "@/shared/lib/format";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { canManage, type PlanId } from "@/shared/tenancy/tenants";
import { Beam } from "@/shared/ui/beam";
import { Meter } from "@/shared/ui/meter";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { ChargeTable } from "./components/charge-table";
import { ConfirmPlanDialog } from "./components/confirm-plan-dialog";
import { PlanTable } from "./components/plan-table";
import {
  accounts,
  type BillingCycle,
  getPlanPrice,
  getUsage,
  type Plan,
  plans,
} from "./data";

const cycles: readonly { value: BillingCycle; label: string }[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly, 2 months free" },
];

/** Plan, usage, payment method and past charges. */
export function Billing() {
  const tenant = useTenant();
  const { card, charges } = accounts[tenant.id];
  const [planId, setPlanId] = useState<PlanId>(tenant.plan);
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const [candidate, setCandidate] = useState<Plan | null>(null);
  const plan = plans.find(({ id }) => id === planId) ?? plans[0];

  const confirmPlan = () => {
    if (!candidate) return;
    setPlanId(candidate.id);
    setCandidate(null);
    toast(`You are on the ${candidate.name} plan`);
  };

  return (
    <Sheet>
      <div className="grid lg:grid-cols-[1fr_1.4fr]">
        <SheetSection className="grid border-line lg:border-e lg:p-8">
          <Beam className="grid">
            <div className="flex flex-col justify-between gap-8 rounded-lg border border-line bg-surface p-6">
              <div>
                <p className="text-sm text-ink-subtle">Next charge, January 6</p>
                <p className="mt-1 font-display text-4xl font-title tracking-title">
                  {formatMoney(getPlanPrice(plan, cycle))}
                </p>
                <p className="mt-1 text-sm">{plan.name} plan</p>
              </div>
              <p className="text-sm text-ink-subtle">Paid with the {card}.</p>
            </div>
          </Beam>
        </SheetSection>
        <SheetSection
          title="Used this month"
          className="max-lg:border-t max-lg:border-line lg:p-8"
        >
          <div className="flex flex-col gap-6">
            {getUsage(tenant.id).map(({ id, ...item }) => (
              <Meter key={id} {...item} />
            ))}
          </div>
        </SheetSection>
      </div>
      <SheetBar title="Plans" className="border-t">
        <Segmented
          label="Billing cycle"
          value={cycle}
          onValueChange={setCycle}
          options={cycles}
        />
      </SheetBar>
      <PlanTable
        plans={plans}
        currentPlan={planId}
        cycle={cycle}
        onChoose={
          canManage(tenant.role)
            ? (id) => setCandidate(plans.find((item) => item.id === id) ?? null)
            : undefined
        }
      />
      <h2 className="border-t border-line px-5 pt-5 pb-2 text-lg">
        Past charges
      </h2>
      <ChargeTable charges={charges} />
      <ConfirmPlanDialog
        plan={candidate}
        cycle={cycle}
        onCancel={() => setCandidate(null)}
        onConfirm={confirmPlan}
      />
    </Sheet>
  );
}
