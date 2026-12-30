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
  saved: new Map<string, unknown>(),
  one_time_secrets: new Map<number, string>(),
  next_key_id: 1000,
  before_put: null as null | (() => void),
  refused_puts: 0,
  record_fails: false,
  failed_records: 0,
  owner_key_unavailable: false,
  owner_claim: null as null | "outdated",
  claimed_with: [] as (string | undefined)[],
  owner_key_override: null as null | string,
  no_one_time_prekey: false,
  grants: null as null | Set<string>,
  requests: [] as string[],
  floor_unreadable: false,
  classical_lane: false,
  pin_contradicts: false,
  bundle_fetches: 0,
  bundle_unavailable: false,
}));

vi.mock("@/services/crypto/opening_owner_claim", async (importOriginal) => {
  const original =
    await importOriginal<
      typeof import("@/services/crypto/opening_owner_claim")
    >();

  return {
    ...original,
    owner_claim_standing: async (
      ...args: Parameters<typeof original.owner_claim_standing>
    ) => {
      h.claimed_with.push(args[2]);

      return h.owner_claim ?? original.owner_claim_standing(...args);
    },
  };
});
vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => (h.current as Person | null)?.user_id ?? null,
  is_vault_owned_by: () => true,
  on_vault_cleared: () => () => {},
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

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async (username: string) => {
    if (h.owner_key_unavailable) return { code: "NETWORK_ERROR" };

    const person = h.people.get(username) as Person | undefined;

    return person
      ? { data: { public_key: h.owner_key_override ?? person.public_key } }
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

vi.mock("@/services/api/account_key", () => ({
  get_account_key_capabilities: async () => ({ bound_escrow_writes: true }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) => {
      if (url.includes("/ratchet/")) h.requests.push(url);

      const copy = url.match(/\/plaintext\/([^/?]+)$/);

      if (copy) {
        const owner = (h.current as Person).user_id;
        const row = h.saved.get(`${owner}|${decodeURIComponent(copy[1])}`);

        return row ? { data: { ...(row as object) } } : { code: "NOT_FOUND" };
      }

      const state = url.match(/\/state\/([^/?]+)$/);

      if (state) {
        const record = h.server.get(server_key(decodeURIComponent(state[1])));

        return record ? { data: { ...record } } : { code: "NOT_FOUND" };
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
              {
                kem_identity_key: person.vault.ratchet_identity_public,
                first_published_at: "2026-09-04T00:00:00Z",
                last_published_at: "2026-09-04T00:00:00Z",
              },
            ],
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
          ec_one_time_prekey:
            h.no_one_time_prekey ||
            (person as { no_ec?: boolean }).no_ec ||
            already_granted(person)
              ? null
              : await offer_one_time_prekey(person),
        },
      };
    }),
    put: vi.fn(async (url: string, body: Record<string, unknown>) => {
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
      if (url.endsWith("/plaintext")) {
        const owner = (h.current as Person).user_id;

        h.saved.set(`${owner}|${body.message_id as string}`, body);

        return { data: { durable: body.durable } };
      }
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
import { check_owner_key_pin } from "@/services/crypto/ratchet_identity_pin";
import { reset_ratchet_sync_memory } from "@/services/crypto/ratchet_sync";
import { forget_held_sync_floors } from "@/services/crypto/ratchet_sync_floor";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";
import { clear_sender_identity_authentication_cache } from "@/services/crypto/sender_identity_authentication";
import { X3DH_VERSION_ACCOUNT_BOUND } from "@/services/crypto/x3dh";
import { clear_unproven_sender_cache } from "@/services/crypto/unproven_sender";

import { clear_escrow_miss_cache } from "@/services/crypto/message_escrow";
import { merge_lane_replay_maps } from "@/services/crypto/lane_replay";
import {
  carried_sender_identity,
  is_untrusted_ratchet_body,
} from "@/components/email/shared/sender_identity_carry";
import { sender_identity_notice_kind } from "@/components/email/banners/sender_identity_notice";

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

function already_granted(person: Person): boolean {
  if (!h.grants) return false;

  const key = `${(h.current as Person).user_id}|${person.user_id}`;
  const granted = h.grants.has(key);

  h.grants.add(key);

  return granted;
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
  clear_unproven_sender_cache();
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

type Sent = Awaited<ReturnType<typeof send>>;

function clear_server_states(person: Person): void {
  for (const key of [...h.server.keys()]) {
    if (key.startsWith(`${person.user_id}|`)) h.server.delete(key);
  }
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

const CALM = [undefined, "first_contact", "unproven"];

interface Item {
  from: Person;
  to: Device;
  sent: Sent;
}

async function mark_of(item: Item) {
  return on_device(item.to, async () => {
    const id = message_id_of(item.sent.envelope);
    const body = await decrypt_ratchet_message(
      item.to.person.email,
      item.from.email,
      parse_ratchet_envelope(item.sent.envelope)!,
      item.to.person.vault,
      id,
    );

    await flush_bootstrap_replay();

    expect(body).not.toBeNull();

    return sender_identity_notice_kind(
      carried_sender_identity(
        {},
        id,
        is_untrusted_ratchet_body(item.sent.envelope, body!, id),
      ),
      get_message_sender_identity(id),
    );
  });
}

async function expect_lock_only(items: Item[]) {
  for (const item of items) {
    const kind = await mark_of(item);

    expect(CALM).toContain(kind);
  }
}

async function exchange(
  from: Device,
  to: Device,
  text: string,
  grant?: PostQuantumGrant,
) {
  const sent = await queue_send(from, to.person, text, grant);

  reload_page();

  return { from: from.person, to, sent };
}

async function pair() {
  const a = await make_person("writer");
  const b = await make_person("replier");

  return { a, b, a_device: new_device(a), b_device: new_device(b) };
}

function open_again(): void {
  reload_page();
  clear_escrow_miss_cache();
}

function on_other_devices(items: Item[]): Item[] {
  const devices = new Map<string, Device>();

  return items.map((item) => {
    const name = item.to.person.username;
    const to = devices.get(name) ?? new_device(item.to.person);

    devices.set(name, to);

    return { ...item, to };
  });
}

async function conversation(turns: number) {
  const { a_device, b_device } = await pair();
  const items: Item[] = [];

  for (let n = 0; n < turns; n++) {
    const forward = n % 2 === 0;
    const item = await exchange(
      forward ? a_device : b_device,
      forward ? b_device : a_device,
      `message ${n}`,
    );

    await expect_lock_only([item]);
    items.push(item);
  }

  return items;
}

describe("ordinary mail shows the lock without a mark", () => {
  beforeEach(() => {
    h.current = null;
    h.people.clear();
    h.store.clear();
    h.server.clear();
    h.saved.clear();
    h.one_time_secrets.clear();
    h.before_put = null;
    h.no_one_time_prekey = false;
    h.owner_key_unavailable = false;
    h.owner_key_override = null;
    h.owner_claim = null;
    h.grants = new Set();
    localStorage.clear();
    clear_prekey_consumed_memory();
    clear_escrow_miss_cache();
    reload_page();
  });

  it("first message without a one-time key", async () => {
    h.no_one_time_prekey = true;
    await conversation(1);
  });

  it("five messages and five replies, then a reload", async () => {
    const items = await conversation(10);

    open_again();
    await expect_lock_only(items);
  });

  it("a second device with the synced vault and empty storage", async () => {
    const items = await conversation(6);

    open_again();
    await expect_lock_only(on_other_devices(items));
    open_again();
    await expect_lock_only(on_other_devices(items));
  });

  it("three messages one way", async () => {
    const { a_device, b_device } = await pair();
    const items: Item[] = [];

    for (let n = 0; n < 3; n++) {
      items.push(await exchange(a_device, b_device, `one way ${n}`));
    }

    await expect_lock_only(items);
    open_again();
    await expect_lock_only(on_other_devices(items));
  });

  it("three hundred earlier senders", async () => {
    const { b, a_device, b_device } = await pair();
    const records: Record<string, unknown> = {};

    for (let n = 0; n < 300; n++) {
      records[`sender${n}@astermail.org`] = {
        f: 0,
        e: [{ k: `k${n}`, m: `m${n}`, t: 1000 + n }],
      };
    }
    (b.vault as unknown as Record<string, unknown>).lane_replay =
      merge_lane_replay_maps(records, {});

    const item = await exchange(a_device, b_device, "after many senders");

    await expect_lock_only([item]);
    open_again();
    await expect_lock_only(on_other_devices([item]));
  });

  it("keeps the mark only while the owner key lookup is unfinished", async () => {
    h.no_one_time_prekey = true;
    const items = await conversation(1);

    open_again();
    h.owner_key_unavailable = true;
    expect(await mark_of(items[0])).toBe("unverified");

    open_again();
    clear_unproven_sender_cache();
    h.owner_key_unavailable = false;
    await expect_lock_only(items);
  });

  it("checks a saved message against the key it was opened with", async () => {
    h.no_one_time_prekey = true;
    const items = await conversation(1);

    open_again();
    h.claimed_with = [];
    await mark_of(items[0]);

    expect(h.claimed_with.length).toBeGreaterThan(0);
    expect(h.claimed_with.every((value) => !!value)).toBe(true);
  });

  it("keeps the mark when a message names a key the sender replaced", async () => {
    h.no_one_time_prekey = true;
    const items = await conversation(1);

    open_again();
    h.owner_claim = "outdated";

    expect(await mark_of(items[0])).toBe("unverified");
  });

  it("keeps the mark when the owner signature does not match", async () => {
    h.no_one_time_prekey = true;
    const items = await conversation(1);
    const other = await make_person("other");

    open_again();
    h.owner_key_override = other.public_key;

    expect(await mark_of(items[0])).toBe("unverified");
  });

  it("keeps the warning when the sender key changes without proof", async () => {
    const { a, a_device, b_device } = await pair();

    await expect_lock_only([await exchange(a_device, b_device, "before")]);

    const other = await make_person("other");

    a.vault = {
      ...a.vault,
      ratchet_identity_key: other.vault.ratchet_identity_key,
      ratchet_identity_public: other.vault.ratchet_identity_public,
    };
    clear_server_states(a);
    const item = await exchange(new_device(a), b_device, "after");

    expect(["unverified", "mismatch"]).toContain(await mark_of(item));
  });

  it("refuses a message delivered a second time", async () => {
    h.no_one_time_prekey = true;
    const items = await conversation(1);
    const copy = {
      ...items[0],
      sent: {
        ...items[0].sent,
        envelope: `${items[0].sent.envelope} `,
      },
    };

    open_again();
    await expect(mark_of(copy)).rejects.toThrow("already used");
  });

  async function weak_first(): Promise<Item[]> {
    h.no_one_time_prekey = true;

    return conversation(1);
  }

  function rewritten(item: Item, fields: Record<string, unknown>): Item {
    const envelope = JSON.parse(item.sent.envelope) as {
      recipients: Record<string, Record<string, unknown>>;
    };

    for (const data of Object.values(envelope.recipients)) {
      Object.assign(data, fields);
    }
    const next = JSON.stringify(envelope);

    message_ids.set(next, message_id_of(item.sent.envelope));

    return { ...item, sent: { ...item.sent, envelope: next } };
  }

  function rekeyed(item: Item, sender_identity_key: string): Item {
    const envelope = JSON.stringify({
      ...(JSON.parse(item.sent.envelope) as object),
      sender_identity_key,
    });

    message_ids.set(envelope, message_id_of(item.sent.envelope));

    return { ...item, sent: { ...item.sent, envelope } };
  }

  async function post_quantum_less_pair() {
    const people = await pair();
    const { b } = people;
    const full = b.vault;
    const { signature, account_fields } = await sign_prekey_bundle_upload(
      {
        ...full,
        ratchet_pq_identity_key: undefined,
        ratchet_pq_identity_public: undefined,
        ratchet_pq_identity_seed: undefined,
      },
      PASSPHRASE,
      full.ratchet_identity_public!,
      full.ratchet_signed_prekey_public!,
    );

    b.bundle = {
      ...b.bundle,
      signed_prekey_signature: signature,
      pq_kem_public_key: null,
      ...account_fields,
    };

    const grant = issue_post_quantum_grant([b.email], {
      [b.email]: b.bundle.kem_identity_key as string,
    });

    return { ...people, grant };
  }

  it("keeps the mark when post-quantum protection is missing", async () => {
    const { a_device, b_device, grant } = await post_quantum_less_pair();
    const item = await exchange(a_device, b_device, "classical only", grant);

    expect(await mark_of(item)).toBe("unverified");
  });

  it("keeps the mark on the second message of a classical session", async () => {
    const { a_device, b_device, grant } = await post_quantum_less_pair();
    const first = await exchange(a_device, b_device, "one", grant);

    expect(await mark_of(first)).toBe("unverified");
    const second = await exchange(a_device, b_device, "two", grant);

    expect(await mark_of(second)).toBe("unverified");
  });

  it("keeps the mark when the saved copy is opened with rewritten fields", async () => {
    const { a_device, b_device, grant } = await post_quantum_less_pair();
    const item = await exchange(a_device, b_device, "classical", grant);

    expect(await mark_of(item)).toBe("unverified");
    open_again();

    expect(
      await mark_of(
        rewritten(item, { pq_ciphertext: "AAAA", ephemeral_key: "" }),
      ),
    ).toBe("unverified");
  });

  it("keeps the mark when the envelope names another sender key", async () => {
    const items = await weak_first();
    const other = await make_person("other");

    open_again();

    expect(
      await mark_of(rekeyed(items[0], other.vault.ratchet_identity_public!)),
    ).not.toBe("unproven");
  });

  it("keeps the mark when the directory fails for a sender with a saved owner key", async () => {
    h.no_one_time_prekey = true;
    const { a, a_device, b_device } = await pair();
    const sent = await queue_send(a_device, b_device.person, "offline");

    reload_page();
    await on_device(b_device, () =>
      check_owner_key_pin(
        a.email,
        a.public_key,
        a.vault.ratchet_identity_public!,
        false,
      ),
    );
    h.owner_key_unavailable = true;

    expect(
      await mark_of({ from: a, to: b_device, sent }).catch(() => "refused"),
    ).not.toBe("unproven");
  });

  it("opens a message on a second device after the one-time key is gone", async () => {
    const items = await weak_first();

    h.one_time_secrets.clear();
    open_again();
    await expect_lock_only(on_other_devices(items));
  });

  it("shows no mark on an alias first message and five more", async () => {
    const { b, a_device, b_device } = await pair();
    const hello = { ...b, email: "hello@astermail.org", username: "hello" };

    h.people.set("hello", hello);
    for (let n = 0; n < 6; n++) {
      const sent = await queue_send(a_device, hello, `alias ${n}`);

      reload_page();
      await expect_lock_only([{ from: a_device.person, to: b_device, sent }]);
    }
  });

  it("judges a saved copy written without a reason", async () => {
    const items = await weak_first();

    expect(b_entries(items[0].to).length).toBeGreaterThan(0);
    for (const [key, value] of b_entries(items[0].to)) {
      const entry = value as Record<string, unknown>;

      delete entry.opening_gap;
      items[0].to.store.set(key, entry);
    }
    open_again();
    await expect_lock_only(items);
  });
});

function b_entries(device: Device): [string, unknown][] {
  return [...device.store].filter(
    ([, value]) =>
      !!value && typeof value === "object" && "plaintext" in (value as object),
  );
}
