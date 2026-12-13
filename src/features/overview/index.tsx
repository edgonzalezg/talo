"use client";

import { useState } from "react";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Agenda } from "./components/agenda";
import { AttentionList } from "./components/attention-list";
import { MetricLedger } from "./components/metric-ledger";
import { RevenueTrend } from "./components/revenue-trend";
import {
  getBrief,
  getRevenueByWeek,
  type OverviewArea,
  overviewAreas,
} from "./data";

/** Daily brief: what needs attention, the month in figures and the agenda. */
export function Overview() {
  const tenantId = useTenant().id;
  const [area, setArea] = useState<OverviewArea>("executive");
  const brief = getBrief(tenantId, area);
  const { attention, metrics, agenda } = brief;
  const count = attention.length;

  return (
    <Sheet>
      <SheetBar
        title="Monday, December 14"
        meta={`${count} ${count === 1 ? "thing needs" : "things need"} you`}
      >
        <Segmented
          label="Overview area"
          value={area}
          onValueChange={setArea}
          options={overviewAreas}
        />
      </SheetBar>
      <AttentionList items={attention} />
      <div className="grid border-t border-line xl:grid-cols-[1fr_22rem]">
        <div className="min-w-0 border-line xl:border-e">
          <MetricLedger metrics={metrics} />
          <SheetSection
            title={`${metrics[0].label} by week`}
            className="border-t border-line"
          >
            <RevenueTrend label={metrics[0].label} data={getRevenueByWeek(brief)} />
          </SheetSection>
        </div>
        <SheetSection
          title="Rest of today"
          className="max-xl:border-t max-xl:border-line"
        >
          <Agenda items={agenda} />
        </SheetSection>
      </div>
    </Sheet>
  );
}
