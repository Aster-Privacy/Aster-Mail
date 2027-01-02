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
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("./memory_key_store", async (import_original) => ({
  ...(await import_original<typeof import("./memory_key_store")>()),
  get_passphrase_from_memory: () => "passphrase",
  get_passphrase_bytes: () => new Uint8Array(32).fill(9),
  get_vault_from_memory: () => null,
}));

import type { Attachment } from "@/components/compose/compose_shared";

import {
  decrypt_attachment_meta,
  encrypt_attachments_for_send,
  plan_sealed_attachments,
  resolve_attachment_meta,
} from "./attachment_crypto";
import { encrypt_envelope_with_bytes } from "./envelope";
import { clear_sent_file_lists, record_sent_file_list } from "./sent_file_list";
import { is_sent_file_row } from "./sent_file_rows";

import { stored_attachment_encryption } from "@/components/email/attachment_list/encryption_state";
import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";

const MAIL_ITEM_ID = "sent_message";

const make_file = (name: string, content_id?: string): Attachment =>
  ({
    id: name,
    name,
    mime_type: "image/png",
    size_bytes: 8,
    data: crypto.getRandomValues(new Uint8Array(8)).buffer,
    content_id,
    is_inline: content_id !== undefined,
  }) as unknown as Attachment;

async function send_and_open(files: Attachment[]) {
  const plan = await plan_sealed_attachments(files);
  const rows = await encrypt_attachments_for_send(
    files,
    undefined,
    false,
    {},
    null,
    plan.session_keys,
  );

  record_sent_file_list(MAIL_ITEM_ID, {
    sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
    attachment_manifest: plan.manifest,
  });

  return rows;
}

async function open_row(
  row: { sender_encrypted_meta: string; sender_meta_nonce: string },
  seq_num: number,
) {
  await resolve_attachment_meta({
    encrypted_meta: row.sender_encrypted_meta,
    meta_nonce: row.sender_meta_nonce,
    mail_item_id: MAIL_ITEM_ID,
    seq_num,
  });
}

const label_of = (row_seqs: number[]) =>
  stored_attachment_encryption({
    mail_item_id: MAIL_ITEM_ID,
    row_seqs,
    envelope_source: "envelope",
    is_external: false,
    e2e_verified: true,
    sent_encryption_scope: "internal",
  }).label;

afterEach(() => clear_sent_file_lists());

async function is_sent_row(
  row: Awaited<ReturnType<typeof encrypt_attachments_for_send>>[number],
  seq_num: number,
): Promise<boolean> {
  const meta = await decrypt_attachment_meta(
    row.sender_encrypted_meta,
    row.sender_meta_nonce,
    MAIL_ITEM_ID,
    seq_num,
  );

  return is_sent_file_row(
    MAIL_ITEM_ID,
    {
      mail_item_id: MAIL_ITEM_ID,
      seq_num,
      encrypted_data: row.encrypted_data,
      data_nonce: row.data_nonce,
    },
    meta,
  );
}

describe("the files of an honest sent message", () => {
  const typed = (name: string, mime_type: string): Attachment => ({
    ...make_file(name),
    mime_type,
  });

  const files = () => [
    typed("report.pdf", "application/pdf"),
    typed("photo.heic", ""),
    typed("photo.png", "application/octet-stream"),
    typed("scan.jpg", "image/pjpeg"),
    typed("notes", ""),
    make_file("inline.png", "image_one"),
  ];

  it("match the list after one send", async () => {
    const rows = await send_and_open(files());

    for (const [seq, row] of rows.entries()) {
      expect(await is_sent_row(row, seq)).toBe(true);
    }
  });

  it("match the list after a repeated send used other keys", async () => {
    const sent = files();

    await send_and_open(sent);

    const repeated = await encrypt_attachments_for_send(
      sent,
      undefined,
      false,
    );

    for (const [seq, row] of repeated.entries()) {
      expect(await is_sent_row(row, seq)).toBe(true);
    }
  });

  it("do not match when a row holds other contents", async () => {
    await send_and_open(files());

    const replaced = await encrypt_attachments_for_send(
      files(),
      undefined,
      false,
    );

    for (const [seq, row] of replaced.entries()) {
      expect(await is_sent_row(row, seq)).toBe(false);
    }
  });
});

describe("the label on files of a sent message", () => {
  it("stays end to end for the files that were sent, inline ones included", async () => {
    const rows = await send_and_open([
      make_file("photo.png"),
      make_file("inline.png", "image_one"),
    ]);

    await open_row(rows[0]!, 0);
    await open_row(rows[1]!, 1);

    expect(label_of([0, 1])).toBe("end_to_end");
    expect(label_of([0])).toBe("end_to_end");
  });

  it("reads the list when the stored sent copy is opened", async () => {
    const files = [make_file("photo.png")];
    const plan = await plan_sealed_attachments(files);
    const [row] = await encrypt_attachments_for_send(
      files,
      undefined,
      false,
      {},
      null,
      plan.session_keys,
    );
    const stored = await encrypt_envelope_with_bytes(
      {
        subject: "Hello",
        sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
        attachment_manifest: plan.manifest,
      },
      new Uint8Array(32).fill(9),
    );

    await decrypt_mail_envelope(stored.encrypted, stored.nonce, MAIL_ITEM_ID);
    await open_row(row!, 0);

    expect(label_of([0])).toBe("end_to_end");
  });

  it("forgets opened file keys when the vault is cleared", async () => {
    vi.resetModules();
    const list = await import("./sent_file_list");
    const { clear_vault_from_memory } = await import("./memory_key_store");

    list.note_row_file_key(MAIL_ITEM_ID, 0, "opened_key");
    clear_vault_from_memory();
    list.record_sent_file_list(MAIL_ITEM_ID, {
      sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
      attachment_manifest: [{ seq: 0, key: "opened_key" }],
    });

    expect(list.are_rows_on_sent_file_list(MAIL_ITEM_ID, [0])).toBe(false);
  });

  it("shows no label when a file is not on the list", async () => {
    await send_and_open([make_file("photo.png")]);
    const [other] = await encrypt_attachments_for_send(
      [make_file("photo.png")],
      undefined,
      false,
    );

    await open_row(other!, 0);

    expect(label_of([0])).toBe("none");
  });
});
