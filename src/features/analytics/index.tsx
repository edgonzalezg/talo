"use client";

import { useState } from "react";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { ChannelTable } from "./components/channel-table";
import { CohortGrid } from "./components/cohort-grid";
import { RevenuePanel } from "./components/revenue-panel";
import {
  getChannels,
  getCohorts,
  getRevenue,
  type PeriodId,
  periods,
} from "./data";

/** Revenue, channels and retention for one shared period. */
export function Analytics() {
  const { id: tenantId } = useTenant();
  const [period,setPeriod] = useState<PeriodId>("90d");

  return (
    <Sheet>
      <SheetBar title="Performance" meta="Up to December 14">
        <Segmented
          label="Period"
          value={period}
          onValueChange={setPeriod}
          options={periods}
        />
      </SheetBar>
      <RevenuePanel data={getRevenue(tenantId, period)} />
      <div className="grid border-t border-line xl:grid-cols-[1.15fr_1fr]">
        <section className="min-w-0 border-line xl:border-e">
          <h3 className="mt-5 mb-2 flex h-7 items-center px-5 text-sm">
            Where customers come from
          </h3>
          <ChannelTable channels={getChannels(tenantId, period)} />
        </section>
        <SheetSection
          title="How long they stay"
          className="max-xl:border-t max-xl:border-line"
        >
          <CohortGrid cohorts={getCohorts(tenantId)} />
        </SheetSection>
      </div>
    </Sheet>
  );
}
