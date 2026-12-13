export const stages = [
  { value: "customer", label: "Customer" },
  { value: "trial", label: "Trial" },
  { value: "partner", label: "Partner" },
  { value: "former", label: "Former" },
] as const;

export type StageId = (typeof stages)[number]["value"];

/** Places a company can be in, with longitude and latitude. */
export const cities = {
  amsterdam: { name: "Amsterdam", country: "Netherlands", at: [4.9, 52.37] },
  bergen: { name: "Bergen", country: "Norway", at: [5.32, 60.39] },
  bristol: { name: "Bristol", country: "United Kingdom", at: [-2.59, 51.45] },
  copenhagen: { name: "Copenhagen", country: "Denmark", at: [12.57, 55.68] },
  dublin: { name: "Dublin", country: "Ireland", at: [-6.26, 53.35] },
  edinburgh: { name: "Edinburgh", country: "United Kingdom", at: [-3.19, 55.95] },
  gdansk: { name: "Gdansk", country: "Poland", at: [18.65, 54.35] },
  hamburg: { name: "Hamburg", country: "Germany", at: [9.99, 53.55] },
  lisbon: { name: "Lisbon", country: "Portugal", at: [-9.14, 38.72] },
  london: { name: "London", country: "United Kingdom", at: [-0.13, 51.51] },
  lyon: { name: "Lyon", country: "France", at: [4.84, 45.76] },
  manchester: { name: "Manchester", country: "United Kingdom", at: [-2.24, 53.48] },
  milan: { name: "Milan", country: "Italy", at: [9.19, 45.46] },
  porto: { name: "Porto", country: "Portugal", at: [-8.61, 41.15] },
  rotterdam: { name: "Rotterdam", country: "Netherlands", at: [4.48, 51.92] },
  stockholm: { name: "Stockholm", country: "Sweden", at: [18.07, 59.33] },
} as const satisfies Record<
  string,
  { name: string; country: string; at: readonly [number, number] }
>;

export type CityId = keyof typeof cities;

export const cityIds = Object.keys(cities) as [CityId, ...CityId[]];

export interface Contact {
  id: string;
  name: string;
  role: string;
  email: string;
  phone: string;
}

/** Company the workspace sells to or works with. */
export interface Customer {
  id: string;
  name: string;
  industry: string;
  stage: StageId;
  city: CityId;
  /** Id of the person who looks after it. */
  owner: string;
  /** Dollars per year. */
  revenue: number;
  /** Local ISO date of the first contact. */
  since: string;
  contacts: Contact[];
}
