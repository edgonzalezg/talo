import type { TenantId } from "@/shared/tenancy/tenants";
import type { CompanyProfile, PersonProfile } from "../model/types";

export const initialPersonProfiles: Record<TenantId, readonly PersonProfile[]> = {
  northfold: [
    {
      personId: "maren",
      headline: "Head of Operations · Platform reliability and customer delivery",
      location: "Copenhagen, Denmark",
      timezone: "CET (UTC+1)",
      bio: "Leads operations, quarterly planning and customer onboarding across Northfold workspaces. Writes about calm operational tooling and transparent pricing.",
      website: "https://northfold.example/maren",
      availability: "available",
      highlights: [
        { label: "Active accounts", value: "38" },
        { label: "Published guides", value: "14" },
        { label: "Tenure", value: "4 years" },
      ],
      recentWork: [
        { id: "rw-1", title: "Winter platform release readiness", date: "2026-12-14", area: "Operations" },
        { id: "rw-2", title: "Predictable pricing for growing teams", date: "2026-11-28", area: "Blog" },
        { id: "rw-3", title: "Q4 renewal review with Harbour & Pine", date: "2026-11-19", area: "Customers" },
      ],
    },
    {
      personId: "paloma",
      headline: "Product Designer · Design systems and spatial interfaces",
      location: "Lisbon, Portugal",
      timezone: "WET (UTC+0)",
      bio: "Maintains the Northfold token compiler, typography scale and multi-theme visual rules.",
      website: "https://northfold.example/paloma",
      availability: "available",
      highlights: [
        { label: "Themes shipped", value: "4" },
        { label: "UI primitives", value: "52" },
        { label: "Tenure", value: "3 years" },
      ],
      recentWork: [
        { id: "rw-4", title: "Designing calm single-sheet interfaces", date: "2026-12-10", area: "Blog" },
        { id: "rw-5", title: "Dark mode contrast token audit", date: "2026-12-14", area: "Design" },
      ],
    },
  ],
  "harbour-pine": [
    {
      personId: "greta",
      headline: "Managing Director · Architectural timber and trade showrooms",
      location: "Bergen, Norway",
      timezone: "CET (UTC+1)",
      bio: "Oversees Nordic showroom partnerships, trade contracts and bespoke joinery schedules.",
      website: "https://harbourpine.example/greta",
      availability: "available",
      highlights: [
        { label: "Trade partners", value: "64" },
        { label: "Showrooms", value: "3" },
        { label: "Tenure", value: "7 years" },
      ],
      recentWork: [
        { id: "hp-rw1", title: "Sourcing kiln-dried Nordic oak", date: "2026-12-08", area: "Blog" },
      ],
    },
  ],
  lumen: [
    {
      personId: "soren",
      headline: "Founder & Photographer · Architectural and editorial portraits",
      location: "Stockholm, Sweden",
      timezone: "CET (UTC+1)",
      bio: "Directs editorial commissions and long-term portrait retainers across Scandinavia.",
      website: "https://lumen.example/soren",
      availability: "busy",
      highlights: [
        { label: "Active retainers", value: "17" },
        { label: "Exhibitions", value: "9" },
        { label: "Tenure", value: "5 years" },
      ],
      recentWork: [
        { id: "lu-rw1", title: "Osprey studio portrait series", date: "2026-12-12", area: "Editorial" },
      ],
    },
  ],
};

export const initialCompanyProfiles: Record<TenantId, CompanyProfile> = {
  northfold: {
    tagline: "Calm operational software for distributed teams.",
    location: "Copenhagen, Denmark",
    founded: "2021",
    website: "https://northfold.example",
    about: "Northfold builds multi-tenant workspace tools covering planning, finance, customer directories and logistics without clutter.",
    verified: true,
    stats: [
      { label: "Paying teams", value: "1,284" },
      { label: "Countries served", value: "28" },
      { label: "Uptime (90d)", value: "99.98%" },
    ],
    offices: [
      { city: "Copenhagen", role: "Headquarters & Operations" },
      { city: "Lisbon", role: "Design & Frontend" },
      { city: "Edinburgh", role: "Infrastructure" },
    ],
  },
  "harbour-pine": {
    tagline: "Architectural oak furniture built for hospitality and studios.",
    location: "Bergen, Norway",
    founded: "2018",
    website: "https://harbourpine.example",
    about: "Harbour & Pine crafts solid timber seating and tables in small runs, shipping directly to European architects and hotels.",
    verified: true,
    stats: [
      { label: "Pieces delivered", value: "4,820" },
      { label: "Trade accounts", value: "64" },
      { label: "On-time rate", value: "97.1%" },
    ],
    offices: [
      { city: "Bergen", role: "Workshop & Mill" },
      { city: "Stockholm", role: "Nordic Showroom" },
    ],
  },
  lumen: {
    tagline: "Natural-light portrait and architectural photography studio.",
    location: "Stockholm, Sweden",
    founded: "2020",
    website: "https://lumen.example",
    about: "Lumen Studio partners with cultural institutions, publications and design practices on editorial photography.",
    verified: true,
    stats: [
      { label: "Active clients", value: "17" },
      { label: "Turnaround", value: "48 hours" },
      { label: "Archive sets", value: "142" },
    ],
    offices: [{ city: "Stockholm", role: "Daylight Studio" }],
  },
};
