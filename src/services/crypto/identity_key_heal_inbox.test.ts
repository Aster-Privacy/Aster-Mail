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
import type { DecryptedEnvelope } from "@/types/email";

import { describe, it, expect, beforeEach, vi } from "vitest";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  passphrase: "correct horse battery staple" as string | null,
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  capture_publish_owner: () => "user-1",
  publish_owner_is_current: async () => true,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  is_vault_owned_by: () => true,
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  on_keys_ready: () => () => {},
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => h.passphrase,
  get_passphrase_bytes: () => new Uint8Array(32).fill(1),
  has_vault_in_memory: () => h.vault !== null,
  wait_for_keys_ready: vi.fn(async () => {}),
  store_vault_in_memory: vi.fn(async (vault: unknown) => {
    h.vault = vault;
  }),
  MASTER_KEY_VAULT_FORMAT: 3,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({ code: "NOT_FOUND" })),
    put: vi.fn(async () => ({ data: {} })),
    post: vi.fn(async () => ({ data: {} })),
    delete: vi.fn(async () => ({})),
  },
}));

vi.mock("@/services/account_manager", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  get_current_account: vi.fn(async () => ({ user: { id: "user-1" } })),
}));

vi.mock("@/services/crypto/vault_key_recovery", () => ({
  recover_identity_texts_from_history: async () => [],
  keys_added_by_recovery: () => [],
  recover_pgp_keys_from_history: async () => null,
}));

import {
  clear_envelope_cache,
  decrypt_envelope,
} from "@/hooks/email_list_helpers/decrypt";
import { mail_to_email } from "@/hooks/email_list_helpers/mapping";
import { group_emails_by_thread } from "@/hooks/email_list_helpers/grouping";
import { decrypt_envelope_for_search } from "@/hooks/use_search/envelope";
import { matches_query } from "@/hooks/use_search/matching";
import { encrypt_envelope_with_identity_key } from "@/services/crypto/envelope";
import { reset_vault_refresh_state } from "@/services/crypto/vault_refresh";
import { renew_identity_key_expiry } from "@/services/pgp_uid_service";
import { build_pgp_rekey } from "@/services/pgp_rekey_service";

const PASSPHRASE = "correct horse battery staple";
const DAY_MS = 24 * 60 * 60 * 1000;
const FORMAT = { date_format: "MM/DD/YYYY", time_format: "24h" } as never;

interface Vault {
  identity_key: string;
  previous_keys?: string[];
  legacy_identity_keys?: string[];
}

interface Stored {
  id: string;
  subject: string;
  encrypted: string;
  nonce: string;
}

async function identity_key(created: Date, lifetime_days: number) {
  const { privateKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "test_user", email: "test_user@aster.cx" }],
    passphrase: PASSPHRASE,
    date: created,
    keyExpirationTime: lifetime_days * 24 * 60 * 60,
    format: "armored",
  });

  return privateKey;
}

async function public_of(armored_private: string): Promise<string> {
  return (await openpgp.readPrivateKey({ armoredKey: armored_private }))
    .toPublic()
    .armor();
}

function envelope(subject: string): DecryptedEnvelope {
  return {
    subject,
    body_text: `${subject} body`,
    from: { name: "Sender", email: "sender@example.com" },
    to: [{ name: "Me", email: "test_user@aster.cx" }],
    sent_at: "2026-01-01T10:00:00Z",
  } as DecryptedEnvelope;
}

function to_base64(text: string): string {
  return Buffer.from(text, "utf8").toString("base64");
}

function stored_plaintext(id: string, subject: string): Stored {
  return {
    id,
    subject,
    encrypted: to_base64(JSON.stringify(envelope(subject))),
    nonce: "",
  };
}

async function stored_sealed_to(
  id: string,
  subject: string,
  public_armored: string,
  date?: Date,
): Promise<Stored> {
  const sealed = await openpgp.encrypt({
    message: await openpgp.createMessage({
      text: JSON.stringify(envelope(subject)),
    }),
    encryptionKeys: await openpgp.readKey({ armoredKey: public_armored }),
    date,
  });

  return { id, subject, encrypted: to_base64(sealed as string), nonce: "" };
}

async function stored_with_identity_key(
  id: string,
  subject: string,
  armored_private: string,
): Promise<Stored> {
  const sealed = await encrypt_envelope_with_identity_key(
    envelope(subject),
    armored_private,
  );

  return { id, subject, encrypted: sealed.encrypted, nonce: sealed.nonce };
}

async function expect_inbox_works(vault: Vault, items: Stored[]) {
  h.vault = vault;
  clear_envelope_cache();

  const opened: DecryptedEnvelope[] = [];

  for (const item of items) {
    const listed = await decrypt_envelope(item.encrypted, item.nonce, item.id);
    const searched = await decrypt_envelope_for_search(
      item.encrypted,
      item.nonce,
      `search-${item.id}`,
      "received",
    );

    expect(listed?.subject, item.id).toBe(item.subject);
    expect(searched?.subject, item.id).toBe(item.subject);
    opened.push(listed as DecryptedEnvelope);
  }

  const rows = items.map((item, index) =>
    mail_to_email(
      {
        id: item.id,
        item_type: "received",
        thread_token: "thread-1",
        message_ts: new Date(Date.UTC(2026, 0, 1 + index)).toISOString(),
        created_at: new Date(Date.UTC(2026, 0, 1 + index)).toISOString(),
        is_read: true,
      } as never,
      opened[index],
      null,
      FORMAT,
    ),
  );
  const threads = group_emails_by_thread(rows);

  expect(threads).toHaveLength(1);
  expect(threads[0].grouped_email_ids).toEqual(items.map((item) => item.id));
  expect(rows.map((row) => row.subject)).toEqual(
    items.map((item) => item.subject),
  );

  for (const [index, item] of items.entries()) {
    const word = item.subject.split(" ")[0];
    const matched = items.filter((_, other) =>
      matches_query(
        [word],
        [],
        opened[other],
        null,
        { id: items[other].id, item_type: "received" } as never,
      ),
    );

    expect(matched.map((hit) => hit.id), word).toEqual([items[index].id]);
  }
}

describe("existing mail keeps opening after the key heal", () => {
  beforeEach(() => {
    h.vault = null;
    h.passphrase = PASSPHRASE;
    reset_vault_refresh_state();
    localStorage.clear();
  });

  it("keeps old and new mail readable after a plain republish", async () => {
    const live_key = await identity_key(new Date(Date.now() - DAY_MS), 0);
    const vault: Vault = { identity_key: live_key, previous_keys: [] };
    const live_public = await public_of(live_key);

    await expect_inbox_works(vault, [
      stored_plaintext("plain-1", "plainstored before"),
      await stored_sealed_to("old-1", "oldsealed before", live_public),
      await stored_with_identity_key("legacy-1", "legacysealed before", live_key),
      await stored_sealed_to("new-1", "newsealed after", live_public),
    ]);
  });

  it("keeps old and new mail readable after the expiry is renewed", async () => {
    const created = new Date(Date.now() - 400 * DAY_MS);
    const expired_key = await identity_key(created, 30);
    const expired_public = await public_of(expired_key);
    const before: Vault = { identity_key: expired_key, previous_keys: [] };

    await expect(
      stored_sealed_to("probe", "probe", expired_public),
    ).rejects.toThrow();

    const old_sealed = await stored_sealed_to(
      "old-2",
      "oldsealed before",
      expired_public,
      new Date(created.getTime() + DAY_MS),
    );
    const old_legacy = await stored_with_identity_key(
      "legacy-2",
      "legacysealed before",
      expired_key,
    );

    const renewed = (await renew_identity_key_expiry(
      before as never,
      PASSPHRASE,
    )) as Vault | null;

    expect(renewed).not.toBeNull();
    expect(renewed!.legacy_identity_keys).toContain(expired_key);

    const renewed_public = await public_of(renewed!.identity_key);

    expect(
      (await openpgp.readKey({ armoredKey: renewed_public })).getFingerprint(),
    ).toBe(
      (await openpgp.readKey({ armoredKey: expired_public })).getFingerprint(),
    );

    await expect_inbox_works(renewed!, [
      stored_plaintext("plain-2", "plainstored before"),
      old_sealed,
      old_legacy,
      await stored_sealed_to("new-2", "newsealed after", renewed_public),
      await stored_with_identity_key(
        "newlegacy-2",
        "renewedsealed after",
        renewed!.identity_key,
      ),
    ]);
  });

  it("keeps old and new mail readable after a new key is generated", async () => {
    const created = new Date(Date.now() - 400 * DAY_MS);
    const expired_key = await identity_key(created, 30);
    const expired_public = await public_of(expired_key);
    const before: Vault = { identity_key: expired_key, previous_keys: [] };

    const old_sealed = await stored_sealed_to(
      "old-3",
      "oldsealed before",
      expired_public,
      new Date(created.getTime() + DAY_MS),
    );
    const old_legacy = await stored_with_identity_key(
      "legacy-3",
      "legacysealed before",
      expired_key,
    );

    const { new_vault, pgp_key_data } = await build_pgp_rekey(
      before as never,
      PASSPHRASE,
      "test_user@aster.cx",
      "test_user",
    );
    const rekeyed = new_vault as unknown as Vault;

    expect(rekeyed.identity_key).toBe(expired_key);
    expect(rekeyed.previous_keys).toHaveLength(1);

    await expect_inbox_works(rekeyed, [
      stored_plaintext("plain-3", "plainstored before"),
      old_sealed,
      old_legacy,
      await stored_sealed_to(
        "new-3",
        "newsealed after",
        pgp_key_data.public_key_armored,
      ),
    ]);
  });
});
