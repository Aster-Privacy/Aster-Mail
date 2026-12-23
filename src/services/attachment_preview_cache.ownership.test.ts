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

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: vi.fn(),
}));

vi.mock("@/services/api/attachments", () => ({
  list_attachments: async (id: string) => ({
    data: {
      attachments:
        id === "mail-shared"
          ? [row_of(id), { ...row_of(id), seq_num: 1, encrypted_data: "BBBB" }]
          : [row_of(id)],
    },
  }),
}));

vi.mock("@/services/crypto/attachment_crypto", () => ({
  decrypt_attachment_meta: async () => ({
    filename: "photo.png",
    content_type: "image/png",
    session_key: "",
  }),
  decrypt_attachment_data: async () => new ArrayBuffer(8),
}));

const {
  attachment_preview_slot,
  clear_attachment_preview_cache,
  fetch_attachment_bytes,
  get_cached_preview_url,
  prefetch_attachment_previews,
} = await import("./attachment_preview_cache");
const {
  attachment_keys_version,
  clear_attachment_keys,
  note_opened_without_attachment_list,
  register_envelope_attachment_keys,
} = await import("@/services/crypto/inbound_attachment_keys");

const bytes = (length: number): string =>
  btoa(String.fromCharCode(...new Uint8Array(length).fill(1)));

function row_of(mail_item_id: string) {
  return {
    id: "att-same",
    mail_item_id,
    seq_num: 0,
    size_bytes: 8,
    encrypted_data: "AAAA",
    data_nonce: bytes(12),
    encrypted_meta: "AAAA",
    meta_nonce: "",
    created_at: "2026-07-01T00:00:00.000Z",
  };
}

function list_keys(mail_item_id: string, seqs: number[]): void {
  register_envelope_attachment_keys(mail_item_id, {
    attachment_keys: seqs.map((seq) => ({ seq, key: bytes(32) })),
  });
}

const OTHER_ITEMS = 10_001;

const preview_of = (mail_item_id: string): string | undefined =>
  get_cached_preview_url(attachment_preview_slot(row_of(mail_item_id)));

describe("preview ownership", () => {
  beforeEach(() => {
    clear_attachment_keys();
    clear_attachment_preview_cache();
    let made = 0;

    vi.stubGlobal("URL", {
      createObjectURL: () => `blob:preview-${++made}`,
      revokeObjectURL: () => {},
    });
  });

  it("keeps rows that share an id apart by message", async () => {
    await prefetch_attachment_previews("mail-b");

    expect(preview_of("mail-b")).toBe("blob:preview-1");
    expect(preview_of("mail-a")).toBeUndefined();

    await prefetch_attachment_previews("mail-a");

    expect(preview_of("mail-a")).toBe("blob:preview-2");
    expect(preview_of("mail-b")).toBe("blob:preview-1");
  });

  it("prepares a new preview once the attachment list changes", async () => {
    await prefetch_attachment_previews("mail-a");
    expect(preview_of("mail-a")).toBe("blob:preview-1");

    list_keys("mail-a", [0]);
    expect(preview_of("mail-a")).toBeUndefined();

    await prefetch_attachment_previews("mail-a");
    expect(preview_of("mail-a")).toBe("blob:preview-2");
  });

  it("does not bring back an old preview once a list is evicted", async () => {
    await prefetch_attachment_previews("mail-a");
    expect(preview_of("mail-a")).toBe("blob:preview-1");

    list_keys("mail-a", [0]);
    const listed_version = attachment_keys_version("mail-a");

    for (let index = 0; index < OTHER_ITEMS; index += 1) {
      list_keys(`other-${index}`, [0]);
    }

    expect(attachment_keys_version("mail-a")).not.toBe(listed_version);
    expect(preview_of("mail-a")).toBeUndefined();
  });

  it("does not bring back an old preview once an opened message is forgotten", async () => {
    await prefetch_attachment_previews("mail-a");
    expect(preview_of("mail-a")).toBe("blob:preview-1");

    note_opened_without_attachment_list("mail-a");

    for (let index = 0; index < OTHER_ITEMS; index += 1) {
      note_opened_without_attachment_list(`other-${index}`);
    }

    expect(preview_of("mail-a")).toBeUndefined();
  });

  it("never returns to an earlier version while old versions are dropped", () => {
    const seen = new Set([attachment_keys_version("mail-a")]);

    list_keys("mail-a", [0]);
    expect(seen.has(attachment_keys_version("mail-a"))).toBe(false);
    seen.add(attachment_keys_version("mail-a"));

    for (let index = 0; index < 5 * OTHER_ITEMS; index += 1) {
      list_keys(`other-${index}`, [0]);
    }

    expect(seen.has(attachment_keys_version("mail-a"))).toBe(false);
  });

  it("does not match an unlisted preview after the lists are cleared", async () => {
    await prefetch_attachment_previews("mail-a");
    clear_attachment_keys();

    expect(preview_of("mail-a")).toBeUndefined();
  });

  it("keeps the bytes of rows that share an id apart by position", async () => {
    const files = await fetch_attachment_bytes("mail-shared");

    expect(files.get("0:att-same")?.encrypted_data).toBe("AAAA");
    expect(files.get("1:att-same")?.encrypted_data).toBe("BBBB");
  });

  it("does not reuse a version after the lists are cleared", () => {
    list_keys("mail-a", [0]);
    const first = attachment_keys_version("mail-a");

    clear_attachment_keys();
    list_keys("mail-a", [0]);

    expect(attachment_keys_version("mail-a")).not.toBe(first);
  });
});
