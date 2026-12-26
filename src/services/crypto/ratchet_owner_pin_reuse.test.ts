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

const h = vi.hoisted(() => ({
  checks: [] as Array<[string, string, string | undefined]>,
  flagged: [] as string[],
  status: "first" as "first" | "ok" | "changed",
  server_owner: "SERVER-KEY",
  pin: null as
    { fingerprint: string; conflict?: boolean } | "unreadable" | null,
}));

vi.mock("../api/keys", () => ({
  get_recipient_public_key: vi.fn(async () => ({
    data: { public_key: h.server_owner },
  })),
}));

vi.mock("./ratchet_identity_pin", () => ({
  check_owner_key_pin: vi.fn(
    async (pin_id: string, owner: string, identity_key?: string) => {
      h.checks.push([pin_id, owner, identity_key]);

      return h.status;
    },
  ),
  flag_recipient_untrusted: vi.fn(async (pin_id: string) => {
    h.flagged.push(pin_id);
  }),
  lookup_identity_pin_record: vi.fn(async () => h.pin),
}));

const { commit_owner_pin_on_reuse, session_contradicts_pin } =
  await import("./ratchet_owner_pin_reuse");
const { base64_to_array, compute_hash } = await import("./key_manager_core");
const { RecipientKeyUntrustedError, RecipientPinUnreadableError } =
  await import("./ratchet_types");

const HELP = "Help@astermail.org";

beforeEach(() => {
  h.checks.length = 0;
  h.flagged.length = 0;
  h.status = "first";
  h.pin = null;
});

describe("owner pin on session reuse", () => {
  it("commits the owner key that bound an address entry", async () => {
    await commit_owner_pin_on_reuse(
      { trust: "entry", owner_pin: "first", owner_public_key: "ENTRY-OWNER" },
      "help",
      HELP,
      "identity",
    );

    expect(h.checks).toEqual([
      ["help@astermail.org", "ENTRY-OWNER", "identity"],
    ]);
  });

  it("refuses an entry bound by an owner key other than the pinned one", async () => {
    h.status = "changed";

    await expect(
      commit_owner_pin_on_reuse(
        { trust: "entry", owner_pin: "ok", owner_public_key: "ENTRY-OWNER" },
        "help",
        HELP,
        "identity",
      ),
    ).rejects.toBeInstanceOf(RecipientKeyUntrustedError);
    expect(h.flagged).toEqual(["help@astermail.org"]);
  });

  it("commits the server key for an account bundle", async () => {
    await commit_owner_pin_on_reuse(
      { trust: "account" },
      "help",
      HELP,
      "identity",
    );

    expect(h.checks).toEqual([
      ["help@astermail.org", "SERVER-KEY", "identity"],
    ]);
  });

  it("leaves the pin alone for an entry without an owner binding", async () => {
    await commit_owner_pin_on_reuse(
      { trust: "endorsed" },
      "help",
      HELP,
      "identity",
    );

    expect(h.checks).toEqual([]);
  });
});

describe("a reused session and the pinned identity", () => {
  const KEY = btoa("identity-key-one");
  const OTHER_KEY = btoa("identity-key-two");

  it("allows a contact with no pin or no session key", async () => {
    expect(await session_contradicts_pin(HELP, KEY)).toBe(false);
    h.pin = { fingerprint: "other" };
    expect(await session_contradicts_pin(HELP, null)).toBe(false);
  });

  it("compares the session key with the pin", async () => {
    h.pin = { fingerprint: await compute_hash(base64_to_array(KEY)) };

    expect(await session_contradicts_pin(HELP, KEY)).toBe(false);
    expect(await session_contradicts_pin(HELP, OTHER_KEY)).toBe(true);
  });

  it("refuses a pin that cannot be read", async () => {
    h.pin = "unreadable";

    await expect(session_contradicts_pin(HELP, KEY)).rejects.toBeInstanceOf(
      RecipientPinUnreadableError,
    );
  });

  it("does not reuse a session while the saved pins disagree", async () => {
    h.pin = {
      fingerprint: await compute_hash(base64_to_array(KEY)),
      conflict: true,
    };

    expect(await session_contradicts_pin(HELP, KEY)).toBe(true);
  });
});
