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

type Read =
  | { state: "found"; value: Record<string, unknown>; conflict: boolean }
  | { state: "absent" }
  | { state: "unreadable" };

const h = vi.hoisted(() => ({
  reads: new Map<string, Read>(),
  shared_slot: false,
}));

vi.mock("./contact_entries", async (import_original) => ({
  ...(await import_original<typeof import("./contact_entries")>()),
  open_contact_as: vi.fn(async (_email: string, kind: string) => ({
    contact: { id: h.shared_slot ? "shared" : kind },
    uid: null,
    storage_key: {} as CryptoKey,
  })),
}));

vi.mock("./ratchet_pin_records", async (import_original) => {
  const actual =
    await import_original<typeof import("./ratchet_pin_records")>();
  const read = (name: string): Read => h.reads.get(name) ?? { state: "absent" };

  return {
    ...actual,
    load_owner_pin: vi.fn(async (slot: { contact: { id: string } }) =>
      read(`owner:${slot.contact.id}`),
    ),
    load_identity_pin: vi.fn(async (slot: { contact: { id: string } }) =>
      read(`identity:${slot.contact.id}`),
    ),
  };
});

import { find_saved_recipient_key } from "./ratchet_identity_pin";

function found(fingerprint: string, accepted = false): Read {
  return {
    state: "found",
    value: accepted ? { fingerprint, missing_accepted_at: 1 } : { fingerprint },
    conflict: false,
  };
}

describe("find_saved_recipient_key", () => {
  beforeEach(() => {
    h.reads.clear();
    h.shared_slot = false;
  });

  it("uses a readable direct key when a hosted record cannot be read", async () => {
    h.reads.set("owner:external", found("FP_DIRECT"));
    h.reads.set("identity:hosted", { state: "unreadable" });

    expect(await find_saved_recipient_key("bob@example.org")).toEqual({
      fingerprint: "FP_DIRECT",
      accepted_missing: false,
      unreadable: false,
    });

    h.reads.set("identity:hosted", absent_identity());
    h.reads.set("owner:hosted", { state: "unreadable" });

    expect(await find_saved_recipient_key("bob@example.org")).toEqual({
      fingerprint: "FP_DIRECT",
      accepted_missing: false,
      unreadable: false,
    });
  });

  it("keeps an accepted missing direct key when a hosted record cannot be read", async () => {
    h.reads.set("owner:external", found("FP_DIRECT", true));
    h.reads.set("identity:hosted", { state: "unreadable" });

    expect(await find_saved_recipient_key("bob@example.org")).toEqual({
      fingerprint: "FP_DIRECT",
      accepted_missing: true,
      unreadable: false,
    });
  });

  it("reports the lookup unreadable when the direct key cannot be read", async () => {
    h.reads.set("owner:external", { state: "unreadable" });
    h.reads.set("identity:hosted", found("FP_HOSTED"));

    expect(await find_saved_recipient_key("bob@example.org")).toEqual({
      fingerprint: "FP_HOSTED",
      accepted_missing: false,
      unreadable: true,
    });
  });

  it("reports the lookup unreadable when only a hosted record exists and cannot be read", async () => {
    h.reads.set("identity:hosted", { state: "unreadable" });

    expect(await find_saved_recipient_key("bob@example.org")).toEqual({
      fingerprint: "",
      accepted_missing: false,
      unreadable: true,
    });
  });

  it("finds nothing when no record exists", async () => {
    expect(await find_saved_recipient_key("bob@example.org")).toBeNull();
  });
});

function absent_identity(): Read {
  return { state: "absent" };
}
