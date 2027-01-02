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
import { beforeEach, describe, expect, it, vi } from "vitest";

const rows = vi.hoisted(() => ({ data_nonce: "" }));
const open_data = vi.hoisted(() => vi.fn(async () => new ArrayBuffer(8)));

vi.mock("@/services/api/attachments", () => ({
  list_attachments: async (id: string) => ({
    data: {
      attachments: [
        {
          id: `att-${id}`,
          mail_item_id: id,
          seq_num: 0,
          size_bytes: 8,
          encrypted_data: "AAAA",
          data_nonce: rows.data_nonce,
          encrypted_meta: "AAAA",
          meta_nonce: "",
          created_at: "2026-07-01T00:00:00.000Z",
        },
      ],
    },
  }),
}));

vi.mock("@/services/crypto/attachment_crypto", () => ({
  decrypt_attachment_meta: async () => ({
    filename: "photo.png",
    content_type: "image/png",
    session_key: "",
  }),
  decrypt_attachment_data: open_data,
}));

const {
  attachment_preview_slot,
  clear_attachment_preview_cache,
  get_cached_preview_url,
  prefetch_attachment_previews,
} = await import("./attachment_preview_cache");

const { clear_sent_file_lists, record_sent_file_list } = await import(
  "./crypto/sent_file_list"
);

const preview_of = (id: string): string | undefined =>
  get_cached_preview_url(
    attachment_preview_slot({ id: `att-${id}`, mail_item_id: id, seq_num: 0 }),
  );

const nonce = (fill: number): string =>
  btoa(String.fromCharCode(...new Uint8Array(12).fill(fill)));

describe("early previews", () => {
  beforeEach(() => {
    clear_attachment_preview_cache();
    clear_sent_file_lists();
    open_data.mockClear();
    vi.stubGlobal("URL", {
      createObjectURL: () => "blob:preview",
      revokeObjectURL: () => {},
    });
  });

  it("prepares a preview for an encrypted image", async () => {
    rows.data_nonce = nonce(1);
    await prefetch_attachment_previews("mail-a");

    expect(preview_of("mail-a")).toBe("blob:preview");
  });

  it("leaves imported images until the message is open", async () => {
    rows.data_nonce = nonce(0);
    await prefetch_attachment_previews("mail-b");

    expect(open_data).not.toHaveBeenCalled();
    expect(preview_of("mail-b")).toBeUndefined();
  });

  it.each([
    ["the file that was sent", "", "blob:preview"],
    ["a file that is not the one sent", "sent_key", undefined],
  ])("handles %s on a sent message", async (_name, key, preview) => {
    rows.data_nonce = nonce(1);
    record_sent_file_list("mail-c", {
      sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
      attachment_manifest: [{ seq: 0, key }],
    });
    await prefetch_attachment_previews("mail-c");

    expect(preview_of("mail-c")).toBe(preview);
  });
});
