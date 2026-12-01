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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  post: vi.fn(async (..._args: unknown[]) => ({
    data: {
      stored_count: 1,
      duplicate_count: 0,
      skipped_quota_count: 0,
      quota_exceeded: false,
      success: true,
    },
  })),
}));

vi.mock("./client", () => ({ api_client: { post: h.post } }));

const { store_imported_emails } = await import("./email_import");
const { upload_timeout_ms } = await import("./upload_timeout");

const MB = 1024 * 1024;

function email(envelope_bytes: number, attachment_bytes = 0) {
  return {
    message_id_hash: "m",
    encrypted_envelope: "A".repeat(envelope_bytes),
    envelope_nonce: "n",
    content_hash: "c",
    received_at: "2026-11-03T12:00:00.000Z",
    ...(attachment_bytes > 0
      ? {
          attachments: [
            {
              encrypted_data: "A".repeat(attachment_bytes),
              data_nonce: "n",
              encrypted_meta: "m",
              meta_nonce: "n",
              seq_num: 0,
            },
          ],
        }
      : {}),
  };
}

describe("store_imported_emails", () => {
  beforeEach(() => h.post.mockClear());

  it("gives a large batch enough time to upload", async () => {
    await store_imported_emails("job", [email(6 * MB), email(2 * MB, 8 * MB)]);

    const options = h.post.mock.calls[0][2] as { timeout?: number } | undefined;

    expect(options?.timeout).toBeGreaterThanOrEqual(upload_timeout_ms(16 * MB));
    expect(options?.timeout).toBeGreaterThan(30_000);
  });
});
