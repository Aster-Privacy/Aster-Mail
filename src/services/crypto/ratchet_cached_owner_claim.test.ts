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
  opening_unreadable: false,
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

vi.mock(
  "@/services/crypto/ratchet_plaintext_cache",
  async (import_original) => {
    const original =
      await import_original<
        typeof import("@/services/crypto/ratchet_plaintext_cache")
      >();

    return {
      ...original,
      read_cached_opening: vi.fn(
        async (
          ...args: Parameters<typeof original.read_cached_opening>
        ): ReturnType<typeof original.read_cached_opening> =>
          h.opening_unreadable ? null : original.read_cached_opening(...args),
      ),
    };
  },
);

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
import { open_contact } from "@/services/crypto/contact_entries";
import { first_owner_key_proof } from "@/services/crypto/owner_key_evidence";
import { build_dedupe_key } from "@/services/crypto/ratchet_recipient_data";
import { replace_owner_key_pin } from "@/services/crypto/ratchet_identity_pin";
import { reset_ratchet_sync_memory } from "@/services/crypto/ratchet_sync";
import { forget_held_sync_floors } from "@/services/crypto/ratchet_sync_floor";
import {
  clear_ratchet_verification_status,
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

async function account_key_of(person: Person): Promise<string> {
  return fingerprint_to_hex(await own_owner_fingerprint(person.vault));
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

async function rotate_account_key(person: Person): Promise<void> {
  const openpgp = await load_openpgp();
  const { privateKey: identity_key, publicKey: public_key } =
    await openpgp.generateKey({
      type: "ecc",
      userIDs: [{ email: person.email }],
      passphrase: PASSPHRASE,
      format: "armored",
    });

  person.vault.identity_key = identity_key;
  person.public_key = public_key;
}

describe("reopening a saved message after the sender changed account key", () => {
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
    h.record_fails = false;
    h.opening_unreadable = false;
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

    await rotate_account_key(writer);
    await on_device(replier_device, () =>
      replace_owner_key_pin(writer.email, writer.public_key),
    );
    reload_page();
  });

  function served_with(changes: Record<string, unknown>): string {
    const data = { ...first.data, ...changes };

    return build_ratchet_envelope(writer.vault.ratchet_identity_public!, {
      [replier.email]: data,
    });
  }

  async function expect_unconfirmed(envelope: string): Promise<void> {
    message_ids.set(envelope, message_id_of(first.envelope));

    const body = await open(replier_device, writer, envelope);

    expect(body).toBe("first");
    expect(
      is_unconfirmed_sender_plaintext(
        body,
        build_dedupe_key(
          message_id_of(envelope),
          parse_ratchet_envelope(envelope)!.recipients[replier.email],
        ),
      ),
    ).toBe(true);
  }

  it("marks it when served as it was sent", async () => {
    await expect_unconfirmed(first.envelope);
  });

  it("marks it when served with an older handshake version", async () => {
    await expect_unconfirmed(served_with({ x3dh_v: 3 }));
  });

  it("marks it when served without the start key", async () => {
    await expect_unconfirmed(served_with({ ephemeral_key: "" }));
  });

  it.each([
    ["as it was sent", {}],
    ["with an older handshake version", { x3dh_v: 3 }],
    ["without the start key", { ephemeral_key: "" }],
  ])(
    "does not confirm the sender when the saved opening cannot be read, served %s",
    async (_, changes) => {
      const envelope = served_with(changes);

      message_ids.set(envelope, message_id_of(first.envelope));
      h.opening_unreadable = true;

      const body = await open(replier_device, writer, envelope).catch(
        () => null,
      );
      const shown_confirmed =
        body !== null &&
        !is_unconfirmed_sender_plaintext(
          body,
          build_dedupe_key(
            message_id_of(envelope),
            parse_ratchet_envelope(envelope)!.recipients[replier.email],
          ),
        );

      expect(shown_confirmed).toBe(false);
    },
  );

  it("refuses it when served as matching the new account key", async () => {
    const renewed = fingerprint_to_hex(
      await on_device(writer_device, () => own_owner_fingerprint(writer.vault)),
    );

    const envelope = served_with({ x3dh_v: 3, ifp: renewed });

    message_ids.set(envelope, message_id_of(first.envelope));

    await expect(open(replier_device, writer, envelope)).rejects.toThrow();
  });
});

describe("the account key a received message names", () => {
  it.each(["when it arrives", "when a saved copy is opened again"])(
    "is remembered for its sender %s",
    async (moment) => {
      h.current = null;
      h.people.clear();
      h.store.clear();
      h.server.clear();
      h.one_time_secrets.clear();
      h.opening_unreadable = false;
      localStorage.clear();
      clear_prekey_consumed_memory();
      reload_page();

      const writer = await make_person("writer");
      const replier = await make_person("replier");
      const replier_device = new_device(replier);
      const named = await account_key_of(writer);
      const { envelope } = await send(new_device(writer), replier, "first");

      reload_page();
      expect(await open(replier_device, writer, envelope)).toBe("first");

      if (moment !== "when it arrives") {
        for (const key of [...replier_device.store.keys()]) {
          if (key.includes("owner_key_evidence")) {
            replier_device.store.delete(key);
          }
        }
        reload_page();
        expect(await open(replier_device, writer, envelope)).toBe("first");
      }

      await on_device(replier_device, async () => {
        const slot = (await open_contact(writer.email))!;
        const proof = (owner: string) =>
          first_owner_key_proof(
            slot,
            { state: "found", value: [], conflict: false },
            writer.vault.ratchet_identity_public!,
            owner,
          );

        expect(await proof(named)).toBe("matched");
        expect(await proof(named.toUpperCase())).toBe("matched");
        expect(await proof("a".repeat(40))).toBe("conflict");
      });
    },
  );
});

describe("a later message in a session that is already open", () => {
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
    h.record_fails = false;
    h.opening_unreadable = false;
    localStorage.clear();
    clear_prekey_consumed_memory();
    reload_page();

    writer = await make_person("writer");
    replier = await make_person("replier");
    writer_device = new_device(writer);
    replier_device = new_device(replier);

    first = await send(writer_device, replier, "first");
    reload_page();
    expect(await open(replier_device, writer, first.envelope)).toBe("first");
  });

  it("opens again after a wrong account key claim is corrected", async () => {
    const second = await send(writer_device, replier, "second");

    expect(second.data.ephemeral_key).toBeTruthy();

    const altered = build_ratchet_envelope(
      writer.vault.ratchet_identity_public!,
      {
        [replier.email]: {
          ...second.data,
          ifp: await account_key_of(replier),
        },
      },
    );

    message_ids.set(altered, message_id_of(second.envelope));
    reload_page();
    expect(await open(replier_device, writer, altered)).toBe("second");

    reload_page();
    expect(await open(replier_device, writer, second.envelope)).toBe("second");
  });
});
