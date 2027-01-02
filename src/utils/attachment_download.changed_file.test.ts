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
import { beforeEach, describe, expect, it, vi } from "vitest";

const { get_attachment, download_decrypted_attachment } = vi.hoisted(() => ({
  get_attachment: vi.fn(),
  download_decrypted_attachment: vi.fn(),
}));

vi.mock("@/services/api/attachments", () => ({ get_attachment }));

vi.mock("@/services/crypto/attachment_crypto", () => ({
  AttachmentIntegrityError: class extends Error {},
  AttachmentKeyUnavailableError: class extends Error {},
  decrypt_attachment_meta: async () => ({
    filename: "statement.pdf",
    content_type: "application/pdf",
    session_key: "row_key",
  }),
  decrypt_attachment_data: async () => new ArrayBuffer(8),
  download_decrypted_attachment,
}));

import {
  clear_sent_file_lists,
  record_sent_file_list,
} from "@/services/crypto/sent_file_list";
import { download_attachment_by_id } from "@/utils/attachment_download";

function list_file(key: string): void {
  record_sent_file_list("item-1", {
    sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
    attachment_manifest: [{ seq: 0, key }],
  });
}

describe("downloading a file of a sent message", () => {
  beforeEach(() => {
    clear_sent_file_lists();
    download_decrypted_attachment.mockReset();
    get_attachment.mockResolvedValue({
      data: {
        id: "att-1",
        mail_item_id: "item-1",
        seq_num: 0,
        encrypted_data: "bytes",
        data_nonce: "nonce",
        encrypted_meta: "meta",
        meta_nonce: "nonce",
      },
    });
  });

  it.each([
    [false, 0],
    [true, 1],
  ])(
    "asks about a file that is not the one sent, answer %s",
    async (answer, downloads) => {
      const confirm = vi.fn(async () => answer);

      list_file("sent_key");

      const result = await download_attachment_by_id(
        "att-1",
        "item-1",
        undefined,
        confirm,
      );

      expect(confirm).toHaveBeenCalledTimes(1);
      expect(download_decrypted_attachment).toHaveBeenCalledTimes(downloads);
      expect(result === null).toBe(!answer);
    },
  );

  it.each([
    ["the file that was sent", () => list_file("row_key")],
    ["mail without a list", () => {}],
  ])("does not ask about %s", async (_name, prepare) => {
    const confirm = vi.fn(async () => false);

    prepare();
    await download_attachment_by_id("att-1", "item-1", undefined, confirm);

    expect(confirm).not.toHaveBeenCalled();
    expect(download_decrypted_attachment).toHaveBeenCalledTimes(1);
  });
});
