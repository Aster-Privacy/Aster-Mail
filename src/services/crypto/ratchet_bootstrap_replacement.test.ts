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
import type { SerializedState } from "@/services/crypto/double_ratchet";
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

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
  archive_writes_before_failure: null as number | null,
  opening_writes_fail: false,
  session_write_failure: "off" as "off" | "armed" | "next",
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

vi.mock("@/services/crypto/encrypted_storage", async () => {
  const support = (
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store);

  return {
    ...support,
    encrypted_update: async (
      key: string,
      build: (current: unknown) => unknown,
    ) => {
      const next = build(
        h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : null,
      );

      if (Array.isArray(next) && h.archive_writes_before_failure !== null) {
        if (h.archive_writes_before_failure === 0) {
          throw new Error("storage is full");
        }
        h.archive_writes_before_failure -= 1;
      }

      if (
        h.session_write_failure !== "off" &&
        key.startsWith("ratchet_state_")
      ) {
        if (Array.isArray(next)) {
          h.session_write_failure = "next";
        } else if (h.session_write_failure === "next") {
          h.session_write_failure = "off";
          throw new Error("storage is full");
        }
      }

      h.store.set(key, JSON.parse(JSON.stringify(next)));
    },
    encrypted_get: vi.fn(async (key: string) =>
      h.store.has(key)
        ? JSON.parse(JSON.stringify(h.store.get(key)))
        : undefined,
    ),
    encrypted_set: vi.fn(async (key: string, value: unknown) => {
      if (h.opening_writes_fail && key.startsWith("ratchet_session_opened_")) {
        throw new Error("storage is full");
      }

      h.store.set(key, JSON.parse(JSON.stringify(value)));
    }),
    encrypted_delete: vi.fn(async (key: string) => {
      h.store.delete(key);
    }),
  };
});

vi.mock("@/services/crypto/ratchet_plaintext_cache", () => ({
  get_authenticated_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_sender_key: vi.fn(async () => null),
  set_cached_ratchet_plaintext: vi.fn(async () => {}),
  get_cached_ratchet_delivery: vi.fn(async () => null),
  get_cached_ratchet_position: vi.fn(async () => null),
  read_cached_opening: vi.fn(async () => null),
  mark_cached_downgraded: vi.fn(async () => {}),
  mark_cached_unproven: vi.fn(async () => {}),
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
import {
  derive_conversation_id,
  get_sync_encryption_key,
} from "@/services/crypto/ratchet_conversation";
import {
  archive_ratchet_state,
  load_archived_ratchet_states,
  load_ratchet_state,
  save_ratchet_state,
} from "@/services/crypto/ratchet_state_store";
import { DoubleRatchet } from "@/services/crypto/double_ratchet";
import { SKIPPED_KEY_RETENTION_MS } from "@/services/crypto/ratchet_skipped_keys";
import {
  derive_ratchet_sync_key,
  reset_ratchet_sync_memory,
  sync_ratchet_to_server,
} from "@/services/crypto/ratchet_sync";
import { forget_held_sync_floors } from "@/services/crypto/ratchet_sync_floor";
import { set_cached_ratchet_plaintext } from "@/services/crypto/ratchet_plaintext_cache";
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
  reset_storage_name_state,
} from "@/services/crypto/storage_key_names";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
  is_downgraded_plaintext,
  is_repeated_delivery,
  is_unauthenticated_plaintext,
  is_unconfirmed_sender_plaintext,
} from "@/services/crypto/ratchet_verification_status";

interface StoredDevice {
  store: Map<string, unknown>;
  receiver_vault: EncryptedVault;
  sender_vault: EncryptedVault;
  sender_store: Map<string, unknown>;
  waiting: { body: string; envelope: string }[];
  following: { body: string; envelope: string };
}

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

function without_recovery_lane(envelope_json: string): string {
  const envelope = JSON.parse(envelope_json);

  delete envelope.recipients[RECIPIENT].recovery;

  return JSON.stringify(envelope);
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
    h.archive_writes_before_failure = null;
    h.opening_writes_fail = false;
    h.session_write_failure = "off";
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
    h.archive_writes_before_failure = null;
    h.opening_writes_fail = false;
    h.session_write_failure = "off";
    h.store.clear();
    localStorage.clear();
    reset_ratchet_sync_memory();
    forget_held_sync_floors();
    clear_sender_identity_authentication_cache();
  });

  async function establish(start = new Map<string, unknown>()) {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    restore(start);
    const first = await send("first", sender_vault);
    const sender_store = snapshot();

    restore(start);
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

  async function reopen_on_new_device(restarted: boolean) {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    restore(new Map());
    const first = await send("first", sender_vault);
    const sender_store = snapshot();

    restore(new Map());
    expect(await receive(first, receiver_vault, "m1")).toBe("first");
    h.vault = receiver_vault;
    const session = (await load_ratchet_state(
      await derive_conversation_id(RECIPIENT, SENDER),
    ))!;
    const sealed = await session.encrypt("answer");

    await save_ratchet_state(session);
    const answer = build_ratchet_envelope(
      receiver_vault.ratchet_identity_public!,
      { [SENDER]: { ephemeral_key: "", ...sealed } },
    );
    const receiver_store = snapshot();

    restore(sender_store);
    expect(await read_reply(answer, sender_vault, "r1")).toBe("answer");
    const second = await send_in_session("second", sender_vault);

    restore(receiver_store);
    expect(await receive(second, receiver_vault, "m2")).toBe("second");

    const conversation_id = await derive_conversation_id(RECIPIENT, SENDER);
    const current = (await load_ratchet_state(conversation_id))!;
    const server_copy = await current.serialize();

    receiver_vault.data_kek_random = true;
    h.vault = receiver_vault;
    const sync_key = (await get_sync_encryption_key())!;

    reset_ratchet_sync_memory();
    await sync_ratchet_to_server(
      DoubleRatchet.deserialize(server_copy),
      sync_key,
    );
    const uploaded = vi.mocked(api_client.post).mock.calls.at(-1)![1] as object;

    restore(new Map());
    const opening = restarted ? await send("restarted", sender_vault) : first;

    restore(new Map());
    localStorage.clear();
    reset_ratchet_sync_memory();
    forget_held_sync_floors();

    const answer_get = vi.mocked(api_client.get).getMockImplementation()!;

    vi.mocked(api_client.get).mockImplementation((async (
      ...args: Parameters<typeof answer_get>
    ) =>
      args[0].includes("/ratchet/state/")
        ? { data: { ...uploaded, state_version: 1 } }
        : answer_get(...args)) as never);
    vi.mocked(api_client.put).mockClear();
    vi.mocked(api_client.post).mockClear();

    try {
      const shown = await receive(
        opening,
        receiver_vault,
        restarted ? "m3" : "m1",
      );
      const writes = [
        ...vi.mocked(api_client.put).mock.calls,
        ...vi.mocked(api_client.post).mock.calls,
      ].filter(([url]) => String(url).endsWith("/ratchet/state"));

      return { shown, writes, local: stored_ratchet_states() };
    } finally {
      vi.mocked(api_client.get).mockImplementation(answer_get);
    }
  }

  it("keeps the server session when a new device reopens its opening message", async () => {
    const { shown, writes, local } = await reopen_on_new_device(false);

    expect(shown).toBe("first");
    expect(writes).toHaveLength(0);
    expect(local).toHaveLength(0);
  });

  it("saves a new session that the server copy has never received", async () => {
    const { shown, writes, local } = await reopen_on_new_device(true);

    expect(shown).toBe("restarted");
    expect(writes.length).toBeGreaterThan(0);
    expect(local.length).toBeGreaterThan(0);
  });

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

  async function receive_out_of_order(
    rotate: boolean,
    more_delayed: string[] = [],
  ) {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();
    const next_vault = rotate
      ? make_vault((await generate_ratchet_keys())!)
      : sender_vault;

    restore(sender_store);
    const late = without_recovery_lane(await send("late", sender_vault));
    const delayed: string[] = [];

    for (const body of more_delayed) {
      delayed.push(without_recovery_lane(await send(body, sender_vault)));
    }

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
    expect((await stored_session()).state.skipped_message_keys).toHaveLength(
      1 + delayed.length,
    );

    if (rotate) {
      pin_owner_key();
      h.binding = "verified";
    }

    expect(await receive(restarted, receiver_vault, "m-restarted")).toBe(
      "restarted",
    );

    return { receiver_vault, next_vault, late, delayed, restarted_store };
  }

  function make_archived_session_newest() {
    const archives = stored_ratchet_states()
      .map(([, value]) => value)
      .filter((value) => Array.isArray(value)) as {
      state: { created_at: number; skipped_message_keys?: unknown[] };
    }[][];

    expect(archives).toHaveLength(1);

    const [entries] = archives;
    const pending = entries.filter(
      ({ state }) => (state.skipped_message_keys ?? []).length > 0,
    );
    const [other] = entries.filter((entry) => !pending.includes(entry));

    expect(entries).toHaveLength(2);
    expect(pending).toHaveLength(1);
    expect(other.state.skipped_message_keys ?? []).toEqual([]);
    pending[0].state.created_at = Date.now() + 1000;
  }

  function opening_record_key() {
    const keys = [...h.store.keys()].filter((key) =>
      key.startsWith("ratchet_session_opened_"),
    );

    expect(keys).toHaveLength(1);

    return keys[0];
  }

  function restore_ratchet_states(state: Map<string, unknown>) {
    clear_local_ratchet_states();

    for (const [key, value] of state) {
      if (key.startsWith("ratchet_state_")) {
        h.store.set(key, JSON.parse(JSON.stringify(value)));
      }
    }

    reset_ratchet_sync_memory();
    forget_held_sync_floors();
  }

  function expect_unverified(body: string, message_id: string) {
    expect(is_unauthenticated_plaintext(body, message_id)).toBe(true);
    expect(get_message_sender_identity(message_id)).toBe("unverified");
  }

  async function kept_claims(receiver_vault: EncryptedVault) {
    h.vault = receiver_vault;
    await flush_bootstrap_replay();

    return JSON.stringify([
      [...snapshot()].filter(([key]) =>
        key.startsWith("ratchet_bootstrap_seen_"),
      ),
      (receiver_vault as unknown as Record<string, unknown>).bootstrap_seen,
      h.discarded,
    ]);
  }

  async function kept_sessions_and_claims(receiver_vault: EncryptedVault) {
    const claims = await kept_claims(receiver_vault);

    return JSON.stringify([
      stored_ratchet_states(),
      [...snapshot()].filter(
        ([key]) =>
          key.startsWith("ratchet_session_opened_") ||
          key.startsWith("ratchet_sync_floor_"),
      ),
      claims,
    ]);
  }

  interface OriginalOpening {
    message_id: string;
    before: Map<string, unknown>;
    label: ReturnType<typeof label_of>;
  }

  const reopen_checks = new Map<string, () => Promise<void>>();

  afterEach(async () => {
    const checks = [...reopen_checks.values()];

    reopen_checks.clear();

    try {
      for (const check of checks) await check();
    } finally {
      clear_ratchet_verification_status();
      vi.useRealTimers();
    }
  });

  function label_of(body: string, message_id: string) {
    return {
      unauthenticated: is_unauthenticated_plaintext(body, message_id),
      unconfirmed: is_unconfirmed_sender_plaintext(body, message_id),
      downgraded: is_downgraded_plaintext(body, message_id),
      repeated: is_repeated_delivery(message_id),
      identity: get_message_sender_identity(message_id),
    };
  }

  function original_opening(
    body: string,
    message_id: string,
    before: Map<string, unknown>,
  ): OriginalOpening {
    const label = label_of(body, message_id);

    expect(label.repeated).toBe(false);

    return { message_id, before, label };
  }

  function held_skipped_keys() {
    return stored_ratchet_states()
      .flatMap(([, value]) => (Array.isArray(value) ? value : [value]))
      .flatMap(({ state }) => state?.skipped_message_keys ?? []);
  }

  async function expect_original_reopens(
    envelope: string,
    receiver_vault: EncryptedVault,
    body: string,
    original: OriginalOpening,
  ) {
    const vault = receiver_vault as unknown as Record<string, unknown>;
    const { bootstrap_seen } = vault;
    const store = snapshot();

    restore_ratchet_states(original.before);
    expect(await receive(envelope, receiver_vault, original.message_id)).toBe(
      body,
    );
    expect(label_of(body, original.message_id)).toEqual(original.label);

    restore(store);
    reset_ratchet_sync_memory();
    forget_held_sync_floors();
    expect(await receive(envelope, receiver_vault, original.message_id)).toBe(
      body,
    );

    restore(store);
    vault.bootstrap_seen = bootstrap_seen;
    reset_ratchet_sync_memory();
    forget_held_sync_floors();
  }

  async function expect_copy_as_text_only(
    envelope: string,
    receiver_vault: EncryptedVault,
    body: string,
    message_id: string,
    original: OriginalOpening,
  ) {
    const before = await kept_sessions_and_claims(receiver_vault);
    const skipped_keys = held_skipped_keys();
    const discarded = h.discarded;
    const cache_writes = vi.mocked(set_cached_ratchet_plaintext).mock.calls;
    const writes_before = cache_writes.length;

    expect(await receive(envelope, receiver_vault, message_id)).toBe(body);
    expect_unverified(body, message_id);
    expect(is_repeated_delivery(message_id)).toBe(true);
    expect(held_skipped_keys()).toEqual(skipped_keys);
    expect(h.discarded).toBe(discarded);
    expect(await kept_sessions_and_claims(receiver_vault)).toBe(before);

    for (const call of cache_writes.slice(writes_before)) {
      expect(call[2]).toBe(true);
      expect(call[5]).toBeUndefined();
    }

    expect(label_of(body, original.message_id)).toEqual(original.label);
  }

  async function expect_marked_copy(
    envelope: string,
    receiver_vault: EncryptedVault,
    body: string,
    message_id: string,
    original: OriginalOpening,
  ) {
    await expect_copy_as_text_only(
      envelope,
      receiver_vault,
      body,
      message_id,
      original,
    );
    reopen_checks.set(original.message_id, () =>
      expect_original_reopens(envelope, receiver_vault, body, original),
    );
  }

  async function expect_refused_copy(
    envelope: string,
    receiver_vault: EncryptedVault,
    _body: string,
    message_id: string,
  ) {
    expect(
      await settle(receive(envelope, receiver_vault, message_id)),
    ).toBeNull();
  }

  async function expect_opens_with_copies(
    envelope: string,
    receiver_vault: EncryptedVault,
    body: string,
    expect_copy: typeof expect_marked_copy,
  ) {
    const before = snapshot();

    expect(await receive(envelope, receiver_vault, `m-${body}`)).toBe(body);

    const original = original_opening(body, `m-${body}`, before);

    for (const copy of [1, 2]) {
      await expect_copy(
        envelope,
        receiver_vault,
        body,
        `m-${body}-${copy}`,
        original,
      );
    }
  }

  it("opens a delayed message on the next try when its session cannot be settled", async () => {
    clear_ratchet_verification_status();
    const { receiver_vault, late } = await receive_out_of_order(true);
    const before = stored_ratchet_states();
    const adopt = vi
      .spyOn(DoubleRatchet.prototype, "adopt_state")
      .mockImplementationOnce(() => {
        throw new Error("state cannot be settled");
      });

    try {
      expect(await settle(receive(late, receiver_vault, "m-late"))).toBeNull();
      expect(adopt).toHaveBeenCalled();
    } finally {
      adopt.mockRestore();
    }

    expect(stored_ratchet_states()).toEqual(before);
    expect(await receive(late, receiver_vault, "m-late")).toBe("late");
    expect(is_unauthenticated_plaintext("late", "m-late")).toBe(false);
  });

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
    "opens delayed mail and never confirms its copies when %s the earlier session",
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
      server_copy.state.updated_at = Date.now();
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
      await expect_opens_with_copies(
        late,
        receiver_vault,
        "late",
        kept_here ? expect_marked_copy : expect_refused_copy,
      );
      expect(is_unauthenticated_plaintext("late", "m-late")).toBe(!kept_here);
    },
  );

  it("keeps a second session start over a server copy of the first with more steps", async () => {
    const { receiver_vault, sender_vault, sender_store } = await establish();
    const conversation_id = await derive_conversation_id(RECIPIENT, SENDER);
    const receiver_store = snapshot();
    const first_session = await (await load_ratchet_state(
      conversation_id,
    ))!.serialize();

    restore(sender_store);
    clear_local_ratchet_states();
    await new Promise((resolve) => setTimeout(resolve, 5));
    const second_start = await send("second start", sender_vault);

    restore(receiver_store);
    h.vault = receiver_vault;
    first_session.state.epoch = 5;
    receiver_vault.data_kek_random = true;

    const sync_key = await get_sync_encryption_key();
    const response = await upload_server_copy(first_session, sync_key!);
    const answer = vi.mocked(api_client.get).getMockImplementation()!;

    reset_ratchet_sync_memory();
    vi.mocked(api_client.get).mockImplementation((async (
      ...args: Parameters<typeof answer>
    ) =>
      args[0].includes("/ratchet/state/")
        ? response
        : answer(...args)) as never);

    try {
      expect(await receive(second_start, receiver_vault, "m2")).toBe(
        "second start",
      );

      const active = await stored_session();

      expect(active.state.root_key).not.toBe(first_session.state.root_key);
      expect(
        (await load_archived_ratchet_states(conversation_id)).length,
      ).toBeGreaterThan(0);
    } finally {
      vi.mocked(api_client.get).mockImplementation(answer);
    }
  });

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

  it("opens each delayed message and marks its copies after the same identity starts a new chain", async () => {
    const { receiver_vault, late, delayed } = await receive_out_of_order(
      false,
      ["later"],
    );

    await expect_opens_with_copies(
      late,
      receiver_vault,
      "late",
      expect_marked_copy,
    );
    await expect_opens_with_copies(
      delayed[0],
      receiver_vault,
      "later",
      expect_marked_copy,
    );
  });

  it("opens each delayed message and marks its copies when an archived session becomes current", async () => {
    const { receiver_vault, late, delayed } = await receive_out_of_order(true, [
      "later",
    ]);

    make_archived_session_newest();

    await expect_opens_with_copies(
      late,
      receiver_vault,
      "late",
      expect_marked_copy,
    );
    await expect_opens_with_copies(
      delayed[0],
      receiver_vault,
      "later",
      expect_marked_copy,
    );
  });

  it("keeps the replaced session when an archived session becomes current", async () => {
    const { receiver_vault, next_vault, late, restarted_store } =
      await receive_out_of_order(true);
    const receiver_store = snapshot();

    restore(restarted_store);
    const following = await send("following", next_vault);

    restore(receiver_store);
    make_archived_session_newest();

    expect(await receive(late, receiver_vault, "m-late")).toBe("late");
    expect(await receive(following, receiver_vault, "m-following")).toBe(
      "following",
    );
  });

  it("opens pending mail of an identity that returns after another one and marks its copies", async () => {
    const { receiver_vault, next_vault, late, delayed, restarted_store } =
      await receive_out_of_order(true, ["later"]);
    const receiver_store = snapshot();

    restore(restarted_store);
    const following = await send("following", next_vault);

    restore(receiver_store);

    const pending = stored_ratchet_states()
      .flatMap(([, value]) => (Array.isArray(value) ? value : []))
      .filter(({ state }) => state.skipped_message_keys?.length);

    expect(pending).toHaveLength(1);
    pending[0].state.created_at = Date.now() + 1000;

    await expect_opens_with_copies(
      late,
      receiver_vault,
      "late",
      expect_marked_copy,
    );
    expect(await receive(following, receiver_vault, "m-following")).toBe(
      "following",
    );
    await expect_opens_with_copies(
      delayed[0],
      receiver_vault,
      "later",
      expect_marked_copy,
    );
  });

  it("opens a message read in order and marks its copies", async () => {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();

    restore(sender_store);
    const prompt = await send("prompt", sender_vault);
    const next = without_recovery_lane(await send("next", sender_vault));

    restore(receiver_store);
    expect(await receive(prompt, receiver_vault, "m-prompt")).toBe("prompt");
    await expect_opens_with_copies(
      next,
      receiver_vault,
      "next",
      expect_marked_copy,
    );
  });

  it("opens two copies read at the same time and marks one of them", async () => {
    clear_ratchet_verification_status();
    const { receiver_vault, late } = await receive_out_of_order(true);

    make_archived_session_newest();

    const claims = await kept_claims(receiver_vault);
    const before = snapshot();
    const results = await Promise.all([
      settle(receive(late, receiver_vault, "m-copy-1")),
      settle(receive(late, receiver_vault, "m-copy-2")),
    ]);

    expect(results).toEqual(["late", "late"]);

    const marked = ["m-copy-1", "m-copy-2"].filter((message_id) =>
      is_unauthenticated_plaintext("late", message_id),
    );

    expect(marked).toHaveLength(1);
    expect_unverified("late", marked[0]);
    expect(is_repeated_delivery(marked[0])).toBe(true);
    expect(await kept_claims(receiver_vault)).toBe(claims);

    const [opened] = ["m-copy-1", "m-copy-2"].filter(
      (message_id) => message_id !== marked[0],
    );

    await expect_marked_copy(
      late,
      receiver_vault,
      "late",
      "m-copy-3",
      original_opening("late", opened, before),
    );
  });

  it("opens the same item again with the same label and marks another item", async () => {
    clear_ratchet_verification_status();
    const { receiver_vault, late } = await receive_out_of_order(true);
    const before = snapshot();

    expect(await receive(late, receiver_vault, "m-same")).toBe("late");
    const label = get_message_sender_identity("m-same");

    expect(is_unauthenticated_plaintext("late", "m-same")).toBe(false);

    restore_ratchet_states(before);
    expect(await receive(late, receiver_vault, "m-same")).toBe("late");
    expect(is_unauthenticated_plaintext("late", "m-same")).toBe(false);
    expect(get_message_sender_identity("m-same")).toBe(label);

    restore_ratchet_states(before);
    await expect_marked_copy(
      late,
      receiver_vault,
      "late",
      "m-same-copy",
      original_opening("late", "m-same", before),
    );
  });

  it("keeps the normal label when no opening record exists yet and marks later copies", async () => {
    clear_ratchet_verification_status();
    const { receiver_vault, late } = await receive_out_of_order(true);

    h.store.delete(opening_record_key());

    await expect_opens_with_copies(
      late,
      receiver_vault,
      "late",
      expect_marked_copy,
    );
    expect(is_unauthenticated_plaintext("late", "m-late")).toBe(false);
    expect(h.store.get(opening_record_key())).toMatchObject({ f: 0 });
  });

  function filler_openings(count: number, first_time: number) {
    return Array.from({ length: count }, (_, index) => ({
      k: `filler-key-${index}`,
      m: `filler-message-${index}`,
      t: first_time + index,
    }));
  }

  function restart() {
    restore(snapshot());
    reset_ratchet_sync_memory();
    forget_held_sync_floors();
    clear_sender_identity_authentication_cache();
    clear_ratchet_verification_status();
  }

  async function receive_with_following() {
    clear_ratchet_verification_status();
    const { receiver_vault, next_vault, late, restarted_store } =
      await receive_out_of_order(true);
    const receiver_store = snapshot();

    restore(restarted_store);
    const following = await send("following", next_vault);

    restore(receiver_store);

    return { receiver_vault, late, following };
  }

  it("keeps the normal label of delayed mail after more openings than the record lists", async () => {
    const { receiver_vault, late, following } = await receive_with_following();
    const record_key = opening_record_key();

    h.store.set(record_key, { f: 0, e: filler_openings(1024, 1) });
    expect(await receive(following, receiver_vault, "m-following")).toBe(
      "following",
    );

    const record = h.store.get(record_key) as { f: number; e: unknown[] };

    expect(record.f).toBeGreaterThan(0);
    expect(record.e).toHaveLength(1024);

    restart();
    expect(await receive(late, receiver_vault, "m-late")).toBe("late");
    expect(is_unauthenticated_plaintext("late", "m-late")).toBe(false);

    restart();
    expect(await receive(late, receiver_vault, "m-late")).toBe("late");
    expect(is_unauthenticated_plaintext("late", "m-late")).toBe(false);
  });

  it("marks a second item whose first opening is no longer listed", async () => {
    const { receiver_vault, late, following } = await receive_with_following();
    const record_key = opening_record_key();
    const before = snapshot();
    const listed = (state: Map<string, unknown>) =>
      (state.get(record_key) as { e: { k: string; m: string; t: number }[] }).e;
    const earlier = new Set(listed(before).map(({ k }) => k));

    expect(await receive(late, receiver_vault, "m-late")).toBe("late");
    expect(is_unauthenticated_plaintext("late", "m-late")).toBe(false);

    const added = listed(h.store).filter(({ k }) => !earlier.has(k));

    expect(added).toHaveLength(1);
    h.store.set(record_key, {
      f: 0,
      e: [{ ...added[0], t: 1 }, ...filler_openings(1023, 2)],
    });
    expect(await receive(following, receiver_vault, "m-following")).toBe(
      "following",
    );
    expect(listed(h.store).some(({ k }) => k === added[0].k)).toBe(false);

    restart();
    restore_ratchet_states(before);
    expect(await receive(late, receiver_vault, "m-late-copy")).toBe("late");
    expect_unverified("late", "m-late-copy");
  });

  it("opens delayed mail and its copies without confirming them once older openings were dropped", async () => {
    clear_ratchet_verification_status();
    const { receiver_vault, next_vault, late, restarted_store } =
      await receive_out_of_order(true);
    const receiver_store = snapshot();

    restore(restarted_store);
    const following = await send("following", next_vault);

    restore(receiver_store);
    h.store.set(opening_record_key(), { f: Date.now(), e: [] });

    const before = snapshot();

    expect(await receive(following, receiver_vault, "m-following")).toBe(
      "following",
    );
    expect(is_unauthenticated_plaintext("following", "m-following")).toBe(
      false,
    );

    expect(await receive(late, receiver_vault, "m-dropped")).toBe("late");
    expect_unverified("late", "m-dropped");

    clear_ratchet_verification_status();
    restore_ratchet_states(before);
    expect(await receive(late, receiver_vault, "m-dropped")).toBe("late");
    expect_unverified("late", "m-dropped");

    restore_ratchet_states(before);
    await expect_marked_copy(
      late,
      receiver_vault,
      "late",
      "m-dropped-copy",
      original_opening("late", "m-dropped", before),
    );
  });

  async function start_again(bodies: string[]) {
    clear_ratchet_verification_status();
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();
    const mail: string[] = [];

    restore(sender_store);
    clear_local_ratchet_states();
    for (const body of bodies) mail.push(await send(body, sender_vault));
    restore(receiver_store);

    return { receiver_vault, mail };
  }

  it("keeps the normal label of a new session once older openings were dropped", async () => {
    const { receiver_vault, mail } = await start_again(["restarted"]);
    const restarted = without_recovery_lane(mail[0]);
    const dropped = { f: Date.now(), e: [] };

    h.store.set(opening_record_key(), dropped);
    expect(await receive(restarted, receiver_vault, "m-restarted")).toBe(
      "restarted",
    );
    expect(is_unauthenticated_plaintext("restarted", "m-restarted")).toBe(
      false,
    );

    h.store.set(opening_record_key(), dropped);
    expect(
      await settle(receive(restarted, receiver_vault, "m-restarted-copy")),
    ).toBeNull();
  });

  it("does not confirm a new session whose replay check cannot decide once older openings were dropped", async () => {
    const { receiver_vault, mail } = await start_again(["restarted"]);

    h.store.set(opening_record_key(), { f: Date.now(), e: [] });
    h.replay_claim = "unknown";

    try {
      expect(
        await receive(
          without_recovery_lane(mail[0]),
          receiver_vault,
          "m-restarted",
        ),
      ).toBe("restarted");
      expect_unverified("restarted", "m-restarted");
    } finally {
      h.replay_claim = null;
    }
  });

  it("opens a second item without changing the session or using a one-time prekey", async () => {
    const { receiver_vault, mail } = await start_again(["restarted", "next"]);

    expect(await receive(mail[0], receiver_vault, "m-restarted")).toBe(
      "restarted",
    );
    expect(await receive(mail[1], receiver_vault, "m-next")).toBe("next");

    const before = JSON.stringify(stored_ratchet_states());

    h.discarded = 0;
    expect(await receive(mail[1], receiver_vault, "m-next-copy")).toBe("next");
    expect(JSON.stringify(stored_ratchet_states())).toBe(before);
    expect(h.discarded).toBe(0);
  });

  it("opens a second item without a recovery lane and leaves the session and the claims as they were", async () => {
    const { receiver_vault, mail } = await start_again(["restarted", "next"]);
    const next = without_recovery_lane(mail[1]);
    const kept = () =>
      JSON.stringify(
        [...snapshot()]
          .filter(
            ([key]) =>
              key.startsWith("ratchet_state_") ||
              key.startsWith("ratchet_bootstrap_seen_"),
          )
          .sort(([left], [right]) => left.localeCompare(right)),
      );

    expect(await receive(mail[0], receiver_vault, "m-restarted")).toBe(
      "restarted",
    );
    expect(await receive(next, receiver_vault, "m-next")).toBe("next");

    const before = kept();

    expect(before).toContain("ratchet_bootstrap_seen_");
    h.discarded = 0;

    for (const message_id of ["m-next-copy", "m-next-third"]) {
      expect(await receive(next, receiver_vault, message_id)).toBe("next");
      expect_unverified("next", message_id);
      expect(kept()).toBe(before);
    }
    expect(h.discarded).toBe(0);

    expect(await receive(next, receiver_vault, "m-next")).toBe("next");
    expect(is_unauthenticated_plaintext("next", "m-next")).toBe(false);
  });

  function lane_records() {
    return JSON.stringify(
      [...snapshot()]
        .filter(([key]) => key.startsWith("ratchet_lane_"))
        .sort(([left], [right]) => left.localeCompare(right)),
    );
  }

  async function expect_copy_leaves_lane_records(
    envelope: string,
    receiver_vault: EncryptedVault,
    body: string,
    original: OriginalOpening,
  ) {
    const records = lane_records();

    await expect_copy_as_text_only(
      envelope,
      receiver_vault,
      body,
      `${original.message_id}-copy`,
      original,
    );
    expect(lane_records()).toBe(records);
  }

  it.each([
    ["with", false],
    ["without", true],
  ])(
    "marks a second item that has a recovery lane when the first was opened %s one",
    async (_lane, first_without_lane) => {
      const { receiver_vault, mail } = await start_again(["restarted", "next"]);
      const next = first_without_lane
        ? without_recovery_lane(mail[1])
        : mail[1];

      expect(await receive(mail[0], receiver_vault, "m-restarted")).toBe(
        "restarted",
      );

      const before = snapshot();

      expect(await receive(next, receiver_vault, "m-next")).toBe("next");

      const original = original_opening("next", "m-next", before);

      expect(original.label.unauthenticated).toBe(false);

      await expect_copy_leaves_lane_records(
        mail[1],
        receiver_vault,
        "next",
        original,
      );

      restart();
      expect(await receive(next, receiver_vault, "m-next")).toBe("next");
      expect(label_of("next", "m-next")).toEqual(original.label);
      restart();
      expect(
        await settle(receive(mail[1], receiver_vault, "m-next-copy")),
      ).toBeNull();

      restart();
      expect(await receive(next, receiver_vault, "m-next")).toBe("next");
      expect(label_of("next", "m-next")).toEqual(original.label);
    },
  );

  it.each(["unknown", "disputed"] as const)(
    "marks a second first message that has a recovery lane when its replay check is %s",
    async (replay_claim) => {
      const { receiver_vault, mail } = await start_again(["restarted"]);
      const before = snapshot();

      expect(await receive(mail[0], receiver_vault, "m-restarted")).toBe(
        "restarted",
      );

      const original = original_opening("restarted", "m-restarted", before);

      expect(original.label.unauthenticated).toBe(false);
      restart();
      expect(await receive(mail[0], receiver_vault, "m-restarted")).toBe(
        "restarted",
      );
      expect(label_of("restarted", "m-restarted")).toEqual(original.label);
      h.replay_claim = replay_claim;

      try {
        await expect_copy_leaves_lane_records(
          mail[0],
          receiver_vault,
          "restarted",
          original,
        );
      } finally {
        h.replay_claim = null;
      }

      restart();
      expect(await receive(mail[0], receiver_vault, "m-restarted")).toBe(
        "restarted",
      );
      expect(label_of("restarted", "m-restarted")).toEqual(original.label);
    },
  );

  async function upload_server_copy(
    state: Awaited<ReturnType<DoubleRatchet["serialize"]>>,
    sync_key: Awaited<ReturnType<typeof derive_ratchet_sync_key>>,
  ) {
    reset_ratchet_sync_memory();
    await sync_ratchet_to_server(DoubleRatchet.deserialize(state), sync_key);

    const uploaded = vi.mocked(api_client.post).mock.calls.at(-1)![1] as {
      encrypted_state: string;
      state_nonce: string;
    };

    reset_ratchet_sync_memory();

    return { data: { ...uploaded, state_version: 1 } };
  }

  it.each([
    ["the same", false],
    ["a higher", true],
  ])(
    "never confirms another copy of a dropped opening after a server copy at %s epoch",
    async (_epoch, higher) => {
      clear_ratchet_verification_status();
      const { receiver_vault, sender_vault, sender_store, receiver_store } =
        await establish();
      const conversation_id = await derive_conversation_id(RECIPIENT, SENDER);
      const read_record = () =>
        h.store.get(opening_record_key()) as {
          f: number;
          e: { k: string; m: string; t: number }[];
        };

      restore(sender_store);
      const target = without_recovery_lane(await send("target", sender_vault));
      const next = without_recovery_lane(await send("next", sender_vault));

      restore(receiver_store);
      h.vault = receiver_vault;
      const server_copy = await stored_session();
      const known = new Set(
        [...h.store.entries()]
          .filter(([key]) => key.startsWith("ratchet_session_opened_"))
          .flatMap(([, value]) => (value as { e: { k: string }[] }).e)
          .map(({ k }) => k),
      );

      expect(await receive(target, receiver_vault, "m-target")).toBe("target");

      const added = read_record().e.filter(({ k }) => !known.has(k));

      expect(added).toHaveLength(1);
      h.store.set(opening_record_key(), {
        f: 0,
        e: [
          { ...added[0], t: 1 },
          ...Array.from({ length: 1023 }, (_, index) => ({
            k: `filler-key-${index}`,
            m: `filler-message-${index}`,
            t: index + 2,
          })),
        ],
      });

      expect(await receive(next, receiver_vault, "m-next")).toBe("next");
      expect(read_record().f).toBeGreaterThan(0);
      expect(read_record().e).toHaveLength(1024);
      expect(read_record().e.some(({ k }) => k === added[0].k)).toBe(false);

      const before = await stored_session();
      const copy_epoch = higher ? 7 : before.state.epoch;

      expect(before.state.epoch).toBeLessThan(7);
      server_copy.state.epoch = copy_epoch;
      server_copy.state.updated_at = Date.now();

      const sync_key = await derive_ratchet_sync_key(
        new Uint8Array(32).fill(5),
        "user-1",
      );
      const response = await upload_server_copy(server_copy, sync_key);

      vi.mocked(api_client.get).mockResolvedValueOnce(response as never);

      const current = (await load_ratchet_state(conversation_id))!;

      await sync_ratchet_to_server(current, sync_key);
      await save_ratchet_state(current);
      expect((await stored_session()).state.epoch).toBe(copy_epoch);

      const shown = await settle(
        receive(target, receiver_vault, "m-target-copy"),
      );

      expect(
        shown === null || is_unauthenticated_plaintext(shown, "m-target-copy"),
      ).toBe(true);
    },
  );

  it("marks copies of a recorded message when a server copy still holds its key", async () => {
    const { receiver_vault, late, delayed } = await receive_out_of_order(true, [
      "later",
    ]);
    const conversation_id = await derive_conversation_id(RECIPIENT, SENDER);
    const earlier = await Promise.all(
      (await load_archived_ratchet_states(conversation_id)).map((session) =>
        session.serialize(),
      ),
    );
    const server_copy = earlier.find(
      ({ state }) => (state.skipped_message_keys ?? []).length > 0,
    )!;

    expect(server_copy.state.skipped_message_keys).toHaveLength(2);
    const before = snapshot();

    expect(await receive(late, receiver_vault, "m-late")).toBe("late");

    const original = original_opening("late", "m-late", before);

    forget_archived_sessions();
    receiver_vault.data_kek_random = true;
    h.vault = receiver_vault;

    const sync_key = await get_sync_encryption_key();

    expect(sync_key).not.toBeNull();
    server_copy.state.epoch = 7;

    const response = await upload_server_copy(server_copy, sync_key!);
    const answer = vi.mocked(api_client.get).getMockImplementation()!;

    vi.mocked(api_client.get).mockImplementation((async (
      ...args: Parameters<typeof answer>
    ) =>
      args[0].includes("/ratchet/state/")
        ? response
        : answer(...args)) as never);

    try {
      for (const copy of [1, 2]) {
        await expect_marked_copy(
          late,
          receiver_vault,
          "late",
          `m-late-${copy}`,
          original,
        );
      }

      await expect_opens_with_copies(
        delayed[0],
        receiver_vault,
        "later",
        expect_refused_copy,
      );
      expect_unverified("later", "m-later");
      await expect_marked_copy(
        late,
        receiver_vault,
        "late",
        "m-late-3",
        original,
      );
    } finally {
      vi.mocked(api_client.get).mockImplementation(answer);
    }
  });

  it("opens a delayed message on the next try when its server copy cannot be settled", async () => {
    const { receiver_vault, late } = await receive_out_of_order(true);
    const conversation_id = await derive_conversation_id(RECIPIENT, SENDER);
    const earlier = await Promise.all(
      (await load_archived_ratchet_states(conversation_id)).map((session) =>
        session.serialize(),
      ),
    );
    const server_copy = earlier.find(
      ({ state }) => (state.skipped_message_keys ?? []).length > 0,
    )!;
    const envelope = JSON.parse(late);

    envelope.recipients[RECIPIENT].ephemeral_key = "";
    forget_archived_sessions();
    receiver_vault.data_kek_random = true;
    h.vault = receiver_vault;

    const sync_key = await get_sync_encryption_key();

    expect(sync_key).not.toBeNull();

    const response = await upload_server_copy(server_copy, sync_key!);
    const answer = vi.mocked(api_client.get).getMockImplementation()!;
    const adopt = vi.spyOn(DoubleRatchet.prototype, "adopt_state");

    vi.mocked(api_client.get).mockImplementation((async (
      ...args: Parameters<typeof answer>
    ) =>
      args[0].includes("/ratchet/state/")
        ? response
        : answer(...args)) as never);

    try {
      const before = stored_ratchet_states();
      const delayed = JSON.stringify(envelope);

      adopt.mockImplementationOnce(() => {
        throw new Error("state cannot be settled");
      });
      await expect(
        receive(delayed, receiver_vault, "m-late"),
      ).rejects.toMatchObject({ name: "FloorUnsettledError" });
      expect(stored_ratchet_states()).toEqual(before);
      expect(await receive(delayed, receiver_vault, "m-late")).toBe("late");
    } finally {
      adopt.mockRestore();
      vi.mocked(api_client.get).mockImplementation(answer);
    }
  });

  async function absorb_response(
    response: Awaited<ReturnType<typeof upload_server_copy>>,
    sync_key: Awaited<ReturnType<typeof derive_ratchet_sync_key>>,
  ) {
    vi.mocked(api_client.get).mockResolvedValueOnce(response as never);

    const current = (await load_ratchet_state(
      await derive_conversation_id(RECIPIENT, SENDER),
    ))!;

    await sync_ratchet_to_server(current, sync_key);
    await save_ratchet_state(current);
  }

  async function absorb_server_copy(
    state: Awaited<ReturnType<DoubleRatchet["serialize"]>>,
  ) {
    const sync_key = await derive_ratchet_sync_key(
      new Uint8Array(32).fill(5),
      "user-1",
    );
    const response = await upload_server_copy(state, sync_key);

    await absorb_response(response, sync_key);
  }

  async function send_in_session(body: string, sender_vault: EncryptedVault) {
    h.vault = sender_vault;

    const session = (await load_ratchet_state(
      await derive_conversation_id(SENDER, RECIPIENT),
    ))!;
    const sealed = await session.encrypt(body);

    await save_ratchet_state(session);

    return build_ratchet_envelope(sender_vault.ratchet_identity_public!, {
      [RECIPIENT]: { ephemeral_key: "", ...sealed },
    });
  }

  function expect_one_session_turn(envelopes: string[]) {
    const sent = envelopes.map(
      (envelope) => parse_ratchet_envelope(envelope)!.recipients[RECIPIENT],
    );

    for (const data of sent) {
      expect(data.ephemeral_key).toBe("");
      expect(data.pq_ciphertext).toBeUndefined();
      expect(data.x3dh_v).toBeUndefined();
      expect(data.recovery).toBeUndefined();
    }

    expect(new Set(sent.map(({ header }) => header.dh_public)).size).toBe(1);
    expect(sent.map(({ header }) => header.message_number)).toEqual(
      sent.map((_, index) => index),
    );
  }

  async function receive_chain(bodies: string[]) {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();
    const mail: Record<string, string> = {};

    restore(sender_store);
    for (const body of bodies) {
      mail[body] = await send_in_session(body, sender_vault);
    }
    expect_one_session_turn(bodies.map((body) => mail[body]));

    restore(receiver_store);
    h.vault = receiver_vault;

    return { receiver_vault, mail, earlier_copy: await stored_session() };
  }

  async function place_server_copy(
    copy: Awaited<ReturnType<DoubleRatchet["serialize"]>>,
    higher: boolean,
  ) {
    const current = await stored_session();

    expect(current.state.epoch).toBeLessThan(7);
    expect(copy.state.root_key).not.toBe(current.state.root_key);
    copy.state.epoch = higher ? 7 : current.state.epoch;
    copy.state.updated_at = current.state.updated_at + (higher ? 0 : 1000);
    await absorb_server_copy(copy);

    const merged = await stored_session();

    expect(merged.state.root_key).toBe(copy.state.root_key);
    expect(merged.state.epoch).toBe(copy.state.epoch);
  }

  it.each([
    ["a higher epoch", true, true],
    ["the same epoch and a later update", false, true],
    ["a higher epoch and no opening record", true, false],
    ["the same epoch, a later update and no opening record", false, false],
  ])(
    "shows an already read message without confirming it after a server copy with %s",
    async (_copy, higher, record_kept) => {
      clear_ratchet_verification_status();
      const { receiver_vault, mail, earlier_copy } = await receive_chain([
        "target",
        "next",
        "following",
      ]);

      expect(await receive(mail.target, receiver_vault, "m-target")).toBe(
        "target",
      );
      expect(await receive(mail.next, receiver_vault, "m-next")).toBe("next");

      const record_key = opening_record_key();

      if (record_kept) h.store.set(record_key, { f: Date.now(), e: [] });
      else h.store.delete(record_key);

      await place_server_copy(earlier_copy, higher);

      expect(await receive(mail.target, receiver_vault, "m-copy")).toBe(
        "target",
      );
      expect_unverified("target", "m-copy");
      expect(
        await settle(receive(mail.target, receiver_vault, "m-copy-2")),
      ).toBeNull();

      expect(await receive(mail.following, receiver_vault, "m-following")).toBe(
        "following",
      );
      expect(is_unauthenticated_plaintext("following", "m-following")).toBe(
        false,
      );
    },
  );

  it.each([
    ["a higher epoch", true],
    ["the same epoch and a later update", false],
  ])(
    "keeps the normal label of the next message after a server copy with %s",
    async (_copy, higher) => {
      clear_ratchet_verification_status();
      const { receiver_vault, mail, earlier_copy } = await receive_chain([
        "one",
        "two",
        "three",
      ]);

      expect(await receive(mail.one, receiver_vault, "m-one")).toBe("one");
      expect(await receive(mail.two, receiver_vault, "m-two")).toBe("two");
      await place_server_copy(earlier_copy, higher);

      expect(await receive(mail.three, receiver_vault, "m-three")).toBe(
        "three",
      );
      expect(is_unauthenticated_plaintext("three", "m-three")).toBe(false);
    },
  );

  it.each([
    ["a higher epoch", true],
    ["the same epoch and a later update", false],
  ])(
    "keeps the normal label of delayed mail after a server copy with %s",
    async (_copy, higher) => {
      clear_ratchet_verification_status();
      const { receiver_vault, mail, earlier_copy } = await receive_chain([
        "late",
        "prompt",
      ]);

      expect(await receive(mail.prompt, receiver_vault, "m-prompt")).toBe(
        "prompt",
      );
      h.store.set(opening_record_key(), { f: Date.now(), e: [] });
      await place_server_copy(earlier_copy, higher);
      expect((await stored_session()).state.skipped_message_keys).toHaveLength(
        1,
      );

      const before = snapshot();

      expect(await receive(mail.late, receiver_vault, "m-late")).toBe("late");
      expect(is_unauthenticated_plaintext("late", "m-late")).toBe(false);
      await expect_marked_copy(
        mail.late,
        receiver_vault,
        "late",
        "m-late-copy",
        original_opening("late", "m-late", before),
      );
    },
  );

  it("shows an already read message without confirming it when a server copy restores the receive chain", async () => {
    clear_ratchet_verification_status();
    const { receiver_vault, mail } = await receive_chain([
      "one",
      "two",
      "three",
    ]);

    expect(await receive(mail.one, receiver_vault, "m-one")).toBe("one");
    const server_copy = await stored_session();

    expect(await receive(mail.two, receiver_vault, "m-two")).toBe("two");
    h.store.set(opening_record_key(), { f: Date.now(), e: [] });

    const local = await stored_session();

    expect(local.state.root_key).toBe(server_copy.state.root_key);
    local.state.received_chains = [
      ...(local.state.received_chains ?? []),
      {
        dh_public: local.state.dh_remote_public!,
        next: local.state.recv_message_number,
      },
    ];
    local.state.chain_key_recv = null;
    await save_ratchet_state(DoubleRatchet.deserialize(local));
    await absorb_server_copy(server_copy);
    expect((await stored_session()).state).toMatchObject({
      chain_key_recv: server_copy.state.chain_key_recv,
      recv_message_number: 1,
    });

    expect(await receive(mail.two, receiver_vault, "m-copy")).toBe("two");
    expect_unverified("two", "m-copy");
    expect(await receive(mail.three, receiver_vault, "m-three")).toBe("three");
    expect(is_unauthenticated_plaintext("three", "m-three")).toBe(false);
  });

  it("keeps the normal label while two devices read the same conversation", async () => {
    clear_ratchet_verification_status();
    const { receiver_vault, mail } = await receive_chain([
      "one",
      "two",
      "three",
      "four",
    ]);
    const sync_key = await derive_ratchet_sync_key(
      new Uint8Array(32).fill(5),
      "user-1",
    );
    const device = "shared";
    const read = async (_reader: string, body: string) => {
      expect(
        await receive(mail[body], receiver_vault, `${device}-${body}`),
      ).toBe(body);
      expect(is_unauthenticated_plaintext(body, `${device}-${body}`)).toBe(
        false,
      );
    };
    const switch_device = (store: Map<string, unknown>) => {
      clear_ratchet_verification_status();
      restore(store);
      reset_ratchet_sync_memory();
      forget_held_sync_floors();
    };
    const start = snapshot();

    await read("laptop", "one");
    await read("laptop", "two");
    let laptop = snapshot();

    switch_device(start);
    await read("tablet", "one");
    const from_tablet = await upload_server_copy(
      await stored_session(),
      sync_key,
    );
    const tablet = snapshot();

    switch_device(laptop);
    await absorb_response(from_tablet, sync_key);
    expect((await stored_session()).state.recv_message_number).toBe(1);
    await read("laptop", "three");
    const from_laptop = await upload_server_copy(
      await stored_session(),
      sync_key,
    );

    laptop = snapshot();

    switch_device(tablet);
    await absorb_response(from_laptop, sync_key);
    await read("tablet", "two");
    await read("tablet", "four");

    switch_device(laptop);
    await read("laptop", "four");
  });

  it("keeps the normal label while two devices read in order and sync between messages", async () => {
    clear_ratchet_verification_status();
    const bodies = ["one", "two", "three"];
    const { receiver_vault, mail } = await receive_chain(bodies);
    const sync_key = await derive_ratchet_sync_key(
      new Uint8Array(32).fill(5),
      "user-1",
    );
    const start = snapshot();
    const stores = { laptop: start, tablet: start };
    const unverified: string[] = [];
    let server_copy: Awaited<ReturnType<typeof upload_server_copy>> | null =
      null;

    for (const body of bodies) {
      for (const device of ["laptop", "tablet"] as const) {
        const message_id = `m-${body}`;

        clear_ratchet_verification_status();
        restore(stores[device]);
        reset_ratchet_sync_memory();
        forget_held_sync_floors();
        if (server_copy) await absorb_response(server_copy, sync_key);

        expect(await receive(mail[body], receiver_vault, message_id)).toBe(
          body,
        );
        if (is_unauthenticated_plaintext(body, message_id)) {
          unverified.push(`${device}-${body}`);
        }

        server_copy = await upload_server_copy(
          await stored_session(),
          sync_key,
        );
        stores[device] = snapshot();
      }
    }

    expect(unverified).toEqual([]);
  });

  it("opens a delayed message whose key is only in the copy of another device", async () => {
    clear_ratchet_verification_status();
    const { receiver_vault, mail } = await receive_chain([
      "late",
      "second",
      "third",
    ]);
    const start = snapshot();

    expect(await receive(mail.second, receiver_vault, "tablet-second")).toBe(
      "second",
    );
    const own_session = await stored_session();

    own_session.state.skipped_message_keys = [];
    await save_ratchet_state(DoubleRatchet.deserialize(own_session));
    expect((await stored_session()).state).toMatchObject({
      recv_message_number: 2,
      skipped_message_keys: [],
    });
    const tablet = snapshot();

    restore(start);
    reset_ratchet_sync_memory();
    forget_held_sync_floors();
    for (const body of ["second", "third"]) {
      expect(await receive(mail[body], receiver_vault, `laptop-${body}`)).toBe(
        body,
      );
    }

    const shared = await stored_session();

    expect(held_marks(shared)).toEqual({ 0: false });
    shared.state.updated_at = own_session.state.updated_at + 1000;
    receiver_vault.data_kek_random = true;
    h.vault = receiver_vault;

    const response = await upload_server_copy(
      shared,
      (await get_sync_encryption_key())!,
    );
    const answer = vi.mocked(api_client.get).getMockImplementation()!;

    restore(tablet);
    reset_ratchet_sync_memory();
    forget_held_sync_floors();
    vi.mocked(api_client.get).mockImplementation((async (
      ...args: Parameters<typeof answer>
    ) =>
      args[0].includes("/ratchet/state/")
        ? response
        : answer(...args)) as never);

    try {
      expect(await receive(mail.late, receiver_vault, "tablet-late")).toBe(
        "late",
      );
      expect_unverified("late", "tablet-late");
      expect((await stored_session()).state.root_key).toBe(
        shared.state.root_key,
      );
      expect(
        await settle(receive(mail.late, receiver_vault, "tablet-late-2")),
      ).toBeNull();
    } finally {
      vi.mocked(api_client.get).mockImplementation(answer);
    }
  });

  function held_marks(state: SerializedState) {
    return Object.fromEntries(
      (state.state.skipped_message_keys ?? []).map((key) => [
        key.message_number,
        key.replayed === true,
      ]),
    );
  }

  async function save_and_reload() {
    await save_ratchet_state(DoubleRatchet.deserialize(await stored_session()));
    restore_ratchet_states(snapshot());
  }

  async function absorb_plain_copy(other_epoch: boolean) {
    const copy = await stored_session();

    for (const key of copy.state.skipped_message_keys) {
      delete key.replayed;
      key.timestamp += 1;
    }

    if (other_epoch) {
      copy.state.root_key = Buffer.from(new Uint8Array(32).fill(9)).toString(
        "base64",
      );
      copy.state.epoch = (copy.state.epoch ?? 0) + 5;
    }

    await absorb_server_copy(copy);
    expect((await stored_session()).state.root_key).toBe(copy.state.root_key);
  }

  it.each([
    ["at once", () => Promise.resolve()],
    ["after a save and a reload", save_and_reload],
    ["after a merge with a plain copy", () => absorb_plain_copy(false)],
    [
      "after a merge with a plain copy of a later epoch",
      () => absorb_plain_copy(true),
    ],
  ])(
    "shows already read messages without confirming them once a newer one was read, %s",
    async (_step, step) => {
      clear_ratchet_verification_status();
      const { receiver_vault, mail, earlier_copy } = await receive_chain([
        "zero",
        "one",
        "two",
      ]);

      expect(await receive(mail.zero, receiver_vault, "m-zero")).toBe("zero");
      expect(await receive(mail.one, receiver_vault, "m-one")).toBe("one");
      h.store.delete(opening_record_key());
      await place_server_copy(earlier_copy, true);

      expect(await receive(mail.two, receiver_vault, "m-two")).toBe("two");
      expect(is_unauthenticated_plaintext("two", "m-two")).toBe(false);
      await step();
      expect(held_marks(await stored_session())).toEqual({ 0: true, 1: true });

      for (const body of ["zero", "one"]) {
        expect(await receive(mail[body], receiver_vault, `m-${body}-2`)).toBe(
          body,
        );
        expect_unverified(body, `m-${body}-2`);
        expect(
          await settle(receive(mail[body], receiver_vault, `m-${body}-3`)),
        ).toBeNull();
      }
    },
  );

  it("keeps the normal label of a held delayed message next to already read ones", async () => {
    clear_ratchet_verification_status();
    const { receiver_vault, mail, earlier_copy } = await receive_chain([
      "late",
      "second",
      "prompt",
    ]);

    expect(await receive(mail.second, receiver_vault, "m-second")).toBe(
      "second",
    );
    h.store.delete(opening_record_key());
    await place_server_copy(earlier_copy, true);
    expect(await receive(mail.prompt, receiver_vault, "m-prompt")).toBe(
      "prompt",
    );

    const session = await stored_session();

    expect(session.state.skipped_message_keys).toHaveLength(2);
    expect(held_marks(session)).toEqual({ 0: false, 1: true });

    expect(await receive(mail.late, receiver_vault, "m-late")).toBe("late");
    expect(is_unauthenticated_plaintext("late", "m-late")).toBe(false);
    expect(
      await settle(receive(mail.late, receiver_vault, "m-late-2")),
    ).toBeNull();
    expect(await receive(mail.second, receiver_vault, "m-second-2")).toBe(
      "second",
    );
    expect_unverified("second", "m-second-2");
  });

  async function with_server_answer(
    response: Awaited<ReturnType<typeof upload_server_copy>>,
    run: () => Promise<void>,
  ) {
    const answer = vi.mocked(api_client.get).getMockImplementation()!;

    vi.mocked(api_client.get).mockImplementation((async (
      ...args: Parameters<typeof answer>
    ) =>
      args[0].includes("/ratchet/state/")
        ? response
        : answer(...args)) as never);

    try {
      await run();
    } finally {
      vi.mocked(api_client.get).mockImplementation(answer);
    }
  }

  function switch_to_device(store: Map<string, unknown>) {
    clear_ratchet_verification_status();
    restore(store);
    reset_ratchet_sync_memory();
    forget_held_sync_floors();
  }

  async function read_while_other_device_holds_key() {
    clear_ratchet_verification_status();
    const bodies = ["zero", "one", "two", "three"];
    const { receiver_vault, mail } = await receive_chain([...bodies, "four"]);
    const start = snapshot();

    for (const body of bodies) {
      expect(await receive(mail[body], receiver_vault, `m-${body}`)).toBe(body);
      expect(is_unauthenticated_plaintext(body, `m-${body}`)).toBe(false);
    }

    const own_session = await stored_session();
    const own_store = snapshot();

    switch_to_device(start);
    expect(await receive(mail.four, receiver_vault, "m-four")).toBe("four");

    const shared = await stored_session();

    shared.state.skipped_message_keys =
      shared.state.skipped_message_keys.filter(
        ({ message_number }) => message_number === 3,
      );
    expect(held_marks(shared)).toEqual({ 3: false });
    shared.state.updated_at = own_session.state.updated_at + 1000;
    receiver_vault.data_kek_random = true;
    h.vault = receiver_vault;

    const response = await upload_server_copy(
      shared,
      (await get_sync_encryption_key())!,
    );

    switch_to_device(own_store);
    expect(held_marks(await stored_session())).toEqual({});

    return { receiver_vault, mail, response };
  }

  it("keeps the normal label of a turn another device read and synced first", async () => {
    clear_ratchet_verification_status();
    const bodies = ["one", "two", "three"];
    const { receiver_vault, mail } = await receive_chain(bodies);
    const sync_key = await derive_ratchet_sync_key(
      new Uint8Array(32).fill(5),
      "user-1",
    );
    const start = snapshot();

    for (const body of bodies) {
      expect(await receive(mail[body], receiver_vault, `m-${body}`)).toBe(body);
    }

    const response = await upload_server_copy(await stored_session(), sync_key);

    switch_to_device(start);
    await absorb_response(response, sync_key);

    for (const body of bodies) {
      expect(await receive(mail[body], receiver_vault, `m-${body}`)).toBe(body);
      expect(is_unauthenticated_plaintext(body, `m-${body}`)).toBe(false);
      expect(
        await settle(receive(mail[body], receiver_vault, `m-${body}-2`)),
      ).toBeNull();
    }
  });

  it("does not open a read message again when another device still holds its key", async () => {
    const { receiver_vault, mail, response } =
      await read_while_other_device_holds_key();

    await with_server_answer(response, async () => {
      expect(
        await settle(receive(mail.three, receiver_vault, "m-three-2")),
      ).toBeNull();
    });
  });

  it("shows a read message without confirming it when only another device holds its key and no opening record is left", async () => {
    const { receiver_vault, mail, response } =
      await read_while_other_device_holds_key();

    h.store.delete(opening_record_key());

    await with_server_answer(response, async () => {
      expect(await receive(mail.three, receiver_vault, "m-three-2")).toBe(
        "three",
      );
      expect_unverified("three", "m-three-2");
      expect(
        await settle(receive(mail.three, receiver_vault, "m-three-3")),
      ).toBeNull();
    });
  });

  it("keeps the label of a message opened again with a key from another device", async () => {
    const { receiver_vault, mail, response } =
      await read_while_other_device_holds_key();

    await with_server_answer(response, async () => {
      expect(await receive(mail.three, receiver_vault, "m-three")).toBe(
        "three",
      );
      expect(is_unauthenticated_plaintext("three", "m-three")).toBe(false);
    });
  });

  function reached_on(session: SerializedState, chain: string | null) {
    return (session.reached_chains ?? [])
      .filter(({ dh_public }) => dh_public === chain)
      .map(({ from, to }) => [from, to]);
  }

  async function hold_marked_keys() {
    clear_ratchet_verification_status();
    const { receiver_vault, mail, earlier_copy } = await receive_chain([
      "zero",
      "one",
      "two",
      "three",
    ]);

    expect(await receive(mail.zero, receiver_vault, "m-zero")).toBe("zero");
    expect(await receive(mail.one, receiver_vault, "m-one")).toBe("one");
    h.store.delete(opening_record_key());
    await place_server_copy(earlier_copy, true);
    expect(await receive(mail.two, receiver_vault, "m-two")).toBe("two");
    expect(held_marks(await stored_session())).toEqual({ 0: true, 1: true });

    return { receiver_vault, mail, earlier_copy };
  }

  async function archive_current_session() {
    const session = await stored_session();

    await archive_ratchet_state(session);

    for (const [key, value] of stored_ratchet_states()) {
      if (!Array.isArray(value)) h.store.delete(key);
    }

    reset_ratchet_sync_memory();
    forget_held_sync_floors();
    expect(
      await load_ratchet_state(await derive_conversation_id(RECIPIENT, SENDER)),
    ).toBeNull();
  }

  it.each([
    ["one server copy", 1, false],
    ["two server copies in a row", 2, false],
    ["two server copies, an archive and a return", 2, true],
  ])(
    "keeps its marks and reached positions after %s",
    async (_steps, copies, archived) => {
      const { receiver_vault, mail, earlier_copy } = await hold_marked_keys();
      const chain = (await stored_session()).state.dh_remote_public;

      expect(reached_on(await stored_session(), chain)).toEqual([[0, 3]]);

      for (let copy = 0; copy < copies; copy++) {
        await absorb_plain_copy(copy === 1);
        expect(held_marks(await stored_session())).toEqual({
          0: true,
          1: true,
        });
      }

      if (archived) await archive_current_session();

      expect(await receive(mail.three, receiver_vault, "m-three")).toBe(
        "three",
      );
      expect(is_unauthenticated_plaintext("three", "m-three")).toBe(false);

      expect(held_marks(await stored_session())).toEqual({ 0: true, 1: true });
      expect(reached_on(await stored_session(), chain)).toEqual([[0, 4]]);

      expect(await receive(mail.zero, receiver_vault, "m-zero-2")).toBe("zero");
      expect_unverified("zero", "m-zero-2");

      h.store.delete(opening_record_key());
      earlier_copy.state.epoch = 20;
      await absorb_server_copy(earlier_copy);
      expect((await stored_session()).state.root_key).toBe(
        earlier_copy.state.root_key,
      );
      expect(held_marks(await stored_session())).toEqual({ 1: true });
      expect(reached_on(await stored_session(), chain)).toEqual([[0, 4]]);

      expect(await receive(mail.three, receiver_vault, "m-three-2")).toBe(
        "three",
      );
      expect_unverified("three", "m-three-2");
    },
  );

  it("shares neither its marks nor its reached positions", async () => {
    clear_ratchet_verification_status();
    const { receiver_vault, mail, earlier_copy } = await receive_chain([
      "zero",
      "one",
    ]);
    const sync_key = await derive_ratchet_sync_key(
      new Uint8Array(32).fill(5),
      "user-1",
    );
    const start = snapshot();

    expect(await receive(mail.zero, receiver_vault, "m-zero")).toBe("zero");
    h.store.delete(opening_record_key());
    await place_server_copy(earlier_copy, true);
    expect(await receive(mail.one, receiver_vault, "m-one")).toBe("one");

    const session = await stored_session();

    const chain = session.state.dh_remote_public;

    expect(held_marks(session)).toEqual({ 0: true });
    expect(reached_on(session, chain)).toEqual([[0, 2]]);

    const response = await upload_server_copy(session, sync_key);

    switch_to_device(start);
    await absorb_response(response, sync_key);

    const absorbed = await stored_session();

    expect(absorbed.state.root_key).toBe(session.state.root_key);
    expect(held_marks(absorbed)).toEqual({ 0: false });
    expect(JSON.stringify(absorbed)).not.toContain("replayed");
    expect(reached_on(absorbed, chain)).toEqual([]);
  });

  it("keeps the normal label when no reached positions are stored yet", async () => {
    clear_ratchet_verification_status();
    const { receiver_vault, mail } = await receive_chain([
      "zero",
      "one",
      "two",
      "three",
    ]);

    expect(await receive(mail.zero, receiver_vault, "m-zero")).toBe("zero");

    for (const [key, value] of stored_ratchet_states()) {
      for (const entry of [value].flat() as SerializedState[]) {
        delete entry.reached_chains;
      }
      h.store.set(key, value);
    }
    expect((await stored_session()).reached_chains).toBeUndefined();

    expect(await receive(mail.two, receiver_vault, "m-two")).toBe("two");
    expect(is_unauthenticated_plaintext("two", "m-two")).toBe(false);

    const session = await stored_session();

    expect(held_marks(session)).toEqual({ 1: false });
    expect(session.reached_chains).toHaveLength(1);
    expect(session.reached_chains![0]).toMatchObject({ from: 1, to: 3 });

    for (const body of ["one", "three"]) {
      expect(await receive(mail[body], receiver_vault, `m-${body}`)).toBe(body);
      expect(is_unauthenticated_plaintext(body, `m-${body}`)).toBe(false);
    }
  });

  it("opens a message again after a second copy of it was opened", async () => {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    restore(new Map());
    const one = without_recovery_lane(await send("one", sender_vault));
    const two = without_recovery_lane(await send("two", sender_vault));

    switch_to_device(new Map());
    expect(await receive(one, receiver_vault, "m-one")).toBe("one");
    expect(await receive(two, receiver_vault, "m-two")).toBe("two");
    expect(await receive(two, receiver_vault, "m-two-copy")).toBe("two");
    expect_unverified("two", "m-two-copy");

    expect(await receive(two, receiver_vault, "m-two")).toBe("two");
    expect(is_unauthenticated_plaintext("two", "m-two")).toBe(false);
  });

  it.each([
    ["in the same run", false],
    ["after a restart", true],
  ])("opens a second copy unconfirmed %s", async (_when, restarted) => {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    restore(new Map());
    const one = without_recovery_lane(await send("one", sender_vault));
    const two = without_recovery_lane(await send("two", sender_vault));

    switch_to_device(new Map());
    expect(await receive(one, receiver_vault, "m-one")).toBe("one");
    expect(await receive(two, receiver_vault, "m-two")).toBe("two");
    expect(await receive(two, receiver_vault, "m-two-copy")).toBe("two");
    expect_unverified("two", "m-two-copy");

    if (restarted) switch_to_device(snapshot());

    for (const message_id of ["m-two-copy", "m-two-third", "m-two-copy"]) {
      expect(await receive(two, receiver_vault, message_id)).toBe("two");
      expect_unverified("two", message_id);
    }
    expect(await receive(two, receiver_vault, "m-two")).toBe("two");
    expect(is_unauthenticated_plaintext("two", "m-two")).toBe(false);
  });

  it.each([
    ["in the same run", false],
    ["after a restart", true],
  ])(
    "keeps a second copy of the message that started the session closed %s",
    async (_when, restarted) => {
      const receiver_vault = make_vault((await generate_ratchet_keys())!);
      const sender_vault = make_vault((await generate_ratchet_keys())!);

      publish("hello", receiver_vault);
      publish("davidw", sender_vault);

      restore(new Map());
      const one = without_recovery_lane(await send("one", sender_vault));
      const two = without_recovery_lane(await send("two", sender_vault));

      switch_to_device(new Map());
      expect(await receive(one, receiver_vault, "m-one")).toBe("one");
      expect(await receive(two, receiver_vault, "m-two")).toBe("two");

      if (restarted) switch_to_device(snapshot());

      for (const message_id of ["m-one-copy", "m-one-third"]) {
        expect(
          await settle(receive(one, receiver_vault, message_id)),
        ).toBeNull();
      }
    },
  );

  it("opens an opening message once when the session of another device is already past it", async () => {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    restore(new Map());
    const one = without_recovery_lane(await send("one", sender_vault));
    const two = without_recovery_lane(await send("two", sender_vault));

    for (const envelope of [one, two]) {
      expect(
        parse_ratchet_envelope(envelope)!.recipients[RECIPIENT].ephemeral_key,
      ).not.toBe("");
    }

    switch_to_device(new Map());
    expect(await receive(one, receiver_vault, "m-one")).toBe("one");
    const { state, conversation_id } = await stored_session();

    switch_to_device(new Map());
    await save_ratchet_state(
      DoubleRatchet.deserialize({ state, conversation_id }),
    );
    const adopted = JSON.stringify(stored_ratchet_states());

    expect(await receive(one, receiver_vault, "m-one")).toBe("one");
    expect(is_unauthenticated_plaintext("one", "m-one")).toBe(false);
    expect(JSON.stringify(stored_ratchet_states())).toBe(adopted);

    expect(await receive(two, receiver_vault, "m-two")).toBe("two");
    expect(is_unauthenticated_plaintext("two", "m-two")).toBe(false);
    expect((await stored_session()).state.recv_message_number).toBe(2);

    expect(await settle(receive(one, receiver_vault, "m-one-2"))).toBeNull();

    const kept = () =>
      JSON.stringify([
        stored_ratchet_states(),
        [...snapshot()].filter(([key]) =>
          key.startsWith("ratchet_bootstrap_seen_"),
        ),
        (receiver_vault as unknown as Record<string, unknown>).bootstrap_seen,
      ]);
    const before = kept();

    expect(before).toContain("ratchet_bootstrap_seen_");
    expect(await receive(two, receiver_vault, "m-two-2")).toBe("two");
    expect_unverified("two", "m-two-2");
    expect(kept()).toBe(before);
  });

  describe.each([
    ["a server session that replaces the current one", "server", 0, false],
    ["an older server session", "server", -1000, true],
    ["an archived session", "archive", 0, true],
    ["an archived session that becomes current", "archive", 1000, false],
  ])("opening through %s", (_path, source, age, stays_archived) => {
    async function open_through_copy(
      run: (
        mail: Record<string, string>,
        receiver_vault: EncryptedVault,
      ) => Promise<void>,
    ) {
      clear_ratchet_verification_status();
      const { receiver_vault, mail, earlier_copy } = await receive_chain([
        "one",
        "two",
        "three",
      ]);

      expect(await receive(mail.one, receiver_vault, "m-one")).toBe("one");
      expect(await receive(mail.two, receiver_vault, "m-two")).toBe("two");
      h.store.delete(opening_record_key());

      const current = await stored_session();

      current.state.received_chains = [
        ...(current.state.received_chains ?? []),
        {
          dh_public: current.state.dh_remote_public!,
          next: current.state.recv_message_number,
        },
      ];
      current.state.chain_key_recv = null;
      await save_ratchet_state(DoubleRatchet.deserialize(current));
      earlier_copy.state.created_at = current.state.created_at + age;

      if (source === "archive") {
        await archive_ratchet_state(earlier_copy);
        await run(mail, receiver_vault);

        return;
      }

      earlier_copy.state.epoch = 7;
      receiver_vault.data_kek_random = true;
      h.vault = receiver_vault;

      const response = await upload_server_copy(
        earlier_copy,
        (await get_sync_encryption_key())!,
      );
      const answer = vi.mocked(api_client.get).getMockImplementation()!;

      vi.mocked(api_client.get).mockImplementation((async (
        ...args: Parameters<typeof answer>
      ) =>
        args[0].includes("/ratchet/state/")
          ? response
          : answer(...args)) as never);

      try {
        await run(mail, receiver_vault);
      } finally {
        vi.mocked(api_client.get).mockImplementation(answer);
      }
    }

    it("shows an already read message without confirming it", async () => {
      await open_through_copy(async (mail, receiver_vault) => {
        expect(await receive(mail.one, receiver_vault, "m-one-2")).toBe("one");
        expect_unverified("one", "m-one-2");
      });
    });

    it("keeps the normal label of a new message and marks the ones before it", async () => {
      await open_through_copy(async (mail, receiver_vault) => {
        const before = await stored_session();

        expect(await receive(mail.three, receiver_vault, "m-three")).toBe(
          "three",
        );
        expect(is_unauthenticated_plaintext("three", "m-three")).toBe(false);
        expect(
          (await stored_session()).state.root_key === before.state.root_key,
        ).toBe(stays_archived);

        expect(await receive(mail.one, receiver_vault, "m-one-2")).toBe("one");
        expect_unverified("one", "m-one-2");
      });
    });
  });

  it.each([
    ["read", true],
    ["written", false],
  ])(
    "opens mail and its copies without confirming them when the opening record cannot be %s",
    async (_failure, unreadable) => {
      clear_ratchet_verification_status();
      const { receiver_vault, late } = await receive_out_of_order(true);
      const record_key = opening_record_key();

      if (unreadable) h.store.set(record_key, null);
      else h.opening_writes_fail = true;

      const record = JSON.stringify(h.store.get(record_key));
      const before = snapshot();

      expect(await receive(late, receiver_vault, "m-held")).toBe("late");
      expect(label_of("late", "m-held")).toMatchObject({
        unauthenticated: false,
        unconfirmed: true,
        identity: "unverified",
      });
      expect(JSON.stringify(h.store.get(record_key))).toBe(record);

      clear_ratchet_verification_status();
      restore_ratchet_states(before);
      expect(await receive(late, receiver_vault, "m-held")).toBe("late");
      expect(label_of("late", "m-held")).toMatchObject({
        unauthenticated: false,
        unconfirmed: true,
        identity: "unverified",
      });

      restore_ratchet_states(before);
      await expect_marked_copy(
        late,
        receiver_vault,
        "late",
        "m-held-copy",
        original_opening("late", "m-held", before),
      );
    },
  );

  it.each([
    ["the archive cannot be saved", 0],
    ["the archive cannot be cleaned up", 1],
  ])(
    "keeps delayed mail readable and marks its copies when %s",
    async (_failure, writes_before_failure) => {
      const { receiver_vault, late, delayed } = await receive_out_of_order(
        true,
        ["later"],
      );

      make_archived_session_newest();
      h.archive_writes_before_failure = writes_before_failure;

      const before = snapshot();
      const first = await settle(
        receive(late, receiver_vault, "m-interrupted"),
      );

      h.archive_writes_before_failure = null;

      if (first === null) {
        await expect_opens_with_copies(
          late,
          receiver_vault,
          "late",
          expect_marked_copy,
        );
      } else {
        expect(first).toBe("late");
        await expect_marked_copy(
          late,
          receiver_vault,
          "late",
          "m-late-again",
          original_opening("late", "m-interrupted", before),
        );
      }

      await expect_opens_with_copies(
        delayed[0],
        receiver_vault,
        "later",
        expect_marked_copy,
      );
    },
  );

  async function receive_without_session_write(
    envelope: string,
    receiver_vault: EncryptedVault,
    message_id: string,
    failure: "armed" | "next" = "armed",
  ) {
    h.session_write_failure = failure;

    const shown = await settle(receive(envelope, receiver_vault, message_id));
    const left = h.session_write_failure;

    h.session_write_failure = "off";
    expect(left).toBe("off");
    expect(shown).toBeNull();
  }

  it("keeps all mail readable and never confirms a copy when a new session cannot be saved after the archive", async () => {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();

    restore(sender_store);
    const late = without_recovery_lane(await send("late", sender_vault));
    const prompt = without_recovery_lane(await send("prompt", sender_vault));

    clear_local_ratchet_states();
    const restarted = without_recovery_lane(
      await send("restarted", sender_vault),
    );

    restore(receiver_store);

    expect(await receive(prompt, receiver_vault, "m-prompt")).toBe("prompt");

    await receive_without_session_write(
      restarted,
      receiver_vault,
      "m-restarted",
    );

    await expect_opens_with_copies(
      late,
      receiver_vault,
      "late",
      expect_marked_copy,
    );
    await expect_opens_with_copies(
      restarted,
      receiver_vault,
      "restarted",
      expect_refused_copy,
    );
    await expect_refused_copy(
      prompt,
      receiver_vault,
      "prompt",
      "m-prompt-copy",
    );
  });

  it("keeps all mail readable and marks its copies when an archived session cannot be saved as current after the archive", async () => {
    const { receiver_vault, late, delayed } = await receive_out_of_order(true, [
      "later",
    ]);

    make_archived_session_newest();
    await receive_without_session_write(late, receiver_vault, "m-late");

    await expect_opens_with_copies(
      delayed[0],
      receiver_vault,
      "later",
      expect_marked_copy,
    );
    await expect_opens_with_copies(
      late,
      receiver_vault,
      "late",
      expect_marked_copy,
    );
  });

  it.each([
    ["stays archived", 0, true],
    ["becomes current", 1000, false],
  ])(
    "keeps the normal label of an unread message opened through an archived session that %s when another device was already past it",
    async (_outcome, age, stays_archived) => {
      clear_ratchet_verification_status();
      const bodies = ["one", "two", "three"];
      const { receiver_vault, mail, earlier_copy } =
        await receive_chain(bodies);
      const start = snapshot();

      for (const body of bodies) {
        expect(await receive(mail[body], receiver_vault, `other-${body}`)).toBe(
          body,
        );
      }

      const { state, conversation_id } = await stored_session();

      switch_to_device(start);
      await save_ratchet_state(
        DoubleRatchet.deserialize({ state, conversation_id }),
      );
      earlier_copy.state.created_at = state.created_at + age;
      await archive_ratchet_state(earlier_copy);

      const loaded = await stored_session();

      expect(loaded.state).toMatchObject({
        recv_message_number: 3,
        skipped_message_keys: [],
      });
      expect(reached_on(loaded, loaded.state.dh_remote_public)).toEqual([]);

      expect(await receive(mail.two, receiver_vault, "m-two")).toBe("two");
      expect(is_unauthenticated_plaintext("two", "m-two")).toBe(false);
      expect(
        (await stored_session()).state.root_key === loaded.state.root_key,
      ).toBe(stays_archived);
      expect(
        await settle(receive(mail.two, receiver_vault, "m-two-copy")),
      ).toBeNull();
    },
  );

  async function place_archived_session_with_pending_key() {
    const { receiver_vault, late, delayed } = await receive_out_of_order(true, [
      "later",
    ]);

    make_archived_session_newest();

    return {
      receiver_vault,
      opened: { body: "late", envelope: late },
      waiting: { body: "later", envelope: delayed[0] },
      expect_copy: expect_marked_copy,
      expect_held_copy: expect_marked_copy,
    };
  }

  async function place_archived_session_before_chain() {
    const bodies = ["one", "two", "three"];
    const { receiver_vault, mail, earlier_copy } = await receive_chain(bodies);
    const start = snapshot();

    for (const body of bodies) {
      expect(await receive(mail[body], receiver_vault, `other-${body}`)).toBe(
        body,
      );
    }

    const { state, conversation_id } = await stored_session();

    switch_to_device(start);
    await save_ratchet_state(
      DoubleRatchet.deserialize({
        state,
        conversation_id,
        reached_chains: [
          {
            session_binding: state.session_binding,
            remote_identity_key: state.remote_identity_key,
            dh_public: state.dh_remote_public!,
            from: 0,
            to: 1,
          },
        ],
      }),
    );
    earlier_copy.state.created_at = state.created_at + 1000;
    await archive_ratchet_state(earlier_copy);

    return {
      receiver_vault,
      opened: { body: "two", envelope: mail.two },
      waiting: { body: "three", envelope: mail.three },
      reached: { body: "one", envelope: mail.one },
      expect_copy: expect_refused_copy,
      expect_held_copy: expect_copy_as_text_only,
    };
  }

  async function count_archived_openings(envelope: string) {
    const { header, ciphertext, nonce, kc } =
      parse_ratchet_envelope(envelope)!.recipients[RECIPIENT];
    const archived = await load_archived_ratchet_states(
      await derive_conversation_id(RECIPIENT, SENDER),
    );
    const shown = await Promise.all(
      archived.map((session) =>
        session.decrypt({ header, ciphertext, nonce, kc }).catch(() => null),
      ),
    );

    expect(archived.length).toBeGreaterThan(0);

    return shown.filter((text) => text !== null).length;
  }

  it.each([
    ["a pending key", place_archived_session_with_pending_key],
    ["a new chain", place_archived_session_before_chain],
  ])(
    "keeps no archived copy of a message key after %s makes its session current",
    async (_source, place) => {
      const { receiver_vault, opened, waiting, expect_copy } = await place();

      expect(await count_archived_openings(opened.envelope)).toBe(1);
      await expect_opens_with_copies(
        opened.envelope,
        receiver_vault,
        opened.body,
        expect_copy,
      );
      expect(await count_archived_openings(opened.envelope)).toBe(0);
      await expect_opens_with_copies(
        waiting.envelope,
        receiver_vault,
        waiting.body,
        expect_copy,
      );
    },
  );

  it.each([
    ["a pending key", place_archived_session_with_pending_key],
    ["a new chain", place_archived_session_before_chain],
  ])(
    "clears the archived copy at the next save when it stays after %s makes its session current",
    async (_source, place) => {
      const { receiver_vault, opened, waiting, expect_copy, expect_held_copy } =
        await place();

      h.archive_writes_before_failure = 1;

      const before = snapshot();
      const shown = await settle(
        receive(opened.envelope, receiver_vault, "m-opened"),
      );
      const writes_left = h.archive_writes_before_failure;

      h.archive_writes_before_failure = null;
      expect(writes_left).toBe(0);
      expect(shown).toBe(opened.body);

      const original = original_opening(opened.body, "m-opened", before);

      expect(await count_archived_openings(opened.envelope)).toBe(1);
      expect(original.label.unauthenticated).toBe(false);
      await expect_held_copy(
        opened.envelope,
        receiver_vault,
        opened.body,
        "m-opened-copy",
        original,
      );

      await expect_opens_with_copies(
        waiting.envelope,
        receiver_vault,
        waiting.body,
        expect_copy,
      );
      expect(await count_archived_openings(opened.envelope)).toBe(0);
      await expect_copy(
        opened.envelope,
        receiver_vault,
        opened.body,
        "m-opened-late",
        original,
      );
    },
  );

  it("opens a message again when an archived session that starts a new chain cannot be saved", async () => {
    const { receiver_vault, opened, waiting } =
      await place_archived_session_before_chain();

    await receive_without_session_write(
      opened.envelope,
      receiver_vault,
      `m-${opened.body}`,
    );
    await expect_opens_with_copies(
      opened.envelope,
      receiver_vault,
      opened.body,
      expect_refused_copy,
    );
    await expect_opens_with_copies(
      waiting.envelope,
      receiver_vault,
      waiting.body,
      expect_refused_copy,
    );
  });

  it.each([
    ["a pending key", place_archived_session_with_pending_key],
    ["a new chain", place_archived_session_before_chain],
  ])(
    "opens a message again after a restart when the session with %s could not be saved",
    async (_source, place) => {
      const { receiver_vault, opened, waiting, expect_copy } = await place();

      await receive_without_session_write(
        opened.envelope,
        receiver_vault,
        `m-${opened.body}`,
      );
      switch_to_device(snapshot());

      await expect_opens_with_copies(
        opened.envelope,
        receiver_vault,
        opened.body,
        expect_copy,
      );
      await expect_opens_with_copies(
        waiting.envelope,
        receiver_vault,
        waiting.body,
        expect_copy,
      );
    },
  );

  it("opens a delayed message after a merge and a restart when only the archived copy holds its key", async () => {
    const { receiver_vault, mail } = await receive_chain([
      "one",
      "two",
      "three",
    ]);

    expect(await receive(mail.two, receiver_vault, "m-two")).toBe("two");

    const held = await stored_session();

    expect(held.state.skipped_message_keys).toHaveLength(1);
    await save_ratchet_state(
      DoubleRatchet.deserialize({
        ...held,
        state: { ...held.state, skipped_message_keys: [] },
      }),
    );
    await archive_ratchet_state(held);
    await absorb_server_copy(await stored_session());
    expect(await receive(mail.three, receiver_vault, "m-three")).toBe("three");
    expect((await stored_session()).state.skipped_message_keys).toEqual([]);

    switch_to_device(snapshot());
    await expect_opens_with_copies(
      mail.one,
      receiver_vault,
      "one",
      expect_refused_copy,
    );
  });

  async function place_archived_session_over_older_one() {
    const { receiver_vault, mail } = await receive_chain([
      "one",
      "two",
      "three",
    ]);

    expect(await receive(mail.two, receiver_vault, "m-two")).toBe("two");

    const held = await stored_session();

    expect(held.state.skipped_message_keys).toHaveLength(1);
    await save_ratchet_state(
      DoubleRatchet.deserialize({
        ...held,
        state: {
          ...held.state,
          root_key: Buffer.from(new Uint8Array(32).fill(9)).toString("base64"),
          created_at: held.state.created_at - 1000,
          skipped_message_keys: [],
        },
      }),
    );
    await archive_ratchet_state(held);
    expect(await count_archived_openings(mail.one)).toBe(1);

    const server_copy = structuredClone(held);

    server_copy.state.skipped_message_keys = [];

    return { receiver_vault, mail, server_copy };
  }

  it("opens a delayed message when a server copy without its key becomes current after a save that failed", async () => {
    const { receiver_vault, mail, server_copy } =
      await place_archived_session_over_older_one();

    await receive_without_session_write(mail.one, receiver_vault, "m-one");
    await place_server_copy(server_copy, true);
    expect((await stored_session()).state.skipped_message_keys).toEqual([]);
    expect(await receive(mail.three, receiver_vault, "m-three")).toBe("three");

    switch_to_device(snapshot());
    await expect_opens_with_copies(
      mail.one,
      receiver_vault,
      "one",
      expect_refused_copy,
    );
    expect(await count_archived_openings(mail.one)).toBe(0);
  });

  it("never brings back a used key when a server copy arrives before the archive is cleared", async () => {
    const { receiver_vault, mail, server_copy } =
      await place_archived_session_over_older_one();

    h.archive_writes_before_failure = 1;
    expect(await receive(mail.one, receiver_vault, "m-one")).toBe("one");
    expect(h.archive_writes_before_failure).toBe(0);
    h.archive_writes_before_failure = null;
    expect(await count_archived_openings(mail.one)).toBe(1);

    await absorb_server_copy(server_copy);
    expect(await count_archived_openings(mail.one)).toBe(0);
    await expect_refused_copy(mail.one, receiver_vault, "one", "m-one-copy");
  });

  it("keeps reached positions when an archived session becomes current", async () => {
    const { receiver_vault, opened, reached } =
      await place_archived_session_before_chain();

    expect(await receive(opened.envelope, receiver_vault, "m-opened")).toBe(
      opened.body,
    );
    expect(is_unauthenticated_plaintext(opened.body, "m-opened")).toBe(false);
    expect(held_marks(await stored_session())).toEqual({ 0: true });

    expect(await receive(reached.envelope, receiver_vault, "m-reached")).toBe(
      reached.body,
    );
    expect_unverified(reached.body, "m-reached");
  });

  it.each([
    ["the current session", false],
    ["an archived session", true],
  ])(
    "opens mail that arrives 29 days late with a key held by %s and marks its copies",
    async (_holder, rotate) => {
      clear_ratchet_verification_status();
      const { receiver_vault, late } = await receive_out_of_order(rotate);

      vi.useFakeTimers({
        now: Date.now() + SKIPPED_KEY_RETENTION_MS - 24 * 60 * 60 * 1000,
        toFake: ["Date"],
      });
      switch_to_device(snapshot());

      await expect_opens_with_copies(
        late,
        receiver_vault,
        "late",
        expect_marked_copy,
      );
      expect(is_unauthenticated_plaintext("late", "m-late")).toBe(false);
    },
  );

  describe("session state stored by version 1.5.3", () => {
    const entry_fields: Record<string, string[] | null> = {
      storage_name_key_: null,
      ratchet_sender_identity_history_: null,
      ratchet_sender_identity_source_: null,
      ratchet_conversation_index_: null,
      ratchet_bootstrap_seen_: ["f", "e"],
      ratchet_first_contact_: ["pending", "confirmed"],
      ratchet_identity_pin_: [
        "fingerprint",
        "verified",
        "pinned_at",
        "pq_seen",
        "pq_signed_seen",
        "x3dh_seen",
        "keys_digest",
      ],
    };
    const current_fields = [
      "state",
      "conversation_id",
      "write_revision",
      "write_token",
    ];
    const archived_fields = ["state", "conversation_id", "archived_at"];
    const session_fields = [
      "dh_keypair",
      "dh_remote_public",
      "root_key",
      "chain_key_send",
      "chain_key_recv",
      "send_message_number",
      "recv_message_number",
      "previous_chain_length",
      "epoch",
      "skipped_message_keys",
      "version",
      "dirty_since_sync",
      "created_at",
      "updated_at",
      "remote_identity_key",
    ];
    const answered_fields = [
      "header_bound",
      "key_committed",
      "account_unbound",
    ];
    const bootstrap_fields = [
      "ephemeral_key",
      "pq_ciphertext",
      "pq_key_id",
      "sender_identity_key",
      "recipient_identity_key",
      "recipient_pq_identity_key",
      "x3dh_version",
    ];
    const skipped_key_fields = [
      "dh_public",
      "message_number",
      "message_key",
      "timestamp",
    ];

    function only_fields(value: unknown, fields: string[]) {
      const source = value as Record<string, unknown>;

      expect(Object.keys(source)).toEqual(expect.arrayContaining(fields));

      return Object.fromEntries(fields.map((field) => [field, source[field]]));
    }

    function stored_session_entry(value: unknown, fields: string[]) {
      const entry = only_fields(value, fields);
      const { state } = value as SerializedState;

      return {
        ...entry,
        state: {
          ...only_fields(state, [
            ...session_fields,
            ...(state.bootstrap ? ["bootstrap"] : answered_fields),
          ]),
          ...(state.bootstrap
            ? { bootstrap: only_fields(state.bootstrap, bootstrap_fields) }
            : {}),
          skipped_message_keys: state.skipped_message_keys.map((key) =>
            only_fields(key, skipped_key_fields),
          ),
        },
      };
    }

    function as_stored_by_1_5_3(state: Map<string, unknown>) {
      const kept = new Map<string, unknown>();

      for (const [key, value] of state) {
        if (key.startsWith("ratchet_bootstrap_seen_secret_")) continue;

        if (key.startsWith("ratchet_state_")) {
          kept.set(
            key,
            Array.isArray(value)
              ? value.map((entry) =>
                  stored_session_entry(entry, archived_fields),
                )
              : stored_session_entry(value, current_fields),
          );
          continue;
        }

        const prefix = Object.keys(entry_fields).find((name) =>
          key.startsWith(name),
        );

        if (!prefix) continue;

        const fields = entry_fields[prefix];

        kept.set(key, fields ? only_fields(value, fields) : value);

        if (prefix === "ratchet_bootstrap_seen_") {
          kept.set(key, {
            f: 0,
            e: (value as { e: unknown[] }).e.map((opening) =>
              only_fields(opening, ["k", "m", "t"]),
            ),
          });
        }
      }

      return kept;
    }

    function hold_waiting_keys_twice(store: Map<string, unknown>) {
      const entries = [...store.entries()]
        .filter(([key]) => key.startsWith("ratchet_state_"))
        .map(([, value]) => value);
      const current = entries.find(
        (value) => !Array.isArray(value),
      ) as SerializedState;
      const holder = (
        entries.filter(Array.isArray).flat() as SerializedState[]
      ).find(({ state }) => state.skipped_message_keys.length > 0)!;

      expect(current.state.skipped_message_keys).toEqual([]);
      current.state.skipped_message_keys = structuredClone(
        holder.state.skipped_message_keys,
      );
      current.state.received_chains = [
        {
          dh_public: holder.state.dh_remote_public!,
          next: holder.state.recv_message_number,
        },
      ];
    }

    async function build_stored_device(rotate: boolean): Promise<StoredDevice> {
      const name_key = Buffer.from(
        crypto.getRandomValues(new Uint8Array(32)),
      ).toString("base64");

      reset_storage_name_state();

      const { receiver_vault, sender_vault, sender_store, receiver_store } =
        await establish(new Map([["storage_name_key_user-1", name_key]]));
      const next_vault = rotate
        ? make_vault((await generate_ratchet_keys())!)
        : sender_vault;

      restore(sender_store);
      const late = without_recovery_lane(await send("late", sender_vault));
      const later = without_recovery_lane(await send("later", sender_vault));
      const prompt = await send("prompt", sender_vault);
      let restarted: string | null = null;

      if (rotate) {
        next_vault.ratchet_previous_keys = [
          key_set_of(sender_vault),
        ] as EncryptedVault["ratchet_previous_keys"];
        publish("davidw", next_vault);
        clear_local_ratchet_states();
        restarted = await send("restarted", next_vault);
      }

      const following = without_recovery_lane(
        await send("following", next_vault),
      );
      const following_store = as_stored_by_1_5_3(snapshot());

      restore(receiver_store);
      expect(await receive(prompt, receiver_vault, "m-prompt")).toBe("prompt");

      if (restarted) {
        pin_owner_key();
        expect(await receive(restarted, receiver_vault, "m-restarted")).toBe(
          "restarted",
        );
      }

      const store = as_stored_by_1_5_3(snapshot());

      if (rotate) hold_waiting_keys_twice(store);

      for (const device_store of [store, following_store]) {
        expect(device_store.get("storage_name_key_user-1")).toBe(name_key);
      }

      return {
        store,
        receiver_vault,
        sender_vault: next_vault,
        sender_store: following_store,
        waiting: [
          { body: "late", envelope: late },
          { body: "later", envelope: later },
        ],
        following: { body: "following", envelope: following },
      };
    }

    async function load_stored_device(name: string) {
      const device = await build_stored_device(name === "archived");

      vi.useFakeTimers({ now: Date.now() + 60_000, toFake: ["Date"] });
      h.vault = device.receiver_vault;
      reset_storage_name_state();
      clear_sender_identity_authentication_cache();
      switch_to_device(device.store);
      expect(held_skipped_keys()).toHaveLength(name === "archived" ? 4 : 2);

      return device;
    }

    it.each(["current", "archived"])(
      "opens waiting mail and marks its copies with a key held by the %s session",
      async (name) => {
        const device = await load_stored_device(name);

        expect(held_skipped_keys().length).toBeGreaterThan(0);
        expect(await stored_session()).toBeTruthy();

        for (const { body, envelope } of device.waiting) {
          await expect_opens_with_copies(
            envelope,
            device.receiver_vault,
            body,
            expect_marked_copy,
          );
          expect(is_unauthenticated_plaintext(body, `m-${body}`)).toBe(false);
        }

        const { body, envelope } = device.following;

        expect(
          await receive(envelope, device.receiver_vault, "m-following"),
        ).toBe(body);
        expect(is_unauthenticated_plaintext(body, "m-following")).toBe(false);
      },
    );

    it.each(["current", "archived"])(
      "opens waiting mail on the %s device after a failed save and a restart",
      async (name) => {
        const { receiver_vault, waiting } = await load_stored_device(name);
        const [late] = waiting;
        const skipped_keys = held_skipped_keys();

        await receive_without_session_write(
          late.envelope,
          receiver_vault,
          `m-${late.body}`,
          "next",
        );
        expect(held_skipped_keys()).toEqual(skipped_keys);
        switch_to_device(snapshot());

        await expect_opens_with_copies(
          late.envelope,
          receiver_vault,
          late.body,
          expect_marked_copy,
        );
      },
    );

    it("sends a reply that the other stored session opens", async () => {
      const { receiver_vault, sender_vault, sender_store } =
        await load_stored_device("current");

      expect(await stored_session()).toBeTruthy();

      const answer = await reply("stored answer", receiver_vault);

      switch_to_device(sender_store);
      expect(await read_reply(answer, sender_vault, "r-stored")).toBe(
        "stored answer",
      );
    });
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

  it("describes the session that opened the message when the sync adopts an older one", async () => {
    const { receiver_vault, sender_vault, sender_store, receiver_store } =
      await establish();
    const rotated = make_vault((await generate_ratchet_keys())!);

    rotated.ratchet_previous_keys = [
      key_set_of(sender_vault),
    ] as EncryptedVault["ratchet_previous_keys"];
    publish("davidw", rotated);

    restore(sender_store);
    clear_local_ratchet_states();
    const restarted = await send("restarted", rotated);

    restore(receiver_store);
    receiver_vault.data_kek_random = true;
    h.vault = receiver_vault;
    pin_owner_key();

    const sync_key = await get_sync_encryption_key();

    expect(sync_key).not.toBeNull();

    const older = await stored_session();

    expect(older.state.remote_identity_key).toBe(
      sender_vault.ratchet_identity_public,
    );
    older.state.epoch = 7;
    older.state.updated_at = Date.now() + 60_000;
    older.state.weak_bootstrap = false;

    const response = await upload_server_copy(older, sync_key!);
    const answer = vi.mocked(api_client.get).getMockImplementation()!;
    const adopt = vi.spyOn(DoubleRatchet.prototype, "adopt_state");
    const start_receiver = DoubleRatchet.init_receiver.bind(DoubleRatchet);
    const opened_at: number[] = [];
    const start = vi
      .spyOn(DoubleRatchet, "init_receiver")
      .mockImplementation(async (...args) => {
        const started = await start_receiver(...args);

        started.mark_weak_bootstrap();
        const decrypt = started.decrypt.bind(started);

        started.decrypt = async (message) => {
          const text = await decrypt(message);

          opened_at.push(started.get_created_at());

          return text;
        };

        return started;
      });

    vi.mocked(set_cached_ratchet_plaintext).mockClear();
    vi.mocked(api_client.get).mockImplementation((async (
      ...args: Parameters<typeof answer>
    ) =>
      args[0].includes("/ratchet/state/")
        ? response
        : answer(...args)) as never);

    try {
      expect(await receive(restarted, receiver_vault, "m2")).toBe("restarted");
      expect(is_unauthenticated_plaintext("restarted", "m2")).toBe(false);
      expect(
        adopt.mock.calls.some(
          ([adopted]) => adopted.state.root_key === older.state.root_key,
        ),
      ).toBe(true);
      expect(
        vi.mocked(set_cached_ratchet_plaintext).mock.calls.at(-1)?.[5],
      ).toBe(rotated.ratchet_identity_public);
      expect(opened_at).toHaveLength(1);
      expect(opened_at[0]).not.toBe(older.state.created_at);
      expect(
        vi.mocked(set_cached_ratchet_plaintext).mock.calls.at(-1)?.[6],
      ).toMatchObject({ weak_session: opened_at[0] });
    } finally {
      start.mockRestore();
      adopt.mockRestore();
      vi.mocked(api_client.get).mockImplementation(answer);
    }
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
      expect(get_message_sender_identity("m1")).toBe("first_contact");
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
    expect(get_message_sender_identity("m2")).toBe("first_contact");
    expect(stored_ratchet_states().length).toBeGreaterThan(0);
  });
});

describe("opening message made with an earlier key of this account", () => {
  beforeEach(() => {
    h.vault = null;
    h.directory.clear();
    h.history_complete = true;
    h.binding = "verified";
    h.owner_key = null;
    h.owner_pin = null;
    h.owner_check = "ok";
    h.replay_claim = null;
    h.archive_writes_before_failure = null;
    h.opening_writes_fail = false;
    h.session_write_failure = "off";
    h.store.clear();
    localStorage.clear();
    reset_ratchet_sync_memory();
    forget_held_sync_floors();
    clear_sender_identity_authentication_cache();
    clear_ratchet_verification_status();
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

  async function replaced_keys(
    receiver_vault: EncryptedVault,
    replaced: "signed_prekey" | "all",
  ): Promise<EncryptedVault> {
    const fresh = make_vault((await generate_ratchet_keys())!);
    const next =
      replaced === "all"
        ? fresh
        : ({
            ...receiver_vault,
            ratchet_signed_prekey: fresh.ratchet_signed_prekey,
            ratchet_signed_prekey_public: fresh.ratchet_signed_prekey_public,
          } as EncryptedVault);

    next.ratchet_previous_keys = [
      key_set_of(receiver_vault),
    ] as EncryptedVault["ratchet_previous_keys"];

    return next;
  }

  async function send_openings(bodies: string[], sender_vault: EncryptedVault) {
    restore(new Map());
    const sent: string[] = [];

    for (const body of bodies) sent.push(await send(body, sender_vault));

    return sent;
  }

  it.each(["signed_prekey", "all"] as const)(
    "opens it without confirming it and keeps the session when %s was replaced",
    async (replaced) => {
      const { receiver_vault, sender_vault, receiver_store } =
        await establish();
      const [opening] = await send_openings(["restarted"], sender_vault);
      const next = await replaced_keys(receiver_vault, replaced);

      publish("hello", next);
      restore(receiver_store);
      const before = JSON.stringify(stored_ratchet_states());

      expect(await receive(opening, next, "m2")).toBe("restarted");
      expect(is_unauthenticated_plaintext("restarted", "m2")).toBe(true);
      expect(get_message_sender_identity("m2")).toBe("unverified");
      expect(JSON.stringify(stored_ratchet_states())).toBe(before);
    },
  );

  it("opens a late opening message of a new conversation without confirming it", async () => {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    const [one, two] = await send_openings(["one", "two"], sender_vault);
    const next = await replaced_keys(receiver_vault, "signed_prekey");

    publish("hello", next);
    restore(new Map());

    expect(await receive(one, next, "m1")).toBe("one");
    expect(is_unauthenticated_plaintext("one", "m1")).toBe(true);
    expect(stored_ratchet_states().length).toBeGreaterThan(0);
    expect(await receive(two, next, "m2")).toBe("two");
    expect(is_unauthenticated_plaintext("two", "m2")).toBe(true);
    expect(get_message_sender_identity("m2")).toBe("unverified");

    const receiver_store = snapshot();
    const [fresh] = await send_openings(["fresh"], sender_vault);

    restore(receiver_store);
    expect(await receive(fresh, next, "m3")).toBe("fresh");
    expect(is_unauthenticated_plaintext("fresh", "m3")).toBe(false);
  });

  it("keeps a new conversation from a replaced sender identity unconfirmed", async () => {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    const [one, two] = await send_openings(["one", "two"], sender_vault);

    publish("davidw", make_vault((await generate_ratchet_keys())!));
    clear_sender_identity_authentication_cache();
    restore(new Map());
    h.discarded = 0;

    expect(await receive(one, receiver_vault, "m1")).toBe("one");
    expect(await receive(two, receiver_vault, "m2")).toBe("two");
    expect(is_unauthenticated_plaintext("two", "m2")).toBe(true);
    expect(h.discarded).toBe(0);
  });

  it("does not take over the stored session on a device without one", async () => {
    const { receiver_vault, sender_vault, receiver_store } = await establish();
    const [opening] = await send_openings(["restarted"], sender_vault);
    const next = await replaced_keys(receiver_vault, "signed_prekey");

    publish("hello", next);
    restore(receiver_store);
    const conversation_id = await derive_conversation_id(
      "hello@astermail.org",
      "davidw@astermail.org",
    );
    const current = (await load_ratchet_state(conversation_id))!;

    next.data_kek_random = true;
    h.vault = next;

    const sync_key = await get_sync_encryption_key();

    expect(sync_key).not.toBeNull();
    await sync_ratchet_to_server(current, sync_key!);
    const uploaded = vi.mocked(api_client.post).mock.calls.at(-1)![1] as object;

    vi.mocked(api_client.get).mockResolvedValue({
      data: { ...uploaded, state_version: 2 },
    } as never);
    restore(new Map());
    reset_ratchet_sync_memory();

    try {
      expect(await receive(opening, next, "m2")).toBe("restarted");
      expect(is_unauthenticated_plaintext("restarted", "m2")).toBe(true);
      expect(stored_ratchet_states()).toHaveLength(0);
    } finally {
      vi.mocked(api_client.get).mockReset();
    }
  });

  it("prefers the stored session on a device without one", async () => {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    const [one, two] = await send_openings(["one", "two"], sender_vault);

    restore(new Map());
    expect(await receive(one, receiver_vault, "m1")).toBe("one");

    const conversation_id = await derive_conversation_id(
      "hello@astermail.org",
      "davidw@astermail.org",
    );
    const current = (await load_ratchet_state(conversation_id))!;
    const next = await replaced_keys(receiver_vault, "signed_prekey");

    publish("hello", next);
    next.data_kek_random = true;
    h.vault = next;

    const sync_key = await get_sync_encryption_key();

    expect(sync_key).not.toBeNull();
    await sync_ratchet_to_server(current, sync_key!);
    const uploaded = vi.mocked(api_client.post).mock.calls.at(-1)![1] as object;

    vi.mocked(api_client.get).mockResolvedValue({
      data: { ...uploaded, state_version: 2 },
    } as never);
    restore(new Map());
    reset_ratchet_sync_memory();

    try {
      expect(await receive(two, next, "m2")).toBe("two");
      expect(is_unauthenticated_plaintext("two", "m2")).toBe(false);
    } finally {
      vi.mocked(api_client.get).mockReset();
    }
  });

  it("opens a late message of the live session with its normal label", async () => {
    const receiver_vault = make_vault((await generate_ratchet_keys())!);
    const sender_vault = make_vault((await generate_ratchet_keys())!);

    publish("hello", receiver_vault);
    publish("davidw", sender_vault);

    const [one, two] = await send_openings(["one", "two"], sender_vault);

    restore(new Map());
    expect(await receive(one, receiver_vault, "m1")).toBe("one");

    const next = await replaced_keys(receiver_vault, "signed_prekey");

    publish("hello", next);

    expect(await receive(two, next, "m2")).toBe("two");
    expect(is_unauthenticated_plaintext("two", "m2")).toBe(false);
  });

  it("still replaces the session for an opening made with the current keys", async () => {
    const { receiver_vault, sender_vault, receiver_store } = await establish();
    const next = await replaced_keys(receiver_vault, "signed_prekey");

    publish("hello", next);
    const [opening] = await send_openings(["restarted"], sender_vault);

    restore(receiver_store);
    const before = JSON.stringify(stored_ratchet_states());

    expect(await receive(opening, next, "m2")).toBe("restarted");
    expect(is_unauthenticated_plaintext("restarted", "m2")).toBe(false);
    expect(JSON.stringify(stored_ratchet_states())).not.toBe(before);
  });

  it("keeps the session when the sender's identity has since been replaced", async () => {
    const { receiver_vault, sender_vault, receiver_store } = await establish();
    const [opening] = await send_openings(["restarted"], sender_vault);

    publish("davidw", make_vault((await generate_ratchet_keys())!));
    clear_sender_identity_authentication_cache();
    restore(receiver_store);
    const before = JSON.stringify(stored_ratchet_states());

    expect(await receive(opening, receiver_vault, "m2")).toBe("restarted");
    expect(is_unauthenticated_plaintext("restarted", "m2")).toBe(true);
    expect(JSON.stringify(stored_ratchet_states())).toBe(before);
  });

  it("does not confirm a recovery copy sealed to an earlier identity", async () => {
    const { receiver_vault, sender_vault, sender_store } = await establish();

    restore(sender_store);
    const later = await send("later", sender_vault);
    const next = await replaced_keys(receiver_vault, "all");

    publish("hello", next);
    restore(new Map());

    expect(await receive(later, next, "m2")).toBe("later");
    expect(is_unauthenticated_plaintext("later", "m2")).toBe(true);
  });
});
