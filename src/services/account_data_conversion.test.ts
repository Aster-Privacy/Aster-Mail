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
import { describe, it, expect, beforeAll, beforeEach, vi } from "vitest";
import * as openpgp from "openpgp";

const h = vi.hoisted(() => ({
  identity_key: "" as string,
  previous_keys: [] as string[],
  passphrase: "current passphrase" as string | null,
  handed_out: [] as Uint8Array[],
  capabilities: { format_writes: true, data_conversion: true } as Record<
    string,
    boolean
  >,
  status: null as Record<string, unknown> | null,
  status_queue: [] as (Record<string, unknown> | null)[],
  pages: [] as { items: unknown[]; next_cursor?: string; has_more: boolean }[],
  attachments: {} as Record<string, unknown[]>,
  imported_rows: [] as unknown[],
  envelope_keys: {} as Record<string, string>,
  sent_writes: [] as { id: string; sealed: string; expected: string }[],
  meta_writes: [] as { id: string; sealed: string; expected: string }[],
  write_result: "converted" as string,
  progress: [] as Record<string, unknown>[],
  listings: 0,
  preferences_result: "converted" as string,
  on_list: null as null | (() => void),
  data_kek: undefined as string | undefined,
  legacy_keks: [] as { k: string; added_at: string }[],
}));

vi.mock("./crypto/memory_key_store", () => ({
  get_passphrase_from_memory: () => h.passphrase,
  get_passphrase_bytes: () => {
    if (h.passphrase === null) return null;
    const bytes = new TextEncoder().encode(h.passphrase);

    h.handed_out.push(bytes);

    return bytes;
  },
  get_vault_from_memory: () =>
    h.identity_key
      ? {
          identity_key: h.identity_key,
          previous_keys: h.previous_keys,
          data_kek: h.data_kek,
          legacy_keks: h.legacy_keks,
        }
      : null,
}));

vi.mock("./api/account_key", () => ({
  get_account_key_capabilities: async () => h.capabilities,
  get_account_data_conversion: async () =>
    h.status_queue.length ? h.status_queue.shift() : h.status,
  convert_sent_envelope: async (
    id: string,
    sealed: string,
    expected: string,
  ) => {
    h.sent_writes.push({ id, sealed, expected });

    return h.write_result;
  },
  convert_attachment_meta: async (
    id: string,
    sealed: string,
    expected: string,
  ) => {
    h.meta_writes.push({ id, sealed, expected });

    return h.write_result;
  },
  record_account_data_conversion: async (progress: Record<string, unknown>) => {
    h.progress.push(progress);

    return true;
  },
}));

vi.mock("./api/preferences", () => ({
  convert_preferences_to_account_key: async () => h.preferences_result,
}));

vi.mock("./api/mail", () => ({
  list_encrypted_mail_items: async (params: { cursor?: string }) => {
    h.listings++;
    h.on_list?.();
    const index = params.cursor ? Number(params.cursor) : 0;

    return { data: h.pages[index] ?? { items: [], has_more: false } };
  },
  get_mail_item: async () => ({ data: null }),
}));

vi.mock("./crypto/inbound_attachment_keys", async (import_original) => ({
  ...(await import_original<
    typeof import("./crypto/inbound_attachment_keys")
  >()),
  get_attachment_key: (mail_item_id: string, seq: number) =>
    h.envelope_keys[`${mail_item_id}:${seq}`] ?? "",
}));

vi.mock("./api/attachments", () => ({
  list_attachments: async (mail_id: string) => ({
    data: { attachments: h.attachments[mail_id] ?? [] },
  }),
  list_imported_password_meta: async () => ({
    data: { attachments: h.imported_rows, next_cursor: null },
  }),
}));

import {
  RESCAN_INTERVAL_MS,
  convert_before_password_change,
  is_legacy_meta_nonce,
  recover_sent_mail_with_password,
  run_account_data_conversion,
  sent_mail_needs_password_reseal,
  sha256_hex,
} from "./account_data_conversion";
import {
  array_to_base64,
  base64_to_array,
  encrypt_envelope,
} from "./crypto/envelope";
import {
  clear_auth_salt_session_state,
  note_auth_salt_used,
} from "./crypto/auth_salt_guard";
import { ATTACHMENT_META_V2_NONCE } from "./crypto/attachment_meta_v2";
import { encrypt_envelope_v2_bytes } from "./crypto/envelope_v2";
import { decrypt_message_verified_with_any_key } from "./crypto/key_manager_pgp_messages";
import { read_locked_sent_mail } from "./locked_sent_mail_store";

const PASSPHRASE = "current passphrase";
const SENTINEL = array_to_base64(new Uint8Array([1]));
const LEGACY_META_NONCE = array_to_base64(
  new Uint8Array([9, 8, 7, 6, 5, 4, 3, 2, 1, 1, 2, 3]),
);
const ZERO_META_NONCE = array_to_base64(new Uint8Array(12));
const VECTOR_DATA_KEK = "AAECAwQFBgcICQoLDA0ODxAREhMUFRYXGBkaGxwdHh8=";
const VECTOR_CIPHERTEXT_CURRENT =
  "oKGio6SlpqeoqaqrrK2ur8DBwsPExcbHyMnKyxmUrphDVc4W9hq0u8Q/kCWAkTj6oNg/L8FnTtfoYrei0cSkxxjeICkSF8UMMji/";

function vector_v2(plaintext: string): Promise<string> {
  const salt = Uint8Array.from({ length: 16 }, (_, i) => 0xa0 + i);
  const iv = Uint8Array.from({ length: 12 }, (_, i) => 0xc0 + i);

  return encrypt_envelope_v2_bytes(
    new TextEncoder().encode(plaintext),
    base64_to_array(VECTOR_DATA_KEK),
    { salt, iv },
  );
}

let own_key = "";
let own_public = "";
let old_key = "";
let old_public = "";
let clock = 1_800_000_000_000;

async function generate() {
  const { privateKey, publicKey } = await openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: "owner@astermail.org" }],
    passphrase: PASSPHRASE,
    format: "armored",
  });

  return { private_key: privateKey, public_key: publicKey };
}

async function open_sealed(sealed_b64: string): Promise<string> {
  const armored = new TextDecoder().decode(base64_to_array(sealed_b64));
  const result = await decrypt_message_verified_with_any_key(
    armored,
    [own_key],
    PASSPHRASE,
  );

  return result.plaintext;
}

async function legacy_envelope(data: object, passphrase = PASSPHRASE) {
  return (await encrypt_envelope(data, passphrase)).encrypted;
}

async function pgp_meta(
  plaintext: string,
  public_key: string,
  signing_key?: string,
) {
  const message = await openpgp.createMessage({ text: plaintext });
  const signing_keys = signing_key
    ? await openpgp.decryptKey({
        privateKey: await openpgp.readPrivateKey({ armoredKey: signing_key }),
        passphrase: PASSPHRASE,
      })
    : undefined;
  const armored = await openpgp.encrypt({
    message,
    encryptionKeys: await openpgp.readKey({ armoredKey: public_key }),
    signingKeys: signing_keys,
  });

  return array_to_base64(new TextEncoder().encode(armored as string));
}

function status(overrides: Record<string, unknown> = {}) {
  return {
    enabled: true,
    sent_mail_done_at: null,
    preferences_done_at: "2026-09-19T00:00:00Z",
    converted_count: 0,
    skipped_count: 0,
    remaining_sent: 1,
    remaining_attachments: 0,
    ...overrides,
  };
}

function one_page(items: unknown[]) {
  return [{ items, has_more: false }];
}

async function legacy_item(id: string, data: object = { subject: "x" }) {
  return {
    id,
    encrypted_envelope: await legacy_envelope(data),
    envelope_nonce: SENTINEL,
  };
}

function run(account = "account-1") {
  return run_account_data_conversion(account, () => clock);
}

beforeAll(async () => {
  const own = await generate();
  const old = await generate();

  own_key = own.private_key;
  own_public = own.public_key;
  old_key = old.private_key;
  old_public = old.public_key;
}, 30000);

beforeEach(() => {
  localStorage.clear();
  clock += RESCAN_INTERVAL_MS * 2;
  h.identity_key = own_key;
  h.previous_keys = [];
  h.passphrase = PASSPHRASE;
  h.handed_out = [];
  h.capabilities = { format_writes: true, data_conversion: true };
  h.status = status();
  h.status_queue = [];
  h.pages = [];
  h.attachments = {};
  h.imported_rows = [];
  h.envelope_keys = {};
  h.sent_writes = [];
  h.meta_writes = [];
  h.write_result = "converted";
  h.progress = [];
  h.listings = 0;
  h.preferences_result = "converted";
  h.on_list = null;
  h.data_kek = undefined;
  h.legacy_keks = [];
  clear_auth_salt_session_state();
});

describe("background sent mail conversion", () => {
  it("does nothing while the server flag is off", async () => {
    h.capabilities = { format_writes: true, data_conversion: false };

    expect(await run()).toBeNull();
    expect(h.listings).toBe(0);
    expect(h.progress).toEqual([]);
  });

  it("does nothing when the server reports no conversion status", async () => {
    h.status = null;

    expect(await run()).toBeNull();
    expect(h.listings).toBe(0);
  });

  it("does nothing when the account is locked", async () => {
    h.passphrase = null;

    expect(await run()).toBeNull();
    expect(h.listings).toBe(0);
  });

  it("does nothing without an account id", async () => {
    expect(await run("")).toBeNull();
    expect(h.listings).toBe(0);
  });

  it("reseals a password envelope to the identity key with the exact plaintext", async () => {
    const envelope = {
      subject: "Quarterly report",
      body_text: "café 🌍",
    };
    const item = await legacy_item("m1", envelope);

    h.pages = one_page([item]);

    const summary = await run();

    expect(summary?.converted).toBe(1);
    expect(h.sent_writes).toHaveLength(1);
    expect(h.sent_writes[0].id).toBe("m1");
    expect(h.sent_writes[0].expected).toBe(
      await sha256_hex(base64_to_array(item.encrypted_envelope)),
    );
    expect(await open_sealed(h.sent_writes[0].sealed)).toBe(
      JSON.stringify(envelope),
    );
    expect(h.progress).toContainEqual({ converted: 1, skipped: 0 });
    expect(h.progress).toContainEqual({ sent_mail_done: true });
  });

  it("leaves already sealed and non-sentinel items untouched", async () => {
    h.pages = one_page([
      { id: "pgp", encrypted_envelope: "YWJj", envelope_nonce: "" },
      {
        id: "other",
        encrypted_envelope: "YWJj",
        envelope_nonce: ZERO_META_NONCE,
      },
    ]);

    const summary = await run();

    expect(h.sent_writes).toEqual([]);
    expect(summary?.checked).toBe(2);
    expect(summary?.converted).toBe(0);
  });

  it("never marks the account done when an envelope cannot be opened", async () => {
    h.pages = one_page([
      {
        id: "m1",
        encrypted_envelope: await legacy_envelope({ subject: "x" }, "older"),
        envelope_nonce: SENTINEL,
      },
    ]);

    const summary = await run();

    expect(summary?.unreadable).toBe(1);
    expect(h.sent_writes).toEqual([]);
    expect(h.progress).not.toContainEqual({ sent_mail_done: true });
    expect(h.progress).toContainEqual({ converted: 0, skipped: 1 });
  });

  it("never marks the account done when a write fails", async () => {
    h.write_result = "failed";
    h.pages = one_page([await legacy_item("m1")]);

    const summary = await run();

    expect(summary?.failed).toBe(1);
    expect(h.progress).not.toContainEqual({ sent_mail_done: true });
  });

  it("counts a concurrent change as skipped", async () => {
    h.write_result = "source_changed";
    h.pages = one_page([await legacy_item("m1")]);

    const summary = await run();

    expect(summary?.skipped).toBe(1);
    expect(summary?.converted).toBe(0);
  });

  it("converts password-sealed attachment details on imported mail", async () => {
    const meta = {
      filename: "imported.pdf",
      content_type: "application/pdf",
      size: 10,
      session_key: "c2Vzc2lvbg==",
    };

    h.status = status({ remaining_sent: 0, remaining_attachments: 1 });
    h.pages = one_page([]);
    h.imported_rows = [
      {
        id: "a_imported",
        mail_item_id: "m_imported",
        encrypted_meta: await legacy_envelope(meta),
        meta_nonce: LEGACY_META_NONCE,
        size_bytes: 10,
        seq_num: 0,
      },
    ];

    const summary = await run();

    expect(summary?.converted).toBe(1);
    expect(h.meta_writes.map((write) => write.id)).toEqual(["a_imported"]);
    expect(JSON.parse(await open_sealed(h.meta_writes[0].sealed))).toEqual(
      meta,
    );
  });

  it("skips imported attachment details sealed by the server", async () => {
    const server_sealed = (length: number) =>
      btoa(
        String.fromCharCode(...crypto.getRandomValues(new Uint8Array(length))),
      );

    h.status = status({ remaining_sent: 0, remaining_attachments: 2 });
    h.pages = one_page([]);
    h.envelope_keys = { "m_short:0": "key-a", "m_long:0": "key-b" };
    h.imported_rows = [
      {
        id: "a_short",
        mail_item_id: "m_short",
        encrypted_meta: server_sealed(88),
        meta_nonce: LEGACY_META_NONCE,
        size_bytes: 10,
        seq_num: 0,
      },
      {
        id: "a_long",
        mail_item_id: "m_long",
        encrypted_meta: server_sealed(240),
        meta_nonce: LEGACY_META_NONCE,
        size_bytes: 10,
        seq_num: 0,
      },
    ];

    const summary = await run();

    expect(summary?.unreadable).toBe(0);
    expect(summary?.skipped).toBe(2);
    expect(h.meta_writes).toEqual([]);
  });

  it("converts every legacy attachment metadata form and skips sealed rows", async () => {
    const meta = (name: string) =>
      JSON.stringify({
        filename: name,
        content_type: "application/pdf",
        size: 10,
        session_key: "c2Vzc2lvbg==",
      });

    h.previous_keys = [old_key];
    h.status = status({ remaining_sent: 0, remaining_attachments: 3 });
    h.pages = one_page([
      {
        id: "m1",
        encrypted_envelope: "",
        envelope_nonce: "",
        has_attachments: true,
      },
    ]);

    const rows = [
      {
        id: "a_pgp_own_key",
        encrypted_meta: await pgp_meta(meta("own.pdf"), own_public, own_key),
        meta_nonce: LEGACY_META_NONCE,
      },
      {
        id: "a_pgp_old_key",
        encrypted_meta: await pgp_meta(meta("old.pdf"), old_public, old_key),
        meta_nonce: LEGACY_META_NONCE,
      },
      {
        id: "a_password",
        encrypted_meta: await legacy_envelope(JSON.parse(meta("pw.pdf"))),
        meta_nonce: LEGACY_META_NONCE,
      },
      {
        id: "a_sealed",
        encrypted_meta: await pgp_meta(meta("new.pdf"), own_public),
        meta_nonce: ZERO_META_NONCE,
      },
    ];

    h.attachments.m1 = rows;

    const summary = await run();

    expect(summary?.converted).toBe(3);
    expect(h.meta_writes.map((write) => write.id)).toEqual([
      "a_pgp_own_key",
      "a_pgp_old_key",
      "a_password",
    ]);

    const opened = await Promise.all(
      h.meta_writes.map((write) => open_sealed(write.sealed)),
    );

    expect(opened.map((text) => JSON.parse(text).filename)).toEqual([
      "own.pdf",
      "old.pdf",
      "pw.pdf",
    ]);
    expect(opened[0]).toBe(meta("own.pdf"));

    for (const write of h.meta_writes) {
      const source = rows.find((row) => row.id === write.id)!;

      expect(write.expected).toBe(
        await sha256_hex(base64_to_array(source.encrypted_meta)),
      );
    }
    expect(h.progress).toContainEqual({ sent_mail_done: true });
  });

  it("never converts plain metadata stored with a legacy nonce", async () => {
    h.status = status({ remaining_sent: 0, remaining_attachments: 1 });
    h.pages = one_page([{ id: "m1", attachment_count: 1 }]);
    h.attachments.m1 = [
      {
        id: "a_plain",
        encrypted_meta: array_to_base64(
          new TextEncoder().encode(
            JSON.stringify({
              filename: "invoice.pdf",
              content_type: "application/pdf",
              session_key: "c2Vzc2lvbg==",
            }),
          ),
        ),
        meta_nonce: LEGACY_META_NONCE,
      },
    ];

    const summary = await run();

    expect(summary?.unreadable).toBe(1);
    expect(summary?.converted).toBe(0);
    expect(h.meta_writes).toEqual([]);
  });

  it("never converts PGP metadata without the owner's signature", async () => {
    const meta = JSON.stringify({
      filename: "invoice.pdf",
      content_type: "application/pdf",
      session_key: "c2Vzc2lvbg==",
    });
    const stranger = await generate();

    h.previous_keys = [old_key];
    h.status = status({ remaining_sent: 0, remaining_attachments: 3 });
    h.pages = one_page([{ id: "m1", attachment_count: 3 }]);
    h.attachments.m1 = [
      {
        id: "a_unsigned",
        encrypted_meta: await pgp_meta(meta, own_public),
        meta_nonce: LEGACY_META_NONCE,
      },
      {
        id: "a_unsigned_old_key",
        encrypted_meta: await pgp_meta(meta, old_public),
        meta_nonce: LEGACY_META_NONCE,
      },
      {
        id: "a_stranger_signed",
        encrypted_meta: await pgp_meta(meta, own_public, stranger.private_key),
        meta_nonce: LEGACY_META_NONCE,
      },
    ];

    const summary = await run();

    expect(summary?.unreadable).toBe(3);
    expect(summary?.converted).toBe(0);
    expect(h.meta_writes).toEqual([]);
  }, 30000);

  it("treats the v2 marker nonce as not legacy", () => {
    expect(is_legacy_meta_nonce(ATTACHMENT_META_V2_NONCE)).toBe(false);
    expect(is_legacy_meta_nonce(LEGACY_META_NONCE)).toBe(true);
    expect(is_legacy_meta_nonce(ZERO_META_NONCE)).toBe(false);
  });

  it("skips marker v2 metas and opens a random nonce v2 meta", async () => {
    const meta = (name: string) =>
      JSON.stringify({
        filename: name,
        content_type: "application/pdf",
        size: 10,
        session_key: "c2Vzc2lvbg==",
      });

    expect(await vector_v2('{"subject":"Vector test","n":7}')).toBe(
      VECTOR_CIPHERTEXT_CURRENT,
    );

    h.data_kek = VECTOR_DATA_KEK;
    h.status = status({ remaining_sent: 0, remaining_attachments: 2 });
    h.pages = one_page([{ id: "m1", attachment_count: 3 }]);

    const rows = [
      {
        id: "a_marker",
        encrypted_meta: await vector_v2(meta("marker.pdf")),
        meta_nonce: ATTACHMENT_META_V2_NONCE,
      },
      {
        id: "a_zero",
        encrypted_meta: await vector_v2(meta("zero.pdf")),
        meta_nonce: ZERO_META_NONCE,
      },
      {
        id: "a_random",
        encrypted_meta: await vector_v2(meta("random.pdf")),
        meta_nonce: LEGACY_META_NONCE,
      },
    ];

    h.attachments.m1 = rows;

    const summary = await run();

    expect(summary?.unreadable ?? 0).toBe(0);
    expect(h.meta_writes.map((write) => write.id)).toEqual(["a_random"]);
    expect(JSON.parse(await open_sealed(h.meta_writes[0].sealed)).filename).toBe(
      "random.pdf",
    );
  });

  it("opens a raw meta under the data key and its stored nonce", async () => {
    const key = await crypto.subtle.importKey(
      "raw",
      base64_to_array(VECTOR_DATA_KEK),
      "AES-GCM",
      false,
      ["encrypt"],
    );
    const plaintext = JSON.stringify({
      filename: "raw.pdf",
      session_key: "c2Vzc2lvbg==",
    });
    const sealed = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: base64_to_array(LEGACY_META_NONCE) },
      key,
      new TextEncoder().encode(plaintext),
    );

    h.data_kek = VECTOR_DATA_KEK;
    h.status = status({ remaining_sent: 0, remaining_attachments: 1 });
    h.pages = one_page([{ id: "m1", attachment_count: 1 }]);
    h.attachments.m1 = [
      {
        id: "a_raw",
        encrypted_meta: array_to_base64(new Uint8Array(sealed)),
        meta_nonce: LEGACY_META_NONCE,
      },
    ];

    await run();

    expect(h.meta_writes.map((write) => write.id)).toEqual(["a_raw"]);
    expect(await open_sealed(h.meta_writes[0].sealed)).toBe(plaintext);
  });

  it("counts a random nonce v2 meta as unreadable without the data key", async () => {
    h.status = status({ remaining_sent: 0, remaining_attachments: 1 });
    h.pages = one_page([{ id: "m1", attachment_count: 1 }]);
    h.attachments.m1 = [
      {
        id: "a_random",
        encrypted_meta: await vector_v2(
          JSON.stringify({ filename: "r.pdf", session_key: "c2Vzc2lvbg==" }),
        ),
        meta_nonce: LEGACY_META_NONCE,
      },
    ];

    const summary = await run();

    expect(summary?.unreadable).toBe(1);
    expect(h.meta_writes).toEqual([]);
  });

  it("rejects attachment metadata that is not a metadata object", async () => {
    h.status = status({ remaining_sent: 0, remaining_attachments: 1 });
    h.pages = one_page([{ id: "m1", attachment_count: 1 }]);
    h.attachments.m1 = [
      {
        id: "a_bad",
        encrypted_meta: await legacy_envelope({ unrelated: true }),
        meta_nonce: LEGACY_META_NONCE,
      },
    ];

    const summary = await run();

    expect(summary?.unreadable).toBe(1);
    expect(h.meta_writes).toEqual([]);
    expect(h.progress).not.toContainEqual({ sent_mail_done: true });
  });

  it("records done without listing when nothing remains", async () => {
    h.status = status({ remaining_sent: 0, remaining_attachments: 0 });

    const summary = await run();

    expect(summary?.checked).toBe(0);
    expect(h.listings).toBe(0);
    expect(h.progress).toEqual([{ sent_mail_done: true }]);
  });

  it("converts preferences once and records it", async () => {
    h.status = status({
      preferences_done_at: null,
      remaining_sent: 0,
      sent_mail_done_at: "2026-09-19T00:00:00Z",
    });

    await run();

    expect(h.progress).toEqual([{ preferences_done: true }]);
  });

  it("does not record preferences when conversion is unavailable", async () => {
    h.preferences_result = "unavailable";
    h.status = status({
      preferences_done_at: null,
      remaining_sent: 0,
      sent_mail_done_at: "2026-09-19T00:00:00Z",
    });

    await run();

    expect(h.progress).toEqual([]);
  });

  it("waits before scanning the same account again", async () => {
    h.pages = one_page([
      {
        id: "m1",
        encrypted_envelope: await legacy_envelope({ subject: "x" }, "older"),
        envelope_nonce: SENTINEL,
      },
    ]);

    await run();
    expect(h.listings).toBe(1);

    clock += RESCAN_INTERVAL_MS - 1;
    expect(await run()).toBeNull();
    expect(h.listings).toBe(1);

    expect(await run("account-2")).not.toBeNull();
    expect(h.listings).toBe(2);

    clock += 2;
    await run();
    expect(h.listings).toBe(3);
  });

  it("stops when the signed-in account changes", async () => {
    h.pages = [
      { items: [await legacy_item("m1")], next_cursor: "1", has_more: true },
    ];
    h.on_list = () => {
      h.identity_key = old_key;
    };

    const summary = await run();

    expect(h.sent_writes).toEqual([]);
    expect(summary?.checked).toBe(0);
    expect(h.progress).not.toContainEqual({ sent_mail_done: true });
    expect(localStorage.length).toBe(0);
  });

  it("follows the cursor across pages", async () => {
    h.status = status({ remaining_sent: 2 });
    h.pages = [
      {
        items: [await legacy_item("m1", { n: 1 })],
        next_cursor: "1",
        has_more: true,
      },
      { items: [await legacy_item("m2", { n: 2 })], has_more: false },
    ];

    const summary = await run();

    expect(summary?.converted).toBe(2);
    expect(h.sent_writes.map((write) => write.id)).toEqual(["m1", "m2"]);
  });

  it("stops listing once the remaining counts are met", async () => {
    h.pages = [
      { items: [await legacy_item("m1")], next_cursor: "1", has_more: true },
      { items: [await legacy_item("m2")], has_more: false },
    ];

    await run();

    expect(h.listings).toBe(1);
    expect(h.sent_writes.map((write) => write.id)).toEqual(["m1"]);
  });

  it("zeroes every passphrase copy it takes", async () => {
    h.pages = one_page([await legacy_item("m1")]);

    await run();

    expect(h.handed_out.length).toBeGreaterThan(0);
    for (const bytes of h.handed_out) {
      expect(bytes.every((byte) => byte === 0)).toBe(true);
    }
  });

  it("refuses to run twice at the same time", async () => {
    h.pages = one_page([await legacy_item("m1")]);

    const results = await Promise.all([run(), run()]);

    expect(results.filter((result) => result === null)).toHaveLength(1);
    expect(h.sent_writes).toHaveLength(1);
  });
});

describe("conversion before a password change", () => {
  const done = () => status({ remaining_sent: 0, remaining_attachments: 0 });

  function before_change(overrides: Record<string, unknown> = {}) {
    return convert_before_password_change({
      identity_key: own_key,
      passphrase: PASSPHRASE,
      ...overrides,
    });
  }

  it("is unavailable while the server flag is off", async () => {
    h.capabilities = { format_writes: true, data_conversion: false };
    h.pages = one_page([await legacy_item("m1")]);

    expect(await before_change()).toBe("unavailable");
    expect(h.listings).toBe(0);
  });

  it("is unavailable when the typed key does not match the unlocked key", async () => {
    h.pages = one_page([await legacy_item("m1")]);

    expect(await before_change({ identity_key: old_key })).toBe("unavailable");
    expect(h.listings).toBe(0);
  });

  it("is unavailable without a password", async () => {
    expect(await before_change({ passphrase: "" })).toBe("unavailable");
    expect(h.listings).toBe(0);
  });

  it("is complete without listing when nothing remains", async () => {
    h.status = done();

    expect(await before_change()).toBe("complete");
    expect(h.listings).toBe(0);
    expect(h.sent_writes).toEqual([]);
  });

  it("converts with the typed password and confirms with a fresh count", async () => {
    const envelope = { subject: "Before the change", body_text: "héllo" };

    h.passphrase = null;
    h.pages = one_page([await legacy_item("m1", envelope)]);
    h.status_queue = [status(), done()];

    expect(await before_change()).toBe("complete");
    expect(h.sent_writes).toHaveLength(1);
    expect(await open_sealed(h.sent_writes[0].sealed)).toBe(
      JSON.stringify(envelope),
    );
    expect(h.progress).toContainEqual({ sent_mail_done: true });
  });

  it("ignores the rescan wait", async () => {
    h.pages = one_page([await legacy_item("m1")]);
    h.status_queue = [status(), done()];
    await run();
    h.status_queue = [status(), done()];

    expect(await before_change()).toBe("complete");
    expect(h.listings).toBe(2);
  });

  it("is incomplete when the server still counts legacy mail", async () => {
    h.pages = one_page([await legacy_item("m1")]);
    h.status_queue = [status(), status()];

    expect(await before_change()).toBe("incomplete");
    expect(h.progress).not.toContainEqual({ sent_mail_done: true });
  });

  it("is incomplete when an envelope cannot be opened", async () => {
    h.pages = one_page([
      {
        id: "m1",
        encrypted_envelope: await legacy_envelope({ subject: "x" }, "older"),
        envelope_nonce: SENTINEL,
      },
    ]);
    h.status_queue = [status(), status()];

    expect(await before_change()).toBe("incomplete");
    expect(h.sent_writes).toEqual([]);
  });

  it("stops when the time budget runs out", async () => {
    h.pages = one_page([await legacy_item("m1"), await legacy_item("m2")]);

    expect(await before_change({ budget_ms: 0 })).toBe("incomplete");
    expect(h.sent_writes).toEqual([]);
  });

  it("reports incomplete instead of throwing when listing fails", async () => {
    h.on_list = () => {
      throw new Error("offline");
    };

    expect(await before_change()).toBe("incomplete");
    expect(h.sent_writes).toEqual([]);
  });
});

describe("legacy reseal after a password change", () => {
  it("runs the legacy reseal unless conversion finished", async () => {
    h.status = status({ remaining_sent: 0, remaining_attachments: 0 });

    expect(await sent_mail_needs_password_reseal("incomplete")).toBe(true);
    expect(await sent_mail_needs_password_reseal("unavailable")).toBe(true);
  });

  it("skips the legacy reseal when nothing remains", async () => {
    h.status = status({ remaining_sent: 0, remaining_attachments: 0 });

    expect(await sent_mail_needs_password_reseal("complete")).toBe(false);
  });

  it("runs the legacy reseal when legacy mail appeared during the change", async () => {
    h.status = status({ remaining_sent: 0, remaining_attachments: 2 });

    expect(await sent_mail_needs_password_reseal("complete")).toBe(true);
  });

  it("runs the legacy reseal when the status cannot be read", async () => {
    h.status = null;

    expect(await sent_mail_needs_password_reseal("complete")).toBe(true);
  });
});

describe("recovering sent mail with a previous password", () => {
  const done = () => status({ remaining_sent: 0, remaining_attachments: 0 });

  async function old_password_item(id: string, data: object) {
    return {
      id,
      encrypted_envelope: await legacy_envelope(data, "previous password"),
      envelope_nonce: SENTINEL,
    };
  }

  it("does nothing without an account id or a password", async () => {
    expect(
      await recover_sent_mail_with_password("", "previous password"),
    ).toBeNull();
    expect(await recover_sent_mail_with_password("account-1", "")).toBeNull();
    expect(h.listings).toBe(0);
  });

  it("does nothing while the server flag is off", async () => {
    h.capabilities = { format_writes: true, data_conversion: false };
    h.pages = one_page([await old_password_item("m1", { subject: "x" })]);

    expect(
      await recover_sent_mail_with_password("account-1", "previous password"),
    ).toBeNull();
    expect(h.listings).toBe(0);
  });

  it("does nothing when the account is locked", async () => {
    h.passphrase = null;
    h.pages = one_page([await old_password_item("m1", { subject: "x" })]);

    expect(
      await recover_sent_mail_with_password("account-1", "previous password"),
    ).toBeNull();
    expect(h.sent_writes).toEqual([]);
  });

  it("clears the locked count when nothing remains", async () => {
    localStorage.setItem("aster_locked_sent_mail_v2_account-1", "4");
    h.status = done();

    const summary = await recover_sent_mail_with_password(
      "account-1",
      "previous password",
    );

    expect(summary?.converted).toBe(0);
    expect(summary?.complete).toBe(true);
    expect(h.listings).toBe(0);
    expect(read_locked_sent_mail("account-1")).toBe(0);
  });

  it("opens mail sealed under the previous password and seals it to the account key", async () => {
    const envelope = { subject: "Sent before the reset", body_text: "héllo" };

    h.pages = one_page([await old_password_item("m1", envelope)]);
    localStorage.setItem("aster_locked_sent_mail_v2_account-1", "1");

    const summary = await recover_sent_mail_with_password(
      "account-1",
      "previous password",
    );

    expect(summary?.converted).toBe(1);
    expect(summary?.unreadable).toBe(0);
    expect(h.sent_writes).toHaveLength(1);
    expect(await open_sealed(h.sent_writes[0].sealed)).toBe(
      JSON.stringify(envelope),
    );
    expect(read_locked_sent_mail("account-1")).toBe(0);
    expect(h.progress).toContainEqual({ sent_mail_done: true });
  });

  it("reports a recovery as complete only when it covered every item", async () => {
    const identity_key = h.identity_key;

    h.pages = one_page([await old_password_item("m1", { subject: "x" })]);
    h.on_list = () => {
      h.identity_key = "other identity";
    };

    const stopped = await recover_sent_mail_with_password(
      "account-1",
      "previous password",
    );

    expect(stopped).not.toBeNull();
    expect(stopped?.complete).toBeUndefined();
    expect(h.sent_writes).toEqual([]);

    h.on_list = null;
    h.identity_key = identity_key;

    const finished = await recover_sent_mail_with_password(
      "account-1",
      "previous password",
    );

    expect(finished?.converted).toBe(1);
    expect(finished?.complete).toBe(true);
  });

  it("converts current and previous password mail in one pass", async () => {
    h.status = status({ remaining_sent: 2 });
    h.pages = one_page([
      await legacy_item("m1"),
      await old_password_item("m2", { subject: "y" }),
    ]);

    const summary = await recover_sent_mail_with_password(
      "account-1",
      "previous password",
    );

    expect(summary?.converted).toBe(2);
    expect(h.sent_writes.map((write) => write.id)).toEqual(["m1", "m2"]);
  });

  it("keeps mail locked when the password does not match", async () => {
    h.pages = one_page([await old_password_item("m1", { subject: "x" })]);

    const summary = await recover_sent_mail_with_password(
      "account-1",
      "wrong password",
    );

    expect(summary?.converted).toBe(0);
    expect(summary?.unreadable).toBe(1);
    expect(h.sent_writes).toEqual([]);
    expect(read_locked_sent_mail("account-1")).toBe(1);
    expect(h.progress).not.toContainEqual({ sent_mail_done: true });
  });

  async function login_salted_item(id: string, data: object, password: string) {
    const salt = Uint8Array.from(
      { length: 16 },
      (_, i) => (0x33 + i * 41) & 0xff,
    );
    const material = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(password),
      "PBKDF2",
      false,
      ["deriveBits"],
    );
    const key = new Uint8Array(
      await crypto.subtle.deriveBits(
        { name: "PBKDF2", salt, iterations: 310000, hash: "SHA-256" },
        material,
        256,
      ),
    );
    const aes = await crypto.subtle.importKey(
      "raw",
      key,
      { name: "AES-GCM" },
      false,
      ["encrypt"],
    );
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const sealed = new Uint8Array(
      await crypto.subtle.encrypt(
        { name: "AES-GCM", iv },
        aes,
        new TextEncoder().encode(JSON.stringify(data)),
      ),
    );
    const combined = new Uint8Array(salt.length + iv.length + sealed.length);

    combined.set(salt, 0);
    combined.set(iv, salt.length);
    combined.set(sealed, salt.length + iv.length);
    note_auth_salt_used(salt);

    return {
      item: {
        id,
        encrypted_envelope: array_to_base64(combined),
        envelope_nonce: SENTINEL,
      },
      key,
      salt,
    };
  }

  it("reseals login-salted mail whose key the vault holds", async () => {
    const envelope = { subject: "Sent under the sign-in salt" };
    const planted = await login_salted_item(
      "m1",
      envelope,
      "previous password",
    );

    h.legacy_keks = [
      { k: array_to_base64(planted.key), added_at: "2026-01-01T00:00:00Z" },
    ];
    h.pages = one_page([planted.item]);

    const summary = await recover_sent_mail_with_password(
      "account-1",
      "previous password",
    );

    expect(summary?.converted).toBe(1);
    expect(h.sent_writes).toHaveLength(1);
    expect(await open_sealed(h.sent_writes[0].sealed)).toBe(
      JSON.stringify({ ...envelope, legacy_unverified: true }),
    );
    expect(base64_to_array(h.sent_writes[0].sealed).slice(0, 16)).not.toEqual(
      planted.salt,
    );
  });

  it("refuses login-salted mail whose key the vault does not hold", async () => {
    const planted = await login_salted_item(
      "m1",
      { subject: "forged" },
      "previous password",
    );

    h.legacy_keks = [
      {
        k: array_to_base64(new Uint8Array(32).fill(4)),
        added_at: "2026-01-01T00:00:00Z",
      },
    ];
    h.pages = one_page([planted.item]);

    const summary = await recover_sent_mail_with_password(
      "account-1",
      "previous password",
    );

    expect(summary?.converted).toBe(0);
    expect(summary?.unreadable).toBe(1);
    expect(h.sent_writes).toEqual([]);
  });

  it("does not record completion when a write fails", async () => {
    h.write_result = "failed";
    h.pages = one_page([await old_password_item("m1", { subject: "x" })]);

    await recover_sent_mail_with_password("account-1", "previous password");

    expect(h.progress).not.toContainEqual({ sent_mail_done: true });
  });

  it("wipes the password and passphrase bytes afterwards", async () => {
    h.pages = one_page([await old_password_item("m1", { subject: "x" })]);

    await recover_sent_mail_with_password("account-1", "previous password");

    expect(h.handed_out.length).toBeGreaterThan(0);
    for (const bytes of h.handed_out) {
      expect(bytes.every((byte) => byte === 0)).toBe(true);
    }
  });
});
