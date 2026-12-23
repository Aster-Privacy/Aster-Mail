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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { describe, it, expect, beforeEach, vi } from "vitest";

interface DirectoryEntry {
  bundle: Record<string, unknown>;
  history: string[];
}

const h = vi.hoisted(() => ({
  vault: null as unknown,
  directory: new Map<string, unknown>(),
  history_complete: true,
  store: new Map<string, unknown>(),
  binding: "verified" as "verified" | "tampered" | "legacy",
  owner_key: null as string | null,
  owner_pin: null as {
    fingerprint: string;
    conflict: boolean;
    late?: true;
  } | null,
  owner_check: "ok" as "ok" | "changed",
  replay_claim: null as null | "unknown" | "disputed" | "first",
  discarded: 0,
}));

vi.mock("@/services/crypto/ratchet_receive_io", async (import_original) => {
  const actual =
    await import_original<
      typeof import("@/services/crypto/ratchet_receive_io")
    >();

  return {
    ...actual,
    discard_used_one_time_prekey: vi.fn(
      async (
        ...args: Parameters<typeof actual.discard_used_one_time_prekey>
      ) => {
        h.discarded += 1;

        return actual.discard_used_one_time_prekey(...args);
      },
    ),
  };
});

vi.mock("@/services/crypto/bootstrap_replay", async (import_original) => {
  const actual =
    await import_original<
      typeof import("@/services/crypto/bootstrap_replay")
    >();

  return {
    ...actual,
    claim_bootstrap: vi.fn(
      async (...args: Parameters<typeof actual.claim_bootstrap>) =>
        h.replay_claim ?? actual.claim_bootstrap(...args),
    ),
  };
});

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_pgp")
  >()),
  verify_ratchet_prekey_bundle_detailed: async () => ({
    verdict: h.binding,
    format: h.binding === "legacy" ? ("hash" as const) : ("v2" as const),
    strict: h.binding === "verified",
  }),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/ratchet_identity_pin")
  >()),
  lookup_owner_key_pin: vi.fn(async () => h.owner_pin),
  check_owner_key_pin: vi.fn(async () => h.owner_check),
}));

vi.mock("@/services/crypto/vault_cas_write", async (import_original) => {
  const original =
    await import_original<typeof import("@/services/crypto/vault_cas_write")>();
  const other_fields = (vault: unknown) =>
    JSON.stringify({ ...(vault as object), bootstrap_seen: null });

  return {
    ...original,
    write_vault_merged: vi.fn(
      async (request: Parameters<typeof original.write_vault_merged>[0]) => {
        if (
          !h.vault ||
          other_fields(request.next) !== other_fields(request.base)
        ) {
          return original.write_vault_merged(request);
        }

        (h.vault as Record<string, unknown>).bootstrap_seen =
          request.next.bootstrap_seen;

        return { status: "written" as const, vault: request.next };
      },
    ),
  };
});

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "user-1",
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () =>
    h.vault
      ? {
          data_kek: Buffer.from(new Uint8Array(32).fill(7)).toString("base64"),
          bootstrap_seen: {
            v: 2,
            s: btoa(String.fromCharCode(...new Uint8Array(32).fill(3))),
            e: "",
          },
          ...(h.vault as object),
        }
      : null,
  get_passphrase_from_memory: () => null,
  get_passphrase_bytes: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
  store_vault_in_memory: vi.fn(async (vault: unknown) => {
    h.vault = vault;
  }),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : undefined,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
}));

vi.mock("@/services/crypto/ratchet_plaintext_cache", () => ({
  get_authenticated_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_sender_key: vi.fn(async () => null),
  set_cached_ratchet_plaintext: vi.fn(async () => {}),
}));

vi.mock("@/services/crypto/message_escrow", () => ({
  upload_to_escrow: vi.fn(async () => {}),
  fetch_from_escrow: vi.fn(async () => null),
  fetch_verified_from_escrow: vi.fn(async () => null),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      if (url.includes("/keys/public/")) {
        return h.owner_key
          ? { data: { public_key: h.owner_key } }
          : { code: "NOT_FOUND" };
      }

      const match = url.match(
        /\/ratchet\/(identity|prekey-bundle)\/([^/?]+)(\/history)?/,
      );

      if (!match) return { code: "NOT_FOUND" };

      const who = decodeURIComponent(match[2]);
      const entry = h.directory.get(who) as DirectoryEntry | undefined;

      if (!entry) return { code: "NOT_FOUND" };

      if (match[3]) {
        return {
          data: {
            user_id: who,
            entries: entry.history.map((key) => ({
              kem_identity_key: key,
              first_published_at: "2026-09-04T00:00:00Z",
              last_published_at: "2026-09-04T00:00:00Z",
            })),
            history_complete: h.history_complete,
          },
        };
      }

      return { data: entry.bundle };
    }),
    put: vi.fn(async () => ({ data: { state_version: 1 } })),
    post: vi.fn(async () => ({ data: { state_version: 1 } })),
    delete: vi.fn(async () => ({})),
  },
}));

vi.mock("@/services/account_manager", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  get_current_account: vi.fn(async () => ({ user: { id: "user-1" } })),
  get_current_account_id: vi.fn(async () => "user-1"),
}));

import {
  generate_ratchet_keys,
  encrypt_for_ratchet_recipient,
  build_ratchet_envelope,
  parse_ratchet_envelope,
  decrypt_ratchet_message,
} from "@/services/crypto/ratchet_manager";
import { derive_conversation_id } from "@/services/crypto/ratchet_conversation";
import {
  load_archived_ratchet_states,
  load_ratchet_state,
  save_ratchet_state,
} from "@/services/crypto/ratchet_state_store";
import { DoubleRatchet } from "@/services/crypto/double_ratchet";
import {
  derive_ratchet_sync_key,
  reset_ratchet_sync_memory,
  sync_ratchet_to_server,
} from "@/services/crypto/ratchet_sync";
import { forget_held_sync_floors } from "@/services/crypto/ratchet_sync_floor";
import { api_client } from "@/services/api/client";
import { flush_bootstrap_replay } from "@/services/crypto/bootstrap_replay_sync";
import { RecipientKeyUntrustedError } from "@/services/crypto/ratchet_types";
import { clear_sender_identity_authentication_cache } from "@/services/crypto/sender_identity_authentication";
import {
  base64_to_array,
  compute_hash,
} from "@/services/crypto/key_manager_core";
import {
  check_and_pin_identity,
  open_pin_contact,
} from "@/services/crypto/ratchet_identity_pin";
import { write_contact_entry } from "@/services/crypto/contact_entries";
import {
  IDENTITY_PIN_PREFIX,
  SENDER_HISTORY_PREFIX,
  SENDER_HISTORY_SOURCE_PREFIX,
} from "@/services/crypto/storage_key_names";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
  is_unauthenticated_plaintext,
} from "@/services/crypto/ratchet_verification_status";

const SENDER = "davidw@astermail.org";
const RECIPIENT = "hello@astermail.org";

type Keys = NonNullable<Awaited<ReturnType<typeof generate_ratchet_keys>>>;

function make_vault(keys: Keys): EncryptedVault {
  return {
    identity_key: "",
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_pq_identity_key: keys.pq_identity_secret,
    ratchet_pq_identity_public: keys.pq_identity_public,
    ratchet_pq_identity_seed: keys.pq_identity_seed,
  } as unknown as EncryptedVault;
}

function key_set_of(vault: EncryptedVault) {
  return {
    ratchet_identity_key: vault.ratchet_identity_key,
    ratchet_identity_public: vault.ratchet_identity_public,
    ratchet_signed_prekey: vault.ratchet_signed_prekey,
    ratchet_signed_prekey_public: vault.ratchet_signed_prekey_public,
    ratchet_pq_identity_key: vault.ratchet_pq_identity_key,
    ratchet_pq_identity_public: vault.ratchet_pq_identity_public,
    ratchet_pq_identity_seed: vault.ratchet_pq_identity_seed,
  };
}

function publish(username: string, vault: EncryptedVault) {
  const existing = h.directory.get(username) as DirectoryEntry | undefined;

  h.directory.set(username, {
    bundle: {
      user_id: username,
      kem_identity_key: vault.ratchet_identity_public,
      signed_prekey: vault.ratchet_signed_prekey_public,
      signed_prekey_signature: "",
      one_time_prekey: null,
      pq_prekey: null,
      pq_kem_public_key: vault.ratchet_pq_identity_public,
    },
    history: [
      ...(existing?.history ?? []),
      vault.ratchet_identity_public as string,
    ],
  });
}

function snapshot() {
  return new Map(
    [...h.store.entries()].map(([key, value]) => [
      key,
      JSON.parse(JSON.stringify(value)),
    ]),
  );
}

function restore(state: Map<string, unknown>) {
  h.store.clear();

  for (const [key, value] of state) {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }
}

function stored_ratchet_states() {
  return [...h.store.entries()]
    .filter(([key]) => key.startsWith("ratchet_state_"))
    .sort(([left], [right]) => left.localeCompare(right));
}

function clear_local_ratchet_states() {
  for (const key of [...h.store.keys()]) {
    if (key.startsWith("ratchet_state_")) h.store.delete(key);
  }
}

function forget_archived_sessions() {
  const archives = stored_ratchet_states().filter(([, value]) =>
    Array.isArray(value),
  );

  expect(archives).toHaveLength(1);
  archives.forEach(([key]) => h.store.delete(key));
}

async function send(body: string, sender_vault: EncryptedVault) {
  h.vault = sender_vault;

  const data = await encrypt_for_ratchet_recipient(
    SENDER,
    RECIPIENT,
    "hello",
    body,
    sender_vault,
  );

  expect(data).not.toBeNull();

  return build_ratchet_envelope(sender_vault.ratchet_identity_public!, {
    [RECIPIENT]: data!,
  });
}

async function receive(
  envelope_json: string,
  receiver_vault: EncryptedVault,
  message_id: string,
) {
  h.vault = receiver_vault;

  const result = await decrypt_ratchet_message(
    RECIPIENT,
    SENDER,
    parse_ratchet_envelope(envelope_json)!,
    receiver_vault,
    message_id,
  );

  await flush_bootstrap_replay();

  return result;
}

async function reply(body: string, receiver_vault: EncryptedVault) {
  h.vault = receiver_vault;

  const data = await encrypt_for_ratchet_recipient(
    RECIPIENT,
    SENDER,
    "davidw",
    body,
    receiver_vault,
  );

  expect(data).not.toBeNull();

  return build_ratchet_envelope(receiver_vault.ratchet_identity_public!, {
    [SENDER]: data!,
  });
}

async function read_reply(
  envelope_json: string,
  sender_vault: EncryptedVault,
  message_id: string,
) {
  h.vault = sender_vault;

  const result = await decrypt_ratchet_message(
    SENDER,
    RECIPIENT,
    parse_ratchet_envelope(envelope_json)!,
    sender_vault,
    message_id,
  );

  await flush_bootstrap_replay();

  return result;
}

async function settle(pending: Promise<string | null>) {
  return pending.then(
    (value) => value,
    () => null,
  );
}

const BASE64_ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function non_canonical_encoding(base64: string): string {
  const padding = base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0;

  expect(padding).toBeGreaterThan(0);

  const position = base64.length - padding - 1;
  const index = BASE64_ALPHABET.indexOf(base64[position]);

  return (
    base64.slice(0, position) +
    BASE64_ALPHABET[index ^ 1] +
    base64.slice(position + 1)
  );
}

describe("opening message key encoding", () => {
  beforeEach(() => {
    h.vault = null;
    h.directory.clear();
    h.history_complete = true;
    h.binding = "verified";
    h.owner_key = null;
    h.owner_pin = null;
    h.owner_check = "ok";
    h.store.clear();
    localStorage.clear();
    reset_ratchet_sync_memory();
    forget_held_sync_floors();
    clear_sender_identity_authentication_cache();
  });

  it("refuses an opening message whose sender key is not canonically encoded", async () => {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    restore(new Map());
    const first = await send("first", sender_vault);
    const identity = sender_vault.ratchet_identity_public as string;
    const altered = first
      .split(identity)
      .join(non_canonical_encoding(identity));

    expect(altered).not.toBe(first);

    restore(new Map());
    expect(await settle(receive(altered, receiver_vault, "m1"))).toBeNull();

    restore(new Map());
    clear_sender_identity_authentication_cache();
    expect(await receive(first, receiver_vault, "m1")).toBe("first");
  });
});

describe("bootstrap message for an established session", () => {
  beforeEach(() => {
    h.vault = null;
    h.directory.clear();
    h.history_complete = true;
    h.binding = "verified";
    h.owner_key = null;
    h.owner_pin = null;
    h.owner_check = "ok";
    h.store.clear();
    localStorage.clear();
    reset_ratchet_sync_memory();
    forget_held_sync_floors();
    clear_sender_identity_authentication_cache();
  });

  async function establish() {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    restore(new Map());
    const first = await send("first", sender_vault);
    const sender_store = snapshot();

    restore(new Map());
    expect(await receive(first, receiver_vault, "m1")).toBe("first");
    const answer = await reply("answer", receiver_vault);
    const receiver_store = snapshot();

    restore(sender_store);
    expect(await read_reply(answer, sender_vault, "r1")).toBe("answer");

    return {
      receiver_vault,
      sender_vault,
      sender_store: snapshot(),
      receiver_store,
    };
  }

  it("keeps the established session when an unconfirmed identity bootstraps", async () => {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();
    const intruder_vault = make_vault((await generate_ratchet_keys())!);

    restore(new Map());
    const forged = await send("forged", intruder_vault);
    const intruder_store = snapshot();

    restore(receiver_store);
    await settle(receive(forged, receiver_vault, "m2"));
    const answer = await reply("after forged", receiver_vault);

    restore(sender_store);
    expect(await settle(read_reply(answer, sender_vault, "r2"))).toBe(
      "after forged",
    );

    restore(intruder_store);
    expect(await settle(read_reply(answer, intruder_vault, "r3"))).not.toBe(
      "after forged",
    );
  });

  it("leaves the stored session untouched when an unconfirmed identity bootstraps", async () => {
    const { receiver_vault, receiver_store } = await establish();
    const intruder_vault = make_vault((await generate_ratchet_keys())!);

    restore(new Map());
    const forged = await send("forged", intruder_vault);

    restore(receiver_store);
    const before = JSON.stringify(stored_ratchet_states());

    await settle(receive(forged, receiver_vault, "m2"));
    expect(JSON.stringify(stored_ratchet_states())).toBe(before);
  });

  it("does not start a session on a confirmed sender mismatch", async () => {
    const { receiver_vault } = await establish();
    const other = make_vault((await generate_ratchet_keys())!);
    restore(new Map());
    const first = await send("first contact", other);
    restore(new Map());
    clear_sender_identity_authentication_cache();
    expect(
      await settle(receive(first, receiver_vault, "new-contact")),
    ).toBeNull();
    expect(stored_ratchet_states()).toHaveLength(0);
  });

  it("rejects an opening message for a confirmed key mismatch", async () => {
    const { receiver_vault, receiver_store } = await establish();
    const intruder_vault = make_vault((await generate_ratchet_keys())!);

    restore(new Map());
    const forged = await send("forged", intruder_vault);

    restore(receiver_store);
    await expect(receive(forged, receiver_vault, "m2")).rejects.toThrow(
      /sender identity mismatch/,
    );
  });

  it("replaces the session when the directory confirms the new identity", async () => {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();
    const rotated = make_vault((await generate_ratchet_keys())!);

    rotated.ratchet_previous_keys = [
      key_set_of(sender_vault),
    ] as EncryptedVault["ratchet_previous_keys"];
    publish("davidw", rotated);

    restore(sender_store);
    clear_local_ratchet_states();
    const after = await send("after rotation", rotated);

    restore(receiver_store);
    expect(await receive(after, receiver_vault, "m2")).toBe("after rotation");
    await expect(reply("to rotated", receiver_vault)).rejects.toBeInstanceOf(
      RecipientKeyUntrustedError,
    );
  });

  async function receive_rotation(setup: () => void) {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();
    const rotated = make_vault((await generate_ratchet_keys())!);

    rotated.ratchet_previous_keys = [
      key_set_of(sender_vault),
    ] as EncryptedVault["ratchet_previous_keys"];
    publish("davidw", rotated);

    restore(sender_store);
    clear_local_ratchet_states();
    const after = await send("after rotation", rotated);

    restore(receiver_store);
    setup();
    const before = JSON.stringify(stored_ratchet_states());
    const opened = await settle(receive(after, receiver_vault, "m2"));

    return {
      opened,
      replaced: JSON.stringify(stored_ratchet_states()) !== before,
    };
  }

  function pin_owner_key() {
    h.owner_key = "owner-key";
    h.owner_pin = { fingerprint: "owner-fingerprint", conflict: false };
  }

  it("replaces the session for a changed identity bound by a verified signature", async () => {
    const result = await receive_rotation(() => {
      pin_owner_key();
      h.binding = "verified";
    });

    expect(result.opened).toBe("after rotation");
    expect(result.replaced).toBe(true);
  });

  it.each(["tampered", "legacy"] as const)(
    "keeps the session for a changed identity with a %s binding when the owner key is pinned",
    async (binding) => {
      const result = await receive_rotation(() => {
        pin_owner_key();
        h.binding = binding;
      });

      expect(result.opened).toBe("after rotation");
      expect(result.replaced).toBe(false);
    },
  );

  it("keeps the session for a changed identity when the owner key no longer matches its pin", async () => {
    const result = await receive_rotation(() => {
      pin_owner_key();
      h.owner_check = "changed";
    });

    expect(result.opened).toBe("after rotation");
    expect(result.replaced).toBe(false);
  });

  it("keeps the session for a changed identity when the owner key is pinned but unpublished", async () => {
    const result = await receive_rotation(() => {
      h.owner_pin = { fingerprint: "owner-fingerprint", conflict: false };
    });

    expect(result.opened).toBe("after rotation");
    expect(result.replaced).toBe(false);
  });

  function forget_saved_identity() {
    for (const key of [...h.store.keys()]) {
      if (key.startsWith(IDENTITY_PIN_PREFIX)) h.store.delete(key);
    }

    clear_sender_identity_authentication_cache();
  }

  it("replaces the session for a changed identity of a peer with no saved identity or owner key", async () => {
    const result = await receive_rotation(() => {
      forget_saved_identity();
      h.binding = "legacy";
    });

    expect(result.opened).toBe("after rotation");
    expect(result.replaced).toBe(true);
  });

  it.each([null, "late"] as const)(
    "keeps the session for an identity only the directory lists when the owner pin is %s",
    async (owner) => {
      const result = await receive_rotation(() => {
        h.owner_key = "owner-key";
        h.owner_pin = owner && {
          fingerprint: "owner-fingerprint",
          conflict: false,
          late: true,
        };
      });

      expect(result.opened).toBe("after rotation");
      expect(result.replaced).toBe(false);
      expect(get_message_sender_identity("m2")).toBe("unverified");
    },
  );

  function forget_sender_history() {
    for (const key of [...h.store.keys()]) {
      if (key.startsWith(SENDER_HISTORY_PREFIX)) h.store.delete(key);
    }

    clear_sender_identity_authentication_cache();
  }

  it("keeps the session for an unremembered identity with a tampered binding when the owner key is pinned", async () => {
    const result = await receive_rotation(() => {
      forget_sender_history();
      pin_owner_key();
      h.binding = "tampered";
    });

    expect(result.opened).toBe("after rotation");
    expect(result.replaced).toBe(false);
  });

  it("replaces the session for an unremembered identity bound by a verified signature", async () => {
    const result = await receive_rotation(() => {
      forget_sender_history();
      pin_owner_key();
      h.binding = "verified";
    });

    expect(result.opened).toBe("after rotation");
    expect(result.replaced).toBe(true);
  });

  it("keeps the session for a changed identity the directory does not confirm", async () => {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();
    const rotated = make_vault((await generate_ratchet_keys())!);

    restore(sender_store);
    clear_local_ratchet_states();
    publish("davidw", rotated);
    const after = await send("unpublished rotation", rotated);

    h.directory.set("davidw", {
      bundle: {
        user_id: "davidw",
        kem_identity_key: sender_vault.ratchet_identity_public,
        signed_prekey: sender_vault.ratchet_signed_prekey_public,
        signed_prekey_signature: "",
        one_time_prekey: null,
        pq_prekey: null,
        pq_kem_public_key: sender_vault.ratchet_pq_identity_public,
      },
      history: [sender_vault.ratchet_identity_public as string],
    });
    clear_sender_identity_authentication_cache();

    restore(receiver_store);
    const before = JSON.stringify(stored_ratchet_states());

    await expect(receive(after, receiver_vault, "m2")).rejects.toThrow(
      /sender identity mismatch/,
    );
    expect(get_message_sender_identity("m2")).toBe("unverified");
    expect(JSON.stringify(stored_ratchet_states())).toBe(before);
  });

  it("marks a session start unauthenticated when its replay check cannot decide", async () => {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();

    restore(sender_store);
    clear_local_ratchet_states();
    const restarted = await send("unchecked restart", sender_vault);

    restore(receiver_store);
    h.replay_claim = "unknown";

    try {
      const shown = await settle(
        receive(restarted, receiver_vault, "m-unknown"),
      );

      expect(shown).toBe("unchecked restart");
      expect(is_unauthenticated_plaintext(shown!, "m-unknown")).toBe(true);
      expect(get_message_sender_identity("m-unknown")).toBe("unverified");
    } finally {
      h.replay_claim = null;
    }
  });

  it("keeps the session and the one-time prekey when the opening record is disputed", async () => {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();

    restore(sender_store);
    clear_local_ratchet_states();
    const restarted = await send("disputed restart", sender_vault);

    restore(receiver_store);
    const before = JSON.stringify(stored_ratchet_states());

    h.replay_claim = "disputed";
    h.discarded = 0;

    try {
      const shown = await settle(
        receive(restarted, receiver_vault, "m-disputed"),
      );

      expect(shown).toBe("disputed restart");
      expect(is_unauthenticated_plaintext(shown!, "m-disputed")).toBe(true);
      expect(get_message_sender_identity("m-disputed")).toBe("unverified");
      expect(JSON.stringify(stored_ratchet_states())).toBe(before);
      expect(h.discarded).toBe(0);
    } finally {
      h.replay_claim = null;
    }
  });

  async function stored_session() {
    const session = await load_ratchet_state(
      await derive_conversation_id(RECIPIENT, SENDER),
    );

    return session!.serialize();
  }

  async function receive_out_of_order(rotate: boolean) {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();
    const next_vault = rotate
      ? make_vault((await generate_ratchet_keys())!)
      : sender_vault;

    restore(sender_store);
    const late = await send("late", sender_vault);
    const prompt = await send("prompt", sender_vault);

    if (rotate) {
      next_vault.ratchet_previous_keys = [
        key_set_of(sender_vault),
      ] as EncryptedVault["ratchet_previous_keys"];
      publish("davidw", next_vault);
    }

    clear_local_ratchet_states();
    const restarted = await send("restarted", next_vault);

    const restarted_store = snapshot();

    restore(receiver_store);
    expect(await receive(prompt, receiver_vault, "m-prompt")).toBe("prompt");
    expect((await stored_session()).state.skipped_message_keys).toHaveLength(1);

    if (rotate) {
      pin_owner_key();
      h.binding = "verified";
    }

    expect(await receive(restarted, receiver_vault, "m-restarted")).toBe(
      "restarted",
    );

    return { receiver_vault, next_vault, late, restarted_store };
  }

  it("leaves the skipped keys of the earlier identity with its own session", async () => {
    const { receiver_vault, next_vault, late } =
      await receive_out_of_order(true);
    const replaced = await stored_session();

    expect(replaced.state.remote_identity_key).toBe(
      next_vault.ratchet_identity_public,
    );
    expect(replaced.state.skipped_message_keys).toEqual([]);

    expect(await receive(late, receiver_vault, "m-late")).toBe("late");
    expect((await stored_session()).state.remote_identity_key).toBe(
      next_vault.ratchet_identity_public,
    );
  });

  it.each([
    ["this device and the server hold", true],
    ["only the server holds", false],
  ])(
    "opens delayed mail when %s the earlier session",
    async (_holders, kept_here) => {
      const { receiver_vault, next_vault, late, restarted_store } =
        await receive_out_of_order(true);
      const conversation_id = await derive_conversation_id(RECIPIENT, SENDER);
      const receiver_store = snapshot();

      restore(restarted_store);
      const following = await send("following", next_vault);

      restore(receiver_store);
      h.vault = receiver_vault;

      const [earlier] = await load_archived_ratchet_states(conversation_id);
      const server_copy = await earlier.serialize();
      const sync_key = await derive_ratchet_sync_key(
        new Uint8Array(32).fill(5),
        "user-1",
      );

      if (!kept_here) forget_archived_sessions();
      server_copy.state.epoch = 7;
      await sync_ratchet_to_server(
        DoubleRatchet.deserialize(server_copy),
        sync_key,
      );

      const uploaded = vi.mocked(api_client.post).mock.calls.at(-1)![1] as {
        encrypted_state: string;
        state_nonce: string;
      };

      reset_ratchet_sync_memory();
      vi.mocked(api_client.get).mockResolvedValueOnce({
        data: { ...uploaded, state_version: 1 },
      } as never);

      const current = (await load_ratchet_state(conversation_id))!;

      await sync_ratchet_to_server(current, sync_key);
      await save_ratchet_state(current);
      expect((await stored_session()).state.epoch).toBe(7);

      expect(await receive(following, receiver_vault, "m-following")).toBe(
        "following",
      );
      expect(await receive(late, receiver_vault, "m-late")).toBe("late");
    },
  );

  it("never verifies a message of the earlier identity under the new one", async () => {
    const { receiver_vault, next_vault, late } =
      await receive_out_of_order(true);
    const relabeled = JSON.stringify({
      ...JSON.parse(late),
      sender_identity_key: next_vault.ratchet_identity_public,
    });

    await settle(receive(relabeled, receiver_vault, "m-relabeled"));

    expect(get_message_sender_identity("m-relabeled")).not.toBe("verified");
  });

  it("still opens delayed mail after the same identity starts a new chain", async () => {
    const { receiver_vault, late } = await receive_out_of_order(false);

    expect((await stored_session()).state.skipped_message_keys).toHaveLength(1);
    expect(await receive(late, receiver_vault, "m-late")).toBe("late");
  });

  it("replaces the session when the same identity starts a new chain", async () => {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();

    restore(sender_store);
    clear_local_ratchet_states();
    const restarted = await send("restarted", sender_vault);
    const restarted_store = snapshot();

    restore(receiver_store);
    expect(await receive(restarted, receiver_vault, "m2")).toBe("restarted");
    const answer = await reply("to restarted", receiver_vault);

    restore(restarted_store);
    expect(await settle(read_reply(answer, sender_vault, "r2"))).toBe(
      "to restarted",
    );
  });
});

describe("opening message for a new conversation", () => {
  beforeEach(() => {
    h.vault = null;
    h.directory.clear();
    h.history_complete = true;
    h.binding = "verified";
    h.owner_key = null;
    h.owner_pin = null;
    h.owner_check = "ok";
    h.replay_claim = null;
    h.store.clear();
    localStorage.clear();
    reset_ratchet_sync_memory();
    forget_held_sync_floors();
    clear_sender_identity_authentication_cache();
  });

  async function open_first(
    setup: (identity_key: string) => void | Promise<void>,
  ) {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    restore(new Map());
    const first = await send("first", sender_vault);

    restore(new Map());
    clear_ratchet_verification_status();
    h.vault = receiver_vault;
    await setup(sender_vault.ratchet_identity_public as string);

    try {
      const shown = await settle(receive(first, receiver_vault, "m1"));

      return {
        shown,
        unauthenticated:
          shown !== null && is_unauthenticated_plaintext(shown, "m1"),
        saved: stored_ratchet_states().length > 0,
      };
    } finally {
      h.replay_claim = null;
    }
  }

  it("adopts a first session when no owner key is pinned", async () => {
    const result = await open_first(() => {
      h.binding = "legacy";
    });

    expect(result.shown).toBe("first");
    expect(result.saved).toBe(true);
  });

  it("opens but does not adopt a first session that is not bound to the pinned owner key", async () => {
    const result = await open_first(() => {
      h.owner_pin = { fingerprint: "owner-fingerprint", conflict: false };
      h.binding = "tampered";
    });

    expect(result.shown).toBe("first");
    expect(result.unauthenticated).toBe(true);
    expect(get_message_sender_identity("m1")).toBe("unverified");
    expect(result.saved).toBe(false);
  });

  const owner_pins = [
    ["absent", null],
    ["late", { fingerprint: "owner-fingerprint", conflict: false, late: true }],
  ] as const;

  async function place_earlier_identity(identity_key: string) {
    const slot = await open_pin_contact(SENDER);

    await write_contact_entry(SENDER_HISTORY_PREFIX, slot!, [identity_key]);
    await write_contact_entry(SENDER_HISTORY_SOURCE_PREFIX, slot!, {
      [await compute_hash(base64_to_array(identity_key))]: "owner_pin",
    });
  }

  it.each(owner_pins)(
    "adopts a first session from the saved identity when the owner pin is %s",
    async (_name, owner_pin) => {
      const result = await open_first(async (identity_key) => {
        h.owner_key = "owner-key";
        h.owner_pin = owner_pin;
        await check_and_pin_identity(SENDER, identity_key);
      });

      expect(result.shown).toBe("first");
      expect(result.unauthenticated).toBe(false);
      expect(get_message_sender_identity("m1")).toBe("unverified");
      expect(result.saved).toBe(true);
    },
  );

  it.each(owner_pins)(
    "adopts a first session from an earlier identity kept here when the owner pin is %s",
    async (_name, owner_pin) => {
      const other = (await generate_ratchet_keys())!.identity_public;
      const result = await open_first(async (identity_key) => {
        h.owner_key = "owner-key";
        h.owner_pin = owner_pin;
        await check_and_pin_identity(SENDER, other);
        await place_earlier_identity(identity_key);
      });

      expect(result.shown).toBe("first");
      expect(result.unauthenticated).toBe(false);
      expect(result.saved).toBe(true);
    },
  );

  it.each(owner_pins)(
    "opens without adopting an identity only the directory lists when the owner pin is %s",
    async (_name, owner_pin) => {
      const other = (await generate_ratchet_keys())!.identity_public;
      const result = await open_first(async () => {
        h.owner_key = "owner-key";
        h.owner_pin = owner_pin;
        await check_and_pin_identity(SENDER, other);
      });

      expect(result.shown).toBe("first");
      expect(result.unauthenticated).toBe(true);
      expect(get_message_sender_identity("m1")).toBe("unverified");
      expect(result.saved).toBe(false);
    },
  );

  it("discards the one-time prekey when it adopts a first session", async () => {
    h.discarded = 0;

    const result = await open_first(() => {
      h.binding = "legacy";
    });

    expect(result.saved).toBe(true);
    expect(h.discarded).toBe(1);
  });

  it("opens a disputed first session unverified and keeps its one-time prekey", async () => {
    h.discarded = 0;

    const result = await open_first(() => {
      h.binding = "legacy";
      h.replay_claim = "disputed";
    });

    expect(result.shown).toBe("first");
    expect(result.unauthenticated).toBe(true);
    expect(get_message_sender_identity("m1")).toBe("unverified");
    expect(result.saved).toBe(false);
    expect(h.discarded).toBe(0);
  });

  it("shows a first session whose replay check cannot decide without adopting it", async () => {
    const result = await open_first(() => {
      h.replay_claim = "unknown";
    });

    expect(result.shown).toBe("first");
    expect(result.unauthenticated).toBe(true);
    expect(get_message_sender_identity("m1")).toBe("unverified");
    expect(result.saved).toBe(false);
  });

  async function open_chain_after_undecided_start(
    follow_up_claim: "unknown" | "first",
  ) {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    restore(new Map());
    const first = await send("first", sender_vault);
    const second = await send("second", sender_vault);

    restore(new Map());
    clear_ratchet_verification_status();
    h.vault = receiver_vault;
    h.replay_claim = "unknown";

    const opened = await settle(receive(first, receiver_vault, "m1"));

    expect(opened).toBe("first");
    expect(is_unauthenticated_plaintext(opened!, "m1")).toBe(true);
    expect(stored_ratchet_states()).toHaveLength(0);

    h.replay_claim = follow_up_claim;

    const followed = await settle(receive(second, receiver_vault, "m2"));

    return { followed };
  }

  it("does not adopt or verify a follow-up whose own replay check cannot decide", async () => {
    const { followed } = await open_chain_after_undecided_start("unknown");

    expect(followed).toBe("second");
    expect(is_unauthenticated_plaintext(followed!, "m2")).toBe(true);
    expect(get_message_sender_identity("m2")).toBe("unverified");
    expect(stored_ratchet_states()).toHaveLength(0);
  });

  it("adopts a follow-up whose own replay check finds it new and keeps the first-contact mark", async () => {
    const { followed } = await open_chain_after_undecided_start("first");

    expect(followed).toBe("second");
    expect(is_unauthenticated_plaintext(followed!, "m2")).toBe(false);
    expect(get_message_sender_identity("m2")).toBe("unverified");
    expect(stored_ratchet_states().length).toBeGreaterThan(0);
  });
});
