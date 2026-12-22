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
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { calendar_web_origin, mail_web_origin } from "@/lib/site_hosts";

const config = readFileSync(join(process.cwd(), "nginx.conf"), "utf8").replace(
  /\r\n/g,
  "\n",
);

function map_entries(name: string): Map<string, string> {
  const body = config.match(
    new RegExp(`map \\$host \\$${name} \\{\\n([\\s\\S]*?)\\n\\}`),
  )?.[1];

  return new Map(
    [...(body ?? "").matchAll(/^\s*"?([^"\s]+)"?\s+"([^"]*)";$/gm)].map(
      (entry) => [entry[1], entry[2]],
    ),
  );
}

describe("nginx app hosts", () => {
  it("pairs each Mail host with its own Calendar origin", () => {
    expect(map_entries("aster_calendar_origin")).toEqual(
      new Map([
        ["default", calendar_web_origin("app.astermail.org")],
        ["mail.aster.me", calendar_web_origin("mail.aster.me")],
      ]),
    );
    expect(map_entries("aster_mail_origin")).toEqual(
      new Map([
        ["default", mail_web_origin("app.astermail.org")],
        ["mail.aster.me", mail_web_origin("mail.aster.me")],
      ]),
    );
  });

  it("lets only the paired origins frame the session bridge", () => {
    const bridge = config.match(
      /location = \/session_bridge\.html \{[\s\S]*?\n {4}\}/,
    )?.[0];

    expect(bridge?.match(/frame-ancestors ([^;]+);/)?.[1]).toBe(
      "$aster_calendar_origin $aster_mail_origin",
    );
  });

  it("frames only the paired Calendar origin", () => {
    const policy = map_entries("aster_csp").get("default") ?? "";
    const sources = policy.match(/frame-src ([^;]+);/)?.[1].split(" ") ?? [];

    expect(sources).toContain("$aster_calendar_origin");
    expect(sources.join(" ")).not.toMatch(/astermail\.org|aster\.me/);
  });

  it("opens live updates on both Mail hosts", () => {
    const policy = map_entries("aster_csp").get("default") ?? "";

    for (const host of ["app.astermail.org", "mail.aster.me"]) {
      expect(policy).toContain(
        ` ${mail_web_origin(host).replace("https:", "wss:")} `,
      );
    }
    expect(policy).not.toContain("*.aster.me");
  });

  it("keeps session cookies on the host that set them", () => {
    expect(map_entries("aster_cookie_domain")).toEqual(
      new Map([
        ["default", ".astermail.org"],
        ["mail.aster.me", "mail.aster.me"],
      ]),
    );

    const top_level_proxies =
      config.match(/^ {8}proxy_pass http:\/\/\$\{BACKEND_SERVICE_HOST\}/gm) ??
      [];

    expect(top_level_proxies.length).toBeGreaterThan(0);
    expect(config.match(/^ {8}proxy_cookie_domain /gm)).toHaveLength(
      top_level_proxies.length,
    );
  });

  it("sends password changes to the host the page runs on", () => {
    expect(config).toContain("return 302 $aster_mail_origin/forgot-password;");
  });
});
