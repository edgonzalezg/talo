"use client";

import { CopyIcon, MapPinIcon } from "@phosphor-icons/react";
import { toast } from "sonner";
import { StageStatus } from "@/shared/customers/stage-status";
import { useCustomers } from "@/shared/customers/store";
import { cities, type Contact, type Customer } from "@/shared/customers/types";
import { formatDate, formatMoney } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import { WorkspaceLink } from "@/shared/tenancy/tenant-context";
import { Avatar } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { buttonVariants } from "@/shared/ui/button-variants";
import { Drawer } from "@/shared/ui/drawer";
import { IconButton } from "@/shared/ui/icon-button";
import { useRemoveCompany } from "../model/use-remove-company";

/** Person of the company with their email one click away. */
function ContactItem({ contact }: { contact: Contact }) {
  const copyEmail = () => {
    void navigator.clipboard.writeText(contact.email);
    toast("Email copied");
  };

  return (
    <li className="flex items-center gap-3 border-b border-line-faint py-3 text-sm last:border-b-0">
      <Avatar name={contact.name} decorative />
      <span className="min-w-0 flex-1 leading-5">
        <span className="block truncate font-medium">{contact.name}</span>
        <span className="block truncate text-ink-subtle">
          {[contact.role, contact.phone].filter(Boolean).join(", ")}
        </span>
      </span>
      <IconButton
        label={`Copy the email of ${contact.name}`}
        size="icon-sm"
        onClick={copyEmail}
      >
        <CopyIcon size={16} />
      </IconButton>
    </li>
  );
}

interface CompanyDrawerProps {
  customer: Customer | undefined;
  onClose: () => void;
  onEdit: () => void;
  onAddContact: () => void;
}

/** Details of a company beside the table, with its people. */
export function CompanyDrawer({
  customer,
  onClose,
  onEdit,
  onAddContact,
}: CompanyDrawerProps) {
  const focus = useCustomers((state) => state.focus);
  const remove = useRemoveCompany();

  const removeCompany = () => {
    if (!customer) return;
    remove(customer);
    onClose();
  };

  return (
    <Drawer
      open={Boolean(customer)}
      onOpenChange={(open) => !open && onClose()}
      title={customer?.name ?? "Company"}
    >
      {customer && (
        <div className="flex flex-1 flex-col p-6">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-b border-line pb-5 text-sm [&_dt]:text-ink-subtle">
            <dt>Stage</dt>
            <dd>
              <StageStatus stage={customer.stage} />
            </dd>
            <dt>Industry</dt>
            <dd>{customer.industry}</dd>
            <dt>City</dt>
            <dd>
              {cities[customer.city].name}, {cities[customer.city].country}
            </dd>
            <dt>Looked after by</dt>
            <dd>{getPerson(customer.owner).name}</dd>
            <dt>Per year</dt>
            <dd className="tabular-nums">
              {formatMoney(customer.revenue, { whole: true })}
            </dd>
            <dt>Since</dt>
            <dd>{formatDate(customer.since)}</dd>
          </dl>
          <div className="mt-5 flex items-center justify-between">
            <h3 className="text-sm">People</h3>
            <Button size="sm" variant="ghost" onClick={onAddContact}>
              Add contact
            </Button>
          </div>
          {customer.contacts.length > 0 ? (
            <ul className="stagger">
              {customer.contacts.map((contact) => (
                <ContactItem key={contact.id} contact={contact} />
              ))}
            </ul>
          ) : (
            <p className="py-3 text-sm text-ink-subtle">
              No one from this company is listed yet.
            </p>
          )}
          <footer className="mt-auto flex flex-wrap items-center gap-2 pt-6">
            <Button
              variant="ghost"
              onClick={removeCompany}
              className="-ms-3.5 me-auto text-danger-ink hover:text-danger-ink"
            >
              Remove
            </Button>
            <WorkspaceLink
              href="/map"
              onClick={() => focus(customer.id)}
              className={buttonVariants()}
            >
              <MapPinIcon size={16} aria-hidden />
              Show on map
            </WorkspaceLink>
            <Button variant="primary" onClick={onEdit}>
              Edit
            </Button>
          </footer>
        </div>
      )}
    </Drawer>
  );
}
