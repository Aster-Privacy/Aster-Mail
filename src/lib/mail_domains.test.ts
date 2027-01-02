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
  default_signup_domain,
  is_account_domain,
  limit_to_offered_domains,
  parse_signup_domain,
  primary_address_domains,
  sign_in_menu_domains,
  signup_domains,
  to_account_domain,
} from "./mail_domains";

afterEach(() => vi.unstubAllEnvs());

describe("mail domains before launch", () => {
  it("offers the current sign-up domains", () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "");

    expect(signup_domains()).toEqual(["astermail.org"]);
    expect(sign_in_menu_domains()).toEqual(["astermail.org"]);
    expect(default_signup_domain()).toBe("astermail.org");
    expect(parse_signup_domain("aster.me")).toBeNull();
    expect(primary_address_domains()).not.toContain("aster.me");
  });
});

describe("mail domains after launch", () => {
  it("defaults to aster.me and stops offering aster.cx at sign-up", () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");

    expect(signup_domains()).toEqual(["aster.me", "astermail.org"]);
    expect(sign_in_menu_domains()).toEqual(["aster.me", "astermail.org"]);
    expect(default_signup_domain()).toBe("aster.me");
    expect(parse_signup_domain("aster.cx")).toBeNull();
    expect(primary_address_domains()).toEqual([
      "aster.me",
      "astermail.org",
      "aster.cx",
    ]);
  });
});

describe("limiting the choices to the domains the server offers", () => {
  const all = ["aster.me", "astermail.org", "aster.cx"];

  it.each(["", "true"])(
    "respects a move-only response with flag %j",
    (flag) => {
      vi.stubEnv("VITE_NEW_DOMAIN_LIVE", flag);

      expect(limit_to_offered_domains(all, ["aster.me"])).toEqual(["aster.me"]);
      expect(
        limit_to_offered_domains(["astermail.org", "aster.cx"], ["aster.me"]),
      ).toEqual([]);
      expect(limit_to_offered_domains(all, ["astermail.org"])).toEqual([
        "astermail.org",
      ]);
    },
  );

  it("hides a domain the server does not offer", () => {
    expect(
      limit_to_offered_domains(all, ["aster.me", "astermail.org"]),
    ).toEqual(["aster.me", "astermail.org"]);
    expect(limit_to_offered_domains(all, ["aster.me"])).toEqual(["aster.me"]);
  });

  it.each(["", "true"])(
    "waits for the server before listing the new domain with flag %j",
    (flag) => {
      vi.stubEnv("VITE_NEW_DOMAIN_LIVE", flag);

      for (const offered of [
        undefined,
        null,
        "aster.me",
        [],
        ["example.com"],
      ]) {
        expect(
          limit_to_offered_domains([...all, "example.com"], offered),
        ).toEqual(["astermail.org", "aster.cx", "example.com"]);
      }
    },
  );

  it("never adds a domain this version does not know", () => {
    expect(
      limit_to_offered_domains(["astermail.org", "aster.cx"], all),
    ).toEqual(["astermail.org", "aster.cx"]);
  });

  it("leaves other domains alone", () => {
    expect(
      limit_to_offered_domains(
        ["astermail.org", "aster.cx", "astermail.me", "example.com"],
        ["astermail.org"],
      ),
    ).toEqual(["astermail.org", "astermail.me", "example.com"]);
  });
});

const not_account_domains = [
  "notaster.me",
  "notastermail.org",
  "aster.me.example.com",
  "mail.aster.me",
  "@aster.me",
  " aster.me",
  "aster.me.",
  "astermail.me",
  "astermail.net",
  "example.com",
  "",
  null,
  undefined,
  42,
];

describe("account domains", () => {
  it.each(["", "true"])(
    "refuses lookalikes with the flag set to %j",
    (flag) => {
      vi.stubEnv("VITE_NEW_DOMAIN_LIVE", flag);

      for (const raw of not_account_domains) {
        expect(is_account_domain(raw), String(raw)).toBe(false);
        expect(to_account_domain(raw), String(raw)).toBeNull();
      }
    },
  );

  it.each(["", "true"])(
    "accepts every Aster account domain with the flag set to %j",
    (flag) => {
      vi.stubEnv("VITE_NEW_DOMAIN_LIVE", flag);

      for (const domain of ["aster.me", "astermail.org", "aster.cx"]) {
        expect(is_account_domain(domain)).toBe(true);
        expect(to_account_domain(domain)).toBe(domain);
      }
    },
  );
});
