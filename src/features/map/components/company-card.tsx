import { XIcon } from "@phosphor-icons/react";
import { StageStatus } from "@/shared/customers/stage-status";
import { cities, type Customer } from "@/shared/customers/types";
import { formatMoney } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { IconButton } from "@/shared/ui/icon-button";

interface CompanyCardProps {
  customer: Customer;
  onClose: () => void;
}

/** Short facts about a company, shown on the map. */
export function CompanyCard({ customer, onClose }: CompanyCardProps) {
  const { name, country } = cities[customer.city];
  return (
    <article aria-label={customer.name} className="grid gap-3">
      <header className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate font-medium">{customer.name}</h3>
          <p className="text-ink-subtle">
            {name}, {country}
          </p>
        </div>
        <IconButton label="Close" onClick={onClose} className="-me-2 -mt-2">
          <XIcon size={14} />
        </IconButton>
      </header>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-t border-line pt-3 [&_dd]:text-end [&_dt]:text-ink-subtle">
        <dt>Stage</dt>
        <dd className="justify-self-end">
          <StageStatus stage={customer.stage} />
        </dd>
        <dt>Per year</dt>
        <dd className="tabular-nums">{formatMoney(customer.revenue)}</dd>
        <dt>Looked after by</dt>
        <dd>{getPerson(customer.owner).name}</dd>
      </dl>
    </article>
  );
}
