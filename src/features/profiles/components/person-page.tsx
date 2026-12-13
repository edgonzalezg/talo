import { formatDate } from "@/shared/lib/format";
import { getPerson } from "@/shared/lib/people";
import type { PersonProfile } from "../model/types";
import { FactList, ProfileLayout } from "./profile-layout";

/** Public page of a person with their latest work. */
export function PersonPage({ profile }: { profile: PersonProfile }) {
  const { name, email } = getPerson(profile.personId);
  return (
    <ProfileLayout
      name={name}
      headline={profile.headline}
      facts={`${profile.location}, ${email}`}
      about={profile.bio}
      figures={profile.highlights}
    >
      <FactList
        title="Recent work"
        items={profile.recentWork.map(({ id, title, area, date }) => ({
          id,
          label: title,
          detail: `${area}, ${formatDate(date, "MMM d")}`,
        }))}
      />
    </ProfileLayout>
  );
}
