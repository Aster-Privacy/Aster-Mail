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

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_pgp")
  >()),
  verify_ratchet_prekey_bundle_detailed: async () => ({
    verdict: "verified" as const,
    format: "v2" as const,
    strict: true,
  }),
}));

interface DirectoryEntry {
  bundle: Record<string, unknown>;
  history: string[];
}

const h = vi.hoisted(() => ({
  vault: null as unknown,
  directory: new Map<string, unknown>(),
  store: new Map<string, unknown>(),
  lane_rows: [] as Record<string, string>[],
  lane_keyed: false,
  secret_requests: [] as { key_id: number; code: string }[],
  public_keys: {} as Record<string, string>,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "user-1",
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () =>
    h.vault
      ? {
          data_kek: Buffer.from(new Uint8Array(32).fill(7)).toString("base64"),
          ...(h.vault as object),
        }
      : null,
  get_passphrase_from_memory: () => "correct horse battery staple",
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
      if (url.includes("/lane-key/own?identity=")) {
        return { data: { keys: h.lane_rows } };
      }
      if (url.includes("/lane-key?identity=")) {
        return h.lane_keyed && h.lane_rows.length && url.includes("hello")
          ? { data: { record: h.lane_rows[0].record } }
          : { error: "not found", code: "NOT_FOUND", status: 404 };
      }
      if (url.startsWith("/crypto/v1/keys/ec-prekeys/secret/")) {
        const reply = { error: "not found", code: "NOT_FOUND", status: 404 };

        h.secret_requests.push({
          key_id: Number(url.split("/").pop()),
          code: reply.code,
        });

        return reply;
      }
      if (url.includes("/crypto/v1/keys/public/")) {
        const who = url.split("/crypto/v1/keys/public/")[1].split("?")[0];

        return { data: { public_key: h.public_keys[decodeURIComponent(who)] } };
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
            history_complete: true,
          },
        };
      }

      return { data: entry.bundle };
    }),
    put: vi.fn(async (url: string, body: Record<string, string>) => {
      if (url.includes("/lane-key")) h.lane_rows.push(body);

      return { data: { state_version: 1, success: true } };
    }),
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
import { clear_sender_identity_authentication_cache } from "@/services/crypto/sender_identity_authentication";
import { array_to_base64 } from "@/services/crypto/base64";
import { ensure_lane_key_current } from "@/services/crypto/ratchet_lane_key_store";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
  is_unauthenticated_plaintext,
  is_unconfirmed_sender_plaintext,
} from "@/services/crypto/ratchet_verification_status";
import {
  derive_bundle_signing_key,
  sign_one_time_prekey,
  sign_prekey_bundle_upload,
} from "@/services/crypto/handshake_keys/bundle_signing";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { clear_prekey_consumed_memory } from "@/services/crypto/prekey_consumed_log";

const SENDER = "davidw@astermail.org";
const RECIPIENT = "hello@astermail.org";
const FIRST_ONE_TIME_KEY_ID = 424242;

type Keys = NonNullable<Awaited<ReturnType<typeof generate_ratchet_keys>>>;

interface OneTimeOffer {
  key_id: number;
  advertised_version: number;
}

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

async function new_one_time_prekey(): Promise<string> {
  const keypair = await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" },
    true,
    ["deriveBits"],
  );
  const raw = new Uint8Array(
    await crypto.subtle.exportKey("raw", keypair.publicKey),
  );

  return array_to_base64(raw);
}

async function publish(
  username: string,
  vault: EncryptedVault,
  offer?: OneTimeOffer,
) {
  const existing = h.directory.get(username) as DirectoryEntry | undefined;
  const bundle: Record<string, unknown> = {
    user_id: username,
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: "",
    one_time_prekey: null,
    pq_prekey: null,
    pq_kem_public_key: vault.ratchet_pq_identity_public,
  };

  if (offer) {
    bundle.x3dh_max_version = offer.advertised_version;
    bundle.ec_one_time_prekey = {
      key_id: offer.key_id,
      public_key: await new_one_time_prekey(),
    };
  }

  h.directory.set(username, {
    bundle,
    history: [
      ...(existing?.history ?? []),
      vault.ratchet_identity_public as string,
    ].filter((key, index, all) => all.indexOf(key) === index),
  });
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

  return decrypt_ratchet_message(
    RECIPIENT,
    SENDER,
    parse_ratchet_envelope(envelope_json)!,
    receiver_vault,
    message_id,
  );
}

function recipient_data(envelope_json: string) {
  return parse_ratchet_envelope(envelope_json)!.recipients[RECIPIENT];
}

const PASSPHRASE = "correct horse battery staple";

async function account_owner(email: string) {
  const openpgp = await load_openpgp();
  const { privateKey: identity_key, publicKey } = await openpgp.generateKey({
    type: "ecc",
    userIDs: [{ email }],
    passphrase: PASSPHRASE,
    format: "armored",
  });
  const keys = (await generate_ratchet_keys())!;
  const vault = { ...make_vault(keys), identity_key } as EncryptedVault;
  const signed = await sign_prekey_bundle_upload(
    vault,
    PASSPHRASE,
    keys.identity_public,
    keys.signed_prekey_public,
  );

  h.public_keys[email.split("@")[0]] = publicKey;

  return { vault, signed };
}

async function make_pair(offer?: OneTimeOffer) {
  const receiver = await account_owner(RECIPIENT);
  const sender = await account_owner(SENDER);
  const receiver_vault = receiver.vault;
  const { signature, account_fields } = receiver.signed;

  await publish("hello", receiver_vault, offer);
  Object.assign(
    (h.directory.get("hello") as DirectoryEntry).bundle,
    { signed_prekey_signature: signature },
    account_fields,
  );
  const offered = (h.directory.get("hello") as DirectoryEntry).bundle
    .ec_one_time_prekey as Record<string, unknown>;

  offered.signature = sign_one_time_prekey(
    derive_bundle_signing_key(receiver_vault.ratchet_identity_key)!,
    "ec",
    offered.key_id as number,
    offered.public_key as string,
  );
  await publish("davidw", sender.vault);
  Object.assign(
    (h.directory.get("davidw") as DirectoryEntry).bundle,
    { signed_prekey_signature: sender.signed.signature },
    sender.signed.account_fields,
  );

  return { receiver_vault, sender_vault: sender.vault };
}

beforeEach(() => clear_prekey_consumed_memory());

const DAY = 24 * 60 * 60 * 1000;

describe("opening a first message when its one-time prekey is not available", () => {
  beforeEach(() => {
    h.vault = null;
    h.directory.clear();
    h.store.clear();
    h.lane_rows.length = 0;
    h.secret_requests.length = 0;
    localStorage.clear();
    clear_sender_identity_authentication_cache();
    clear_ratchet_verification_status();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    ["an unkeyed lane", false, 0, FIRST_ONE_TIME_KEY_ID],
    [
      "a keyed lane with a current lane key",
      true,
      0,
      FIRST_ONE_TIME_KEY_ID + 1,
    ],
    [
      "a keyed lane with a 15 day old lane key",
      true,
      15,
      FIRST_ONE_TIME_KEY_ID + 2,
    ],
    ["an unkeyed lane 15 days later", false, 15, FIRST_ONE_TIME_KEY_ID + 3],
  ] as const)(
    "opens through %s and keeps the sender unverified",
    async (_name, keyed, later_days, key_id) => {
      h.lane_keyed = keyed;

      const { receiver_vault, sender_vault } = await make_pair({
        key_id,
        advertised_version: 5,
      });

      if (keyed) {
        h.vault = receiver_vault;
        await ensure_lane_key_current(
          receiver_vault.ratchet_identity_key!,
          receiver_vault.ratchet_identity_public!,
        );
      }

      const body = `message ${key_id}`;
      const envelope = await send(body, sender_vault);
      const data = recipient_data(envelope);

      expect(data.x3dh_v).toBe(5);
      expect(data.opk_id).toBe(key_id);
      expect(data.recovery?.v).toBe(keyed ? 2 : 1);

      h.store.clear();
      localStorage.clear();
      clear_sender_identity_authentication_cache();

      if (later_days) {
        vi.useFakeTimers({
          now: Date.now() + later_days * DAY,
          toFake: ["Date"],
        });
      }

      const message_id = `message-${key_id}`;

      expect(await receive(envelope, receiver_vault, message_id)).toBe(body);
      expect(get_message_sender_identity(message_id)).toBe("unverified");
      expect(is_unconfirmed_sender_plaintext(body)).toBe(true);
      expect(is_unauthenticated_plaintext(body)).toBe(true);
      expect(h.secret_requests).toContainEqual({ key_id, code: "NOT_FOUND" });
    },
  );
});
