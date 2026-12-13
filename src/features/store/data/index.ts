import type { TenantId } from "@/shared/tenancy/tenants";
import type { StoreBuyer, StoreOrder, StoreProduct } from "../model/types";

export const initialBuyers: Record<TenantId, readonly StoreBuyer[]> = {
  northfold: [
    { id: "b-1", name: "Ingrid Solberg", company: "Fjordline Logistics", email: "ingrid@fjordline.example", city: "Bergen", orders: 6, spent: 4820 },
    { id: "b-2", name: "Tomasz Nowak", company: "Baltic Coldchain", email: "tomasz@baltic.example", city: "Gdansk", orders: 4, spent: 3190 },
    { id: "b-3", name: "Claire Beaumont", company: "Atelier Rhone", email: "claire@rhone.example", city: "Lyon", orders: 3, spent: 2140 },
    { id: "b-4", name: "Henrik Lind", company: "Nordic Print House", email: "henrik@nordicprint.example", city: "Copenhagen", orders: 5, spent: 3950 },
  ],
  "harbour-pine": [
    { id: "hp-b1", name: "Astrid Holm", company: "Alder Hotels", email: "astrid@alder.example", city: "Stockholm", orders: 8, spent: 29400 },
    { id: "hp-b2", name: "Lukas Meyer", company: "Elbe Studio", email: "lukas@elbe.example", city: "Hamburg", orders: 3, spent: 11200 },
  ],
  lumen: [
    { id: "lu-b1", name: "Maja Ek", company: "Osprey Press", email: "maja@osprey.example", city: "Stockholm", orders: 4, spent: 3600 },
  ],
};

export const initialProducts: Record<TenantId, readonly StoreProduct[]> = {
  northfold: [
    { id: "pr-1", sku: "NF-KIT-01", name: "Hardware Security Key Pack", category: "Security", price: 140, stock: 48, status: "active" },
    { id: "pr-2", sku: "NF-OPS-04", name: "Workspace Onboarding Guide (Print)", category: "Print", price: 45, stock: 9, status: "low-stock" },
    { id: "pr-3", sku: "NF-PRO-09", name: "Dedicated Audit Archive Seat", category: "Add-ons", price: 290, stock: 120, status: "active" },
    { id: "pr-4", sku: "NF-API-12", name: "High-Throughput Webhook Relay", category: "Add-ons", price: 420, stock: 64, status: "active" },
    { id: "pr-5", sku: "NF-LAB-02", name: "Custom Domain SSL Bundle", category: "Security", price: 180, stock: 0, status: "draft" },
  ],
  "harbour-pine": [
    { id: "hp-pr1", sku: "HP-CHR-01", name: "Bergen Dining Chair (Oak)", category: "Seating", price: 480, stock: 26, status: "active" },
    { id: "hp-pr2", sku: "HP-TBL-04", name: "Showroom Worktable 240 cm", category: "Tables", price: 1850, stock: 4, status: "low-stock" },
    { id: "hp-pr3", sku: "HP-FIN-02", name: "Matte Timber Oil Refill", category: "Care", price: 38, stock: 90, status: "active" },
  ],
  lumen: [
    { id: "lu-pr1", sku: "LU-PRT-01", name: "Archival Pigment Print A2", category: "Prints", price: 220, stock: 30, status: "active" },
    { id: "lu-pr2", sku: "LU-BK-02", name: "Winter Monograph Edition", category: "Books", price: 68, stock: 7, status: "low-stock" },
  ],
};

export const initialOrders: Record<TenantId, readonly StoreOrder[]> = {
  northfold: [
    { id: "ord-1", number: "ORD-8841", customerId: "b-1", items: 3, total: 850, date: "2026-12-14", status: "pending" },
    { id: "ord-2", number: "ORD-8840", customerId: "b-2", items: 2, total: 580, date: "2026-12-13", status: "fulfilled" },
    { id: "ord-3", number: "ORD-8839", customerId: "b-3", items: 1, total: 420, date: "2026-12-12", status: "fulfilled" },
    { id: "ord-4", number: "ORD-8838", customerId: "b-4", items: 4, total: 710, date: "2026-12-11", status: "pending" },
    { id: "ord-5", number: "ORD-8835", customerId: "b-1", items: 1, total: 140, date: "2026-12-09", status: "refunded" },
  ],
  "harbour-pine": [
    { id: "hp-o1", number: "ORD-4102", customerId: "hp-b1", items: 12, total: 5760, date: "2026-12-14", status: "pending" },
    { id: "hp-o2", number: "ORD-4099", customerId: "hp-b2", items: 2, total: 3700, date: "2026-12-12", status: "fulfilled" },
  ],
  lumen: [
    { id: "lu-o1", number: "ORD-1024", customerId: "lu-b1", items: 5, total: 1100, date: "2026-12-13", status: "fulfilled" },
  ],
};
