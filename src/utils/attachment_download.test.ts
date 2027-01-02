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
import { describe, expect, it, vi } from "vitest";

const get_attachment = vi.fn();

vi.mock("@/services/api/attachments", () => ({
  get_attachment: (...args: unknown[]) => get_attachment(...args),
}));

import {
  AttachmentTemporarilyUnavailableError,
  attachment_error_key,
  download_attachment_by_id,
  fetch_attachment_for_download,
} from "@/utils/attachment_download";
import {
  AttachmentIntegrityError,
  AttachmentKeyUnavailableError,
} from "@/services/crypto/attachment_crypto";

const accept = async () => true;

describe("attachment download errors", () => {
  const file = {
    id: "att-1",
    mail_item_id: "item-1",
    seq_num: 0,
    encrypted_data: "bytes",
  };

  it.each([{ id: "other" }, { mail_item_id: "other" }, { seq_num: 1 }])(
    "rejects a response for a different file %o",
    async (different) => {
      get_attachment.mockResolvedValueOnce({ data: { ...file, ...different } });

      await expect(
        fetch_attachment_for_download("att-1", "item-1", 0),
      ).rejects.toBeInstanceOf(AttachmentIntegrityError);
    },
  );

  it("allows retry when the file bytes are still unavailable", async () => {
    get_attachment.mockResolvedValueOnce({
      data: { ...file, encrypted_data: "" },
    });

    await expect(
      download_attachment_by_id("att-1", "item-1", undefined, accept),
    ).rejects.toBeInstanceOf(AttachmentTemporarilyUnavailableError);
  });

  it("reports a busy server as temporary instead of a missing key", async () => {
    get_attachment.mockResolvedValueOnce({ status: 503 });

    const failure = await download_attachment_by_id("att-1", "item-1", undefined, accept).catch(
      (error: unknown) => error,
    );

    expect(failure).toBeInstanceOf(AttachmentTemporarilyUnavailableError);
    expect(attachment_error_key(failure)).toBe(
      "common.attachment_temporarily_unavailable",
    );
  });

  it("keeps the existing messages for other failures", () => {
    expect(attachment_error_key(new AttachmentKeyUnavailableError())).toBe(
      "common.attachment_locked",
    );
    expect(attachment_error_key(new AttachmentIntegrityError())).toBe(
      "common.attachment_content_mismatch",
    );
    expect(attachment_error_key(new Error("network"))).toBe(
      "common.download_failed",
    );
  });
});
