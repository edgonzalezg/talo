"use client";

import { StageStatus } from "@/shared/customers/stage-status";
import { useCustomers } from "@/shared/customers/store";
import { cities, type Customer, stages } from "@/shared/customers/types";
import { formatMoney } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { WorkspaceLink } from "@/shared/tenancy/tenant-context";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table";
import { EmptyState } from "@/shared/ui/empty-state";
import {
  MenuItem,
  MenuLinkItem,
  MenuRadioGroup,
  MenuSeparator,
  Submenu,
} from "@/shared/ui/menu";
import { useRemoveCompany } from "../model/use-remove-company";

const columns: DataTableColumn<Customer>[] = [
  {
    accessorKey: "name",
    header: "Company",
    sortFn: "text",
    // The click reaches the row, so the button only adds keyboard access.
    cell: ({ row }) => (
      <button type="button" className="font-medium text-ink">
        {row.original.name}
      </button>
    ),
  },
  { accessorKey: "industry", header: "Industry", sortFn: "text" },
  {
    id: "city",
    accessorFn: ({ city }) => cities[city].name,
    header: "City",
    sortFn: "text",
  },
  {
    id: "owner",
    accessorFn: ({ owner }) => getPerson(owner).name,
    header: "Looked after by",
    sortFn: "text",
  },
  {
    accessorKey: "stage",
    header: "Stage",
    sortFn: "text",
    cell: ({ row }) => <StageStatus stage={row.original.stage} />,
  },
  {
    accessorKey: "revenue",
    header: "Per year",
    sortFn: "basic",
    cell: ({ row }) => formatMoney(row.original.revenue, { whole: true }),
  },
];

/** Columns the person may hide. */
export const optionalColumns = [
  { id: "industry", label: "Industry" },
  { id: "city", label: "City" },
  { id: "owner", label: "Looked after by" },
  { id: "stage", label: "Stage" },
  { id: "revenue", label: "Per year" },
] as const;

interface CompanyTableProps {
  customers: Customer[];
  hidden: readonly string[];
  onOpen: (customer: Customer) => void;
}

/** Companies with where they are, who looks after them and their worth. */
export function CompanyTable({ customers, hidden, onOpen }: CompanyTableProps) {
  const { focus, save } = useCustomers();
  const remove = useRemoveCompany();

  const renderMenu = (customer: Customer) => (
    <>
      <MenuItem onClick={() => onOpen(customer)}>Open</MenuItem>
      <MenuLinkItem
        render={
          <WorkspaceLink href="/map" onClick={() => focus(customer.id)} />
        }
      >
        Show on map
      </MenuLinkItem>
      <Submenu label="Stage">
        <MenuRadioGroup
          value={customer.stage}
          onValueChange={(stage) => save({ ...customer, stage })}
          options={stages}
        />
      </Submenu>
      <MenuSeparator />
      <MenuItem tone="danger" onClick={() => remove(customer)}>
        Remove
      </MenuItem>
    </>
  );

  return (
    <DataTable
      caption="Companies"
      columns={columns}
      data={customers}
      getRowId={({ id }) => id}
      numeric={["revenue"]}
      secondary={["industry", "city", "owner"]}
      initialSorting={[{ id: "name", desc: false }]}
      onRowClick={onOpen}
      rowMenu={renderMenu}
      hidden={hidden}
      empty={
        <EmptyState
          title="No company matches"
          description="Try another name, industry or city, or pick a different stage."
        />
      }
    />
  );
}
