import type { CompanyProfile } from "../model/types";
import { FactList, ProfileLayout } from "./profile-layout";

interface CompanyPageProps {
  name: string;
  company: CompanyProfile;
}

/** Public page of the company with its offices. */
export function CompanyPage({ name, company }: CompanyPageProps) {
  return (
    <ProfileLayout
      name={name}
      headline={company.tagline}
      facts={`${company.location}, since ${company.founded}`}
      about={company.about}
      figures={company.stats}
    >
      <FactList
        title="Offices"
        items={company.offices.map(({ city, role }) => ({
          id: city,
          label: city,
          detail: role,
        }))}
      />
    </ProfileLayout>
  );
}
