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

interface ServerStateRecord {
  encrypted_state: string;
  state_nonce: string;
  state_version: number;
}

interface Person {
  user_id: string;
  email: string;
  username: string;
  public_key: string;
  vault: EncryptedVault;
  bundle: Record<string, unknown>;
}

const h = vi.hoisted(() => ({
  current: null as unknown,
  people: new Map<string, unknown>(),
  store: new Map<string, unknown>(),
  server: new Map<string, unknown>(),
  one_time_secrets: new Map<number, string>(),
  next_key_id: 1000,
  before_put: null as null | (() => void),
  refused_puts: 0,
  record_fails: false,
  failed_records: 0,
  owner_key_unavailable: false,
  no_one_time_prekey: false,
  floor_unreadable: false,
  classical_lane: false,
  pin_contradicts: false,
  bundle_fetches: 0,
  bundle_unavailable: false,
  heal_blocked: false,
  lane_seals_left: null as null | number,
  lane_keys: new Map<string, { record: string; sealed_private: string }[]>(),
  vault_cleared: new Set<(event: { same_owner: boolean }) => void>(),
}));

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => (h.current as Person | null)?.user_id ?? null,
  is_vault_owned_by: () => true,
  on_vault_cleared: (listener: (event: { same_owner: boolean }) => void) => {
    h.vault_cleared.add(listener);

    return () => {};
  },
  on_vault_stored: () => () => {},
  on_keys_ready: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () =>
    h.current && {
      data_kek: btoa(String.fromCharCode(...new Uint8Array(32).fill(7))),
      data_kek_random: true,
      bootstrap_seen: {
        v: 2,
        s: btoa(String.fromCharCode(...new Uint8Array(32).fill(3))),
        e: "",
      },
      ...(h.current as Person).vault,
    },
  get_passphrase_from_memory: () => null,
  get_passphrase_bytes: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.current !== null,
  store_vault_in_memory: vi.fn(async (vault: EncryptedVault) => {
    (h.current as Person).vault = vault;
  }),
}));

vi.mock("@/services/crypto/vault_cas_write", async (import_original) => {
  const original =
    await import_original<typeof import("@/services/crypto/vault_cas_write")>();

  return {
    ...original,
    write_vault_merged: vi.fn(
      async (request: Parameters<typeof original.write_vault_merged>[0]) => {
        (h.current as Person).vault.bootstrap_seen =
          request.next.bootstrap_seen;

        return { status: "written" as const, vault: request.next };
      },
    ),
  };
});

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

vi.mock("@/services/crypto/ec_prekey_store", () => ({
  ec_one_time_storage_available: async () => true,
  load_ec_one_time_secret: async (key_id: number) => {
    const d = h.one_time_secrets.get(key_id);

    return d ? { kty: "EC", crv: "P-256", d } : null;
  },
  delete_ec_one_time_secret: async (key_id: number) => {
    h.one_time_secrets.delete(key_id);
  },
}));

vi.mock("@/services/crypto/ratchet_plaintext_cache", () => ({
  get_authenticated_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_plaintext: vi.fn(async () => null),
  get_cached_ratchet_delivery: vi.fn(async () => null),
  get_cached_ratchet_position: vi.fn(async () => null),
  get_cached_ratchet_sender_key: vi.fn(async () => null),
  set_cached_ratchet_plaintext: vi.fn(async () => {}),
  read_cached_opening: vi.fn(async () => null),
  mark_cached_downgraded: vi.fn(async () => {}),
}));

vi.mock("@/services/crypto/weak_bootstrap_floor", async (import_original) => {
  const original =
    await import_original<
      typeof import("@/services/crypto/weak_bootstrap_floor")
    >();

  return {
    ...original,
    record_bound_opening: vi.fn(
      async (...args: Parameters<typeof original.record_bound_opening>) => {
        if (!h.record_fails) return original.record_bound_opening(...args);

        h.failed_records += 1;
        throw new Error("record unavailable");
      },
    ),
  };
});

vi.mock("@/services/crypto/message_escrow", () => ({
  upload_to_escrow: vi.fn(async () => {}),
  fetch_from_escrow: vi.fn(async () => null),
  fetch_verified_from_escrow: vi.fn(async () => null),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", async (import_original) => {
  const original =
    await import_original<
      typeof import("@/services/crypto/ratchet_identity_pin")
    >();

  return {
    ...original,
    read_peer_downgrade_floor: async (pin_id: string) =>
      h.floor_unreadable
        ? "unreadable"
        : original.read_peer_downgrade_floor(pin_id),
    lookup_identity_pin_record: async (pin_id: string) => {
      const pinned = await original.lookup_identity_pin_record(pin_id);

      return h.pin_contradicts
        ? { fingerprint: "other", conflict: true }
        : pinned;
    },
  };
});

vi.mock("@/services/crypto/ratchet_recovery_lane", async (import_original) => {
  const original =
    await import_original<
      typeof import("@/services/crypto/ratchet_recovery_lane")
    >();

  return {
    ...original,
    recovery_lane_is_post_quantum: (
      ...args: Parameters<typeof original.recovery_lane_is_post_quantum>
    ) => !h.classical_lane && original.recovery_lane_is_post_quantum(...args),
  };
});

vi.mock("@/services/crypto/ensure_ratchet_keys", async (import_original) => {
  const original =
    await import_original<
      typeof import("@/services/crypto/ensure_ratchet_keys")
    >();

  return {
    ...original,
    ensure_ratchet_keys: async () =>
      h.heal_blocked ? false : original.ensure_ratchet_keys(),
  };
});

vi.mock("@/services/crypto/ratchet_send_io", async (import_original) => {
  const original =
    await import_original<typeof import("@/services/crypto/ratchet_send_io")>();

  return {
    ...original,
    seal_lane_with_heal: async (
      ...args: Parameters<typeof original.seal_lane_with_heal>
    ) => {
      if (h.lane_seals_left === 0) return undefined;
      if (h.lane_seals_left !== null) h.lane_seals_left -= 1;

      return original.seal_lane_with_heal(...args);
    },
  };
});

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async (username: string) => {
    if (h.owner_key_unavailable) return { code: "NETWORK_ERROR" };

    const person = h.people.get(username) as Person | undefined;

    return person
      ? { data: { public_key: person.public_key } }
      : { code: "NOT_FOUND" };
  },
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_current_account: vi.fn(async () => ({
    user: { id: (h.current as Person | null)?.user_id },
  })),
  get_current_account_id: vi.fn(
    async () => (h.current as Person | null)?.user_id,
  ),
}));

function identity_entry(person: Person) {
  const {
    user_id,
    kem_identity_key,
    signed_prekey,
    signed_prekey_signature,
    pq_kem_public_key,
  } = person.bundle;

  return {
    user_id,
    kem_identity_key,
    signed_prekey,
    signed_prekey_signature,
    pq_kem_public_key,
  };
}

function server_key(conversation_id: string): string {
  return `${(h.current as Person).user_id}|${conversation_id}`;
}

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      const state = url.match(/\/state\/([^/?]+)$/);

      if (state) {
        const record = h.server.get(server_key(decodeURIComponent(state[1])));

        return record ? { data: { ...record } } : { code: "NOT_FOUND" };
      }

      const lane_key = url.match(
        /\/ratchet\/lane-key(\/own)?\?identity=([^&]+)/,
      );

      if (lane_key) {
        const rows = h.lane_keys.get(decodeURIComponent(lane_key[2])) ?? [];

        if (lane_key[1]) return { data: { keys: rows } };

        return rows.length > 0
          ? { data: { record: rows[rows.length - 1].record } }
          : { error: "Not found", code: "NOT_FOUND", status: 404 };
      }

      const lookup = url.match(
        /\/ratchet\/(identity|prekey-bundle)\/([^/?]+)(\/history)?/,
      );
      const person = lookup
        ? (h.people.get(decodeURIComponent(lookup[2])) as Person | undefined)
        : undefined;

      if (!lookup || !person) return { code: "NOT_FOUND" };

      if (lookup[3]) {
        return {
          data: {
            user_id: person.user_id,
            entries: [
              person.vault.ratchet_identity_public,
              ...(person.vault.ratchet_previous_keys ?? []).map(
                (previous) => previous.ratchet_identity_public,
              ),
            ]
              .filter((key, index, keys) => keys.indexOf(key) === index)
              .map((key) => ({
                kem_identity_key: key,
                first_published_at: "2026-09-04T00:00:00Z",
                last_published_at: "2026-09-04T00:00:00Z",
              })),
            history_complete: true,
          },
        };
      }

      if (lookup[1] === "identity") {
        return { data: identity_entry(person) };
      }

      h.bundle_fetches += 1;

      if (h.bundle_unavailable) return { code: "NETWORK_ERROR", status: 503 };

      return {
        data: {
          ...person.bundle,
          ec_one_time_prekey: h.no_one_time_prekey
            ? null
            : await offer_one_time_prekey(person),
        },
      };
    }),
    put: vi.fn(async (url: string, body: Record<string, unknown>) => {
      if (url.endsWith("/ratchet/lane-key")) {
        const identity = (h.current as Person).vault.ratchet_identity_public!;

        h.lane_keys.set(identity, [
          ...(h.lane_keys.get(identity) ?? []),
          body as { record: string; sealed_private: string },
        ]);

        return { data: { success: true } };
      }

      if (!url.endsWith("/state")) return { data: {} };

      const before_put = h.before_put;

      h.before_put = null;
      before_put?.();

      const key = server_key(body.conversation_id as string);
      const record = h.server.get(key) as ServerStateRecord | undefined;

      if (!record) return { error: "Not found", code: "NOT_FOUND" };

      if (record.state_version !== body.expected_version) {
        h.refused_puts += 1;

        return { error: "Conflict", status: 409 };
      }

      return { data: store_state(key, body, record.state_version + 1) };
    }),
    post: vi.fn(async (url: string, body: Record<string, unknown>) => {
      if (!url.endsWith("/state")) return { data: {} };

      const key = server_key(body.conversation_id as string);

      if (h.server.has(key)) return { error: "Conflict", status: 409 };

      return { data: store_state(key, body, 1) };
    }),
    delete: vi.fn(async () => ({})),
  },
}));

import { array_to_base64 } from "@/services/crypto/base64";
import {
  derive_bundle_signing_key,
  sign_one_time_prekey,
  sign_prekey_bundle_upload,
} from "@/services/crypto/handshake_keys/bundle_signing";
import { flush_bootstrap_replay } from "@/services/crypto/bootstrap_replay_sync";
import { derive_conversation_id } from "@/services/crypto/ratchet_conversation";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { clear_prekey_consumed_memory } from "@/services/crypto/prekey_consumed_log";
import {
  generate_ratchet_keys,
  encrypt_for_ratchet_recipient,
  build_ratchet_envelope,
  parse_ratchet_envelope,
  decrypt_ratchet_message,
} from "@/services/crypto/ratchet_manager";
import { encrypt_for_recipients } from "@/services/send_queue_body_encryption";
import { issue_post_quantum_grant } from "@/services/crypto/post_quantum_grant";
import type { PostQuantumGrant } from "@/services/crypto/post_quantum_grant";
import { PostQuantumUnavailableError } from "@/services/send_queue_types";
import { load_ratchet_state } from "@/services/crypto/ratchet_state_store";
import { pin_lane_key } from "@/services/crypto/ratchet_lane_sender_pin";
import { ensure_lane_key_current } from "@/services/crypto/ratchet_lane_key_store";
import { check_and_pin_identity } from "@/services/crypto/ratchet_identity_pin";
import { merge_ratchet_states } from "@/services/crypto/ratchet_state_merge";
import { build_dedupe_key } from "@/services/crypto/ratchet_recipient_data";
import { reset_ratchet_sync_memory } from "@/services/crypto/ratchet_sync";
import { forget_held_sync_floors } from "@/services/crypto/ratchet_sync_floor";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
  is_unauthenticated_plaintext,
  is_unconfirmed_sender_plaintext,
} from "@/services/crypto/ratchet_verification_status";
import { clear_sender_identity_authentication_cache } from "@/services/crypto/sender_identity_authentication";
import { X3DH_VERSION_ACCOUNT_BOUND } from "@/services/crypto/x3dh";

type Store = Map<string, unknown>;

const PASSPHRASE = "correct horse battery staple";

function store_state(
  key: string,
  body: Record<string, unknown>,
  state_version: number,
): ServerStateRecord {
  const record = {
    encrypted_state: body.encrypted_state as string,
    state_nonce: body.state_nonce as string,
    state_version,
  };

  h.server.set(key, record);

  return { ...record };
}

async function offer_one_time_prekey(person: Person) {
  const key_id = h.next_key_id;

  h.next_key_id += 1;

  const keypair = await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" },
    true,
    ["deriveBits"],
  );
  const jwk = await crypto.subtle.exportKey("jwk", keypair.privateKey);
  const public_key = array_to_base64(
    new Uint8Array(await crypto.subtle.exportKey("raw", keypair.publicKey)),
  );

  h.one_time_secrets.set(key_id, jwk.d!);

  return {
    key_id,
    public_key,
    signature: sign_one_time_prekey(
      derive_bundle_signing_key(person.vault.ratchet_identity_key)!,
      "ec",
      key_id,
      public_key,
    ),
  };
}

async function make_person(username: string): Promise<Person> {
  const email = `${username}@astermail.org`;
  const openpgp = await load_openpgp();
  const { privateKey: identity_key, publicKey: public_key } =
    await openpgp.generateKey({
      type: "ecc",
      userIDs: [{ email }],
      passphrase: PASSPHRASE,
      format: "armored",
    });
  const keys = (await generate_ratchet_keys())!;
  const vault = {
    identity_key,
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_pq_identity_key: keys.pq_identity_secret,
    ratchet_pq_identity_public: keys.pq_identity_public,
    ratchet_pq_identity_seed: keys.pq_identity_seed,
  } as unknown as EncryptedVault;
  const { signature, account_fields } = await sign_prekey_bundle_upload(
    vault,
    PASSPHRASE,
    keys.identity_public,
    keys.signed_prekey_public,
  );
  const person: Person = {
    user_id: `id-${username}`,
    email,
    username,
    public_key,
    vault,
    bundle: {
      user_id: `id-${username}`,
      kem_identity_key: keys.identity_public,
      signed_prekey: keys.signed_prekey_public,
      signed_prekey_signature: signature,
      one_time_prekey: null,
      pq_prekey: null,
      pq_kem_public_key: keys.pq_identity_public,
      x3dh_max_version: X3DH_VERSION_ACCOUNT_BOUND,
      ...account_fields,
    },
  };

  h.people.set(username, person);

  return person;
}

function copy_store(store: Store): Store {
  return new Map(JSON.parse(JSON.stringify([...store])));
}

function new_device(person: Person, store: Store = new Map()) {
  return { person, store };
}

type Device = ReturnType<typeof new_device>;

async function on_device<T>(device: Device, run: () => Promise<T>): Promise<T> {
  h.current = device.person;
  h.store.clear();
  for (const [key, value] of copy_store(device.store)) h.store.set(key, value);

  try {
    return await run();
  } finally {
    device.store = copy_store(h.store);
  }
}

function reload_page(): void {
  reset_ratchet_sync_memory();
  forget_held_sync_floors();
  clear_ratchet_verification_status();
  clear_sender_identity_authentication_cache();
}

async function send(device: Device, to: Person, body: string) {
  return on_device(device, async () => {
    const { person } = device;
    const data = await encrypt_for_ratchet_recipient(
      person.email,
      to.email,
      to.username,
      body,
      person.vault,
    );

    expect(data).not.toBeNull();

    return {
      data: data!,
      envelope: build_ratchet_envelope(person.vault.ratchet_identity_public!, {
        [to.email]: data!,
      }),
    };
  });
}

const message_ids = new Map<string, string>();

function message_id_of(envelope: string): string {
  const known = message_ids.get(envelope) ?? `message-${message_ids.size + 1}`;

  message_ids.set(envelope, known);

  return known;
}

async function open(device: Device, from: Person, envelope: string) {
  return on_device(device, async () => {
    const body = await decrypt_ratchet_message(
      device.person.email,
      from.email,
      parse_ratchet_envelope(envelope)!,
      device.person.vault,
      message_id_of(envelope),
    );

    await flush_bootstrap_replay();

    return body;
  });
}

type Sent = Awaited<ReturnType<typeof send>>;

function clear_server_states(person: Person): void {
  for (const key of [...h.server.keys()]) {
    if (key.startsWith(`${person.user_id}|`)) h.server.delete(key);
  }
}

async function publish_keys(person: Person, rotate_identity: boolean) {
  const keys = (await generate_ratchet_keys())!;
  const old = person.vault;
  const previous = {
    ratchet_identity_key: old.ratchet_identity_key,
    ratchet_identity_public: old.ratchet_identity_public,
    ratchet_signed_prekey: old.ratchet_signed_prekey,
    ratchet_signed_prekey_public: old.ratchet_signed_prekey_public,
    ratchet_pq_identity_key: old.ratchet_pq_identity_key,
    ratchet_pq_identity_public: old.ratchet_pq_identity_public,
    ratchet_pq_identity_seed: old.ratchet_pq_identity_seed,
  };
  const vault = {
    ...old,
    ...(rotate_identity
      ? {
          ratchet_identity_key: keys.identity_jwk,
          ratchet_identity_public: keys.identity_public,
        }
      : {}),
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_previous_keys: [previous],
  } as unknown as EncryptedVault;
  const { signature, account_fields } = await sign_prekey_bundle_upload(
    vault,
    PASSPHRASE,
    vault.ratchet_identity_public!,
    vault.ratchet_signed_prekey_public!,
  );

  person.vault = vault;
  person.bundle = {
    ...person.bundle,
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: signature,
    ...account_fields,
  };
}

async function publish_without_post_quantum(person: Person): Promise<void> {
  const vault = {
    ...person.vault,
    ratchet_pq_identity_public: undefined,
  } as unknown as EncryptedVault;
  const { signature, account_fields } = await sign_prekey_bundle_upload(
    vault,
    PASSPHRASE,
    vault.ratchet_identity_public!,
    vault.ratchet_signed_prekey_public!,
  );

  person.bundle = {
    ...person.bundle,
    signed_prekey_signature: signature,
    pq_kem_public_key: null,
    ...account_fields,
  };
}

async function label(device: Device, from: Person, sent: Sent) {
  const body = await open(device, from, sent.envelope);
  const id = message_id_of(sent.envelope);
  const key = build_dedupe_key(id, sent.data);

  return {
    body,
    status: get_message_sender_identity(id),
    unconfirmed: is_unconfirmed_sender_plaintext(body, key),
    unauthenticated: is_unauthenticated_plaintext(body, key),
  };
}

async function queue_send(
  device: Device,
  to: Person,
  body: string,
  grant?: PostQuantumGrant,
) {
  return on_device(device, async () => {
    const result = await encrypt_for_recipients(
      body,
      [to.email],
      device.person.email,
      grant,
    );

    return {
      envelope: result.encrypted_body,
      data: parse_ratchet_envelope(result.encrypted_body)!.recipients[to.email],
    };
  });
}

async function session_of(device: Device, peer: Person) {
  return on_device(device, async () => {
    const conversation_id = await derive_conversation_id(
      device.person.email,
      peer.email,
    );

    return (await (await load_ratchet_state(conversation_id))!.serialize())
      .state;
  });
}

function in_session(sent: Sent): boolean {
  return (
    !("ephemeral_key" in sent.data) &&
    sent.data.x3dh_v === undefined &&
    sent.data.ifp === undefined
  );
}

describe("replying inside a received session", () => {
  let writer: Person;
  let replier: Person;
  let writer_device: Device;
  let replier_device: Device;

  beforeEach(async () => {
    h.current = null;
    h.people.clear();
    h.store.clear();
    h.server.clear();
    h.one_time_secrets.clear();
    h.before_put = null;
    h.refused_puts = 0;
    h.record_fails = false;
    h.failed_records = 0;
    h.owner_key_unavailable = false;
    h.no_one_time_prekey = false;
    h.floor_unreadable = false;
    h.classical_lane = false;
    h.pin_contradicts = false;
    h.bundle_fetches = 0;
    h.bundle_unavailable = false;
    h.heal_blocked = false;
    h.lane_seals_left = null;
    h.lane_keys.clear();
    localStorage.clear();
    clear_prekey_consumed_memory();
    reload_page();

    writer = await make_person("writer");
    replier = await make_person("replier");
    writer_device = new_device(writer);
    replier_device = new_device(replier);
  });

  async function deliver(
    device: Device,
    from: Person,
    sent: Sent,
    body: string,
  ) {
    reload_page();
    expect(await open(device, from, sent.envelope)).toBe(body);
  }

  async function opened_first(): Promise<Sent> {
    const first = await send(writer_device, replier, "first");

    await deliver(replier_device, writer, first, "first");

    return first;
  }

  async function exchange(rounds: number) {
    const turns: Sent[] = [];

    for (let round = 0; round < rounds; round++) {
      const reply = await send(replier_device, writer, `reply ${round}`);

      await deliver(writer_device, replier, reply, `reply ${round}`);

      const answer = await send(writer_device, replier, `answer ${round}`);

      await deliver(replier_device, writer, answer, `answer ${round}`);
      turns.push(reply, answer);
    }

    return turns;
  }

  it("stays in the received session and turns the ratchet each time", async () => {
    const first = await opened_first();
    const turns = await exchange(2);
    const [reply, answer, second_reply, second_answer] = turns;

    expect(in_session(reply)).toBe(true);
    expect(in_session(second_reply)).toBe(true);
    expect(
      new Set([first, ...turns].map((sent) => sent.data.header.dh_public)).size,
    ).toBe(5);
    expect(answer.data.header.sb).toBe(first.data.header.sb);
    expect(second_answer.data.header.sb).toBe(first.data.header.sb);
    expect(reply.data.header.sb).toBe(first.data.header.sb);
    expect(second_reply.data.header.sb).toBe(first.data.header.sb);
  });

  it("opens a reply without a start key from the session alone", async () => {
    await opened_first();

    const reply = await send(replier_device, writer, "reply");

    expect(reply.data).not.toHaveProperty("ephemeral_key");
    expect(reply.envelope).not.toContain("ephemeral_key");

    const session_only: Sent = {
      data: { ...reply.data, recovery: undefined },
      envelope: build_ratchet_envelope(replier.vault.ratchet_identity_public!, {
        [writer.email]: { ...reply.data, recovery: undefined },
      }),
    };

    h.server.clear();
    reload_page();

    expect(await label(writer_device, replier, session_only)).toEqual({
      body: "reply",
      status: "first_contact",
      unconfirmed: true,
      unauthenticated: false,
    });
  });

  it("sends a reply in a received post-quantum session without asking", async () => {
    await opened_first();

    const reply = await queue_send(replier_device, writer, "reply");

    expect(reply.data).not.toHaveProperty("ephemeral_key");
    expect(reply.data.x3dh_v).toBeUndefined();
    await deliver(writer_device, replier, reply as Sent, "reply");
  });

  it("asks before replying when the peer has no post-quantum key", async () => {
    await publish_without_post_quantum(writer);
    await opened_first();

    await expect(
      queue_send(replier_device, writer, "reply"),
    ).rejects.toBeInstanceOf(PostQuantumUnavailableError);

    const reply = await queue_send(
      replier_device,
      writer,
      "reply",
      issue_post_quantum_grant([writer.email], {
        [writer.email]: writer.vault.ratchet_identity_public!,
      }),
    );

    await deliver(writer_device, replier, reply as Sent, "reply");
  });

  it("sends nothing when the post-quantum key is removed from a signed bundle", async () => {
    writer.bundle = { ...writer.bundle, pq_kem_public_key: null };
    await opened_first();

    const before = await session_of(replier_device, writer);

    for (const grant of [
      undefined,
      issue_post_quantum_grant([writer.email], {
        [writer.email]: writer.vault.ratchet_identity_public!,
      }),
    ]) {
      await expect(
        queue_send(replier_device, writer, "reply", grant),
      ).rejects.toThrow();
    }

    const after = await session_of(replier_device, writer);

    expect(after.send_message_number).toBe(before.send_message_number);
  });

  it("starts over when the verified bundle offers a newer handshake", async () => {
    const bound = replier.bundle;

    replier.bundle = {
      ...bound,
      x3dh_max_version: undefined,
      signing_public_key: null,
      account_signature: null,
    };
    await opened_first();
    replier.bundle = bound;

    const before = h.bundle_fetches;
    const reply = await queue_send(replier_device, writer, "reply");

    expect(reply.data.x3dh_v).toBe(X3DH_VERSION_ACCOUNT_BOUND);
    expect(h.bundle_fetches - before).toBe(1);
    await deliver(writer_device, replier, reply as Sent, "reply");
  });

  function without_account_binding(person: Person): () => void {
    const bound = person.bundle;

    person.bundle = {
      ...bound,
      x3dh_max_version: undefined,
      signing_public_key: null,
      account_signature: null,
    };

    return () => {
      person.bundle = bound;
    };
  }

  it("fetches the full bundle once a day for a peer on the older handshake", async () => {
    without_account_binding(writer);

    const restore_replier = without_account_binding(replier);

    await opened_first();
    restore_replier();

    const before = h.bundle_fetches;

    for (let turn = 0; turn < 10; turn++) {
      const reply = await queue_send(replier_device, writer, `reply ${turn}`);

      expect(in_session(reply as Sent)).toBe(true);
    }

    expect(h.bundle_fetches - before).toBe(1);

    const later = Date.now() + 25 * 60 * 60 * 1000;
    const clock = vi.spyOn(Date, "now").mockReturnValue(later);

    try {
      await queue_send(replier_device, writer, "next day");
      await queue_send(replier_device, writer, "same day");
    } finally {
      clock.mockRestore();
    }

    expect(h.bundle_fetches - before).toBe(2);
  });

  it("does not record the peer as older when the bundle cannot be fetched", async () => {
    const restore_replier = without_account_binding(replier);

    await opened_first();
    restore_replier();
    h.bundle_unavailable = true;

    await expect(queue_send(replier_device, writer, "reply")).rejects.toThrow();

    expect(
      (await session_of(replier_device, writer)).reply_bundle_checked_at,
    ).toBeUndefined();

    h.bundle_unavailable = false;
    reload_page();

    const reply = await queue_send(replier_device, writer, "reply");

    expect(reply.data.x3dh_v).toBe(X3DH_VERSION_ACCOUNT_BOUND);
  });

  it("reuses a session whose only weak reason is the missing one-time prekey", async () => {
    h.no_one_time_prekey = true;
    await opened_first();

    const [reply] = await exchange(1);

    expect(in_session(reply)).toBe(true);
  });

  it("opens every message and settles on one session after crossed starts", async () => {
    const a1 = await send(writer_device, replier, "a1");
    const b1 = await send(replier_device, writer, "b1");
    const a2 = await send(writer_device, replier, "a2");

    await deliver(replier_device, writer, a1, "a1");
    await deliver(writer_device, replier, b1, "b1");

    const b2 = await send(replier_device, writer, "b2");
    const a3 = await send(writer_device, replier, "a3");

    await deliver(writer_device, replier, b2, "b2");
    await deliver(replier_device, writer, a3, "a3");
    await deliver(replier_device, writer, a2, "a2");

    for (let round = 4; round < 7; round++) {
      const from_writer = await send(writer_device, replier, `a${round}`);

      await deliver(replier_device, writer, from_writer, `a${round}`);

      const from_replier = await send(replier_device, writer, `b${round}`);

      await deliver(writer_device, replier, from_replier, `b${round}`);
    }

    expect((await session_of(writer_device, replier)).session_binding).toBe(
      (await session_of(replier_device, writer)).session_binding,
    );
  });

  it("opens a reply when the peer lost its session", async () => {
    await opened_first();
    clear_server_states(writer);

    const reply = await send(replier_device, writer, "reply");

    reload_page();

    const seen = await label(new_device(writer), replier, reply);

    expect(seen.body).toBe("reply");
  });

  it("opens both replies when two devices send from the same saved state", async () => {
    await opened_first();

    const second_device = new_device(replier, copy_store(replier_device.store));
    const before = new Map(h.server);
    const one = await send(replier_device, writer, "from one");

    h.server.clear();
    for (const [key, value] of before) h.server.set(key, value);
    reload_page();

    const other = await send(second_device, writer, "from the other");

    await deliver(writer_device, replier, one, "from one");
    await deliver(writer_device, replier, other, "from the other");
  });

  it.each([
    ["lost", true],
    ["kept", false],
  ])(
    "starts over with a handshake without a lane and the peer who %s the session opens all four",
    async (_, lost) => {
      await opened_first();
      await on_device(replier_device, () => pin_lane_key(writer.email));

      if (lost) clear_server_states(writer);

      const target = lost ? new_device(writer) : writer_device;
      const replies: Sent[] = [];

      for (let turn = 1; turn <= 4; turn++) {
        replies.push(await send(replier_device, writer, `reply ${turn}`));
      }

      for (const [index, reply] of replies.entries()) {
        expect(reply.data.ephemeral_key).toBeTruthy();
        expect(reply.data.recovery).toBeUndefined();
        await deliver(target, replier, reply, `reply ${index + 1}`);
      }
    },
  );

  it("leaves the received session alone when the sender key cannot seal a lane", async () => {
    await opened_first();

    const before = await session_of(replier_device, writer);

    h.heal_blocked = true;

    const data = await on_device(replier_device, () =>
      encrypt_for_ratchet_recipient(
        replier.email,
        writer.email,
        writer.username,
        "reply",
        replier.vault,
        {
          identity_jwk: "damaged",
          identity_public: replier.vault.ratchet_identity_public!,
        },
      ),
    );

    expect(data).toBeNull();
    expect((await session_of(replier_device, writer)).send_message_number).toBe(
      before.send_message_number,
    );
  });

  it("starts over and keeps the old session when the lane cannot be sealed after the reply is encrypted", async () => {
    const first = await opened_first();
    const held = await send(writer_device, replier, "held");

    h.lane_seals_left = 1;

    const reply = await send(replier_device, writer, "reply");

    expect(reply.data.ephemeral_key).toBeTruthy();
    expect(reply.data.header.sb).not.toBe(first.data.header.sb);
    await deliver(replier_device, writer, held, "held");
    await deliver(writer_device, replier, reply, "reply");
  });

  it("records the labels a normal exchange shows", async () => {
    await opened_first();

    const reply = await send(replier_device, writer, "reply");

    reload_page();

    const at_writer = await label(writer_device, replier, reply);
    const answer = await send(writer_device, replier, "answer");

    reload_page();

    const at_replier = await label(replier_device, writer, answer);

    for (const seen of [at_writer, at_replier]) {
      expect(seen.status).toBe("first_contact");
      expect(seen.unauthenticated).toBe(false);
    }
    expect(at_writer.body).toBe("reply");
    expect(at_replier.body).toBe("answer");
  });

  it("works with a peer that drops the new state field", async () => {
    await opened_first();

    await on_device(replier_device, async () => {
      for (const value of h.store.values()) {
        const stored = value as { state?: Record<string, unknown> };

        if (stored?.state) delete stored.state.reply_binding;
      }
    });

    const reply = await send(replier_device, writer, "reply");

    expect(in_session(reply)).toBe(false);
    await deliver(writer_device, replier, reply, "reply");
  });

  async function publish_lane_key(person: Person) {
    const published = await on_device(new_device(person), () =>
      ensure_lane_key_current(
        person.vault.ratchet_identity_key!,
        person.vault.ratchet_identity_public!,
      ),
    );

    expect(published).toBe(true);
  }

  function forget_device_memory(): void {
    for (const listener of h.vault_cleared) listener({ same_owner: false });
    reload_page();
  }

  const losses: [string, () => Promise<Device>][] = [
    ["this device lost its session", async () => new_device(writer)],
    [
      "the server state is lost",
      async () => {
        clear_server_states(writer);

        return writer_device;
      },
    ],
    [
      "the session and the server state are lost",
      async () => {
        clear_server_states(writer);

        return new_device(writer);
      },
    ],
    [
      "the browser data is cleared",
      async () => {
        clear_server_states(writer);
        localStorage.clear();
        clear_prekey_consumed_memory();

        return new_device(writer);
      },
    ],
    [
      "the own keys were replaced and the old ones recovered",
      async () => {
        await publish_keys(writer, true);
        clear_server_states(writer);

        return new_device(writer);
      },
    ],
    [
      "the peer changed keys",
      async () => {
        await publish_keys(replier, true);
        clear_server_states(writer);

        return new_device(writer);
      },
    ],
  ];

  describe.each([1, 2])("with a version %i recovery copy", (version) => {
    it.each(losses)(
      "opens in-session replies, and again after a reload, when %s",
      async (_, lose) => {
        if (version === 2) await publish_lane_key(writer);

        await opened_first();

        const replies = [
          await send(replier_device, writer, "reply 1"),
          await send(replier_device, writer, "reply 2"),
        ];

        for (const reply of replies) {
          expect(in_session(reply)).toBe(true);
          expect(reply.data.recovery?.v).toBe(version);
          expect(
            parse_ratchet_envelope(reply.envelope)!.recipients[writer.email]
              .recovery,
          ).toEqual(reply.data.recovery);
        }

        const target = await lose();

        for (let pass = 0; pass < 2; pass++) {
          forget_device_memory();

          for (const [index, reply] of replies.entries()) {
            expect(await open(target, replier, reply.envelope)).toBe(
              `reply ${index + 1}`,
            );
          }
        }
      },
    );
  });

  it("puts the recovery copy of an in-session reply in the queued payload", async () => {
    await opened_first();

    const queued = await queue_send(replier_device, writer, "reply");

    expect(queued.data.ephemeral_key).toBeUndefined();
    expect(queued.data.recovery).toBeTruthy();
  });

  it("refuses to show a reply without its copy and opens it once the state returns", async () => {
    await opened_first();

    const reply = await send(replier_device, writer, "reply");
    const envelope = parse_ratchet_envelope(reply.envelope)!;

    delete envelope.recipients[writer.email].recovery;

    const stripped = JSON.stringify(envelope);
    const saved = new Map(h.server);
    const target = new_device(writer);

    clear_server_states(writer);
    reload_page();

    const outcome = await open(target, replier, stripped).then(
      (body) => (body === null ? { refused: true } : { body }),
      () => ({ refused: true }),
    );

    expect(outcome).toEqual({ refused: true });

    for (const [key, value] of saved) h.server.set(key, value);
    reload_page();

    expect(await open(target, replier, stripped)).toBe("reply");
  });

  it("stays in the received session of an existing conversation", async () => {
    await send(replier_device, writer, "earlier message");
    reload_page();

    await opened_first();

    const reply = await send(replier_device, writer, "reply");

    expect(in_session(reply)).toBe(true);
    await deliver(writer_device, replier, reply, "reply");
  });

  it("never reuses a session opened with a retired identity key", async () => {
    const first = await send(writer_device, replier, "first");
    const follow_up = await send(writer_device, replier, "follow up");

    await publish_keys(replier, true);
    await deliver(replier_device, writer, first, "first");

    const reply = await send(replier_device, writer, "reply");

    expect(in_session(reply)).toBe(false);

    await deliver(replier_device, writer, follow_up, "follow up");

    const second_reply = await send(replier_device, writer, "second reply");

    expect(second_reply.data.header.sb).not.toBe(first.data.header.sb);
    await deliver(writer_device, replier, reply, "reply");
    await deliver(writer_device, replier, second_reply, "second reply");
  });

  it("does not reuse a session opened with a retired signed prekey", async () => {
    const first = await send(writer_device, replier, "first");

    await publish_keys(replier, false);
    await deliver(replier_device, writer, first, "first");

    const reply = await send(replier_device, writer, "reply");

    expect(in_session(reply)).toBe(false);
    await deliver(writer_device, replier, reply, "reply");
  });

  it("starts over when the own identity changed", async () => {
    await opened_first();
    await publish_keys(replier, true);

    const reply = await send(replier_device, writer, "reply");

    expect(in_session(reply)).toBe(false);
  });

  it("starts over when the peer identity changed", async () => {
    await opened_first();
    await publish_keys(writer, true);

    const sent = await send(replier_device, writer, "reply").catch(() => null);

    expect(sent !== null && in_session(sent)).toBe(false);
  });

  it("does not reply when the pinned identity contradicts the session", async () => {
    await opened_first();
    h.pin_contradicts = true;

    const sent = await send(replier_device, writer, "reply").catch(() => null);

    expect(sent !== null && in_session(sent)).toBe(false);
  });

  it("starts over when the owner key cannot be looked up", async () => {
    await opened_first();
    h.owner_key_unavailable = true;
    reload_page();

    const sent = await send(replier_device, writer, "reply").catch(() => null);

    expect(sent !== null && in_session(sent)).toBe(false);
  });

  it("starts over when the peer no longer publishes a post-quantum key", async () => {
    await opened_first();
    writer.bundle = { ...writer.bundle, pq_kem_public_key: null };

    const sent = await send(replier_device, writer, "reply").catch(() => null);

    expect(sent !== null && in_session(sent)).toBe(false);
  });

  it("sends no reply in the session through a lane without a post-quantum key", async () => {
    await opened_first();
    h.classical_lane = true;

    const data = await on_device(replier_device, () =>
      encrypt_for_ratchet_recipient(
        replier.email,
        writer.email,
        writer.username,
        "reply",
        replier.vault,
      ),
    ).catch(() => null);

    expect(data).toBeNull();
  });

  it("starts over when an unbound session is below the contact floor", async () => {
    const bound = replier.bundle;

    replier.bundle = {
      ...bound,
      x3dh_max_version: undefined,
      signing_public_key: null,
      account_signature: null,
    };
    await opened_first();
    replier.bundle = bound;
    await on_device(replier_device, () =>
      check_and_pin_identity(
        writer.email,
        writer.vault.ratchet_identity_public!,
        false,
        true,
        false,
        X3DH_VERSION_ACCOUNT_BOUND,
      ),
    );

    const sent = await send(replier_device, writer, "reply").catch(() => null);

    expect(sent !== null && in_session(sent)).toBe(false);
  });

  async function crossed_starts() {
    const from_writer = await send(writer_device, replier, "a1");
    const from_replier = await send(replier_device, writer, "b1");

    await deliver(replier_device, writer, from_writer, "a1");
    await deliver(writer_device, replier, from_replier, "b1");

    const crossed = await send(writer_device, replier, "a2");

    expect(in_session(crossed)).toBe(true);

    return { from_writer, from_replier, crossed };
  }

  async function current_binding(device: Device, peer: Person) {
    return (await session_of(device, peer)).session_binding;
  }

  it("moves to the session the peer replied in after crossed starts", async () => {
    const { from_replier, crossed } = await crossed_starts();

    await deliver(replier_device, writer, crossed, "a2");

    expect(await current_binding(replier_device, writer)).toBe(
      from_replier.data.header.sb,
    );
  });

  it("does not move to a session made with a retired own key", async () => {
    const { from_writer, crossed } = await crossed_starts();

    await publish_keys(replier, true);
    await deliver(replier_device, writer, crossed, "a2");

    expect(await current_binding(replier_device, writer)).toBe(
      from_writer.data.header.sb,
    );
  });

  it("does not move to another session when the floor is unreadable", async () => {
    const { from_writer, crossed } = await crossed_starts();

    h.floor_unreadable = true;
    await deliver(replier_device, writer, crossed, "a2");
    h.floor_unreadable = false;

    expect(await current_binding(replier_device, writer)).toBe(
      from_writer.data.header.sb,
    );
  });

  it.each([
    ["answered", true],
    ["unanswered", false],
  ])(
    "keeps the newer session when a held message of an %s one arrives",
    async (_, answered) => {
      const first = await opened_first();

      if (answered) await exchange(1);

      const held = await send(replier_device, writer, "held");

      expect(held.data.header.sb).toBe(first.data.header.sb);

      replier_device = new_device(replier);
      clear_server_states(replier);

      const fresh = await send(replier_device, writer, "fresh");

      await deliver(writer_device, replier, fresh, "fresh");
      await exchange_from_writer();

      const newer = await current_binding(writer_device, replier);

      expect(newer).toBe(fresh.data.header.sb);

      await deliver(writer_device, replier, held, "held");

      expect(await current_binding(writer_device, replier)).toBe(newer);
    },
  );

  async function exchange_from_writer() {
    const answer = await send(writer_device, replier, "to the new one");

    await deliver(replier_device, writer, answer, "to the new one");

    const back = await send(replier_device, writer, "back");

    await deliver(writer_device, replier, back, "back");
  }

  function stored_sessions(device: Device) {
    const found: {
      current: boolean;
      state: {
        session_binding?: string;
        created_at: number;
        [key: string]: unknown;
      };
    }[] = [];

    for (const value of device.store.values()) {
      const entries = (Array.isArray(value) ? value : [value]) as {
        state?: { root_key?: string; created_at: number };
      }[];

      for (const entry of entries) {
        if (entry?.state?.root_key) {
          found.push({ current: !Array.isArray(value), state: entry.state });
        }
      }
    }

    return found;
  }

  function change_session(
    device: Device,
    binding: string | undefined,
    change: Record<string, unknown>,
  ): void {
    const matches = stored_sessions(device).filter(
      (entry) => entry.state.session_binding === binding,
    );

    expect(matches.length).toBeGreaterThan(0);
    for (const entry of matches) Object.assign(entry.state, change);
  }

  async function two_sessions() {
    const first = await opened_first();
    const held = await send(writer_device, replier, "held");
    const after_held = await send(writer_device, replier, "after held");

    await deliver(replier_device, writer, after_held, "after held");

    const late = await send(writer_device, replier, "late");

    writer_device = new_device(writer);
    clear_server_states(writer);

    const second = await send(writer_device, replier, "second");

    await deliver(replier_device, writer, second, "second");

    return { first, held, late, second };
  }

  it("lets the real peer read a reply to a replayed opening without a one-time key", async () => {
    h.no_one_time_prekey = true;

    const vault_without_history = structuredClone(replier.vault);
    const first = await opened_first();

    replier.vault = vault_without_history;
    clear_server_states(replier);
    localStorage.clear();
    clear_prekey_consumed_memory();
    reload_page();

    const second_device = new_device(replier);

    await deliver(second_device, writer, first, "first");

    const reply = await send(second_device, writer, "reply");

    expect(reply.data.recovery).toBeTruthy();

    const state = await session_of(second_device, writer);

    expect(state.weak_bootstrap).toBe(true);
    expect(state.peer_answered).toBeUndefined();

    await deliver(writer_device, replier, reply, "reply");
  });

  it("starts a new session when synced history shows the opening was already read", async () => {
    h.no_one_time_prekey = true;

    const first = await opened_first();

    expect(replier.vault.bootstrap_seen).toBeTruthy();

    clear_server_states(replier);
    localStorage.clear();
    clear_prekey_consumed_memory();
    reload_page();

    const second_device = new_device(replier);

    await deliver(second_device, writer, first, "first");

    const reply = await send(second_device, writer, "reply");

    expect(in_session(reply)).toBe(false);
    expect(reply.data.header.sb).not.toBe(first.data.header.sb);
    expect(reply.data.recovery).toBeTruthy();

    await deliver(writer_device, replier, reply, "reply");
  });

  it("does not reply in a session reached only through a skipped key", async () => {
    const { first, held } = await two_sessions();

    change_session(replier_device, first.data.header.sb, {
      created_at: Date.now() + 1000,
    });
    await deliver(replier_device, writer, held, "held");

    expect(await current_binding(replier_device, writer)).toBe(
      first.data.header.sb,
    );

    const reply = await send(replier_device, writer, "reply");

    expect(in_session(reply)).toBe(false);
    expect(reply.data.header.sb).not.toBe(first.data.header.sb);
    await deliver(writer_device, replier, reply, "reply");
  });

  it("does not reply in a session with an unconfirmed start", async () => {
    const first = await opened_first();

    change_session(replier_device, first.data.header.sb, {
      unconfirmed_start: true,
    });

    const reply = await send(replier_device, writer, "reply");

    expect(in_session(reply)).toBe(false);
    await deliver(writer_device, replier, reply, "reply");
  });

  it("does not reply in a session when a newer one is archived", async () => {
    const { first, second } = await two_sessions();

    change_session(replier_device, first.data.header.sb, {
      created_at: Date.now() + 1000,
    });

    const reply = await send(replier_device, writer, "reply");

    expect(in_session(reply)).toBe(false);
    expect(reply.data.header.sb).not.toBe(second.data.header.sb);
    await deliver(writer_device, replier, reply, "reply");
  });

  it("opens late messages of both sessions after a promotion and a reload, also a second time", async () => {
    const { first, held, late } = await two_sessions();
    const newer_late = await send(writer_device, replier, "newer late");

    change_session(replier_device, first.data.header.sb, {
      created_at: Date.now() + 1000,
    });
    await deliver(replier_device, writer, late, "late");
    await deliver(replier_device, writer, newer_late, "newer late");
    await deliver(replier_device, writer, held, "held");

    for (const [sent, body] of [
      [late, "late"],
      [newer_late, "newer late"],
      [held, "held"],
    ] as const) {
      await deliver(replier_device, writer, sent, body);
      message_ids.set(sent.envelope, `again-${body}`);
      await deliver(replier_device, writer, sent, body);
    }
  });

  it("settles on one session over six crossed messages with a reload", async () => {
    const a1 = await send(writer_device, replier, "a1");
    const b1 = await send(replier_device, writer, "b1");

    await deliver(replier_device, writer, a1, "a1");
    await deliver(writer_device, replier, b1, "b1");

    const bindings: (string | undefined)[] = [];

    for (let turn = 0; turn < 6; turn++) {
      const from_writer = turn % 2 === 0;
      const sent = await send(
        from_writer ? writer_device : replier_device,
        from_writer ? replier : writer,
        `m${turn}`,
      );

      if (turn === 3) reload_page();

      await deliver(
        from_writer ? replier_device : writer_device,
        from_writer ? writer : replier,
        sent,
        `m${turn}`,
      );
      bindings.push(sent.data.header.sb);
    }

    expect(new Set(bindings.slice(2)).size).toBe(1);
    expect(await current_binding(writer_device, replier)).toBe(
      await current_binding(replier_device, writer),
    );
  });

  it("keeps the field only when both copies agree", async () => {
    await opened_first();

    const state = await session_of(replier_device, writer);
    const copy = (change: Record<string, unknown>) => ({
      conversation_id: "conversation",
      state: { ...structuredClone(state), ...change },
    });
    const merged = (change: Record<string, unknown>) =>
      merge_ratchet_states(copy({}), copy(change)).state.reply_binding;

    expect(state.reply_binding).toBeTruthy();
    expect(merged({})).toEqual(state.reply_binding);
    expect(merged({ reply_binding: undefined })).toBeUndefined();
    expect(
      merged({ reply_binding: { ...state.reply_binding, pq_used: false } }),
    ).toBeUndefined();

    const other = {
      created_at: state.created_at + 1,
      updated_at: state.updated_at - 1,
      epoch: 0,
      dh_remote_public: null,
      reply_binding: undefined,
    };

    expect(merged(other)).toEqual(state.reply_binding);
  });

  it("picks the same winner on both devices when timestamps tie", async () => {
    await opened_first();

    const one = await session_of(replier_device, writer);
    const two = await session_of(writer_device, replier);
    const left = { conversation_id: "conversation", state: one };
    const right = {
      conversation_id: "conversation",
      state: {
        ...two,
        created_at: one.created_at + 1,
        updated_at: one.updated_at,
        epoch: one.epoch,
      },
    };

    for (const versioned of [true, false]) {
      expect(merge_ratchet_states(left, right, versioned).state.root_key).toBe(
        merge_ratchet_states(right, left, versioned).state.root_key,
      );
    }
  });
});
