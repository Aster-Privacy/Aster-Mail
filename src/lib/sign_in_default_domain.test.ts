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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const platform = vi.hoisted(() => ({ value: null as string | null }));

vi.mock("@/services/api/client/helpers", () => ({
  declared_native_platform: () => platform.value,
}));

import { default_sign_in_domain } from "./sign_in_default_domain";

describe("default_sign_in_domain", () => {
  beforeEach(() => {
    platform.value = null;
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("starts the web sign-in on the new domain once it is live", () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");

    expect(default_sign_in_domain()).toBe("aster.me");
  });

  it("keeps the old domain before the new domain is live", () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "");

    expect(default_sign_in_domain()).toBe("astermail.org");
  });

  it.each(["desktop", "android", "ios"])(
    "keeps the old domain in the %s app, which tries one domain",
    (name) => {
      vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
      platform.value = name;

      expect(default_sign_in_domain()).toBe("astermail.org");
    },
  );

  it.each([
    "src/pages/use_sign_in_page.ts",
    "src/pages/mobile/use_mobile_sign_in.ts",
  ])("%s starts its domain picker from the shared default", (path) => {
    const source = readFileSync(path, "utf8");

    expect(source).toContain(
      "parse_prefill_identity().domain ?? default_sign_in_domain()",
    );
  });
});
