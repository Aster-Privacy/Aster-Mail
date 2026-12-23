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
import { beforeEach, describe, expect, it, vi } from "vitest";

const { internal, is_external_route_accepted } = vi.hoisted(() => ({
  internal: new Set<string>(),
  is_external_route_accepted: vi.fn(),
}));

vi.mock("./recipient_classification", () => ({
  is_internal_recipient: (email: string) => internal.has(email),
}));

vi.mock("@/services/crypto/hosted_contact_route", () => ({
  is_external_route_accepted,
}));

import {
  create_recipient_lock_scope,
  record_field_lock_statuses,
} from "./recipient_lock_state";
import { collect_settled_pgp_recipients } from "./settled_recipient_locks";

const DAVE = "dave@example.com";

function settle(shown_locked: string[], recorded_internal = true) {
  const lock_scope = create_recipient_lock_scope();

  record_field_lock_statuses(lock_scope, "to", [
    [DAVE, { status: "encrypted", internal: recorded_internal }],
  ]);

  return collect_settled_pgp_recipients({
    lock_scope,
    recipients: [DAVE],
    shown_locked,
    pgp_override: null,
  });
}

describe("collect_settled_pgp_recipients", () => {
  beforeEach(() => {
    internal.clear();
    is_external_route_accepted.mockReset();
    is_external_route_accepted.mockResolvedValue(false);
  });

  it("lists an address that was shown locked and is now outside", async () => {
    expect(await settle([DAVE])).toEqual([DAVE]);
  });

  it("leaves out an address that is still hosted", async () => {
    internal.add(DAVE);

    expect(await settle([DAVE])).toEqual([]);
    expect(is_external_route_accepted).not.toHaveBeenCalled();
  });

  it("leaves out an address whose outside route was accepted", async () => {
    is_external_route_accepted.mockResolvedValue(true);

    expect(await settle([DAVE])).toEqual([]);
  });

  it("keeps the lock when the accepted route cannot be read", async () => {
    is_external_route_accepted.mockRejectedValue(new Error("unreadable"));

    expect(await settle([DAVE])).toEqual([DAVE]);
  });

  it("lists an outside address with its own lock once", async () => {
    expect(await settle([DAVE], false)).toEqual([DAVE]);
    expect(is_external_route_accepted).not.toHaveBeenCalled();
  });
});
