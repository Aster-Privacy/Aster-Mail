//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { SubjectBundle } from "@/utils/email_crypto";
import type { CachedAttachmentMeta } from "@/services/attachment_meta_cache";

import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  rows: [] as Record<string, unknown>[],
  single: null as Record<string, unknown> | null,
  downloaded: [] as string[],
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_passphrase_from_memory: vi.fn(() => null),
  get_passphrase_bytes: vi.fn(() => new Uint8Array(32).fill(7)),
  get_vault_from_memory: vi.fn(() => null),
}));

vi.mock("@/services/crypto/key_manager", () => ({
  encrypt_message_multi: vi.fn(),
  decrypt_message: vi.fn(),
}));

vi.mock("@/services/api/attachments", () => ({
  list_attachments: vi.fn(async () => ({
    data: { attachments: h.rows.map((row) => ({ ...row })), total: 0 },
  })),
  get_attachment: vi.fn(async () =>
    h.single ? { data: { ...h.single } } : { error: "not_found" },
  ),
  batch_attachment_meta: vi.fn(async (mail_ids: string[]) => ({
    data: {
      items: Object.fromEntries(
        mail_ids.map((id) => [id, h.rows.map((row) => ({ ...row }))]),
      ),
    },
  })),
}));

vi.mock("@/services/crypto/attachment_crypto", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  download_decrypted_attachment: vi.fn((_data: unknown, filename: string) => {
    h.downloaded.push(filename);
  }),
}));

const { array_to_base64 } = await import("@/services/crypto/envelope");
const { clear_attachment_keys, has_sealed_attachment_manifest } =
  await import("@/services/crypto/inbound_attachment_keys");
const inbound_keys = await import("@/services/crypto/inbound_attachment_keys");
const { settle_sealed_fields } =
  await import("@/services/crypto/sealed_message_fields");
const { build_subject_bundle, extract_subject_bundle } =
  await import("@/utils/email_crypto");
const {
  clear_attachment_preview_cache,
  fetch_attachment_records,
  fetch_attachment_bytes,
  prefetch_attachment_previews,
} = await import("@/services/attachment_preview_cache");
const { build_cards_from_cached_meta } =
  await import("@/components/email/attachment_list/types");
const {
  clear_attachment_meta_cache,
  get_cached_attachment_meta,
  prefetch_attachment_meta,
} = await import("@/services/attachment_meta_cache");
const { download_attachment_by_id } =
  await import("@/utils/attachment_download");
const { to_thread_attachments } =
  await import("@/pages/mobile/use_thread_message_attachments");
const { load_forward_attachments } =
  await import("@/services/forward_attachments");
const { build_attachments } = await import("@/services/export/message_source");

const SEALED = "11111111-2222-3333-4444-555555555555";
const OLD = "22222222-3333-4444-5555-666666666666";
const FOREIGN = "99999999-8888-7777-6666-555555555555";

const DETAILS = {
  from_name: "Ana Real",
  to: [],
  cc: [],
  sent_at: "2026-12-01T10:00:00.000Z",
} as unknown as SubjectBundle["details"];

const PAYLOAD = new TextEncoder().encode("payload bytes");

function plain_row(
  id: string,
  mail_item_id: string,
  filename: string,
  content_type = "application/pdf",
) {
  return {
    id,
    mail_item_id,
    seq_num: 0,
    size_bytes: PAYLOAD.byteLength,
    encrypted_meta: array_to_base64(
      new TextEncoder().encode(
        JSON.stringify({
          filename,
          content_type,
          session_key: "",
        }),
      ),
    ),
    meta_nonce: "",
    encrypted_data: array_to_base64(PAYLOAD),
    data_nonce: array_to_base64(new Uint8Array(12)),
    created_at: "2026-12-01T10:00:00.000Z",
  };
}

function cached_meta(mail_item_id: string): CachedAttachmentMeta {
  return {
    id: `row-${mail_item_id}`,
    mail_item_id,
    seq_num: 0,
    size_bytes: PAYLOAD.byteLength,
    encrypted_meta: "",
    meta_nonce: "",
    filename: "invoice.pdf",
    content_type: "application/pdf",
  };
}

function seal_with_empty_list(mail_item_id: string): void {
  expect(
    settle_sealed_fields(
      { subject: "" },
      extract_subject_bundle(
        build_subject_bundle("Hi", "<p>hi</p>", [], DETAILS),
      ),
      true,
      mail_item_id,
    ),
  ).toBe(true);
  expect(has_sealed_attachment_manifest(mail_item_id)).toBe(true);
}

beforeEach(() => {
  clear_attachment_keys();
  clear_attachment_meta_cache();
  clear_attachment_preview_cache();
  h.rows = [];
  h.single = null;
  h.downloaded = [];
});

describe("attachment rows that name another message", () => {
  it("are dropped from a sealed message on every listing path", async () => {
    seal_with_empty_list(SEALED);
    h.rows = [plain_row("row-foreign", FOREIGN, "invoice.pdf.exe")];
    h.single = h.rows[0];

    expect(
      inbound_keys.listed_attachment_rows(
        [{ mail_item_id: FOREIGN, seq_num: 0 }],
        SEALED,
      ),
    ).toHaveLength(0);
    expect(inbound_keys.is_attachment_row_shown(h.rows[0] as never, SEALED)).toBe(
      false,
    );
    expect(await fetch_attachment_records(SEALED)).toHaveLength(0);
    expect((await fetch_attachment_bytes(SEALED)).size).toBe(0);

    await prefetch_attachment_meta([SEALED]);
    expect(get_cached_attachment_meta(SEALED) ?? []).toHaveLength(0);

    expect(to_thread_attachments([cached_meta(FOREIGN)], "f", SEALED)).toEqual(
      [],
    );
    await expect(
      download_attachment_by_id("row-foreign", SEALED),
    ).rejects.toThrow();
    expect(h.downloaded).toEqual([]);

    expect(await load_forward_attachments(SEALED)).toEqual([]);
    expect(await build_attachments(SEALED, true)).toEqual([]);
  });

  it("are dropped from older mail with no sealed list", async () => {
    h.rows = [
      plain_row("row-own", OLD, "own.pdf"),
      plain_row("row-foreign", FOREIGN, "invoice.pdf.exe"),
    ];

    const records = await fetch_attachment_records(OLD);

    expect(records.map((row) => row.id)).toEqual(["row-own"]);

    await prefetch_attachment_meta([OLD]);
    expect((get_cached_attachment_meta(OLD) ?? []).map((m) => m.id)).toEqual([
      "row-own",
    ]);

    expect(
      to_thread_attachments(
        [cached_meta(OLD), cached_meta(FOREIGN)],
        "f",
        OLD,
      ).map((a) => a.id),
    ).toEqual([`row-${OLD}`]);

    const exported = await build_attachments(OLD, true);

    expect(exported.map((a) => a.filename)).toEqual(["own.pdf"]);

    const forwarded = await load_forward_attachments(OLD);

    expect(forwarded.map((a) => a.name)).toEqual(["own.pdf"]);

    h.single = h.rows[1];
    await expect(download_attachment_by_id("row-foreign", OLD)).rejects.toThrow();
    expect(h.downloaded).toEqual([]);
  });

  it("keep the files of older mail with no sealed list", async () => {
    h.rows = [plain_row("row-own", OLD, "own.pdf")];
    h.single = h.rows[0];

    expect(
      inbound_keys.listed_attachment_rows(
        [{ mail_item_id: OLD, seq_num: 0 }],
        OLD,
      ),
    ).toHaveLength(1);
    expect(inbound_keys.is_attachment_row_shown(h.rows[0] as never, OLD)).toBe(
      true,
    );
    expect(await fetch_attachment_records(OLD)).toHaveLength(1);

    await download_attachment_by_id("row-own", OLD);
    expect(h.downloaded).toEqual(["own.pdf"]);
  });
});

describe("image previews made for another message", () => {
  it("are not reused for a row of the open message with the same id", async () => {
    let next_url = 0;

    vi.stubGlobal("URL", {
      ...URL,
      createObjectURL: vi.fn(() => `blob:preview-${++next_url}`),
      revokeObjectURL: vi.fn(),
    });

    h.rows = [plain_row("row-shared", OLD, "photo.png", "image/png")];
    await prefetch_attachment_previews(OLD);

    const own = build_cards_from_cached_meta(
      [{ ...cached_meta(OLD), id: "row-shared", content_type: "image/png" }],
      "f",
    );

    expect(own[0].preview_url).toBe("blob:preview-1");

    seal_with_empty_list(SEALED);

    const sealed = build_cards_from_cached_meta(
      [
        {
          ...cached_meta(SEALED),
          id: "row-shared",
          seq_num: 1,
          content_type: "image/png",
        },
      ],
      "f",
    );

    expect(sealed[0].preview_url).toBeUndefined();
    vi.unstubAllGlobals();
  });
});
