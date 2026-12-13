import type { ReactNode } from "react";
import type { AppManifest } from "@/shared/lib/app-manifest";
import { BrandMark } from "../brand";
import { CommandMenu } from "../command-menu";
import { MobileNav } from "../mobile-nav";
import { Notifications } from "../notifications";
import { PageTitle } from "../page-title";
import { SchemeToggle } from "../scheme-toggle";

interface PageProps {
  app: AppManifest;
  children: ReactNode;
}

/** Floating navbar and body shared by every app page. */
export function Page({ app, children }: PageProps) {
  const { icon: Icon, title, description } = app;

  return (
    <>
      <PageTitle title={title} />
      <header className="panel glass sticky top-inset z-30 flex h-16 items-center gap-2 px-3 lg:h-18 lg:px-4">
        <BrandMark className="lg:hidden" />
        <span className="hidden size-11 shrink-0 animate-appear items-center justify-center rounded-avatar border border-line text-ink-muted lg:flex">
          <Icon size={22} aria-hidden />
        </span>
        <div className="ms-1.5 min-w-0 flex-1 animate-appear">
          <h1 className="truncate text-lg leading-6">{title}</h1>
          <p className="truncate text-sm text-ink-subtle max-sm:hidden">
            {description}
          </p>
        </div>
        <CommandMenu />
        <Notifications />
        <SchemeToggle className="max-lg:hidden" />
        <MobileNav />
      </header>
      <main id="content" className="min-w-0 flex-1 animate-page">
        {children}
      </main>
    </>
  );
}
