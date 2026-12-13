import { toast } from "sonner";
import { useCustomers } from "@/shared/customers/store";
import type { Customer } from "@/shared/customers/types";

/** Returns a function that removes a company and offers to put it back. */
export function useRemoveCompany() {
  const { remove, save } = useCustomers();

  return (customer: Customer) => {
    remove(customer.id);
    toast(`${customer.name} removed`, {
      action: { label: "Undo", onClick: () => save(customer) },
    });
  };
}
