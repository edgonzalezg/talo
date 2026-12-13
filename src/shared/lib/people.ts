import type { TenantId } from "@/shared/tenancy/tenants";

/** Person in a sample workspace, referenced by id across features. */
export interface Person {
  id: string;
  name: string;
  email: string;
  title: string;
}

/** Person signed in to the sample; belongs to every workspace. */
export const currentPerson: Person = {
  id: "maren",
  name: "Maren Holt",
  email: "maren@northfold.example",
  title: "Head of Operations",
};

const peopleByTenant: Record<TenantId, readonly Person[]> = {
  northfold: [
    currentPerson,
    { id: "idris", name: "Idris Okafor", email: "idris@northfold.example", title: "Engineering Lead" },
    { id: "paloma", name: "Paloma Reyes", email: "paloma@northfold.example", title: "Product Designer" },
    { id: "teodor", name: "Teodor Lindqvist", email: "teodor@northfold.example", title: "Backend Engineer" },
    { id: "aiko", name: "Aiko Tanabe", email: "aiko@northfold.example", title: "Data Analyst" },
    { id: "rafael", name: "Rafael Duarte", email: "rafael@northfold.example", title: "Account Manager" },
    { id: "nadia", name: "Nadia Karim", email: "nadia@northfold.example", title: "Finance Lead" },
    { id: "owen", name: "Owen Fairley", email: "owen@northfold.example", title: "Support Engineer" },
  ],
  "harbour-pine": [
    currentPerson,
    { id: "greta", name: "Greta Vance", email: "greta@harbourpine.example", title: "Managing Director" },
    { id: "tomas", name: "Tomas Brandt", email: "tomas@harbourpine.example", title: "Workshop Manager" },
    { id: "lucia", name: "Lucia Ferrant", email: "lucia@harbourpine.example", title: "Showroom Lead" },
    { id: "emeka", name: "Emeka Obi", email: "emeka@harbourpine.example", title: "Logistics Coordinator" },
  ],
  lumen: [
    currentPerson,
    { id: "soren", name: "Soren Vik", email: "soren@lumen.example", title: "Founder" },
    { id: "hana", name: "Hana Morel", email: "hana@lumen.example", title: "Photographer" },
  ],
};

const byId = new Map(
  Object.values(peopleByTenant)
    .flat()
    .map((person) => [person.id, person]),
);

/** Returns the people of one workspace. */
export function getPeople(tenantId: TenantId) {
  return peopleByTenant[tenantId];
}

/** Looks up a person, with a readable fallback for unknown ids. */
export function getPerson(id: string): Person {
  return byId.get(id) ?? { id, name: "Former member", email: "", title: "" };
}
