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
import type { PrekeyBundle } from "@/services/crypto/x3dh";

import { describe, it, expect, beforeEach, beforeAll, vi } from "vitest";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  key: new Uint8Array(32).fill(7) as Uint8Array | null,
  fail_openpgp_load: false,
}));

vi.mock("@/services/crypto/openpgp_loader", async (import_original) => {
  const actual =
    await import_original<typeof import("@/services/crypto/openpgp_loader")>();

  return {
    ...actual,
    load_openpgp: () =>
      h.fail_openpgp_load
        ? Promise.reject(new Error("chunk load failed"))
        : actual.load_openpgp(),
  };
});

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => (h.key ? new Uint8Array(h.key) : null),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : null,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
}));

import {
  acknowledge_identity_change,
  check_and_pin_identity,
  check_owner_key_pin,
  flag_recipient_untrusted,
  lookup_identity_pin_record,
  lookup_owner_key_pin,
  is_recipient_bundle_accepted,
  is_recipient_flagged_untrusted,
  read_peer_downgrade_floor,
  trust_recipient_keys,
  get_identity_change,
  reset_identity_pin,
} from "@/services/crypto/ratchet_identity_pin";
import {
  clear_ratchet_verification_status,
  get_peer_identity_event,
  subscribe_peer_identity_events,
} from "@/services/crypto/ratchet_verification_status";
import {
  canonical_storage_name,
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";
import { encrypted_set } from "@/services/crypto/encrypted_storage";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import {
  note_persistent_downgrade,
  restore_handshake_downgrade,
} from "@/services/crypto/handshake_keys/downgrade_marker";
import {
  lowest_accepted_handshake,
  remembered_x3dh_from_bundle,
} from "@/services/crypto/handshake_version_memory";

const KEY_A = btoa("identity-key-aaaaaaaaaaaaaaaaaaaaaaaa");
const KEY_B = btoa("identity-key-bbbbbbbbbbbbbbbbbbbbbbbb");
const rotate_to = (pin_id: string, key: string) =>
  check_and_pin_identity(
    pin_id,
    key,
    true,
    false,
    false,
    null,
    false,
    Date.now() + 1000,
  );
const ACCEPTED_BUNDLE = {
  kem_identity_key: KEY_A,
  signed_prekey: "signed-prekey",
  signed_prekey_signature: "signature",
  pq_kem_public_key: "pq-key" as string | null,
};

function pin_name(prefix: string, peer: string): Promise<string> {
  return canonical_storage_name(prefix, "acct-1", peer);
}

async function get_identity_pin_record(peer: string) {
  const found = await lookup_identity_pin_record(peer);

  return found === "unreadable" ? null : found;
}

async function get_pinned_identity_fingerprint(
  peer: string,
): Promise<string | null> {
  return (await get_identity_pin_record(peer))?.fingerprint ?? null;
}

async function get_pinned_owner_key_fingerprint(
  peer: string,
): Promise<string | null> {
  const found = await lookup_owner_key_pin(peer);

  return found && found !== "unreadable" ? found.fingerprint : null;
}

describe("ratchet identity pin", () => {
  beforeEach(() => {
    h.store.clear();
    reset_storage_name_state();
    reset_contact_entry_state();
    h.key = new Uint8Array(32).fill(7);
    clear_ratchet_verification_status();
  });

  it("pins on first contact and matches on the same key", async () => {
    expect(await check_and_pin_identity("alice", KEY_A)).toBe("first");
    expect(await check_and_pin_identity("alice", KEY_A)).toBe("ok");
  });

  it("reports drift for an unverified rotation of an unverified pin", async () => {
    await check_and_pin_identity("alice", KEY_A);

    expect(await check_and_pin_identity("alice", KEY_B)).toBe("drift");
    expect(await check_and_pin_identity("alice", KEY_B)).toBe("drift");
    expect(await check_and_pin_identity("alice", KEY_A)).toBe("ok");
  });

  it("never adopts an unverified rotation into the stored pin", async () => {
    await check_and_pin_identity("alice", KEY_A);

    const pinned = await get_pinned_identity_fingerprint("alice");

    await check_and_pin_identity("alice", KEY_B);

    expect(await get_pinned_identity_fingerprint("alice")).toBe(pinned);
  });

  it("accepts a verified rotation of a verified pin and re-pins", async () => {
    await check_and_pin_identity("alice", KEY_A, true);

    expect(await rotate_to("alice", KEY_B)).toBe("rotated");
    expect(await check_and_pin_identity("alice", KEY_B, true)).toBe("ok");
  });

  it("accepts a verified rotation of an unverified pin", async () => {
    await check_and_pin_identity("alice", KEY_A);

    expect(await rotate_to("alice", KEY_B)).toBe("rotated");
    expect(await check_and_pin_identity("alice", KEY_B)).toBe("ok");
  });

  it("reports drift when a verified pin is replaced by an unverified key", async () => {
    await check_and_pin_identity("alice", KEY_A, true);

    expect(await check_and_pin_identity("alice", KEY_B)).toBe("drift");
  });

  it("keeps the verified pin after a downgrade drift (does not adopt the new key)", async () => {
    await check_and_pin_identity("alice", KEY_A, true);
    await check_and_pin_identity("alice", KEY_B);

    expect(await check_and_pin_identity("alice", KEY_A)).toBe("ok");
    expect(await check_and_pin_identity("alice", KEY_B)).toBe("drift");
  });

  it("isolates pins per recipient", async () => {
    expect(await check_and_pin_identity("alice", KEY_A)).toBe("first");
    expect(await check_and_pin_identity("bob", KEY_B)).toBe("first");
    expect(await check_and_pin_identity("alice", KEY_A)).toBe("ok");
    expect(await check_and_pin_identity("bob", KEY_B)).toBe("ok");
  });

  it("exposes and resets the pinned fingerprint", async () => {
    await check_and_pin_identity("alice", KEY_A);

    expect(await get_pinned_identity_fingerprint("alice")).not.toBeNull();

    await reset_identity_pin("alice");

    expect(await get_pinned_identity_fingerprint("alice")).toBeNull();
    expect(await check_and_pin_identity("alice", KEY_B)).toBe("first");
  });

  it("reports unknown instead of ok when key material is unavailable", async () => {
    h.key = null;

    expect(await check_and_pin_identity("alice", KEY_A)).toBe("unknown");
    expect(await check_and_pin_identity("alice", KEY_B)).toBe("unknown");
  });

  it("records a lasting key change when a verified rotation re-pins", async () => {
    await check_and_pin_identity("alice", KEY_A, true);

    const previous = await get_pinned_identity_fingerprint("alice");

    expect(await get_identity_change("alice")).toBeNull();
    expect((await get_identity_pin_record("alice"))?.rotated).toBe(false);
    expect(await rotate_to("alice", KEY_B)).toBe("rotated");
    expect((await get_identity_pin_record("alice"))?.rotated).toBe(true);

    const change = await get_identity_change("alice");

    expect(change?.previous_fingerprint).toBe(previous);
    expect(change?.fingerprint).toBe(
      await get_pinned_identity_fingerprint("alice"),
    );
    expect(
      h.store.has(await pin_name("ratchet_identity_change_", "alice")),
    ).toBe(true);
    expect(get_peer_identity_event("alice")?.event).toBe("rotated");

    expect(await check_and_pin_identity("alice", KEY_B, true)).toBe("ok");
    expect(await get_identity_change("alice")).not.toBeNull();
  });

  it("clears the key change once the sender acknowledges it", async () => {
    await check_and_pin_identity("alice", KEY_A, true);
    await rotate_to("alice", KEY_B);

    await acknowledge_identity_change("alice");

    expect(await get_identity_change("alice")).toBeNull();
    expect(get_peer_identity_event("alice")).toBeNull();
    expect(await get_pinned_identity_fingerprint("alice")).not.toBeNull();
    expect((await get_identity_pin_record("alice"))?.rotated).toBe(false);
    expect(await check_and_pin_identity("alice", KEY_B, true)).toBe("ok");
  });

  it("keeps a key change the sender has not seen yet", async () => {
    await check_and_pin_identity("alice", KEY_A, true);

    const shown = await get_pinned_identity_fingerprint("alice");

    await rotate_to("alice", KEY_B);
    await acknowledge_identity_change("alice", shown);

    expect(await get_identity_change("alice")).not.toBeNull();
    expect(get_peer_identity_event("alice")?.event).toBe("rotated");
    expect((await get_identity_pin_record("alice"))?.rotated).toBe(true);

    await acknowledge_identity_change(
      "alice",
      await get_pinned_identity_fingerprint("alice"),
    );

    expect(await get_identity_change("alice")).toBeNull();
    expect((await get_identity_pin_record("alice"))?.rotated).toBe(false);
  });

  it("keeps the change notice when the new pin could not be saved", async () => {
    await check_and_pin_identity("alice", KEY_A, true);

    const shown = await get_pinned_identity_fingerprint("alice");
    const write = vi.mocked(encrypted_set);
    const save = write.getMockImplementation()!;

    write.mockImplementation(async (key, value) => {
      if (key.startsWith("ratchet_identity_pin_")) {
        throw new Error("storage closed");
      }

      return save(key, value);
    });

    try {
      await rotate_to("alice", KEY_B).catch(() => null);
    } finally {
      write.mockImplementation(save);
    }

    expect(await get_pinned_identity_fingerprint("alice")).toBe(shown);
    expect(await get_identity_change("alice")).not.toBeNull();

    expect(await rotate_to("alice", KEY_B)).toBe("rotated");
    expect((await get_identity_change("alice"))?.previous_fingerprint).toBe(
      shown,
    );
    await acknowledge_identity_change(
      "alice",
      await get_pinned_identity_fingerprint("alice"),
    );
    expect(await get_identity_change("alice")).toBeNull();
  });

  it("does not record a change for drift or first contact", async () => {
    await check_and_pin_identity("alice", KEY_A);
    await check_and_pin_identity("alice", KEY_B);

    expect(await get_identity_change("alice")).toBeNull();
  });

  it("moves a legacy unscoped pin into the account and removes the old entry", async () => {
    await check_and_pin_identity("alice", KEY_A);

    const scoped_name = await pin_name("ratchet_identity_pin_", "alice");
    const scoped = h.store.get(scoped_name);

    expect(scoped).toBeDefined();
    h.store.delete(scoped_name);
    h.store.set("ratchet_identity_pin_alice", scoped);
    reset_storage_name_state();

    expect(await check_and_pin_identity("alice", KEY_A)).toBe("ok");
    expect(h.store.has(scoped_name)).toBe(true);
    expect(h.store.has("ratchet_identity_pin_alice")).toBe(false);
  });

  it("imports the pin storage key as non-extractable", async () => {
    const import_spy = vi.spyOn(crypto.subtle, "importKey");

    await check_and_pin_identity("alice", KEY_A);

    const call = import_spy.mock.calls.find((args) => args[0] === "raw");

    expect(call?.[3]).toBe(false);
    import_spy.mockRestore();
  });
});

async function make_public_key(email: string): Promise<string> {
  const { publicKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email }],
    format: "armored",
  });

  return publicKey;
}

describe("owner key pin", () => {
  let owner_a = "";
  let owner_b = "";

  beforeAll(async () => {
    owner_a = await make_public_key("alice@astermail.org");
    owner_b = await make_public_key("alice@astermail.org");
  });

  beforeEach(() => {
    h.store.clear();
    reset_storage_name_state();
    reset_contact_entry_state();
    h.key = new Uint8Array(32).fill(7);
    h.fail_openpgp_load = false;
    clear_ratchet_verification_status();
  });

  it("pins the owner key on first contact and matches it afterwards", async () => {
    expect(await check_owner_key_pin("alice", owner_a)).toBe("first");
    expect(await check_owner_key_pin("alice", owner_a)).toBe("ok");
  });

  it("reports a changed owner key and keeps the original pin", async () => {
    await check_owner_key_pin("alice", owner_a);

    const pinned = await get_pinned_owner_key_fingerprint("alice");

    expect(await check_owner_key_pin("alice", owner_b)).toBe("changed");
    expect(await check_owner_key_pin("alice", owner_b)).toBe("changed");
    expect(await get_pinned_owner_key_fingerprint("alice")).toBe(pinned);
  });

  it("returns unknown for a key it cannot parse", async () => {
    expect(await check_owner_key_pin("alice", "not a key")).toBe("unknown");
  });

  it("pins no owner key for an identity other than the pinned one", async () => {
    await check_and_pin_identity("alice", KEY_A);

    expect(await check_owner_key_pin("alice", owner_a, KEY_B)).toBe("unknown");
    expect(await get_pinned_owner_key_fingerprint("alice")).toBeNull();
    expect(await check_owner_key_pin("alice", owner_b, KEY_A)).toBe("first");
  });

  it("pins the owner key once an endorsed key change replaces a legacy identity pin", async () => {
    await check_and_pin_identity("alice", KEY_A);

    expect(await check_owner_key_pin("alice", owner_a, KEY_B)).toBe("unknown");
    expect(await get_pinned_owner_key_fingerprint("alice")).toBeNull();

    expect(
      await check_and_pin_identity(
        "alice",
        KEY_B,
        false,
        false,
        true,
        null,
        false,
        null,
        true,
      ),
    ).toBe("rotated");

    expect(await check_owner_key_pin("alice", owner_a, KEY_B)).toBe("first");
    expect(await check_owner_key_pin("alice", owner_b, KEY_B)).toBe("changed");
  });

  it("pins the owner key when the user accepts a legacy peer's new key", async () => {
    await check_and_pin_identity("alice", KEY_A);

    expect(await check_owner_key_pin("alice", owner_a, KEY_B)).toBe("unknown");

    await trust_recipient_keys("alice", KEY_B, owner_a, null, false, true);

    expect(await get_pinned_owner_key_fingerprint("alice")).not.toBeNull();
    expect(await check_owner_key_pin("alice", owner_b, KEY_B)).toBe("changed");
  });

  it("pins the owner key for a peer with no identity pin", async () => {
    expect(await check_owner_key_pin("alice", owner_a, KEY_B)).toBe("first");
    expect(await check_owner_key_pin("alice", owner_a, KEY_A)).toBe("ok");
  });

  it("treats an unparseable key as changed once a key is pinned", async () => {
    expect(await check_owner_key_pin("alice", owner_a)).toBe("first");
    expect(await check_owner_key_pin("alice", "not a key")).toBe("changed");
  });

  it("fails instead of reporting a changed key when openpgp cannot load", async () => {
    expect(await check_owner_key_pin("alice", owner_a)).toBe("first");

    h.fail_openpgp_load = true;

    await expect(check_owner_key_pin("alice", owner_a)).rejects.toThrow(
      "chunk load failed",
    );

    h.fail_openpgp_load = false;

    expect(await check_owner_key_pin("alice", owner_a)).toBe("ok");
  });

  it("persists an untrusted flag until the user trusts the new keys", async () => {
    await check_and_pin_identity("alice", KEY_A);
    await check_owner_key_pin("alice", owner_a);
    await flag_recipient_untrusted("alice");

    expect(await is_recipient_flagged_untrusted("alice")).toBe(true);
    expect(get_peer_identity_event("alice")?.event).toBe("untrusted");

    await trust_recipient_keys("alice", KEY_B, owner_b);

    expect(await is_recipient_flagged_untrusted("alice")).toBe(false);
    expect(get_peer_identity_event("alice")).toBeNull();
    expect(await check_owner_key_pin("alice", owner_b)).toBe("ok");
    expect(await check_and_pin_identity("alice", KEY_B)).toBe("ok");
  });

  it("stores the untrusted flag before telling listeners", async () => {
    const flag_name = await pin_name("ratchet_identity_untrusted_", "alice");
    const seen_at_notify: boolean[] = [];
    const unsubscribe = subscribe_peer_identity_events(() => {
      seen_at_notify.push(h.store.has(flag_name));
    });

    try {
      await flag_recipient_untrusted("alice");
    } finally {
      unsubscribe();
    }

    expect(seen_at_notify).toEqual([true]);
    expect(await is_recipient_flagged_untrusted("alice")).toBe(true);
  });

  it("still tells listeners when the flag cannot be stored", async () => {
    const notified: string[] = [];
    const unsubscribe = subscribe_peer_identity_events(() => {
      notified.push(get_peer_identity_event("alice")?.event ?? "none");
    });

    h.key = null;

    try {
      await flag_recipient_untrusted("alice");
    } finally {
      unsubscribe();
    }

    expect(notified).toEqual(["untrusted"]);
  });

  it("remembers the exact bundle the user accepted", async () => {
    await trust_recipient_keys("alice", KEY_A, owner_a, ACCEPTED_BUNDLE);

    expect(await is_recipient_bundle_accepted("alice", ACCEPTED_BUNDLE)).toBe(
      true,
    );
    expect(await is_recipient_bundle_accepted("bob", ACCEPTED_BUNDLE)).toBe(
      false,
    );
  });

  it("does not extend an acceptance to a bundle that differs in any field", async () => {
    await trust_recipient_keys("alice", KEY_A, owner_a, ACCEPTED_BUNDLE);

    for (const changed of [
      { ...ACCEPTED_BUNDLE, kem_identity_key: KEY_B },
      { ...ACCEPTED_BUNDLE, signed_prekey: "other-prekey" },
      { ...ACCEPTED_BUNDLE, signed_prekey_signature: "other-signature" },
      { ...ACCEPTED_BUNDLE, pq_kem_public_key: "other-pq-key" },
      { ...ACCEPTED_BUNDLE, pq_kem_public_key: null },
    ]) {
      expect(await is_recipient_bundle_accepted("alice", changed)).toBe(false);
    }
  });

  it("drops the acceptance when keys are trusted without a bundle", async () => {
    await trust_recipient_keys("alice", KEY_A, owner_a, ACCEPTED_BUNDLE);
    await trust_recipient_keys("alice", KEY_A, owner_a);

    expect(await is_recipient_bundle_accepted("alice", ACCEPTED_BUNDLE)).toBe(
      false,
    );
  });

  it("drops the acceptance on reset", async () => {
    await trust_recipient_keys("alice", KEY_A, owner_a, ACCEPTED_BUNDLE);
    await reset_identity_pin("alice");

    expect(await is_recipient_bundle_accepted("alice", ACCEPTED_BUNDLE)).toBe(
      false,
    );
  });

  it("reports no acceptance when key material is unavailable", async () => {
    await trust_recipient_keys("alice", KEY_A, owner_a, ACCEPTED_BUNDLE);
    h.key = null;

    expect(await is_recipient_bundle_accepted("alice", ACCEPTED_BUNDLE)).toBe(
      false,
    );
  });

  it("keeps the remembered handshake when the user confirms the same key", async () => {
    await check_and_pin_identity("alice", KEY_A, true, true, false, 5, true);
    await note_persistent_downgrade("alice");
    clear_ratchet_verification_status();

    await trust_recipient_keys("alice", KEY_A, owner_a, null, false, true);

    const stripped = {
      kem_identity_key: KEY_A,
      x3dh_max_version: 4,
    } as PrekeyBundle;

    await check_and_pin_identity(
      "alice",
      KEY_A,
      true,
      true,
      false,
      remembered_x3dh_from_bundle(stripped, true),
      true,
    );
    clear_ratchet_verification_status();

    const floor = await read_peer_downgrade_floor("alice");

    expect(floor).toMatchObject({
      x3dh_version: 5,
      pq_seen: true,
      pq_signed_seen: true,
    });
    await lowest_accepted_handshake("alice", 5, stripped, true).catch(
      () => undefined,
    );
    expect(get_peer_identity_event("alice")?.event).toBe("downgraded");
    expect(await restore_handshake_downgrade("alice")).toBe(true);
  });

  it("clears the owner pin and flag on reset", async () => {
    await check_owner_key_pin("alice", owner_a);
    await flag_recipient_untrusted("alice");
    await reset_identity_pin("alice");

    expect(await get_pinned_owner_key_fingerprint("alice")).toBeNull();
    expect(await is_recipient_flagged_untrusted("alice")).toBe(false);
  });
});
