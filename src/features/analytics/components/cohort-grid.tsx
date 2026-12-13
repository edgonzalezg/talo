import { formatPercent } from "@/shared/lib/format";
import { ScrollArea } from "@/shared/ui/scroll-area";
import type { Cohort } from "../data";

const MONTHS = [1, 2, 3, 4, 5, 6];
const LOW = 0.7;
const HIGH = 0.95;

/** Maps a retention share to a tint of the first chart color. */
function tint(share: number) {
  const position = Math.min(1, Math.max(0, (share - LOW) / (HIGH - LOW)));
  const strength = Math.round(6 + position * 30);
  return `color-mix(in oklab, var(--ds-color-chart-1) ${strength}%, var(--ds-color-surface))`;
}

/** Share of each signup month that is still a customer, month by month. */
export function CohortGrid({ cohorts }: { cohorts: readonly Cohort[] }) {
  return (
    <ScrollArea
      role="region"
      aria-label="Retention by signup month"
      tabIndex={0}
    >
      <table className="w-full min-w-108 border-separate border-spacing-0.5 text-sm">
        <caption className="sr-only">
          Share of customers still active, by signup month
        </caption>
        <thead>
          <tr className="text-xs text-ink-subtle [&>th]:h-8 [&>th]:font-medium">
            <th scope="col" className="text-start">
              Joined
            </th>
            <th scope="col" className="pe-4 text-end">
              Customers
            </th>
            {MONTHS.map((month) => (
              <th key={month} scope="col">
                {month} mo
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="stagger">
          {cohorts.map((cohort) => (
            <tr key={cohort.month}>
              <th scope="row" className="h-9 text-start font-normal">
                {cohort.month}
              </th>
              <td className="pe-4 text-end text-ink-subtle tabular-nums">
                {cohort.customers}
              </td>
              {MONTHS.map((month) => {
                const share = cohort.retained[month - 1];
                return share === undefined ? (
                  <td key={month} />
                ) : (
                  <td
                    key={month}
                    className="text-center tabular-nums"
                    style={{ background: tint(share) }}
                  >
                    {formatPercent(share, 0)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollArea>
  );
}
