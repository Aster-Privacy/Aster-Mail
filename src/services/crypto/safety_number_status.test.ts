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

const entries = new Map<string, unknown>();
const pins = new Map<
  string,
  { fingerprint: string; conflict: boolean } | "unreadable"
>();
const state = {
  vault_key: "vault-a" as string | null,
  own_published: "AAAA" as string | null,
  held: true,
  contact_published: "CCCC" as string | null,
  internal: true,
  bound: true,
  identity_pin: { fingerprint: "checked-pin" } as
    { fingerprint: string } | "unreadable" | null,
  received: null as string | null,
  history: [] as string[],
  signature: null as
    "signed" | "unsigned" | "superseded" | "unavailable" | null,
  signature_checks: 0,
  shared_unreadable: false,
};

vi.mock("./contact_entries", () => ({
  is_shared_unreadable: (read: { shared?: boolean }) => read.shared === true,
  open_contact: vi.fn(async (email: string) => ({
    contact: { id: email, kind: "hosted" },
    uid: "u",
    storage_key: {},
  })),
  read_contact_entry: vi.fn(
    async (prefix: string, slot: { contact: { id: string } }) => {
      const value = prefix.startsWith("safety_number_verified_")
        ? entries.get(slot.contact.id)
        : undefined;

      if (state.shared_unreadable) {
        return { state: "unreadable", shared: true };
      }

      return value === undefined
        ? { state: "absent" }
        : { state: "found", value, conflict: false };
    },
  ),
  write_contact_entry: vi.fn(
    async (
      _prefix: string,
      slot: { contact: { id: string } },
      value: unknown,
    ) => {
      entries.set(slot.contact.id, value);
    },
  ),
  delete_contact_entry: vi.fn(
    async (_prefix: string, slot: { contact: { id: string } }) => {
      entries.delete(slot.contact.id);
    },
  ),
  with_contact_lock: vi.fn(
    async (_slot: unknown, task: () => Promise<unknown>) => task(),
  ),
}));

vi.mock("./ratchet_identity_pin", () => ({
  owner_key_fingerprint: vi.fn(async (armored: string) =>
    armored.toLowerCase().padEnd(40, "0"),
  ),
  lookup_identity_pin_record: vi.fn(async () => state.identity_pin),
  read_sender_history: vi.fn(async () => ({ state: "absent" })),
  lookup_owner_key_pin: vi.fn(async (email: string) => pins.get(email) ?? null),
  check_owner_key_pin: vi.fn(async (email: string, armored: string) => {
    const fingerprint = armored.toLowerCase().padEnd(40, "0");
    const existing = pins.get(email);

    if (existing === "unreadable") return "unknown";
    if (existing)
      return existing.fingerprint === fingerprint ? "ok" : "changed";
    pins.set(email, { fingerprint, conflict: false });

    return "first";
  }),
}));

vi.mock("./safety_number_binding", () => ({
  check_pinned_identity: vi.fn(async () =>
    state.bound
      ? state.received
        ? {
            bound: true,
            pin_fingerprint: null,
            received_fingerprint: state.received,
          }
        : {
            bound: true,
            pin_fingerprint:
              state.identity_pin && state.identity_pin !== "unreadable"
                ? state.identity_pin.fingerprint
                : "checked-pin",
          }
      : { bound: false },
  ),
  check_identity_signature: vi.fn(async () => {
    state.signature_checks += 1;

    return state.signature ?? (state.bound ? "signed" : "unsigned");
  }),
}));

const reopened = vi.hoisted(() => ({
  calls: [] as string[],
  compared: [] as Array<string | null>,
  fail: false,
}));

vi.mock("./first_contact_comparison", () => ({
  received_key_fingerprints: vi.fn(async () => state.history),
  reopen_first_contact_in_lock: vi.fn(
    async (address: string, _slot: unknown, compared: string | null) => {
      if (reopened.fail) throw new Error("storage");

      reopened.calls.push(address);
      reopened.compared.push(compared);
    },
  ),
}));

const tagged = vi.hoisted(() => ({
  calls: [] as Array<[string, string | null]>,
  fail: false,
}));

vi.mock("./sender_history_source", () => ({
  note_hand_verified_pin_in_lock: vi.fn(
    async (address: string, _slot: unknown, checked: string | null) => {
      if (tagged.fail) throw new Error("storage");

      tagged.calls.push([address, checked]);
    },
  ),
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: vi.fn(() =>
    state.vault_key ? { identity_key: state.vault_key } : null,
  ),
}));

vi.mock("./ensure_pgp_key_published", () => ({
  held_public_key_armored: vi.fn(async () => (state.held ? "armored" : null)),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({
      data: state.own_published
        ? { public_key_armored: state.own_published }
        : null,
    })),
  },
}));

vi.mock("@/services/api/keys", () => ({
  extract_username_from_email: (email: string) => email.split("@")[0],
  get_recipient_public_key: vi.fn(async () => ({
    data: state.contact_published
      ? {
          username: "sasha",
          public_key: state.contact_published,
          internal: state.internal,
        }
      : null,
  })),
}));

const {
  clear_safety_number_verification,
  load_safety_number,
  mark_safety_number_verified,
  read_safety_number_state,
  subscribe_safety_number,
} = await import("./safety_number_status");
const { verified_send_standing } = await import("./safety_number_standing");

const SASHA = "sasha@astermail.org";

beforeEach(() => {
  entries.clear();
  pins.clear();
  state.vault_key = `vault-${Math.random()}`;
  state.own_published = "AAAA";
  state.held = true;
  state.contact_published = "CCCC";
  state.internal = true;
  state.bound = true;
  state.identity_pin = { fingerprint: "checked-pin" };
  tagged.calls = [];
  tagged.fail = false;
  reopened.calls = [];
  reopened.compared = [];
  state.received = null;
  state.history = [];
  state.signature = null;
  state.signature_checks = 0;
  reopened.fail = false;
  state.shared_unreadable = false;
});

async function verify_sasha(): Promise<void> {
  const view = await load_safety_number(SASHA);

  expect(view).not.toBeNull();
  expect(await mark_safety_number_verified(view!)).toBe("verified");
}

describe("safety number status", () => {
  it("starts unverified and pins the key only when the user verifies", async () => {
    const view = await load_safety_number(SASHA);

    expect(view?.state).toBe("unverified");
    expect(view?.groups).toHaveLength(12);
    expect(pins.has(SASHA)).toBe(false);

    expect(await mark_safety_number_verified(view!)).toBe("verified");
    expect(pins.has(SASHA)).toBe(true);
    expect(await read_safety_number_state(SASHA)).toBe("verified");
    expect((await load_safety_number(SASHA))?.state).toBe("verified");
  });

  it("records the verified identity as hand verified for sender history", async () => {
    await verify_sasha();

    expect(tagged.calls).toEqual([[SASHA, "checked-pin"]]);
  });

  it("reports a failure when the compared key is not recorded", async () => {
    const view = await load_safety_number(SASHA);

    tagged.fail = true;

    expect(await mark_safety_number_verified(view!)).toBe("failed");
    expect(await read_safety_number_state(SASHA)).toBe("unverified");
  });

  it("keeps an earlier verification when a repeated one fails", async () => {
    await verify_sasha();

    const before = entries.get(SASHA);
    const view = await load_safety_number(SASHA);

    tagged.fail = true;

    expect(await mark_safety_number_verified(view!)).toBe("failed");
    expect(entries.get(SASHA)).toEqual(before);
  });

  it("covers the only received key when nothing is pinned", async () => {
    state.identity_pin = null;
    state.received = "received-key";
    state.history = ["received-key"];

    await verify_sasha();

    expect(tagged.calls).toEqual([[SASHA, "received-key"]]);
    expect(entries.get(SASHA)).toMatchObject({
      pin_fingerprint: "received-key",
    });
  });

  it.each([
    ["was replaced", ["another-key"]],
    ["was joined by another", ["received-key", "another-key"]],
    ["is gone", []],
  ])(
    "saves nothing when the received key %s after the check",
    async (_name, history) => {
      state.identity_pin = null;
      state.received = "received-key";
      state.history = history;

      const view = await load_safety_number(SASHA);

      expect(await mark_safety_number_verified(view!)).toBe("failed");
      expect(entries.has(SASHA)).toBe(false);
      expect(tagged.calls).toEqual([]);
    },
  );

  it("gives the same number on both sides", async () => {
    const mine = await load_safety_number(SASHA);

    state.own_published = "CCCC";
    state.contact_published = "AAAA";
    state.vault_key = "other-vault";

    const theirs = await load_safety_number("me@astermail.org");

    expect(theirs?.groups).toEqual(mine?.groups);
  });

  it("stays verified through sign-ins and routine key rotation", async () => {
    await verify_sasha();

    state.vault_key = "vault-after-new-sign-in";

    expect(await read_safety_number_state(SASHA)).toBe("verified");
    expect((await load_safety_number(SASHA))?.state).toBe("verified");
  });

  it("checks the own key again after a sign-in before reporting verified", async () => {
    await verify_sasha();

    state.vault_key = "vault-with-new-own-key";
    state.own_published = "EEEE";

    expect(await read_safety_number_state(SASHA)).toBe("changed");

    state.vault_key = "vault-without-own-key";
    state.own_published = null;

    expect(await read_safety_number_state(SASHA)).toBeNull();
  });

  it("reports a change when the pinned identity key is not signed by the compared key", async () => {
    await verify_sasha();

    state.identity_pin = { fingerprint: "substituted-pin" };
    state.bound = false;

    expect(await read_safety_number_state(SASHA)).toBe("changed");
    expect((await load_safety_number(SASHA))?.state).toBe("changed");
    expect(state.signature_checks).toBe(2);

    state.bound = true;

    expect(await read_safety_number_state(SASHA)).toBe("verified");
  });

  it("stays verified when the compared key signed the new identity key", async () => {
    await verify_sasha();

    state.identity_pin = { fingerprint: "rotated-pin" };

    expect(await read_safety_number_state(SASHA)).toBe("verified");

    state.bound = false;

    expect(await read_safety_number_state(SASHA)).toBe("verified");
    expect((await load_safety_number(SASHA))?.state).toBe("verified");
    expect(state.signature_checks).toBe(1);
  });

  it.each([
    ["without the compared key", undefined],
    ["naming the pinned key", "checked-pin"],
  ])(
    "checks an earlier verification saved %s",
    async (_name, pin_fingerprint) => {
      await verify_sasha();

      const { signed_pin_fingerprint: _signed, ...earlier } = entries.get(
        SASHA,
      ) as Record<string, unknown>;

      entries.set(SASHA, { ...earlier, pin_fingerprint });
      state.bound = false;

      expect(await read_safety_number_state(SASHA)).toBe("changed");
    },
  );

  it("claims neither verified nor changed when the signature cannot be fetched", async () => {
    await verify_sasha();

    state.identity_pin = { fingerprint: "rotated-pin" };
    state.signature = "unavailable";

    expect(await read_safety_number_state(SASHA)).toBeNull();
    expect(await load_safety_number(SASHA)).toBeNull();

    state.signature = "signed";

    expect(await read_safety_number_state(SASHA)).toBe("verified");
  });

  it("reports no state when the identity pin cannot be read", async () => {
    await verify_sasha();

    state.identity_pin = "unreadable";

    expect(await read_safety_number_state(SASHA)).toBeNull();
    expect(await load_safety_number(SASHA)).toBeNull();
  });

  it("reports a change only for a verified contact whose account key changed", async () => {
    await verify_sasha();
    pins.set(SASHA, { fingerprint: "dddd".padEnd(40, "0"), conflict: false });

    expect(await read_safety_number_state(SASHA)).toBe("changed");
  });

  it("never warns about a contact the user has not verified", async () => {
    pins.set(SASHA, { fingerprint: "cccc".padEnd(40, "0"), conflict: false });
    expect(await read_safety_number_state(SASHA)).toBe("unverified");

    pins.set(SASHA, { fingerprint: "dddd".padEnd(40, "0"), conflict: false });
    expect(await read_safety_number_state(SASHA)).toBe("unverified");
  });

  it("reports an unreadable account key pin for a verified contact", async () => {
    await verify_sasha();
    pins.set(SASHA, "unreadable");

    expect(await read_safety_number_state(SASHA)).toBe("unreadable");
    expect(await load_safety_number(SASHA)).toBeNull();
  });

  it("stops a send to a verified contact whose account key pin is unreadable", async () => {
    await verify_sasha();
    pins.set(SASHA, "unreadable");

    expect(await verified_send_standing(SASHA)).toBe("unreadable");

    await clear_safety_number_verification(SASHA);

    expect(await verified_send_standing(SASHA)).toBe("open");
  });

  it("stops a send to a verified contact whose account key pins conflict", async () => {
    await verify_sasha();
    pins.set(SASHA, { fingerprint: "cccc".padEnd(40, "0"), conflict: true });

    expect(await verified_send_standing(SASHA)).toBe("unreadable");
  });

  it("leaves a never verified contact with an unreadable pin alone", async () => {
    pins.set(SASHA, "unreadable");

    expect(await verified_send_standing(SASHA)).toBe("open");
    expect(await read_safety_number_state(SASHA)).toBe("unverified");
  });

  it("ignores an unopenable record that belongs to another account", async () => {
    state.shared_unreadable = true;

    expect(await verified_send_standing(SASHA)).toBe("open");
    expect(await read_safety_number_state(SASHA)).toBe("unverified");
  });

  it("shows nothing when the published account key is not one the user holds", async () => {
    state.held = false;

    expect(await load_safety_number(SASHA)).toBeNull();
  });

  it("shows nothing for an address outside Aster", async () => {
    state.internal = false;

    expect(await load_safety_number("someone@example.com")).toBeNull();
  });

  it("refuses to verify when the key changed while the dialog was open", async () => {
    const view = await load_safety_number(SASHA);

    pins.set(SASHA, { fingerprint: "dddd".padEnd(40, "0"), conflict: false });

    expect(await mark_safety_number_verified(view!)).toBe("failed");
    expect(await read_safety_number_state(SASHA)).toBe("unverified");
  });

  it("refuses to verify when the pinned identity is not bound by the confirmed account key", async () => {
    const { check_pinned_identity } = await import("./safety_number_binding");
    const view = await load_safety_number(SASHA);

    state.bound = false;

    expect(await mark_safety_number_verified(view!)).toBe("unbound");
    expect(vi.mocked(check_pinned_identity)).toHaveBeenCalledWith(
      SASHA,
      view!.contact_fingerprint,
      view!.unpinned_key,
    );
    expect(pins.has(SASHA)).toBe(false);
    expect(await read_safety_number_state(SASHA)).toBe("unverified");
  });

  it.each([
    ["changed", { fingerprint: "another-pin" }],
    ["was removed", null],
    ["cannot be read", "unreadable" as const],
  ])(
    "saves nothing when the pinned identity %s after the check",
    async (_name, identity_pin) => {
      const view = await load_safety_number(SASHA);
      const { check_pinned_identity } = await import("./safety_number_binding");

      vi.mocked(check_pinned_identity).mockResolvedValueOnce({
        bound: true,
        pin_fingerprint: "checked-pin",
      });
      state.identity_pin = identity_pin;

      expect(await mark_safety_number_verified(view!)).toBe("failed");
      expect(entries.has(SASHA)).toBe(false);
      expect(tagged.calls).toEqual([]);
      expect(await read_safety_number_state(SASHA)).toBe("unverified");
    },
  );

  it("clears a verification", async () => {
    await verify_sasha();

    expect(await clear_safety_number_verification(SASHA)).toBe(true);
    expect(await read_safety_number_state(SASHA)).toBe("unverified");
    expect(reopened.calls).toEqual([SASHA]);
  });

  it("reopens the key that was compared after the pin moved", async () => {
    await verify_sasha();
    state.identity_pin = { fingerprint: "later-pin" };

    expect(await clear_safety_number_verification(SASHA)).toBe(true);
    expect(reopened.compared).toEqual(["checked-pin"]);
  });

  it("reads and clears a verification saved without the compared key", async () => {
    await verify_sasha();

    const { pin_fingerprint: _compared, ...earlier } = entries.get(
      SASHA,
    ) as Record<string, unknown>;

    entries.set(SASHA, earlier);

    expect(await read_safety_number_state(SASHA)).toBe("verified");
    expect(await clear_safety_number_verification(SASHA)).toBe(true);
    expect(reopened.compared).toEqual([null]);
    expect(await read_safety_number_state(SASHA)).toBe("unverified");
  });

  it("removes the verification and reports it when the sender cannot be reopened", async () => {
    const changed: string[] = [];

    await verify_sasha();
    reopened.fail = true;

    const unsubscribe = subscribe_safety_number((email) => changed.push(email));

    expect(await clear_safety_number_verification(SASHA)).toBe(false);
    unsubscribe();

    expect(await read_safety_number_state(SASHA)).toBe("unverified");
    expect(changed).toEqual([SASHA]);
  });
});
