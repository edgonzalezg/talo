"use client";

import { Checkbox } from "@/shared/ui/checkbox";
import { ScrollArea } from "@/shared/ui/scroll-area";
import {
  channels,
  type NoticeKey,
  topics,
  useAccount,
} from "../model/account-store";
import { SettingsRow } from "./settings-row";

/** Grid of what to hear about and where. */
export function NoticeSettings() {
  const { notices, toggleNotice } = useAccount();

  return (
    <SettingsRow
      title="What reaches you"
      description="Changes apply at once. Messages about the security of your account always arrive by email."
    >
      <ScrollArea>
        <table className="w-full text-sm">
          <caption className="sr-only">Notices by channel</caption>
          <thead>
            <tr className="border-b border-line text-xs text-ink-subtle">
              <th scope="col" className="h-10 pe-4 text-start font-medium">
                When
              </th>
              {channels.map(({ id, label }) => (
                <th
                  key={id}
                  scope="col"
                  className="w-14 px-1 font-medium sm:w-24"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {topics.map((topic) => (
              <tr
                key={topic.id}
                className="border-b border-line-faint last:border-b-0"
              >
                <th scope="row" className="h-12 py-2 pe-4 text-start font-normal">
                  {topic.label}
                </th>
                {channels.map((channel) => {
                  const key: NoticeKey = `${topic.id}:${channel.id}`;
                  return (
                    <td key={key} className="px-2 text-center">
                      <Checkbox
                        aria-label={`${topic.label}: ${channel.label}`}
                        checked={notices.includes(key)}
                        onCheckedChange={() => toggleNotice(key)}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollArea>
    </SettingsRow>
  );
}
