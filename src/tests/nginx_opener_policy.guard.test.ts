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
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, it, expect } from "vitest";

const nginx = readFileSync(join(process.cwd(), "nginx.conf"), "utf8").replace(
  /\r\n/g,
  "\n",
);

const policies = Array.from(
  nginx.matchAll(/add_header Cross-Origin-Opener-Policy "([^"]+)" always;/g),
  (match) => match[1],
);

describe("opener policy", () => {
  it("lets app pages keep the windows they open", () => {
    expect(policies).toContain("same-origin-allow-popups");
    expect(policies).not.toContain("same-origin");
  });

  it("keeps the opener for the passkey window page only", () => {
    const start = nginx.indexOf("location = /webauthn_relay.html {");
    const end = nginx.indexOf("\n    }", start);

    expect(start).toBeGreaterThan(-1);
    expect(nginx.slice(start, end)).toContain(
      'add_header Cross-Origin-Opener-Policy "unsafe-none" always;',
    );
    expect(policies.filter((policy) => policy === "unsafe-none")).toHaveLength(
      1,
    );
  });
});
