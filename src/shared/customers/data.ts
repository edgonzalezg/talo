import type { TenantId } from "@/shared/tenancy/tenants";
import type { Customer } from "./types";

export const customersByTenant: Record<TenantId, Customer[]> = {
  northfold: [
    {
      id: "osprey", name: "Osprey Dental Group", industry: "Healthcare", stage: "customer", city: "manchester", owner: "rafael", revenue: 28800, since: "2024-03-11",
      contacts: [
        { id: "osprey-1", name: "Priya Nair", role: "Practice Director", email: "priya@osprey.example", phone: "+44 161 555 0114" },
        { id: "osprey-2", name: "Tom Ashby", role: "Accounts", email: "accounts@osprey.example", phone: "+44 161 555 0121" },
      ],
    },
    {
      id: "harbour", name: "Harbour & Pine", industry: "Furniture", stage: "customer", city: "bristol", owner: "rafael", revenue: 41200, since: "2023-09-04",
      contacts: [
        { id: "harbour-1", name: "Greta Vance", role: "Managing Director", email: "greta@harbourpine.example", phone: "+44 117 555 0143" },
      ],
    },
    {
      id: "lumen", name: "Lumen Studio", industry: "Photography", stage: "trial", city: "copenhagen", owner: "paloma", revenue: 240, since: "2026-11-24",
      contacts: [
        { id: "lumen-1", name: "Soren Vik", role: "Founder", email: "soren@lumen.example", phone: "+45 32 55 01 08" },
      ],
    },
    {
      id: "brightwater", name: "Brightwater Schools", industry: "Education", stage: "customer", city: "dublin", owner: "maren", revenue: 36400, since: "2025-01-20",
      contacts: [
        { id: "brightwater-1", name: "Orla Keane", role: "Operations Manager", email: "office@brightwater.example", phone: "+353 1 555 0176" },
        { id: "brightwater-2", name: "Declan Byrne", role: "IT Coordinator", email: "declan@brightwater.example", phone: "+353 1 555 0182" },
      ],
    },
    {
      id: "fenwick", name: "Fenwick Labs", industry: "Research", stage: "customer", city: "edinburgh", owner: "rafael", revenue: 52600, since: "2023-05-16",
      contacts: [
        { id: "fenwick-1", name: "Isla Moray", role: "Head of Finance", email: "ap@fenwick.example", phone: "+44 131 555 0109" },
      ],
    },
    {
      id: "marlow", name: "Marlow & Finch", industry: "Publishing", stage: "customer", city: "london", owner: "owen", revenue: 9600, since: "2025-08-02",
      contacts: [
        { id: "marlow-1", name: "Cecily Finch", role: "Partner", email: "hello@marlowfinch.example", phone: "+44 20 5550 0167" },
      ],
    },
    {
      id: "calder", name: "Calder Freight", industry: "Logistics", stage: "customer", city: "rotterdam", owner: "nadia", revenue: 34560, since: "2024-06-18",
      contacts: [
        { id: "calder-1", name: "Joost de Wit", role: "Finance Manager", email: "payables@calder.example", phone: "+31 10 555 0152" },
      ],
    },
    {
      id: "tidewater", name: "Tidewater Print", industry: "Printing", stage: "former", city: "hamburg", owner: "owen", revenue: 0, since: "2023-02-27",
      contacts: [
        { id: "tidewater-1", name: "Annika Roth", role: "Owner", email: "accounts@tidewater.example", phone: "+49 40 555 0138" },
      ],
    },
    {
      id: "mossrye", name: "Moss & Rye Cafes", industry: "Hospitality", stage: "customer", city: "amsterdam", owner: "owen", revenue: 12400, since: "2025-04-09",
      contacts: [
        { id: "mossrye-1", name: "Femke Visser", role: "Purchasing", email: "orders@mossrye.example", phone: "+31 20 555 0119" },
      ],
    },
    {
      id: "alder", name: "Alder Hotels", industry: "Hospitality", stage: "trial", city: "lisbon", owner: "rafael", revenue: 18000, since: "2026-10-30",
      contacts: [
        { id: "alder-1", name: "Duarte Pinto", role: "Procurement Lead", email: "purchasing@alder.example", phone: "+351 21 555 0161" },
      ],
    },
    {
      id: "quillon", name: "Quillon Partners", industry: "Consulting", stage: "partner", city: "stockholm", owner: "maren", revenue: 22000, since: "2024-11-12",
      contacts: [
        { id: "quillon-1", name: "Ebba Lund", role: "Partner Manager", email: "ebba@quillon.example", phone: "+46 8 555 0147" },
      ],
    },
  ],
  "harbour-pine": [
    {
      id: "alder", name: "Alder Hotels", industry: "Hospitality", stage: "customer", city: "lisbon", owner: "greta", revenue: 186000, since: "2023-10-02",
      contacts: [
        { id: "alder-1", name: "Duarte Pinto", role: "Procurement Lead", email: "purchasing@alder.example", phone: "+351 21 555 0161" },
      ],
    },
    {
      id: "mossrye", name: "Moss & Rye Cafes", industry: "Hospitality", stage: "customer", city: "amsterdam", owner: "lucia", revenue: 64200, since: "2025-02-14",
      contacts: [
        { id: "mossrye-1", name: "Femke Visser", role: "Purchasing", email: "orders@mossrye.example", phone: "+31 20 555 0119" },
      ],
    },
    {
      id: "fenwick", name: "Fenwick Labs", industry: "Research", stage: "customer", city: "edinburgh", owner: "lucia", revenue: 38700, since: "2026-05-21",
      contacts: [
        { id: "fenwick-1", name: "Isla Moray", role: "Head of Finance", email: "ap@fenwick.example", phone: "+44 131 555 0109" },
      ],
    },
    {
      id: "baltyk", name: "Baltyk Timber", industry: "Timber", stage: "partner", city: "gdansk", owner: "tomas", revenue: 0, since: "2022-04-06",
      contacts: [
        { id: "baltyk-1", name: "Marek Zielinski", role: "Export Manager", email: "export@baltyk.example", phone: "+48 58 555 01 33" },
      ],
    },
    {
      id: "corte", name: "Corte Interiors", industry: "Interior design", stage: "trial", city: "milan", owner: "greta", revenue: 27500, since: "2026-11-09",
      contacts: [
        { id: "corte-1", name: "Livia Conti", role: "Design Director", email: "livia@corte.example", phone: "+39 02 555 0170" },
      ],
    },
  ],
  lumen: [
    {
      id: "osprey", name: "Osprey Dental Group", industry: "Healthcare", stage: "customer", city: "manchester", owner: "soren", revenue: 7400, since: "2026-09-15",
      contacts: [
        { id: "osprey-1", name: "Priya Nair", role: "Practice Director", email: "priya@osprey.example", phone: "+44 161 555 0114" },
      ],
    },
    {
      id: "harbour", name: "Harbour & Pine", industry: "Furniture", stage: "customer", city: "bristol", owner: "hana", revenue: 11800, since: "2025-06-03",
      contacts: [
        { id: "harbour-1", name: "Lucia Ferrant", role: "Showroom Lead", email: "lucia@harbourpine.example", phone: "+44 117 555 0149" },
      ],
    },
    {
      id: "fjord", name: "Fjord Outfitters", industry: "Retail", stage: "trial", city: "bergen", owner: "soren", revenue: 5200, since: "2026-12-01",
      contacts: [
        { id: "fjord-1", name: "Ingrid Solheim", role: "Brand Manager", email: "ingrid@fjord.example", phone: "+47 55 55 01 26" },
      ],
    },
  ],
};
