export type ProfileKind = "person" | "company";

/** Public page data for a person inside a workspace. */
export interface PersonProfile {
  personId: string;
  headline: string;
  location: string;
  timezone: string;
  bio: string;
  website: string;
  availability: "available" | "busy";
  highlights: readonly { label: string; value: string }[];
  recentWork: readonly { id: string; title: string; date: string; area: string }[];
}

/** Public page data for the workspace company itself. */
export interface CompanyProfile {
  tagline: string;
  location: string;
  founded: string;
  website: string;
  about: string;
  verified: boolean;
  stats: readonly { label: string; value: string }[];
  offices: readonly { city: string; role: string }[];
}
