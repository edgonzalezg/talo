export type PricingCycle = "monthly" | "yearly";

export interface PricingTier {
  id: "starter" | "team" | "company";
  name: string;
  summary: string;
  monthlyBase: number;
  perSeat: number;
  includedSeats: number;
  storage: string;
  recommended?: boolean;
  features: readonly string[];
}

export const pricingTiers: readonly PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    summary: "Small studios getting organized across projects and invoices.",
    monthlyBase: 29,
    perSeat: 8,
    includedSeats: 3,
    storage: "20 GB",
    features: [
      "Up to 3 included seats",
      "20 GB encrypted file vault",
      "Invoices, expenses and basic reports",
      "Email support within one business day",
    ],
  },
  {
    id: "team",
    name: "Team",
    summary: "Growing operations running finance, customers and delivery together.",
    monthlyBase: 89,
    perSeat: 12,
    includedSeats: 12,
    storage: "100 GB",
    recommended: true,
    features: [
      "Up to 12 included seats",
      "100 GB encrypted file vault",
      "Signed webhooks, custom roles and approvals",
      "Priority support under 2 hours",
    ],
  },
  {
    id: "company",
    name: "Company",
    summary: "Multi-region organizations requiring dedicated audit controls.",
    monthlyBase: 240,
    perSeat: 16,
    includedSeats: 50,
    storage: "1 TB",
    features: [
      "Up to 50 included seats",
      "1 TB vault with retention policies",
      "Dedicated SLA, custom SSO and audit exports",
      "Quarterly architecture review",
    ],
  },
];

export const pricingFaq = [
  {
    value: "seat-calc",
    title: "How are extra seats billed when a team grows mid-month?",
    content:
      "Additional seats above the included allowance are prorated to the day and reconciled automatically on your next renewal statement.",
  },
  {
    value: "yearly",
    title: "What discount applies to yearly billing?",
    content:
      "Yearly plans charge ten months for a full twelve-month term, saving two months on both the base tier and extra seats.",
  },
  {
    value: "switch",
    title: "Can we switch plans without losing workspace history?",
    content:
      "Yes. Upgrading or downgrading keeps all records, invoices, notes and roles intact inside your workspace.",
  },
] as const;

/** Calculates monthly-equivalent cost for a tier, seat count and cycle. */
export function estimateTierCost(
  tier: PricingTier,
  seats: number,
  cycle: PricingCycle,
) {
  const extraSeats = Math.max(0, seats - tier.includedSeats);
  const monthly = tier.monthlyBase + extraSeats * tier.perSeat;
  return cycle === "yearly" ? Math.round((monthly * 10) / 12) : monthly;
}
