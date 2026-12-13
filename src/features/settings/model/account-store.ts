import { create } from "zustand";
import { currentPerson } from "@/shared/lib/people";

export interface Profile {
  title: string;
  phone: string;
  zone: string;
  about: string;
}

/** Device where the person is signed in. */
export interface Session {
  id: string;
  device: string;
  place: string;
  /** Local ISO date and time of the last visit. */
  lastSeen: string;
  current?: boolean;
}

export const topics = [
  { id: "mentions", label: "Someone mentions you" },
  { id: "assigned", label: "A card is assigned to you" },
  { id: "late", label: "An invoice is late" },
  { id: "events", label: "An event starts in 10 minutes" },
  { id: "digest", label: "Summary of the week" },
] as const;

export const channels = [
  { id: "app", label: "In the app" },
  { id: "email", label: "Email" },
  { id: "phone", label: "Phone" },
] as const;

/** One notice on one channel, such as `late:email`. */
export type NoticeKey =
  `${(typeof topics)[number]["id"]}:${(typeof channels)[number]["id"]}`;

interface AccountState {
  profile: Profile;
  sessions: readonly Session[];
  secondStep: boolean;
  notices: readonly NoticeKey[];
  saveProfile: (profile: Profile) => void;
  endSession: (id: string) => void;
  endOtherSessions: () => void;
  setSecondStep: (on: boolean) => void;
  toggleNotice: (key: NoticeKey) => void;
}

/** Settings of the signed-in person, the same in every workspace. */
export const useAccount = create<AccountState>((set) => ({
  profile: {
    title: currentPerson.title,
    phone: "+44 20 5550 0112",
    zone: "Europe/London",
    about: "Keeps the lights on. Ask me about contracts, budgets and the plan for the quarter.",
  },
  sessions: [
    { id: "s1", device: "Chrome on Windows", place: "London, United Kingdom", lastSeen: "2026-12-14T10:20:00", current: true },
    { id: "s2", device: "Safari on iPhone", place: "London, United Kingdom", lastSeen: "2026-12-14T07:52:00" },
    { id: "s3", device: "Firefox on macOS", place: "Edinburgh, United Kingdom", lastSeen: "2026-12-02T16:05:00" },
  ],
  secondStep: true,
  notices: ["mentions:app", "mentions:email", "assigned:app", "late:app", "late:email", "events:app", "events:phone", "digest:email"],
  saveProfile: (profile) => set({ profile }),
  endSession: (id) =>
    set(({ sessions }) => ({
      sessions: sessions.filter((session) => session.id !== id),
    })),
  endOtherSessions: () =>
    set(({ sessions }) => ({
      sessions: sessions.filter(({ current }) => current),
    })),
  setSecondStep: (secondStep) => set({ secondStep }),
  toggleNotice: (key) =>
    set(({ notices }) => ({
      notices: notices.includes(key)
        ? notices.filter((notice) => notice !== key)
        : [...notices, key],
    })),
}));
