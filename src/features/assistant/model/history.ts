import { differenceInCalendarDays, parseISO } from "date-fns";
import { sampleNow } from "@/shared/lib/clock";
import type { Thread } from "./store";

const periods = [
  { title: "Today", maxDays: 0 },
  { title: "Yesterday", maxDays: 1 },
  { title: "Last 7 days", maxDays: 7 },
  { title: "Older", maxDays: Number.POSITIVE_INFINITY },
] as const;

/** Groups the threads by age and leaves out the ones that do not match. */
export function groupThreads(threads: readonly Thread[], search: string) {
  const query = search.trim().toLowerCase();
  const matches = threads.filter(
    ({ title }) => !query || title?.toLowerCase().includes(query),
  );
  return periods
    .map(({ title, maxDays }, index) => {
      const minDays = index === 0 ? Number.NEGATIVE_INFINITY : periods[index - 1].maxDays;
      return {
        title,
        threads: matches.filter(({ startedAt }) => {
          const days = differenceInCalendarDays(sampleNow(), parseISO(startedAt));
          return days > minDays && days <= maxDays;
        }),
      };
    })
    .filter((group) => group.threads.length > 0);
}
