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
import { describe, it, expect, beforeEach } from "vitest";

import {
  clear_unreadable_attachment_rows,
  decrypt_attachment_data,
  decrypt_attachment_meta,
} from "./attachment_crypto";
import { array_to_base64 } from "./envelope";
import {
  clear_attachment_keys,
  is_opened_without_attachment_list,
  register_envelope_attachment_keys,
} from "./inbound_attachment_keys";
import { settle_sealed_fields } from "./sealed_message_fields";

import {
  ASTER_SUBJECT_BUNDLE_PREFIX,
  build_subject_bundle,
  extract_subject_bundle,
} from "@/utils/email_crypto";
import {
  PGP_UNDECRYPTABLE_SENTINEL,
  RATCHET_PENDING_SENTINEL,
  RATCHET_UNDECRYPTABLE_SENTINEL,
} from "@/utils/undecryptable_body";

const file_bytes = new TextEncoder().encode("%PDF-1.7 an imported file");

function entry(seq: number) {
  return {
    seq,
    key: array_to_base64(new Uint8Array(32).fill(seq + 1)),
    filename: "listed.pdf",
    content_type: "application/pdf",
    size: 10,
    sha256: "a".repeat(64),
  };
}

function settle(text: string, sealed: boolean): boolean {
  return settle_sealed_fields(
    { subject: "" },
    extract_subject_bundle(text),
    sealed,
    "mail_1",
  );
}

function bundle_with(fields: Record<string, unknown>): string {
  return (
    ASTER_SUBJECT_BUNDLE_PREFIX +
    JSON.stringify({ s: "Hi", b: "Body", ...fields })
  );
}

function open_file(data = file_bytes, seq = 0): Promise<ArrayBuffer> {
  return decrypt_attachment_data(
    array_to_base64(data),
    array_to_base64(new Uint8Array(12)),
    "",
    "mail_1",
    seq,
  );
}

async function expect_refused(): Promise<void> {
  expect(is_opened_without_attachment_list("mail_1")).toBe(false);
  await expect(open_file()).rejects.toThrow();
}

describe("imported files of an opened message", () => {
  beforeEach(() => {
    clear_attachment_keys();
  });

  it("stay closed before the message is opened", async () => {
    await expect_refused();
  });

  it.each([
    ["a plain body", "Hello", false],
    ["a sealed body without a list", build_subject_bundle("Hi", "Body"), true],
  ])("open after %s", async (_label, text, sealed) => {
    settle(text, sealed);

    expect(new Uint8Array(await open_file())).toEqual(file_bytes);
    await expect(open_file(new Uint8Array(0))).rejects.toThrow();
  });

  it.each([
    ["a list", [entry(0)]],
    ["an empty list", []],
  ])("stay closed when the message carries %s", async (_label, list) => {
    settle("Hello", false);
    expect(is_opened_without_attachment_list("mail_1")).toBe(true);

    settle(build_subject_bundle("Hi", "Body", list), true);

    await expect_refused();
    await expect(open_file(file_bytes, 1)).rejects.toThrow();
  });

  it.each([
    ["a list that is not an array", { attachment_manifest: "none" }],
    ["a null list", { attachment_manifest: null }],
    ["an empty list without a count", { attachment_manifest: [] }],
    ["a count without a list", { attachment_count: 2 }],
    ["a bad entry", { attachment_manifest: [{ seq: "x" }] }],
    ["a repeated entry", { attachment_manifest: [entry(0), entry(0)] }],
  ])("stay closed after %s", async (_label, fields) => {
    for (const sealed of [true, false]) {
      clear_attachment_keys();
      settle("Hello", false);
      expect(is_opened_without_attachment_list("mail_1")).toBe(true);

      settle(bundle_with(fields), sealed);

      await expect_refused();
    }
  });

  it.each([
    ["pending", RATCHET_PENDING_SENTINEL],
    ["unreadable", RATCHET_UNDECRYPTABLE_SENTINEL],
    ["unreadable in part", `${PGP_UNDECRYPTABLE_SENTINEL}\nrest`],
  ])("stay closed while the body is %s", async (_label, body) => {
    for (const sealed of [true, false]) {
      settle(body, sealed);

      await expect_refused();
    }
  });
});

const zero_nonce = array_to_base64(new Uint8Array(12));
const row_key = new Uint8Array(32).fill(9);

interface StoredRow {
  data: string;
  data_nonce: string;
  meta: string;
}

async function keyed_row(
  data = file_bytes,
  bound_seq?: number,
): Promise<StoredRow> {
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const key = await crypto.subtle.importKey("raw", row_key, "AES-GCM", false, [
    "encrypt",
  ]);
  const sealed = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: nonce,
      ...(bound_seq === undefined
        ? {}
        : {
            additionalData: new TextEncoder().encode(
              `aster-attachment-v2|att=${bound_seq}|part=data`,
            ),
          }),
    },
    key,
    data,
  );

  return {
    data: array_to_base64(new Uint8Array(sealed)),
    data_nonce: array_to_base64(nonce),
    meta: array_to_base64(
      new TextEncoder().encode(
        JSON.stringify({
          filename: "row.pdf",
          content_type: "application/pdf",
          session_key: array_to_base64(row_key),
        }),
      ),
    ),
  };
}

function read_meta(row: StoredRow, meta_nonce = zero_nonce) {
  return decrypt_attachment_meta(row.meta, meta_nonce, "mail_1", 0);
}

async function open_row(row: StoredRow): Promise<Uint8Array> {
  const meta = await read_meta(row);

  return new Uint8Array(
    await decrypt_attachment_data(
      row.data,
      row.data_nonce,
      meta.session_key,
      "mail_1",
      0,
      meta.data_version,
    ),
  );
}

describe("files whose key is in the plain row", () => {
  beforeEach(() => {
    clear_attachment_keys();
    clear_unreadable_attachment_rows();
  });

  it.each([
    ["without a bound position", undefined],
    ["with a bound position", 0],
  ])("open after the message is opened, %s", async (_label, bound_seq) => {
    const row = await keyed_row(file_bytes, bound_seq);

    await expect(open_row(row)).rejects.toThrow(/metadata unavailable/);

    settle("Hello", false);

    expect((await read_meta(row)).filename).toBe("row.pdf");
    expect(await open_row(row)).toEqual(file_bytes);
  });

  it.each([
    ["a list", { attachment_manifest: [entry(0)], attachment_count: 1 }],
    ["an empty list", { attachment_manifest: [], attachment_count: 0 }],
    ["a list that is not an array", { attachment_manifest: "none" }],
    ["a null list", { attachment_manifest: null }],
    ["a bad entry", { attachment_manifest: [{ seq: "x" }] }],
    ["a repeated entry", { attachment_manifest: [entry(0), entry(0)] }],
  ])("stay closed when the message carries %s", async (_label, fields) => {
    const row = await keyed_row();

    settle("Hello", false);

    const meta = await read_meta(row);

    settle(bundle_with(fields), true);

    await expect(open_row(row)).rejects.toThrow();
    await expect(
      decrypt_attachment_data(
        row.data,
        row.data_nonce,
        meta.session_key,
        "mail_1",
        0,
        meta.data_version,
      ),
    ).rejects.toThrow();
  });

  it.each([0, 1])(
    "stay closed when the envelope lists a key for position %i",
    async (seq) => {
      const row = await keyed_row();

      settle("Hello", false);
      register_envelope_attachment_keys("mail_1", {
        attachment_keys: [
          { seq, key: array_to_base64(new Uint8Array(32).fill(3)) },
        ],
      });

      await expect(open_row(row)).rejects.toThrow();
    },
  );

  it("stay closed without a message id or a position", async () => {
    const row = await keyed_row();

    settle("Hello", false);

    const meta = await read_meta(row);

    for (const [id, seq] of [
      [undefined, 0],
      ["mail_1", undefined],
      ["mail_2", 0],
    ] as const) {
      await expect(
        decrypt_attachment_meta(row.meta, zero_nonce, id, seq),
      ).rejects.toThrow();
      await expect(
        decrypt_attachment_data(
          row.data,
          row.data_nonce,
          meta.session_key,
          id,
          seq,
          meta.data_version,
        ),
      ).rejects.toThrow();
    }
  });

  it("stay closed when the row nonce is not blank", async () => {
    const row = await keyed_row();

    settle("Hello", false);

    for (const nonce of [
      "",
      array_to_base64(new Uint8Array(16)),
      array_to_base64(new Uint8Array(12).fill(1)),
    ]) {
      await expect(read_meta(row, nonce)).rejects.toThrow();
    }
  });

  it("refuse changed, moved, unencrypted and empty data", async () => {
    settle("Hello", false);

    const row = await keyed_row();
    const moved = await keyed_row(file_bytes, 1);
    const empty = await keyed_row(new Uint8Array(0));
    const other = await keyed_row();

    for (const changed of [
      { ...row, data: other.data },
      moved,
      { ...row, data: array_to_base64(file_bytes) },
      { ...row, data: array_to_base64(file_bytes), data_nonce: zero_nonce },
      { ...row, data: "" },
      empty,
    ]) {
      await expect(open_row(changed)).rejects.toThrow();
    }
  });
});
