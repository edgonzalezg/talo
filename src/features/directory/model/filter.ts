import {
  cities,
  type Contact,
  type Customer,
  type StageId,
} from "@/shared/customers/types";

export interface DirectoryFilter {
  query: string;
  stage: StageId | "all";
}

/** Contact with the company it belongs to, as one table row. */
export interface ContactRow extends Contact {
  customer: Customer;
}

/** Tells whether any of the texts contains the search. */
function matches(query: string, texts: readonly string[]) {
  return texts.join(" ").toLowerCase().includes(query.trim().toLowerCase());
}

/** Returns the companies in a stage whose name, industry or city matches. */
export function filterCustomers(
  customers: readonly Customer[],
  { query, stage }: DirectoryFilter,
) {
  return customers.filter(
    (customer) =>
      (stage === "all" || customer.stage === stage) &&
      matches(query, [
        customer.name,
        customer.industry,
        cities[customer.city].name,
      ]),
  );
}

/** Returns the people of those companies whose own details match. */
export function filterContacts(
  customers: readonly Customer[],
  { query, stage }: DirectoryFilter,
): ContactRow[] {
  return customers
    .filter((customer) => stage === "all" || customer.stage === stage)
    .flatMap((customer) =>
      customer.contacts.map((contact) => ({ ...contact, customer })),
    )
    .filter(({ name, role, email, customer }) =>
      matches(query, [name, role, email, customer.name]),
    );
}
