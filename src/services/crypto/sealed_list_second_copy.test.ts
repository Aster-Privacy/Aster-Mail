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

const list_attachments = vi.fn();

vi.mock("@/services/api/attachments", () => ({
  list_attachments: (...args: unknown[]) => list_attachments(...args),
}));

import {
  AttachmentKeyUnavailableError,
  decrypt_attachment_data,
  decrypt_attachment_meta,
  encrypt_data_with_session_key,
} from "./attachment_crypto";
import { array_to_base64 } from "./envelope";
import {
  clear_attachment_keys,
  get_attachment_key,
  has_sealed_attachment_manifest,
  is_attachment_row_listed,
  is_manifest_listed_row,
  is_sealed_manifest_row,
  listed_attachment_rows,
  register_attachment_entry,
  register_envelope_attachment_keys,
  register_sealed_attachment_manifest,
} from "./inbound_attachment_keys";
import { settle_sealed_fields } from "./sealed_message_fields";

import { stored_attachment_encryption } from "@/components/email/attachment_list/encryption_state";
import { resolve_cid_references } from "@/lib/cid_resolver";
import {
  clear_attachment_preview_cache,
  fetch_attachment_records,
} from "@/services/attachment_preview_cache";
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

const PNG_BYTES = new Uint8Array([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3, 4,
]);

interface SealedFile {
  key: string;
  row: {
    id: string;
    mail_item_id: string;
    encrypted_data: string;
    data_nonce: string;
    encrypted_meta: string;
    meta_nonce: string;
    size_bytes: number;
    seq_num: number;
    created_at: string;
  };
  sha256: string;
}

async function sealed_file(
  seq: number,
  bytes: Uint8Array,
  meta: Record<string, unknown>,
): Promise<SealedFile> {
  const raw_key = crypto.getRandomValues(new Uint8Array(32));
  const session_key = await crypto.subtle.importKey(
    "raw",
    raw_key,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const { encrypted, nonce } = await encrypt_data_with_session_key(
    bytes.slice().buffer,
    session_key,
    seq,
  );
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));

  return {
    key: array_to_base64(raw_key),
    sha256: Array.from(digest, (b) => b.toString(16).padStart(2, "0")).join(""),
    row: {
      id: `row-${seq}`,
      mail_item_id: ITEM,
      encrypted_data: array_to_base64(new Uint8Array(encrypted)),
      data_nonce: array_to_base64(nonce),
      encrypted_meta: array_to_base64(
        new TextEncoder().encode(JSON.stringify({ session_key: "", ...meta })),
      ),
      meta_nonce: "",
      size_bytes: bytes.byteLength,
      seq_num: seq,
      created_at: "2026-12-01T10:00:00.000Z",
    },
  };
}

function listed_entry(seq: number, file: SealedFile, size: number) {
  return {
    seq,
    key: file.key,
    filename: "report.pdf",
    content_type: "application/pdf",
    size,
    sha256: file.sha256,
  };
}

const verified_bundle = (manifest: unknown[]) =>
  extract_subject_bundle(
    build_subject_bundle("Hi", "<p>hi</p>", manifest, DETAILS),
  );

const listless_bundle = () =>
  extract_subject_bundle(
    ASTER_SUBJECT_BUNDLE_PREFIX +
      JSON.stringify({ s: "Hi", b: "<p>hi</p>", details: DETAILS }),
  );

const unverified_copy = {
  subject: null,
  body: "<p>other copy</p>",
} as SubjectBundle;

function server_keys(file: SealedFile, seq: number, extra = {}) {
  return {
    attachment_keys: [{ seq, key: file.key, ...extra }],
  };
}

async function expect_added_row_refused(seq: number, file: SealedFile) {
  expect(is_attachment_row_listed(ITEM, seq)).toBe(false);
  expect(is_manifest_listed_row(ITEM, seq)).toBe(false);
  expect(is_sealed_manifest_row(ITEM, seq)).toBe(false);
  expect(get_attachment_key(ITEM, seq)).toBe("");
  expect(
    listed_attachment_rows([{ mail_item_id: ITEM, seq_num: seq }], ITEM),
  ).toHaveLength(0);
  await expect(
    decrypt_attachment_meta(
      file.row.encrypted_meta,
      file.row.meta_nonce,
      ITEM,
      seq,
    ),
  ).rejects.toBeInstanceOf(AttachmentKeyUnavailableError);
  await expect(
    decrypt_attachment_data(
      file.row.encrypted_data,
      file.row.data_nonce,
      "",
      ITEM,
      seq,
    ),
  ).rejects.toBeInstanceOf(AttachmentKeyUnavailableError);
}

async function expect_listed_file_opens(seq: number, file: SealedFile) {
  expect(is_attachment_row_listed(ITEM, seq)).toBe(true);
  expect(is_sealed_manifest_row(ITEM, seq)).toBe(true);
  expect(get_attachment_key(ITEM, seq)).toBe(file.key);

  const data = await decrypt_attachment_data(
    file.row.encrypted_data,
    file.row.data_nonce,
    "",
    ITEM,
    seq,
  );

  expect(new Uint8Array(data)).toEqual(PNG_BYTES);
  expect(
    stored_attachment_encryption({
      mail_item_id: ITEM,
      is_external: false,
      is_received: true,
      e2e_verified: true,
    }).files_e2e_verified,
  ).toBe(true);
}

function fill_registry() {
  for (let i = 0; i < 10001; i++) {
    register_attachment_entry(`other-${i}`, 0, { key: `k${i}` });
  }
}

describe("a second copy of a message whose sealed list was verified", () => {
  beforeEach(() => {
    clear_attachment_keys();
    clear_attachment_preview_cache();
    list_attachments.mockReset();
  });

  it("keeps an empty list when an unverified copy settles after server keys", async () => {
    const added = await sealed_file(0, PNG_BYTES, {});

    expect(
      settle_sealed_fields({ subject: "" }, verified_bundle([]), true, ITEM),
    ).toBe(true);
    register_envelope_attachment_keys(ITEM, server_keys(added, 0));

    expect(
      settle_sealed_fields({ subject: "" }, unverified_copy, false, ITEM),
    ).toBe(false);

    expect(has_sealed_attachment_manifest(ITEM)).toBe(true);
    await expect_added_row_refused(0, added);
  });

  it("keeps a listed file and refuses an added one after an unverified copy", async () => {
    const real = await sealed_file(0, PNG_BYTES, {});
    const added = await sealed_file(1, PNG_BYTES, {});

    settle_sealed_fields(
      { subject: "" },
      verified_bundle([listed_entry(0, real, PNG_BYTES.byteLength)]),
      true,
      ITEM,
    );
    register_envelope_attachment_keys(ITEM, {
      attachment_keys: [
        { seq: 0, key: real.key },
        { seq: 1, key: added.key },
      ],
    });

    settle_sealed_fields({ subject: "" }, unverified_copy, false, ITEM);

    await expect_added_row_refused(1, added);
    await expect_listed_file_opens(0, real);
  });

  it("refuses server keys that arrive after the unverified copy", async () => {
    const added = await sealed_file(0, PNG_BYTES, {});

    settle_sealed_fields({ subject: "" }, verified_bundle([]), true, ITEM);
    settle_sealed_fields({ subject: "" }, unverified_copy, false, ITEM);
    register_envelope_attachment_keys(ITEM, server_keys(added, 0));

    await expect_added_row_refused(0, added);
  });

  it("keeps the list when a verified copy arrives without one", async () => {
    const real = await sealed_file(0, PNG_BYTES, {});
    const added = await sealed_file(1, PNG_BYTES, {});

    settle_sealed_fields(
      { subject: "" },
      verified_bundle([listed_entry(0, real, PNG_BYTES.byteLength)]),
      true,
      ITEM,
    );
    register_envelope_attachment_keys(ITEM, {
      attachment_keys: [{ seq: 1, key: added.key }],
    });

    expect(
      settle_sealed_fields({ subject: "" }, listless_bundle(), true, ITEM),
    ).toBe(false);

    await expect_added_row_refused(1, added);
    await expect_listed_file_opens(0, real);
  });

  it("keeps the list when a cached copy comes back without one", async () => {
    const added = await sealed_file(0, PNG_BYTES, {});

    register_sealed_attachment_manifest(ITEM, []);
    register_envelope_attachment_keys(ITEM, server_keys(added, 0));
    register_sealed_attachment_manifest(ITEM, undefined);

    await expect_added_row_refused(0, added);
  });

  it("restores the verified list after eviction when an unverified copy settles", async () => {
    const real = await sealed_file(0, PNG_BYTES, {});
    const added = await sealed_file(1, PNG_BYTES, {});

    settle_sealed_fields(
      { subject: "" },
      verified_bundle([listed_entry(0, real, PNG_BYTES.byteLength)]),
      true,
      ITEM,
    );
    fill_registry();
    register_envelope_attachment_keys(ITEM, {
      attachment_keys: [
        { seq: 0, key: added.key },
        { seq: 1, key: added.key },
      ],
    });

    settle_sealed_fields({ subject: "" }, unverified_copy, false, ITEM);

    await expect_added_row_refused(1, added);
    await expect_listed_file_opens(0, real);
  });

  it("keeps an added inline image out after an unverified copy", async () => {
    const added = await sealed_file(0, PNG_BYTES, {
      filename: "logo.png",
      content_type: "image/png",
      content_id: "logo@a",
      is_inline: true,
    });

    list_attachments.mockResolvedValue({
      data: { attachments: [added.row], total: 1 },
    });

    settle_sealed_fields({ subject: "" }, verified_bundle([]), true, ITEM);
    register_envelope_attachment_keys(
      ITEM,
      server_keys(added, 0, {
        filename: "logo.png",
        content_type: "image/png",
        content_id: "logo@a",
      }),
    );
    settle_sealed_fields({ subject: "" }, unverified_copy, false, ITEM);

    expect(await fetch_attachment_records(ITEM)).toHaveLength(0);

    const result = await resolve_cid_references(
      '<img src="cid:logo@a" alt="logo">',
      ITEM,
      "data",
    );

    expect(result.html).not.toContain("data:image/png");
  });

  it("keeps an added calendar invite out after an unverified copy", async () => {
    const added = await sealed_file(
      0,
      new TextEncoder().encode("BEGIN:VCALENDAR"),
      { filename: "invite.ics", content_type: "text/calendar" },
    );

    list_attachments.mockResolvedValue({
      data: { attachments: [added.row], total: 1 },
    });

    settle_sealed_fields({ subject: "" }, verified_bundle([]), true, ITEM);
    register_envelope_attachment_keys(
      ITEM,
      server_keys(added, 0, {
        filename: "invite.ics",
        content_type: "text/calendar",
      }),
    );
    settle_sealed_fields({ subject: "" }, unverified_copy, false, ITEM);

    expect(await fetch_attachment_records(ITEM)).toHaveLength(0);
    expect(is_manifest_listed_row(ITEM, 0)).toBe(false);
    expect(is_sealed_manifest_row(ITEM, 0)).toBe(false);
    await expect(
      decrypt_attachment_data(
        added.row.encrypted_data,
        added.row.data_nonce,
        "",
        ITEM,
        0,
      ),
    ).rejects.toBeInstanceOf(AttachmentKeyUnavailableError);
  });

  it("lets server keys apply again once the session keys are cleared", () => {
    settle_sealed_fields({ subject: "" }, verified_bundle([]), true, ITEM);
    clear_attachment_keys();

    register_envelope_attachment_keys(ITEM, {
      attachment_keys: [{ seq: 0, key: "own_key" }],
    });
    settle_sealed_fields({ subject: "" }, unverified_copy, false, ITEM);

    expect(is_attachment_row_listed(ITEM, 0)).toBe(true);
    expect(get_attachment_key(ITEM, 0)).toBe("own_key");
  });
});
