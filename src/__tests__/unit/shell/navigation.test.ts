import { describe, expect, it } from "vitest";
import { isCurrent, navigation } from "@/shell/navigation";

describe("isCurrent", () => {
  it("matches the overview only on the root path", () => {
    expect(isCurrent("/", "/")).toBe(true);
    expect(isCurrent("/", "/board")).toBe(false);
  });

  it("matches a page and its children", () => {
    expect(isCurrent("/invoices", "/invoices")).toBe(true);
    expect(isCurrent("/invoices", "/invoices/inv-204")).toBe(true);
  });

  it("does not match a path that only shares a prefix", () => {
    expect(isCurrent("/board", "/boardroom")).toBe(false);
  });
});

describe("navigation", () => {
  it("gives every app its own id and link", () => {
    const apps = navigation.flatMap((section) => section.apps);
    expect(new Set(apps.map((app) => app.id)).size).toBe(apps.length);
    expect(new Set(apps.map((app) => app.href)).size).toBe(apps.length);
  });
});
