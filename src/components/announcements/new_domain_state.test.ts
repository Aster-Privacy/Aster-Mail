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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  is_announcement_inbox,
  is_new_domain_check_pending,
  mark_new_domain_seen,
  should_announce_new_domain,
  type NewDomainStatus,
} from "./new_domain_state";

function status_for(
  user_id: string,
  predates_new_domain?: boolean,
): NewDomainStatus {
  return {
    user_id,
    is_loaded: true,
    eligibility: {
      eligible: false,
      reason: null,
      current_address: "lena@astermail.org",
      next_change_available_at: null,
      renames_allowed: 0,
      retained_addresses: [],
      predates_new_domain,
    },
  };
}

beforeEach(() => {
  localStorage.clear();
  vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "true");
});

afterEach(() => vi.unstubAllEnvs());

describe("is_announcement_inbox", () => {
  it("only uses the inbox without a pending action", () => {
    expect(is_announcement_inbox("/", "")).toBe(true);
    expect(is_announcement_inbox("/u/2/inbox", "")).toBe(true);
    expect(is_announcement_inbox("/u/1/settings", "")).toBe(false);
    expect(is_announcement_inbox("/", "?compose=true")).toBe(false);
    expect(is_announcement_inbox("/register", "")).toBe(false);
  });
});

describe("should_announce_new_domain", () => {
  it("stays off until the domain is live", () => {
    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "");

    expect(should_announce_new_domain("u1", status_for("u1", true))).toBe(
      false,
    );
  });

  it("announces once per existing account", () => {
    expect(should_announce_new_domain("u1", status_for("u1", true))).toBe(true);

    mark_new_domain_seen("u1");

    expect(should_announce_new_domain("u1", status_for("u1", true))).toBe(
      false,
    );
    expect(should_announce_new_domain("u2", status_for("u2", true))).toBe(true);
  });

  it("never announces to a new account", () => {
    expect(should_announce_new_domain("u1", status_for("u1", false))).toBe(
      false,
    );
  });

  it("stays quiet without an answer from the server", () => {
    expect(should_announce_new_domain("u1", status_for("u1"))).toBe(false);
    expect(
      should_announce_new_domain("u1", {
        user_id: "u1",
        is_loaded: true,
        eligibility: null,
      }),
    ).toBe(false);
    expect(should_announce_new_domain(null, status_for("u1", true))).toBe(
      false,
    );
  });

  it("ignores the answer for another account", () => {
    expect(should_announce_new_domain("u2", status_for("u1", true))).toBe(
      false,
    );
  });
});

describe("is_new_domain_check_pending", () => {
  const empty: NewDomainStatus = {
    user_id: null,
    is_loaded: false,
    eligibility: null,
  };

  it("waits only until the server answers for this account", () => {
    expect(is_new_domain_check_pending("u1", empty)).toBe(true);
    expect(is_new_domain_check_pending("u1", status_for("u2", true))).toBe(
      true,
    );
    expect(is_new_domain_check_pending("u1", status_for("u1", false))).toBe(
      false,
    );
  });

  it("never waits once the announcement was seen or before launch", () => {
    mark_new_domain_seen("u1");
    expect(is_new_domain_check_pending("u1", empty)).toBe(false);

    vi.stubEnv("VITE_NEW_DOMAIN_LIVE", "");
    expect(is_new_domain_check_pending("u2", empty)).toBe(false);
  });
});
