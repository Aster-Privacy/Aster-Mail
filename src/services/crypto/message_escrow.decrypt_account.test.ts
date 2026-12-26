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

import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  bundle: null as unknown,
  store: new Map<string, unknown>(),
  account: { owner: "user-a", epoch: 1, key: 7 },
  posted: [] as { message_id: string }[],
  before_save: null as (() => void) | null,
}));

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

vi.mock("@/services/crypto/memory_key_store", () => ({
  is_vault_owned_by: () => true,
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => h.account.epoch,
  get_vault_owner_id: () => h.account.owner,
  get_vault_from_memory: () =>
    h.vault
      ? {
          data_kek: btoa(
            String.fromCharCode(...new Uint8Array(32).fill(h.account.key)),
          ),
          data_kek_random: true,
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
  has_passphrase_in_memory: () => false,
  get_derived_encryption_key: () => new Uint8Array(32).fill(h.account.key),
  has_vault_in_memory: () => h.vault !== null,
  store_vault_in_memory: vi.fn(async (vault: unknown) => {
    h.vault = vault;
  }),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : null,
  encrypted_set: async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  },
  encrypted_delete: async (key: string) => {
    h.store.delete(key);
  },
  encrypted_replace_unopenable: async () => false,
}));

vi.mock(
  "@/services/crypto/ratchet_plaintext_cache",
  async (import_original) => {
    const real =
      await import_original<
        typeof import("@/services/crypto/ratchet_plaintext_cache")
      >();

    return {
      ...real,
      set_cached_ratchet_plaintext: (
        ...args: Parameters<typeof real.set_cached_ratchet_plaintext>
      ) => {
        h.before_save?.();

        return real.set_cached_ratchet_plaintext(...args);
      },
    };
  },
);

vi.mock("@/services/crypto/message_escrow", async (import_original) => {
  const real =
    await import_original<typeof import("@/services/crypto/message_escrow")>();

  return { ...real, upload_to_escrow: vi.fn(real.upload_to_escrow) };
});

vi.mock("@/services/crypto/ensure_ratchet_keys", () => ({
  ensure_ratchet_keys: async () => true,
}));

vi.mock("@/services/crypto/lane_replay_sync", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/lane_replay_sync")
  >()),
  queue_lane_replay: vi.fn(),
}));

vi.mock("@/services/api/account_key", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/account_key")>()),
  get_account_key_capabilities: async () => ({ bound_escrow_writes: true }),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async (url: string) =>
      url.includes("prekey-bundle")
        ? { data: h.bundle }
        : { code: "NOT_FOUND" },
    put: async () => ({ data: { state_version: 1 } }),
    post: async (url: string, body: { message_id: string }) => {
      if (!url.endsWith("/plaintext")) return { data: { state_version: 1 } };

      h.posted.push(body);

      return { data: {} };
    },
    delete: async () => ({}),
  },
}));

vi.mock("@/services/account_manager", async (import_original) => ({
  ...(await import_original<typeof import("@/services/account_manager")>()),
  get_current_account: async () => ({ user: { id: h.account.owner } }),
  get_current_account_id: async () => h.account.owner,
}));

import {
  build_ratchet_envelope,
  decrypt_ratchet_message,
  encrypt_for_ratchet_recipient,
  generate_ratchet_keys,
  parse_ratchet_envelope,
} from "@/services/crypto/ratchet_manager";
import {
  clear_escrow_miss_cache,
  upload_to_escrow,
} from "@/services/crypto/message_escrow";
import { track_delivery } from "@/services/crypto/ratchet_repeated_delivery";
import { clear_sender_identity_authentication_cache } from "@/services/crypto/sender_identity_authentication";
import { save_checked_sender } from "@/services/crypto/settled_sender_check";
import { RATCHET_PLAINTEXT_PREFIX } from "@/services/crypto/storage_key_names";
import { escrow_settled } from "@/services/crypto/unsettled_openings";
import { stored_under } from "@/tests/fixtures/storage_name_support";

const SENDER = "sender@astermail.org";
const RECIPIENT = "recipient@astermail.org";
const TEXT = "see you at noon";
const OTHER_ACCOUNT = { owner: "user-b", epoch: 2, key: 9 };
const UNLOCKED_AGAIN = { owner: "user-a", epoch: 2, key: 7 };
const SWITCHED_BACK = { owner: "user-a", epoch: 3, key: 7 };
const BINDING = {
  sender: SENDER,
  conversation_id: "conversation-1",
  owner_id: "user-a",
};
const OPENING = {
  downgraded: false,
  account_unbound: false,
  sent_at: undefined,
  server_sent_at: undefined,
};

async function make_vault(): Promise<EncryptedVault> {
  const keys = (await generate_ratchet_keys())!;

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

function bundle_for(vault: EncryptedVault) {
  return {
    kem_identity_key: vault.ratchet_identity_public,
    signed_prekey: vault.ratchet_signed_prekey_public,
    signed_prekey_signature: "",
    one_time_prekey: null,
    pq_prekey: null,
    pq_kem_public_key: vault.ratchet_pq_identity_public,
  };
}

async function open_message(message_id: string): Promise<string | null> {
  const sender_vault = await make_vault();
  const receiver_vault = await make_vault();

  h.vault = sender_vault;
  h.bundle = bundle_for(receiver_vault);

  const data = await encrypt_for_ratchet_recipient(
    SENDER,
    RECIPIENT,
    "recipient",
    TEXT,
    sender_vault,
  );
  const envelope = parse_ratchet_envelope(
    build_ratchet_envelope(sender_vault.ratchet_identity_public!, {
      [RECIPIENT]: data!,
    }),
  )!;

  h.store.clear();
  h.vault = receiver_vault;
  h.bundle = bundle_for(sender_vault);
  clear_sender_identity_authentication_cache();

  return decrypt_ratchet_message(
    RECIPIENT,
    SENDER,
    envelope,
    receiver_vault,
    message_id,
  );
}

async function finished_upload(): Promise<unknown> {
  expect(upload_to_escrow).toHaveBeenCalledTimes(1);

  return vi.mocked(upload_to_escrow).mock.results[0].value;
}

function cached_texts(): unknown[] {
  return stored_under(h.store, RATCHET_PLAINTEXT_PREFIX).map(
    (entry) => (entry as { plaintext?: string }).plaintext,
  );
}

describe("saved copies of a message opened while accounts switch", () => {
  beforeEach(() => {
    h.vault = null;
    h.bundle = null;
    h.store.clear();
    h.account = { owner: "user-a", epoch: 1, key: 7 };
    h.posted = [];
    h.before_save = null;
    vi.mocked(upload_to_escrow).mockClear();
    clear_escrow_miss_cache();
    localStorage.clear();
  });

  it("saves nothing under an account that loads mid-decrypt", async () => {
    h.before_save = () => {
      h.account = OTHER_ACCOUNT;
    };

    expect(await open_message("item-1")).toBe(TEXT);
    expect(await finished_upload()).toBe(false);
    expect(h.account).toEqual(OTHER_ACCOUNT);
    expect(h.posted).toEqual([]);
    expect(cached_texts()).toEqual([]);
  });

  it.each([
    ["stays loaded", null],
    ["locks and unlocks", UNLOCKED_AGAIN],
    ["is switched away from and back to", SWITCHED_BACK],
  ])("saves both copies when the account %s", async (_name, reloaded) => {
    h.before_save = () => {
      if (reloaded) h.account = reloaded;
    };

    expect(await open_message("item-1")).toBe(TEXT);
    await finished_upload();

    expect(h.posted).toHaveLength(1);
    expect(h.posted[0].message_id).toContain("item-1");
    expect(cached_texts()).toEqual([TEXT]);
  });

  it.each<[string, () => () => unknown]>([
    [
      "a settled sender",
      () => () =>
        save_checked_sender(OPENING, "key", TEXT, "copy-1", "item-1", BINDING),
    ],
    [
      "a settled opening",
      () => () =>
        escrow_settled(
          { ...OPENING, unsettled: true },
          TEXT,
          "copy-1",
          "item-1",
          BINDING,
        ),
    ],
    [
      "a repeated attempt",
      () => {
        const attempt = track_delivery(async (owner_id) => {
          await upload_to_escrow("copy-1", TEXT, { ...BINDING, owner_id });

          return { plaintext: TEXT, error: null };
        });

        return () =>
          attempt(...([] as unknown as Parameters<typeof attempt>));
      },
    ],
  ])("uploads after %s only for the starting account", async (_name, begin) => {
    h.vault = await make_vault();
    const save = begin();

    h.account = OTHER_ACCOUNT;
    await save();
    expect(await finished_upload()).toBe(false);
    expect(h.posted).toEqual([]);
    expect(cached_texts()).toEqual([]);

    vi.mocked(upload_to_escrow).mockClear();
    h.account = SWITCHED_BACK;
    await save();
    await finished_upload();
    expect(h.posted).toHaveLength(1);
  });
});
