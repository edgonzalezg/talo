"use client";

import { formatMoney } from "@/shared/lib/format";
import { Button } from "@/shared/ui/button";
import { Dialog, DialogActions } from "@/shared/ui/dialog";
import { type BillingCycle, getPlanPrice, type Plan } from "../data";

interface ConfirmPlanDialogProps {
  /** Plan to confirm; the dialog is closed while it is null. */
  plan: Plan | null;
  cycle: BillingCycle;
  onCancel: () => void;
  onConfirm: () => void;
}

/** Repeats the price before the plan changes. */
export function ConfirmPlanDialog({
  plan,
  cycle,
  onCancel,
  onConfirm,
}: ConfirmPlanDialogProps) {
  return (
    <Dialog
      open={plan !== null}
      onOpenChange={(open) => !open && onCancel()}
      title={plan ? `Switch to ${plan.name}?` : "Switch plan?"}
      description={
        plan &&
        `You will pay ${formatMoney(getPlanPrice(plan, cycle))} ${
          cycle === "monthly" ? "each month" : "each year"
        }, starting on January 6. Sample workspace: nothing is charged.`
      }
    >
      <DialogActions>
        <Button onClick={onCancel}>Keep current plan</Button>
        <Button variant="primary" onClick={onConfirm}>
          Switch plan
        </Button>
      </DialogActions>
    </Dialog>
  );
}
