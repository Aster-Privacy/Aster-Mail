//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  calendar_web_origin,
  help_center_url,
  mail_web_origin,
  marketing_url,
  status_page_url,
} from "@/lib/site_hosts";
import { is_trusted_link } from "@/lib/trusted_link_domains";
import { write_support_theme_cookie } from "@/lib/support_theme_cookie";

const CURRENT_HOSTS = [
  "app.astermail.org",
  "mail.astermail.org",
  "app.aster.cx",
  "tauri.localhost",
  "localhost",
  "evilaster.me",
  "mail.aster.me.evil.example",
  "",
];

function theme_cookies_on(hostname: string): string[] {
  const written: string[] = [];

  vi.stubGlobal("window", { location: { hostname } });
  vi.stubGlobal("document", {
    set cookie(value: string) {
      written.push(value);
    },
  });
  write_support_theme_cookie("dark", "default", "#112233", "");

  return written;
}

describe("site hosts", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it.each([
    ["mail.aster.me", "https://aster.me/pricing", "https://help.aster.me"],
    [
      "app.astermail.org",
      "https://astermail.org/pricing",
      "https://help.aster.me",
    ],
  ])("resolves shared page links on %s", async (hostname, pricing, help) => {
    vi.resetModules();
    vi.stubGlobal("window", { location: { hostname } });
    const { pricing_comparison_url } = await import("@/lib/canonical_urls");
    const { HELP_CENTER_URL } =
      await import("@/pages/crypto_invoice/constants");

    expect(pricing_comparison_url()).toBe(pricing);
    expect(HELP_CENTER_URL).toBe(help);
  });

  it("keeps every current host on the current links", () => {
    for (const host of CURRENT_HOSTS) {
      expect(mail_web_origin(host), host).toBe("https://app.astermail.org");
      expect(calendar_web_origin(host), host).toBe(
        "https://calendar.astermail.org",
      );
      expect(marketing_url("/terms", host), host).toBe(
        "https://astermail.org/terms",
      );
      expect(status_page_url(), host).toBe("https://status.aster.me");
      expect(help_center_url(), host).toBe("https://help.aster.me");
    }
  });

  it("links aster.me pages to aster.me hosts", () => {
    for (const host of ["mail.aster.me", "MAIL.ASTER.ME"]) {
      expect(mail_web_origin(host), host).toBe("https://mail.aster.me");
      expect(calendar_web_origin(host), host).toBe("https://calendar.aster.me");
      expect(marketing_url("/download#mobile", host), host).toBe(
        "https://aster.me/download#mobile",
      );
      expect(status_page_url(), host).toBe("https://status.aster.me");
      expect(help_center_url(), host).toBe("https://help.aster.me");
    }
  });

  it("reads the host of the current page by default", async () => {
    vi.stubGlobal("window", { location: { hostname: "mail.aster.me" } });
    vi.resetModules();

    const { build_event_link } =
      await import("@/components/layout/desktop_calendar_days");
    const link = build_event_link({
      id: "evt-1",
      starts_at: "2026-03-04T12:00:00.000Z",
    } as Parameters<typeof build_event_link>[0]);

    expect(new URL(link).origin).toBe("https://calendar.aster.me");
    expect(help_center_url()).toBe("https://help.aster.me");
  });

  it("opens aster.me links without an outside-link prompt", () => {
    for (const url of ["https://help.aster.me", "https://aster.me/terms"]) {
      expect(is_trusted_link(url), url).toBe(true);
    }
    for (const url of [
      "https://evilaster.me",
      "https://aster.me.evil.example",
    ]) {
      expect(is_trusted_link(url), url).toBe(false);
    }
  });

  it("shares the theme inside the site that set it", () => {
    const written = theme_cookies_on("mail.aster.me");

    expect(written).toHaveLength(3);
    for (const cookie of written) {
      expect(cookie).toContain("Domain=.aster.me;");
    }
    expect(theme_cookies_on("app.astermail.org")[0]).toContain(
      "Domain=.astermail.org;",
    );
    expect(theme_cookies_on("evilaster.me")).toEqual([]);
  });
});
it("sends sign-up links to the new site once it is live", async () => {
  vi.resetModules();
  vi.doMock("@/lib/mail_domains", () => ({ is_new_domain_live: () => true }));
  const { sign_up_page_url } = await import("@/lib/site_hosts");

  expect(sign_up_page_url("/pricing")).toBe("https://aster.me/pricing");
  vi.doUnmock("@/lib/mail_domains");
});
