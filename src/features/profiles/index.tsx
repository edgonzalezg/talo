"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CopyIcon, PencilSimpleIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { getPeople, getPerson } from "@/shared/lib/people";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { Avatar } from "@/shared/ui/avatar";
import { Button } from "@/shared/ui/button";
import { Drawer } from "@/shared/ui/drawer";
import { Field, Input, Textarea } from "@/shared/ui/field";
import { HoverCard } from "@/shared/ui/hover-card";
import { Segmented } from "@/shared/ui/segmented";
import { Sheet, SheetBar, SheetSection } from "@/shared/ui/sheet";
import { Status } from "@/shared/ui/status";
import { useProfiles } from "./model/store";
import type { ProfileKind } from "./model/types";

const kinds: readonly { value: ProfileKind; label: string }[] = [
  { value: "person", label: "Person" },
  { value: "company", label: "Company" },
];

const editSchema = z.object({
  headline: z.string().trim().min(4, "Add a short headline"),
  location: z.string().trim().min(2, "Enter a city and country"),
  website: z.string().trim().url("Enter a valid URL"),
  bio: z.string().trim().min(10, "Write a short bio"),
});

type EditValues = z.infer<typeof editSchema>;

/** Public profile pages for both a workspace member and the company. */
export function Profiles() {
  const tenant = useTenant();
  const { people, company, updatePerson, updateCompany } = useProfiles();
  const [kind, setKind] = useState<ProfileKind>("person");
  const [selectedPersonId, setSelectedPersonId] = useState(
    people[0]?.personId ?? "maren",
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activePerson =
    people.find((item) => item.personId === selectedPersonId) ?? people[0];
  const personRecord = getPerson(activePerson.personId);
  const team = getPeople(tenant.id);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditValues>({
    resolver: zodResolver(editSchema),
    defaultValues: {
      headline: activePerson.headline,
      location: activePerson.location,
      website: activePerson.website,
      bio: activePerson.bio,
    },
  });

  useEffect(() => {
    if (!drawerOpen) return;
    if (kind === "person") {
      reset({
        headline: activePerson.headline,
        location: activePerson.location,
        website: activePerson.website,
        bio: activePerson.bio,
      });
    } else {
      reset({
        headline: company.tagline,
        location: company.location,
        website: company.website,
        bio: company.about,
      });
    }
  }, [drawerOpen, kind, activePerson, company, reset]);

  const submit = handleSubmit((values) => {
    if (kind === "person") {
      updatePerson(activePerson.personId, {
        headline: values.headline,
        location: values.location,
        website: values.website,
        bio: values.bio,
      });
    } else {
      updateCompany({
        tagline: values.headline,
        location: values.location,
        website: values.website,
        about: values.bio,
      });
    }
    setDrawerOpen(false);
    toast("Updated public profile");
  });

  const shareUrl =
    kind === "person" ? activePerson.website : company.website;

  return (
    <Sheet>
      <SheetBar
        title={kind === "person" ? personRecord.name : tenant.name}
        meta={shareUrl}
      >
        <Segmented
          label="Profile type"
          value={kind}
          onValueChange={setKind}
          options={kinds}
        />
        <Button
          variant="outline"
          onClick={() => {
            navigator.clipboard?.writeText(shareUrl).catch(() => {});
            toast("Copied public link");
          }}
        >
          <CopyIcon size={14} aria-hidden />
          Copy link
        </Button>
        <Button variant="primary" onClick={() => setDrawerOpen(true)}>
          <PencilSimpleIcon size={14} aria-hidden />
          Edit profile
        </Button>
      </SheetBar>

      {kind === "person" ? (
        <>
          {people.length > 1 && (
            <div className="flex flex-wrap items-center gap-2 border-b border-line bg-sunken px-5 py-2.5 text-sm">
              <span className="text-xs text-ink-subtle">Switch person:</span>
              {people.map((profile) => {
                const member = getPerson(profile.personId);
                const current = profile.personId === activePerson.personId;
                return (
                  <Button
                    key={profile.personId}
                    size="sm"
                    variant={current ? "outline" : "ghost"}
                    onClick={() => setSelectedPersonId(profile.personId)}
                  >
                    {member.name}
                  </Button>
                );
              })}
            </div>
          )}
          <div className="grid lg:grid-cols-[1fr_20rem]">
            <div className="min-w-0 border-line lg:border-e">
              <SheetSection className="border-b border-line">
                <div className="flex flex-wrap items-start gap-4">
                  <Avatar name={personRecord.name} size="lg" />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <Status
                      tone={
                        activePerson.availability === "available"
                          ? "success"
                          : "warning"
                      }
                      className="text-xs"
                    >
                      {activePerson.availability === "available"
                        ? "Available for inquiries"
                        : "Booked this week"}
                    </Status>
                    <h2 className="text-2xl">{personRecord.name}</h2>
                    <p className="text-sm text-ink-muted">
                      {activePerson.headline}
                    </p>
                    <p className="text-xs text-ink-subtle">
                      {activePerson.location} · {activePerson.timezone} ·{" "}
                      {personRecord.email}
                    </p>
                  </div>
                </div>
                <p className="mt-5 max-w-2xl text-sm leading-6 text-ink-muted">
                  {activePerson.bio}
                </p>
              </SheetSection>
              <SheetSection title="Recent public work">
                <ul className="divide-y divide-line-faint">
                  {activePerson.recentWork.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-3 first:pt-0 last:pb-0 text-sm"
                    >
                      <span className="font-medium text-ink">{item.title}</span>
                      <span className="text-xs text-ink-subtle tabular-nums">
                        {item.area} · {item.date}
                      </span>
                    </li>
                  ))}
                </ul>
              </SheetSection>
            </div>
            <SheetSection
              title="Snapshot"
              className="space-y-6 max-lg:border-t max-lg:border-line"
            >
              <dl className="divide-y divide-line-faint">
                {activePerson.highlights.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between py-2.5 first:pt-0"
                  >
                    <dt className="text-sm text-ink-subtle">{stat.label}</dt>
                    <dd className="font-display text-lg font-title tabular-nums">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-line pt-4">
                <p className="mb-3 text-xs font-medium text-ink-subtle">
                  Colleagues at {tenant.name}
                </p>
                <div className="flex flex-wrap gap-2">
                  {team.slice(0, 5).map((member) => (
                    <HoverCard
                      key={member.id}
                      trigger={
                        <button
                          type="button"
                          className="inline-flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5 text-xs text-ink-muted hover:bg-hover hover:text-ink"
                        >
                          <Avatar name={member.name} size="sm" />
                          <span>{member.name.split(" ")[0]}</span>
                        </button>
                      }
                    >
                      <div className="space-y-1">
                        <p className="font-medium text-ink">{member.name}</p>
                        <p className="text-xs text-ink-subtle">{member.title}</p>
                        <p className="text-xs text-ink-muted">{member.email}</p>
                      </div>
                    </HoverCard>
                  ))}
                </div>
              </div>
            </SheetSection>
          </div>
        </>
      ) : (
        <div className="grid lg:grid-cols-[1fr_20rem]">
          <div className="min-w-0 border-line lg:border-e">
            <SheetSection className="border-b border-line">
              <Status tone={company.verified ? "success" : "neutral"} className="text-xs">
                {company.verified ? "Verified organization" : "Unverified"} ·
                Founded {company.founded}
              </Status>
              <h2 className="mt-2 text-2xl">{tenant.name}</h2>
              <p className="mt-1 text-base text-ink-muted">{company.tagline}</p>
              <p className="mt-1 text-xs text-ink-subtle">
                {company.location} · {company.website}
              </p>
              <p className="mt-5 max-w-2xl text-sm leading-6 text-ink-muted">
                {company.about}
              </p>
            </SheetSection>
            <SheetSection title="Offices and studios">
              <ul className="divide-y divide-line-faint">
                {company.offices.map((office) => (
                  <li
                    key={office.city}
                    className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0 text-sm"
                  >
                    <span className="font-medium text-ink">{office.city}</span>
                    <span className="text-ink-subtle">{office.role}</span>
                  </li>
                ))}
              </ul>
            </SheetSection>
          </div>
          <SheetSection
            title="Public figures"
            className="space-y-6 max-lg:border-t max-lg:border-line"
          >
            <dl className="divide-y divide-line-faint">
              {company.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline justify-between py-2.5 first:pt-0"
                >
                  <dt className="text-sm text-ink-subtle">{stat.label}</dt>
                  <dd className="font-display text-lg font-title tabular-nums">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </SheetSection>
        </div>
      )}

      <Drawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        title={
          kind === "person" ? "Edit person profile" : "Edit company profile"
        }
      >
        <form onSubmit={submit} className="flex flex-1 flex-col gap-4 p-6">
          <Field
            label={kind === "person" ? "Headline" : "Tagline"}
            required
            error={errors.headline?.message}
          >
            <Input {...register("headline")} />
          </Field>
          <Field label="Location" required error={errors.location?.message}>
            <Input {...register("location")} />
          </Field>
          <Field label="Public URL" required error={errors.website?.message}>
            <Input {...register("website")} />
          </Field>
          <Field
            label={kind === "person" ? "Bio" : "About"}
            required
            error={errors.bio?.message}
          >
            <Textarea {...register("bio")} />
          </Field>
          <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDrawerOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save profile
            </Button>
          </div>
        </form>
      </Drawer>
    </Sheet>
  );
}
