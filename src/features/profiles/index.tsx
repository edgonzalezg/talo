"use client";

import { useState } from "react";
import { toast } from "sonner";
import { getPerson } from "@/shared/lib/people";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { Button } from "@/shared/ui/button";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar } from "@/shared/ui/sheet";
import { CompanyPage } from "./components/company-page";
import { PersonPage } from "./components/person-page";
import { ProfileDrawer } from "./components/profile-drawer";
import { useProfiles } from "./model/store";

const COMPANY = "company";

/** Pages that anyone can see: the company and some of its people. */
export function Profiles() {
  const tenant = useTenant();
  const { people, company, updatePerson, updateCompany } = useProfiles();
  const [openId, setOpenId] = useState(people[0]?.personId ?? COMPANY);
  const [editing, setEditing] = useState(false);

  const person = people.find(({ personId }) => personId === openId);
  const url = person?.website ?? company.website;

  return (
    <Sheet>
      <SheetBar title={url.replace("https://", "")}>
        <Segmented
          label="Profile"
          value={openId}
          onValueChange={setOpenId}
          options={[
            ...people.map(({ personId }) => ({
              value: personId,
              label: getPerson(personId).name,
            })),
            { value: COMPANY, label: tenant.name },
          ]}
        />
        <Button
          onClick={() =>
            navigator.clipboard.writeText(url).then(
              () => toast("Link copied"),
              () => toast("The browser did not allow copying"),
            )
          }
        >
          Copy link
        </Button>
        <Button variant="primary" onClick={() => setEditing(true)}>
          Edit profile
        </Button>
      </SheetBar>
      {person ? (
        <PersonPage profile={person} />
      ) : (
        <CompanyPage name={tenant.name} company={company} />
      )}
      <ProfileDrawer
        key={openId}
        open={editing}
        onOpenChange={setEditing}
        values={{
          headline: person?.headline ?? company.tagline,
          location: person?.location ?? company.location,
          website: url,
          bio: person?.bio ?? company.about,
        }}
        onSave={({ headline, bio, ...values }) => {
          if (person) {
            updatePerson(person.personId, { ...values, headline, bio });
          } else {
            updateCompany({ ...values, tagline: headline, about: bio });
          }
          toast("Profile saved");
        }}
      />
    </Sheet>
  );
}
