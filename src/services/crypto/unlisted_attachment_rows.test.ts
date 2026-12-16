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
import type { SubjectBundle } from "@/utils/email_crypto";

import { describe, it, expect, beforeEach, vi } from "vitest";

vi.mock("./memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_passphrase_from_memory: vi.fn(() => null),
  get_passphrase_bytes: vi.fn(() => new Uint8Array(32).fill(7)),
  get_vault_from_memory: vi.fn(() => null),
}));

vi.mock("./key_manager", () => ({
  encrypt_message_multi: vi.fn(),
  decrypt_message: vi.fn(),
}));

import {
  AttachmentKeyUnavailableError,
  decrypt_attachment_data,
  resolve_attachment_meta,
} from "./attachment_crypto";
import { array_to_base64 } from "./envelope";
import {
  clear_attachment_keys,
  get_attachment_key,
  has_envelope_attachment_keys,
  is_attachment_row_listed,
  listed_attachment_rows,
  register_attachment_entry,
  register_envelope_attachment_keys,
  register_sealed_attachment_manifest,
} from "./inbound_attachment_keys";
import {
  sealed_attachment_list,
  settle_sealed_fields,
} from "./sealed_message_fields";

import { stored_attachment_encryption } from "@/components/email/attachment_list/encryption_state";
import {
  ASTER_SUBJECT_BUNDLE_PREFIX,
  build_subject_bundle,
  extract_subject_bundle,
} from "@/utils/email_crypto";

const ITEM = "11111111-2222-3333-4444-555555555555";

const DETAILS = {
  from_name: "Ana Real",
  to: [],
  cc: [],
  sent_at: "2026-12-01T10:00:00.000Z",
} as unknown as SubjectBundle["details"];

function plain_meta(filename: string): string {
  return array_to_base64(
    new TextEncoder().encode(
      JSON.stringify({
        filename,
        content_type: "application/pdf",
        session_key: "",
      }),
    ),
  );
}

function raw_file(text: string): string {
  return array_to_base64(new TextEncoder().encode(text));
}

const ZERO_NONCE = array_to_base64(new Uint8Array(12));

const SEALED_DETAILS = {
  v: 1,
  from_name: "Ana Real",
  to: [{ name: "", email: "bob@astermail.org" }],
  cc: [],
  sent_at: "2026-12-14T10:00:00.000Z",
};

const DETAILS_ONLY_SENDERS: Array<[string, Record<string, unknown>]> = [
  [
    "iOS",
    {
      b: "<p>see attached</p>",
      details: {
        cc: [],
        from_name: "Ana Real",
        sent_at: "2026-12-14T10:00:00.000Z",
        to: [{ email: "bob@astermail.org", name: "" }],
        v: 1,
      },
      s: "Contract",
    },
  ],
  [
    "Android 1.0.30",
    { s: "Contract", b: "<p>see attached</p>", details: SEALED_DETAILS },
  ],
  [
    "Bridge with an unlisted file",
    { s: "Contract", b: "see attached", details: SEALED_DETAILS },
  ],
];

async function expect_row_kept_in_transit(mail_item_id: string, seq: number) {
  expect(is_attachment_row_listed(mail_item_id, seq)).toBe(true);
  expect(
    listed_attachment_rows([{ mail_item_id, seq_num: seq }], mail_item_id),
  ).toHaveLength(1);

  const resolved = await resolve_attachment_meta({
    encrypted_meta: plain_meta("contract.pdf"),
    mail_item_id,
    seq_num: seq,
  });

  expect(resolved.filename).toBe("contract.pdf");
  expect(resolved.is_placeholder).toBeFalsy();

  const data = await decrypt_attachment_data(
    raw_file("%PDF-1.7 contract"),
    ZERO_NONCE,
    "",
    mail_item_id,
    seq,
  );

  expect(new TextDecoder().decode(data)).toBe("%PDF-1.7 contract");
  expect(
    stored_attachment_encryption({
      mail_item_id,
      is_external: false,
      is_received: true,
      e2e_verified: true,
    }).files_e2e_verified,
  ).toBe(false);
}

function manifest_entry(seq: number, key: string) {
  return {
    seq,
    key,
    filename: "report.pdf",
    content_type: "application/pdf",
    size: 10,
    sha256: "a".repeat(64),
  };
}

async function expect_row_refused(mail_item_id: string, seq: number) {
  expect(is_attachment_row_listed(mail_item_id, seq)).toBe(false);
  expect(
    listed_attachment_rows([{ mail_item_id, seq_num: seq }], mail_item_id),
  ).toHaveLength(0);

  const resolved = await resolve_attachment_meta({
    encrypted_meta: plain_meta("invoice.pdf"),
    mail_item_id,
    seq_num: seq,
  });

  expect(resolved.filename).toBeNull();
  expect(resolved.is_placeholder).toBe(true);

  await expect(
    decrypt_attachment_data(
      raw_file("%PDF-1.7 added file"),
      ZERO_NONCE,
      "",
      mail_item_id,
      seq,
    ),
  ).rejects.toBeInstanceOf(AttachmentKeyUnavailableError);
}

describe("rows outside a sealed attachment list", () => {
  beforeEach(() => {
    clear_attachment_keys();
  });

  it("refuses an added row on a sealed message with an empty list", async () => {
    expect(register_sealed_attachment_manifest(ITEM, [])).toBe(true);
    expect(has_envelope_attachment_keys(ITEM)).toBe(true);

    await expect_row_refused(ITEM, 0);
  });

  it("refuses an added row when the sealed bundle lists no files", async () => {
    const bundle = extract_subject_bundle(
      build_subject_bundle("Hi", "<p>hello</p>", [], DETAILS),
    );

    expect(sealed_attachment_list(bundle)).toEqual([]);
    expect(settle_sealed_fields({ subject: "" }, bundle, true, ITEM)).toBe(
      true,
    );

    await expect_row_refused(ITEM, 0);
  });

  it.each(DETAILS_ONLY_SENDERS)(
    "keeps the real file when %s seals details and no list",
    async (_sender, payload) => {
      const bundle = extract_subject_bundle(
        ASTER_SUBJECT_BUNDLE_PREFIX + JSON.stringify(payload),
      );

      expect(bundle.details).toBeDefined();
      expect(bundle.attachment_manifest).toBeUndefined();
      expect(sealed_attachment_list(bundle)).toBeUndefined();

      expect(settle_sealed_fields({ subject: "" }, bundle, true, ITEM)).toBe(
        false,
      );

      await expect_row_kept_in_transit(ITEM, 0);
    },
  );

  it("keeps server envelope keys out of a sealed empty list", async () => {
    register_sealed_attachment_manifest(ITEM, []);
    register_envelope_attachment_keys(ITEM, {
      attachment_keys: [{ seq: 0, key: "server_key" }],
    });

    expect(get_attachment_key(ITEM, 0)).toBe("");
    await expect_row_refused(ITEM, 0);
  });

  it("keeps files working for an older sender that wrote no list", async () => {
    const bundle = { subject: "Hi", body: "" } as SubjectBundle;

    expect(sealed_attachment_list(bundle)).toBeUndefined();
    expect(settle_sealed_fields({ subject: "" }, bundle, true, ITEM)).toBe(
      false,
    );
    expect(is_attachment_row_listed(ITEM, 0)).toBe(true);

    const resolved = await resolve_attachment_meta({
      encrypted_meta: plain_meta("photo.pdf"),
      mail_item_id: ITEM,
      seq_num: 0,
    });

    expect(resolved.filename).toBe("photo.pdf");

    const data = await decrypt_attachment_data(
      raw_file("older file"),
      ZERO_NONCE,
      "",
      ITEM,
      0,
    );

    expect(new TextDecoder().decode(data)).toBe("older file");
    expect(
      stored_attachment_encryption({
        mail_item_id: ITEM,
        is_external: false,
        is_received: true,
        e2e_verified: true,
      }).files_e2e_verified,
    ).toBe(false);
  });

  it("writes the list on send even when the message has no files", () => {
    const bundle = extract_subject_bundle(
      build_subject_bundle("Hi", "<p>hello</p>", [], DETAILS),
    );

    expect(bundle.attachment_manifest).toEqual([]);
    expect(sealed_attachment_list(bundle)).toEqual([]);
  });

  it("keeps the protection after the registry evicts the message", async () => {
    register_sealed_attachment_manifest(ITEM, [manifest_entry(0, "key_one")]);

    for (let i = 0; i < 10001; i++) {
      register_attachment_entry(`other-${i}`, 0, { key: `k${i}` });
    }

    expect(get_attachment_key(ITEM, 0)).toBe("");
    expect(has_envelope_attachment_keys(ITEM)).toBe(true);
    await expect_row_refused(ITEM, 1);
    await expect_row_refused(ITEM, 0);

    register_sealed_attachment_manifest(ITEM, [manifest_entry(0, "key_one")]);

    expect(get_attachment_key(ITEM, 0)).toBe("key_one");
    expect(is_attachment_row_listed(ITEM, 0)).toBe(true);
  });

  it("keeps an empty sealed list after the registry fills up", async () => {
    register_sealed_attachment_manifest(ITEM, []);

    for (let i = 0; i < 10001; i++) {
      register_attachment_entry(`other-${i}`, 0, { key: `k${i}` });
    }

    await expect_row_refused(ITEM, 0);
  });
});
