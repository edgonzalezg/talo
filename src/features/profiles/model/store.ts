import { createTenantStore } from "@/shared/tenancy/tenant-store";
import { initialCompanyProfiles, initialPersonProfiles } from "../data";
import type { CompanyProfile, PersonProfile } from "./types";

interface ProfilesState {
  people: readonly PersonProfile[];
  company: CompanyProfile;
  /** Updates a person's public headline, bio and location. */
  updatePerson: (
    personId: string,
    changes: Pick<PersonProfile, "headline" | "bio" | "location" | "website">,
  ) => void;
  /** Updates the company public tagline, location, website and about copy. */
  updateCompany: (
    changes: Pick<CompanyProfile, "tagline" | "location" | "website" | "about">,
  ) => void;
}

/** Workspace-scoped store for person and company public profiles. */
export const useProfiles = createTenantStore<ProfilesState>((tenantId) => (set) => ({
  people: initialPersonProfiles[tenantId],
  company: initialCompanyProfiles[tenantId],
  updatePerson: (personId, changes) =>
    set(({ people }) => ({
      people: people.map((profile) =>
        profile.personId === personId ? { ...profile, ...changes } : profile,
      ),
    })),
  updateCompany: (changes) =>
    set(({ company }) => ({ company: { ...company, ...changes } })),
}));
