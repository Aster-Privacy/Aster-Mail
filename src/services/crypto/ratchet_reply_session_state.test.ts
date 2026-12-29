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
  archive_fails: false,
}));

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

vi.mock("@/services/crypto/ratchet_state_store", async (import_original) => {
  const original =
    await import_original<
      typeof import("@/services/crypto/ratchet_state_store")
    >();

  return {
    ...original,
    archive_ratchet_state: vi.fn(
      async (...args: Parameters<typeof original.archive_ratchet_state>) => {
        if (!h.archive_fails) return original.archive_ratchet_state(...args);

        h.archive_fails = false;
        throw new Error("archive unavailable");
      },
    ),
  };
});

vi.mock("@/services/crypto/message_escrow", () => ({
  upload_to_escrow: vi.fn(async () => {}),
  fetch_from_escrow: vi.fn(async () => null),
  fetch_verified_from_escrow: vi.fn(async () => null),
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/keys")>()),
  get_recipient_public_key: async (username: string) => {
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

      return {
        data: {
          ...person.bundle,
          ec_one_time_prekey: await offer_one_time_prekey(person),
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
  fingerprint_to_hex,
  own_owner_fingerprint,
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
import { load_ratchet_state } from "@/services/crypto/ratchet_state_store";
import { reset_ratchet_sync_memory } from "@/services/crypto/ratchet_sync";
import { forget_held_sync_floors } from "@/services/crypto/ratchet_sync_floor";
import { clear_ratchet_verification_status } from "@/services/crypto/ratchet_verification_status";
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

async function account_key_of(person: Person): Promise<string> {
  return fingerprint_to_hex(await own_owner_fingerprint(person.vault));
}

async function with_new_account_key(person: Person): Promise<Person> {
  const openpgp = await load_openpgp();
  const { privateKey: identity_key } = await openpgp.generateKey({
    type: "ecc",
    userIDs: [{ email: person.email }],
    passphrase: PASSPHRASE,
    format: "armored",
  });

  return { ...person, vault: { ...person.vault, identity_key } };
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

function drop_reply_binding(device: Device): void {
  for (const value of device.store.values()) {
    const stored = value as { state?: Record<string, unknown> };

    if (stored?.state) delete stored.state.reply_binding;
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

async function stored_session_key(device: Device, key: string) {
  const conversation_id = atob(key.slice(key.indexOf("|") + 1));

  return on_device(
    device,
    async () =>
      (await load_ratchet_state(conversation_id))?.get_bootstrap()
        ?.initiator_fingerprint,
  );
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

describe("replying to a person who wrote first", () => {
  let writer: Person;
  let replier: Person;
  let writer_device: Device;
  let replier_device: Device;
  let first: Awaited<ReturnType<typeof send>>;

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
    h.archive_fails = false;
    localStorage.clear();
    clear_prekey_consumed_memory();
    reload_page();

    writer = await make_person("writer");
    replier = await make_person("replier");
    writer_device = new_device(writer);
    replier_device = new_device(replier);

    first = await send(writer_device, replier, "first");

    expect(first.data.x3dh_v).toBe(X3DH_VERSION_ACCOUNT_BOUND);

    reload_page();
    expect(await open(replier_device, writer, first.envelope)).toBe("first");
    drop_reply_binding(replier_device);
    expect(
      [...h.server.keys()].filter((key) => key.startsWith(replier.user_id)),
    ).toHaveLength(1);
  });

  async function expect_reply_opens(
    reply: Awaited<ReturnType<typeof send>>,
    body: string,
  ) {
    reload_page();
    expect(reply.data.x3dh_v).toBe(X3DH_VERSION_ACCOUNT_BOUND);
    expect(await open(writer_device, replier, reply.envelope)).toBe(body);
    expect(reply.data.ifp).toBeTruthy();
  }

  it("removes the used one-time prekey when the opening record fails", async () => {
    const newcomer = await make_person("newcomer");
    const opening = await send(new_device(newcomer), replier, "hello");
    const prekey_id = opening.data.opk_id!;

    expect(h.one_time_secrets.has(prekey_id)).toBe(true);

    reload_page();
    h.record_fails = true;
    await open(replier_device, newcomer, opening.envelope).catch(() => null);

    expect(h.failed_records).toBeGreaterThan(0);
    expect(h.one_time_secrets.has(prekey_id)).toBe(false);
  });

  it("stops the send and keeps the session when it cannot be archived", async () => {
    const before = copy_store(replier_device.store);
    const server_before = copy_store(h.server);

    h.archive_fails = true;

    await expect(send(replier_device, writer, "reply")).rejects.toThrow(
      "ratchet state advanced but the message was not sealed",
    );
    expect(h.archive_fails).toBe(false);
    const recipient_pins = [
      "one_time_prekey_peers_",
      "ratchet_identity_pin_",
      "ratchet_owner_key_pin_",
    ];
    const added = [...replier_device.store.keys()].filter(
      (key) => !before.has(key),
    );
    const kept = new Map(replier_device.store);

    added.forEach((key) => kept.delete(key));
    expect(kept).toEqual(before);
    expect(
      added
        .map((key) => recipient_pins.find((name) => key.startsWith(name)))
        .sort(),
    ).toEqual(recipient_pins);
    expect(h.server).toEqual(server_before);
  });

  it("opens a reply sent in the same page session", async () => {
    await expect_reply_opens(
      await send(replier_device, writer, "reply"),
      "reply",
    );
  });

  it("opens the first reply sent after a page reload", async () => {
    reload_page();

    await expect_reply_opens(
      await send(replier_device, writer, "reply"),
      "reply",
    );
  });

  it("sends the key of its own session when the sync adopts another", async () => {
    const own_key = await account_key_of(replier);
    const renewed = await with_new_account_key(replier);
    const renewed_key = await account_key_of(renewed);
    const server_before = copy_store(h.server);
    const other_device = new_device(renewed, copy_store(replier_device.store));
    const now = Date.now();
    const clock = vi.spyOn(Date, "now").mockImplementation(() => now + 60_000);
    const other = await send(other_device, writer, "from the other device");

    clock.mockRestore();
    expect(other.data.ifp).toBe(renewed_key);
    expect(renewed_key).not.toBe(own_key);

    const [[key, newer]] = [...h.server.entries()].filter(([id]) =>
      id.startsWith(replier.user_id),
    ) as [string, ServerStateRecord][];

    h.server.set(key, {
      ...(server_before.get(key) as ServerStateRecord),
      state_version: newer.state_version,
    });
    h.before_put = () => {
      h.server.set(key, { ...newer, state_version: newer.state_version + 1 });
    };
    forget_held_sync_floors();

    const reply = await send(replier_device, writer, "reply");

    expect(h.refused_puts).toBe(1);
    expect(await stored_session_key(replier_device, key)).toBe(renewed_key);
    expect(reply.data.ifp).toBe(own_key);

    const swapped = build_ratchet_envelope(
      replier.vault.ratchet_identity_public!,
      { [writer.email]: { ...reply.data, ifp: renewed_key } },
    );

    reload_page();
    await expect(
      open(
        new_device(writer, copy_store(writer_device.store)),
        replier,
        swapped,
      ),
    ).rejects.toThrow();
    await expect_reply_opens(reply, "reply");
  });

  it("keeps the session key when the account key changes mid-sync", async () => {
    const own_key = await account_key_of(replier);
    const renewed = await with_new_account_key(replier);

    reload_page();
    h.before_put = () => {
      replier.vault.identity_key = renewed.vault.identity_key;
    };

    const reply = await send(replier_device, writer, "reply");

    expect(await account_key_of(replier)).not.toBe(own_key);
    expect(reply.data.ifp).toBe(own_key);
    await expect_reply_opens(reply, "reply");
  });

  it("keeps the session key on a later message of the same session", async () => {
    const own_key = await account_key_of(writer);
    const renewed = await with_new_account_key(writer);

    writer.vault.identity_key = renewed.vault.identity_key;

    const later = await send(writer_device, replier, "later");

    expect(later.data.ephemeral_key).toBe(first.data.ephemeral_key);
    expect(later.data.ifp).toBe(own_key);
    reload_page();
    expect(await open(replier_device, writer, later.envelope)).toBe("later");
  });

  it("opens both replies when two devices send at once", async () => {
    const other_device = new_device(replier, copy_store(replier_device.store));
    const server_before = copy_store(h.server);

    reload_page();

    const second = await send(other_device, writer, "from the second device");
    const server_after = copy_store(h.server);

    h.server.clear();
    for (const [key, value] of server_before) h.server.set(key, value);
    h.before_put = () => {
      for (const [key, value] of server_after) h.server.set(key, value);
    };
    reload_page();

    const reply = await send(replier_device, writer, "from the first device");

    expect(h.refused_puts).toBe(1);
    await expect_reply_opens(reply, "from the first device");
    await expect_reply_opens(second, "from the second device");
  });

  it("keeps the conversation readable both ways after the reply", async () => {
    const follow_up = await send(writer_device, replier, "follow up");

    reload_page();

    const reply = await send(replier_device, writer, "reply");

    await expect_reply_opens(reply, "reply");

    const answer = await send(writer_device, replier, "answer");

    reload_page();
    expect(await open(replier_device, writer, follow_up.envelope)).toBe(
      "follow up",
    );
    expect(await open(replier_device, writer, answer.envelope)).toBe("answer");

    reload_page();

    const second_reply = await send(replier_device, writer, "second reply");

    reload_page();
    expect(await open(writer_device, replier, second_reply.envelope)).toBe(
      "second reply",
    );
  });
});
