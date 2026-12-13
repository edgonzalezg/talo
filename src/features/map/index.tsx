"use client";

import { ArrowsOutSimpleIcon } from "@phosphor-icons/react";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { StageStatus } from "@/shared/customers/stage-status";
import { useCustomers } from "@/shared/customers/store";
import { cities, type StageId, stages } from "@/shared/customers/types";
import { Button } from "@/shared/ui/button";
import { EmptyState } from "@/shared/ui/empty-state";
import { PickList } from "@/shared/ui/pick-list";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { Segmented } from "@/shared/ui/segmented";
import { Select } from "@/shared/ui/select";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { homeByTenant, type MapMode, mapModes } from "./model/types";

// The map engine is large and needs the browser, so it loads on its own.
const MapCanvas = dynamic(() => import("./components/map-canvas"), {
  ssr: false,
  loading: () => <div className="h-full min-h-96 animate-pulse bg-sunken" />,
});

const stageFilters = [{ value: "all", label: "Every stage" }, ...stages] as const;

/** Companies on a map beside their list; picking one moves the map to it. */
export function CustomerMap() {
  const tenant = useTenant();
  const { customers, focusedId, focus } = useCustomers();
  const [mode, setMode] = useState<MapMode>("places");
  const [stage, setStage] = useState<StageId | "all">("all");

  // Stable between renders, because the map moves when its list changes.
  const visible = useMemo(
    () =>
      customers.filter((customer) => stage === "all" || customer.stage === stage),
    [customers, stage],
  );
  const selected = visible.find(({ id }) => id === focusedId);
  const countries = new Set(visible.map(({ city }) => cities[city].country)).size;

  return (
    <Sheet>
      <SheetBar
        title={`${visible.length} companies`}
        meta={`In ${countries} ${countries === 1 ? "country" : "countries"}`}
      >
        <Segmented
          label="What the map shows"
          value={mode}
          onValueChange={setMode}
          options={mapModes}
        />
        <Select
          label="Filter by stage"
          options={stageFilters}
          value={stage}
          onValueChange={setStage}
          className="w-36"
        />
        <Button disabled={!selected} onClick={() => focus(null)}>
          <ArrowsOutSimpleIcon size={16} aria-hidden />
          Show all
        </Button>
      </SheetBar>
      <div className="grid lg:h-[calc(100dvh-13rem)] lg:min-h-112 lg:grid-cols-[1fr_20rem]">
        <MapCanvas
          customers={visible}
          selected={selected}
          mode={mode}
          home={homeByTenant[tenant.id]}
          onSelect={focus}
        />
        <ScrollArea
          axis="y"
          className="border-line max-lg:border-t lg:border-s"
        >
          {visible.length > 0 ? (
            <PickList
              label="Companies on the map"
              items={visible}
              selectedId={selected?.id}
              onSelect={focus}
              renderItem={(customer) => (
                <span className="grid grid-cols-[1fr_auto] items-center gap-x-4">
                  <span className="truncate font-medium">{customer.name}</span>
                  <StageStatus stage={customer.stage} />
                  <span className="truncate text-ink-subtle">
                    {cities[customer.city].name}, {cities[customer.city].country}
                  </span>
                </span>
              )}
            />
          ) : (
            <EmptyState
              title="No company here"
              description="Nothing has this stage right now."
            />
          )}
        </ScrollArea>
      </div>
    </Sheet>
  );
}
