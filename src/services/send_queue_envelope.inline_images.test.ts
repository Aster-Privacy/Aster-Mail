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
import type { MailItemMetadata } from "@/types/email";

import { beforeEach, describe, expect, it, vi } from "vitest";

const captured: MailItemMetadata[] = [];

vi.mock("./crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<typeof import("./crypto/memory_key_store")>()),
  get_vault_from_memory: () => ({ identity_key: "identity" }),
  get_passphrase_bytes: () => new Uint8Array([1, 2, 3]),
  get_passphrase_from_memory: () => "passphrase",
}));

vi.mock("./crypto/sent_copy_seal", () => ({
  with_own_signature: async (envelope: object) => envelope,
  seal_sent_envelope_when_enabled: async () => ({
    encrypted_envelope: "sealed",
    envelope_nonce: "nonce",
  }),
}));

vi.mock("./crypto/mail_metadata", () => ({
  encrypt_mail_metadata: async (metadata: MailItemMetadata) => {
    captured.push(metadata);

    return { encrypted_metadata: "meta", metadata_nonce: "meta_nonce" };
  },
}));

import { create_sent_envelope } from "./send_queue_envelope";
import type { QueuedEmailInternal } from "./send_queue_types";

const PNG =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

function email(body: string): QueuedEmailInternal {
  return {
    id: "q1",
    to: ["friend@example.test"],
    subject: "Photos",
    body,
    attachments: [],
  } as unknown as QueuedEmailInternal;
}

describe("sent metadata counts inline images", () => {
  beforeEach(() => {
    captured.length = 0;
  });

  it("marks a reply with an inline image as having an attachment", async () => {
    await create_sent_envelope(
      email(`<p>Here</p><img src="${PNG}"><blockquote>earlier</blockquote>`),
      "me@example.test",
    );

    expect(captured[0]?.has_attachments).toBe(true);
    expect(captured[0]?.attachment_count).toBe(1);
  });

  it("leaves text-only mail without an attachment", async () => {
    await create_sent_envelope(email("<p>Just text</p>"), "me@example.test");

    expect(captured[0]?.has_attachments).toBe(false);
    expect(captured[0]?.attachment_count).toBe(0);
  });
});
