"use client";

import { ColumnsIcon, PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCustomers } from "@/shared/customers/store";
import { type StageId, stages } from "@/shared/customers/types";
import { SAMPLE_NOW } from "@/shared/lib/clock";
import { currentPerson } from "@/shared/lib/people";
import { Button } from "@/shared/ui/button";
import { Dialog } from "@/shared/ui/dialog";
import { IconButton } from "@/shared/ui/icon-button";
import { Menu, MenuCheckboxItem } from "@/shared/ui/menu";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Select } from "@/shared/ui/select";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { CompanyDrawer } from "./components/company-drawer";
import { CompanyForm, type CompanyFormValues } from "./components/company-form";
import { CompanyTable, optionalColumns } from "./components/company-table";
import { ContactForm, type ContactFormValues } from "./components/contact-form";
import { ContactTable } from "./components/contact-table";
import { filterContacts, filterCustomers } from "./model/filter";

const views = [
  { value: "companies", label: "Companies" },
  { value: "contacts", label: "Contacts" },
] as const;

const stageFilters = [{ value: "all", label: "Every stage" }, ...stages] as const;

const blankCompany: CompanyFormValues = {
  name: "",
  industry: "",
  stage: "trial",
  city: "london",
  owner: currentPerson.id,
  revenue: 0,
};

/** Companies and their people, with search, details and forms. */
export function Directory() {
  const { customers, save, addContact } = useCustomers();
  const [view, setView] = useState<(typeof views)[number]["value"]>("companies");
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState<StageId | "all">("all");
  const [hidden, setHidden] = useState<readonly string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [form, setForm] = useState<"company" | "edit" | "contact" | null>(null);

  const open = customers.find(({ id }) => id === openId);
  const edited = form === "edit" ? open : undefined;
  const filter = { query, stage };
  const people = customers.reduce((sum, { contacts }) => sum + contacts.length, 0);

  const saveCompany = (values: CompanyFormValues) => {
    const id = edited?.id ?? crypto.randomUUID();
    save({
      since: SAMPLE_NOW.slice(0, 10),
      contacts: [],
      ...edited,
      ...values,
      id,
    });
    setForm(null);
    setOpenId(id);
    toast(`${values.name} saved`);
  };

  const saveContact = ({ customerId, ...contact }: ContactFormValues) => {
    addContact(customerId, { ...contact, id: crypto.randomUUID() });
    setForm(null);
    toast(`${contact.name} added`);
  };

  return (
    <Sheet>
      <SheetBar
        title={`${customers.length} companies`}
        meta={`${people} people`}
      >
        <SearchField
          label="Search the directory"
          value={query}
          onValueChange={setQuery}
          className="w-56"
        />
        <Select
          label="Filter by stage"
          options={stageFilters}
          value={stage}
          onValueChange={setStage}
          className="w-36"
        />
        <Segmented
          label="View"
          value={view}
          onValueChange={setView}
          options={views}
        />
        {view === "companies" && (
          <Menu
            trigger={
              <IconButton label="Choose columns" variant="outline">
                <ColumnsIcon size={16} />
              </IconButton>
            }
          >
            {optionalColumns.map(({ id, label }) => (
              <MenuCheckboxItem
                key={id}
                checked={!hidden.includes(id)}
                onCheckedChange={(visible) =>
                  setHidden(
                    visible
                      ? hidden.filter((item) => item !== id)
                      : [...hidden, id],
                  )
                }
              >
                {label}
              </MenuCheckboxItem>
            ))}
          </Menu>
        )}
        <Button
          variant="primary"
          onClick={() => setForm(view === "companies" ? "company" : "contact")}
        >
          <PlusIcon size={16} aria-hidden />
          {view === "companies" ? "New company" : "New contact"}
        </Button>
      </SheetBar>
      {view === "companies" ? (
        <CompanyTable
          customers={filterCustomers(customers, filter)}
          hidden={hidden}
          onOpen={({ id }) => setOpenId(id)}
        />
      ) : (
        <ContactTable
          contacts={filterContacts(customers, filter)}
          onOpen={({ customer }) => setOpenId(customer.id)}
        />
      )}
      <CompanyDrawer
        customer={open}
        onClose={() => setOpenId(null)}
        onEdit={() => setForm("edit")}
        onAddContact={() => setForm("contact")}
      />
      <Dialog
        open={form === "company" || form === "edit"}
        onOpenChange={(isOpen) => !isOpen && setForm(null)}
        title={edited ? `Edit ${edited.name}` : "New company"}
      >
        <CompanyForm
          defaultValues={edited ?? blankCompany}
          submitLabel={edited ? "Save changes" : "Add company"}
          onSubmit={saveCompany}
          onCancel={() => setForm(null)}
        />
      </Dialog>
      <Dialog
        open={form === "contact"}
        onOpenChange={(isOpen) => !isOpen && setForm(null)}
        title="New contact"
      >
        <ContactForm
          customers={customers}
          customerId={openId ?? customers[0]?.id ?? ""}
          onSubmit={saveContact}
          onCancel={() => setForm(null)}
        />
      </Dialog>
    </Sheet>
  );
}
