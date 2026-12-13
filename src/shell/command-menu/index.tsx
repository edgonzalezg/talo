"use client";

import { Dialog } from "@base-ui/react/dialog";
import { type Icon, MagnifyingGlassIcon } from "@phosphor-icons/react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { useTenant } from "@/shared/tenancy/tenant-context";
import { tenants, workspacePath } from "@/shared/tenancy/tenants";
import { themes } from "@/shared/theme/generated/registry";
import { usePreferences } from "@/shared/theme/preferences";
import { Button } from "@/shared/ui/button";
import { Kbd } from "@/shared/ui/kbd";
import { ScrollArea } from "@/shared/ui/scroll-area";
import { allApps } from "../navigation";

interface CommandRowProps {
  children: string;
  icon?: Icon;
  keywords?: string[];
  hint?: string;
  onSelect: () => void;
}

/** Selectable row of the command menu. */
function CommandRow({
  children,
  icon: RowIcon,
  keywords,
  hint,
  onSelect,
}: CommandRowProps) {
  return (
    <Command.Item
      keywords={keywords}
      onSelect={onSelect}
      className="flex h-9 cursor-default items-center justify-between gap-6 rounded-sm px-3 text-sm text-ink-muted select-none data-[selected=true]:bg-hover data-[selected=true]:text-ink"
    >
      <span className="flex items-center gap-3 whitespace-nowrap">
        {RowIcon && <RowIcon size={16} aria-hidden />}
        {children}
      </span>
      {hint && <span className="truncate text-xs text-ink-subtle">{hint}</span>}
    </Command.Item>
  );
}

/** Titled group of rows. */
function CommandSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Command.Group
      heading={title}
      className="px-2 py-1.5 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-ink-subtle"
    >
      {children}
    </Command.Group>
  );
}

/** Search over pages and quick actions, opened with Ctrl K or Command K. */
export function CommandMenu() {
  const router = useRouter();
  const tenant = useTenant();
  const [open, setOpen] = useState(false);
  const { setScheme, setTheme, toggleSidebar } = usePreferences.getState();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) {
        return;
      }
      event.preventDefault();
      setOpen((current) => !current);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const run = (action: () => void) => () => {
    setOpen(false);
    action();
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        render={
          <Button
            aria-label="Search"
            className="max-sm:size-control max-sm:px-0 sm:w-56 sm:justify-between"
          />
        }
      >
        <MagnifyingGlassIcon size={16} className="sm:hidden" />
        <span className="font-normal text-ink-subtle max-sm:hidden">Search</span>
        <span className="max-sm:hidden">
          <Kbd>Ctrl K</Kbd>
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-overlay transition-opacity duration-150 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup
          aria-label="Search"
          className="fixed inset-x-4 top-[12dvh] z-50 mx-auto max-w-xl overflow-hidden rounded-lg border border-line bg-raised shadow-dialog transition-[opacity,scale,translate] duration-150 ease-out outline-none data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:-translate-y-2 data-starting-style:scale-[0.98] data-starting-style:opacity-0"
        >
          <Command label="Search pages and actions" loop>
            <Command.Input
              autoFocus
              placeholder="Go to a page or run an action"
              className="h-13 w-full border-b border-line bg-transparent px-5 text-sm outline-none"
            />
            <ScrollArea axis="y" className="max-h-[min(24rem,60dvh)]">
              <Command.List className="h-(--cmdk-list-height) overflow-hidden transition-[height] duration-150 ease-out">
                <div className="py-1">
                  <Command.Empty className="px-5 py-8 text-sm text-ink-subtle">
                    Nothing matches that. Try a page name.
                  </Command.Empty>
                  <CommandSection title="Pages">
                    {allApps.map((app) => (
                      <CommandRow
                        key={app.id}
                        icon={app.icon}
                        hint={app.description}
                        onSelect={run(() =>
                          router.push(workspacePath(tenant.id, app.href)),
                        )}
                      >
                        {app.title}
                      </CommandRow>
                    ))}
                  </CommandSection>
                  <CommandSection title="Workspaces">
                    {tenants
                      .filter(({ id }) => id !== tenant.id)
                      .map(({ id, name }) => (
                        <CommandRow
                          key={id}
                          keywords={["workspace", "switch"]}
                          onSelect={run(() => router.push(workspacePath(id, "/")))}
                        >
                          {`Open ${name}`}
                        </CommandRow>
                      ))}
                  </CommandSection>
                  <CommandSection title="Appearance">
                    <CommandRow onSelect={run(() => setScheme("light"))}>
                      Use light colors
                    </CommandRow>
                    <CommandRow onSelect={run(() => setScheme("dark"))}>
                      Use dark colors
                    </CommandRow>
                    <CommandRow onSelect={run(toggleSidebar)}>
                      Toggle sidebar
                    </CommandRow>
                    {themes.map((theme) => (
                      <CommandRow
                        key={theme.id}
                        hint={theme.description}
                        keywords={["theme", "design"]}
                        onSelect={run(() => setTheme(tenant.id, theme.id))}
                      >
                        {`Use the ${theme.name} theme`}
                      </CommandRow>
                    ))}
                  </CommandSection>
                </div>
              </Command.List>
            </ScrollArea>
          </Command>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
