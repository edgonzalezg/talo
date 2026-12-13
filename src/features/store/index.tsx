"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { matchesTerm, paginate } from "@/shared/lib/list";
import { Button } from "@/shared/ui/button";
import { Pagination } from "@/shared/ui/pagination";
import { SearchField } from "@/shared/ui/search-field";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { BuyerTable } from "./components/buyer-table";
import { OrderTable } from "./components/order-table";
import { ProductDrawer } from "./components/product-drawer";
import { ProductTable } from "./components/product-table";
import { useStore } from "./model/store";

const tabs = [
  { value: "products", label: "Products" },
  { value: "orders", label: "Orders" },
  { value: "customers", label: "Customers" },
] as const;

type StoreTab = (typeof tabs)[number]["value"];

/** Products for sale, the orders they bring and who buys them. */
export function Store() {
  const { products, orders, buyers, addProduct } = useStore();
  const [tab, setTab] = useState<StoreTab>("products");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(false);

  const pending = orders.filter(({ status }) => status === "pending").length;
  const productPage = paginate(
    products.filter(({ name, sku, category }) =>
      matchesTerm(query, name, sku, category),
    ),
    page,
  );
  const orderPage = paginate(
    orders.filter(({ number, customerId }) => {
      const buyer = buyers.find(({ id }) => id === customerId);
      return matchesTerm(query, number, buyer?.name ?? "", buyer?.company ?? "");
    }),
    page,
  );
  const buyerPage = paginate(
    buyers.filter(({ name, company, city }) =>
      matchesTerm(query, name, company, city),
    ),
    page,
  );
  const shown = { products: productPage, orders: orderPage, customers: buyerPage }[tab];

  const openTab = (next: StoreTab) => {
    setTab(next);
    setPage(1);
  };

  return (
    <Sheet>
      <SheetBar
        title={`${pending} ${pending === 1 ? "order" : "orders"} to send`}
        meta={`${products.length} products`}
      >
        <SearchField
          label="Search store"
          value={query}
          onValueChange={(next) => {
            setQuery(next);
            setPage(1);
          }}
          className="w-44"
        />
        <Segmented
          label="Store section"
          value={tab}
          onValueChange={openTab}
          options={tabs}
        />
        <Button variant="primary" onClick={() => setAdding(true)}>
          <PlusIcon size={16} aria-hidden />
          New product
        </Button>
      </SheetBar>
      {tab === "products" && <ProductTable products={productPage.items} />}
      {tab === "orders" && <OrderTable orders={orderPage.items} />}
      {tab === "customers" && <BuyerTable buyers={buyerPage.items} />}
      <Pagination
        page={shown.page}
        totalPages={shown.totalPages}
        onPageChange={setPage}
      />
      <ProductDrawer
        open={adding}
        onOpenChange={setAdding}
        onSave={(product) => {
          addProduct(product);
          openTab("products");
          toast(`Added ${product.name}`);
        }}
      />
    </Sheet>
  );
}
