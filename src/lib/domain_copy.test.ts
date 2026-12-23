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
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { afterEach, describe, expect, it, vi } from "vitest";

import { domain_copy_key, type DomainCopyKey } from "./domain_copy";
import { en } from "./i18n/translations/en";

const KEYS: DomainCopyKey[] = [
  "errors.sign_in_domain_unsupported",
  "errors.domain_reserved",
  "settings.plan_tip_extra_alias_domains",
  "settings.primary_address_info",
];

function english(key: string): string {
  const [namespace, name] = key.split(".");
  const table = en as unknown as Record<string, Record<string, string>>;

  return table[namespace][name];
}

afterEach(() => vi.unstubAllEnvs());

describe("domain copy", () => {
  it.each(["", "false"])("keeps the current text when the flag is %j", (flag) => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", flag);

    for (const key of KEYS) {
      expect(domain_copy_key(key)).toBe(key);
      expect(english(domain_copy_key(key))).not.toContain("aster.me");
    }
  });

  it("names aster.me once the flag is on", () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");

    for (const key of KEYS) {
      expect(domain_copy_key(key)).toBe(`${key}_new_domain`);
      expect(english(domain_copy_key(key))).toContain("aster.me");
    }
  });

  it("has both versions in every language", () => {
    const folder = join(process.cwd(), "src/lib/i18n/translations");
    const files = readdirSync(folder).filter(
      (name) => name.endsWith(".ts") && name !== "index.ts",
    );

    expect(files).toHaveLength(17);

    for (const file of files) {
      const source = readFileSync(join(folder, file), "utf8");

      for (const key of KEYS) {
        const name = key.split(".")[1];

        expect(source, `${file} ${name}`).toContain(`${name}:`);
        expect(source, `${file} ${name}`).toContain(`${name}_new_domain:`);
      }
    }
  });
});
