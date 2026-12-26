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

const config = readFileSync(join(process.cwd(), "nginx.conf"), "utf8").replace(
  /\r\n/g,
  "\n",
);

const policy =
  config.match(/map \$host \$aster_csp \{\s*\n\s*default "([^"]+)"/)?.[1] ?? "";

function sources(name: string): string[] | undefined {
  const match = policy
    .split(";")
    .map((part) => part.trim().split(/\s+/))
    .find((tokens) => tokens[0] === name);

  return match?.slice(1).sort();
}

describe("web content policy", () => {
  it("lists every script source", () => {
    expect(sources("script-src")).toEqual(
      [
        "'self'",
        "'wasm-unsafe-eval'",
        "https://challenges.cloudflare.com",
        "https://js.stripe.com",
        "https://m.stripe.network",
      ].sort(),
    );
  });

  it("lists every connection source by host", () => {
    expect(sources("connect-src")).toEqual(
      [
        "'self'",
        "wss://app.astermail.org",
        "wss://mail.aster.me",
        "wss://api.astermail.org",
        "https://portal.astermail.org",
        "https://challenges.cloudflare.com",
        "https://api.stripe.com",
        "https://m.stripe.network",
        "https://relay.astermail.org",
      ].sort(),
    );
  });

  it("limits workers to bundled and generated scripts", () => {
    expect(sources("worker-src")).toEqual(["'self'", "blob:"]);
  });
});
