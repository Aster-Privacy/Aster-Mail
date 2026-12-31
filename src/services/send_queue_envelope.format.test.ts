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

const DATA_KEK = btoa(String.fromCharCode(...new Uint8Array(32).fill(7)));

vi.mock("./crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<typeof import("./crypto/memory_key_store")>()),
  get_vault_from_memory: () => ({
    identity_key: "identity",
    data_kek: DATA_KEK,
  }),
  get_passphrase_bytes: () => new Uint8Array([1, 2, 3]),
  get_passphrase_from_memory: () => "passphrase",
}));

const sealed_envelopes = vi.hoisted(() => [] as object[]);

vi.mock("./crypto/sent_copy_seal", () => ({
  seal_sent_envelope_when_enabled: async (envelope: object) => {
    sealed_envelopes.push(envelope);

    return null;
  },
}));

vi.mock("./crypto/mail_metadata", () => ({
  encrypt_mail_metadata: async () => ({
    encrypted_metadata: "meta",
    metadata_nonce: "meta_nonce",
  }),
}));

import { ENVELOPE_V2_NONCE } from "./crypto/envelope_v2";
import {
  mark_level2_admitted,
  mark_level2_refused,
  reset_level2_state,
} from "./crypto/vault_level2";
import { create_sent_envelope } from "./send_queue_envelope";
import type { QueuedEmailInternal } from "./send_queue_types";

const email = {
  id: "q1",
  to: ["friend@example.test"],
  subject: "Hello",
  body: "<p>Hello</p>",
  attachments: [],
} as unknown as QueuedEmailInternal;

describe("stored format of sent mail", () => {
  beforeEach(() => {
    reset_level2_state();
  });

  it("uses the older format while admission is unknown", async () => {
    const sent = await create_sent_envelope(email, "me@example.test");

    expect(sent.envelope_nonce).toBe(btoa("\x01"));
    expect(sent.envelope_nonce).not.toBe(ENVELOPE_V2_NONCE);
  });

  it("uses the older format when the account is not admitted", async () => {
    mark_level2_refused();

    const sent = await create_sent_envelope(email, "me@example.test");

    expect(sent.envelope_nonce).toBe(btoa("\x01"));
    expect(sent.envelope_nonce).not.toBe(ENVELOPE_V2_NONCE);
  });

  it("uses the storage key once the account is admitted", async () => {
    mark_level2_admitted();

    const sent = await create_sent_envelope(email, "me@example.test");

    expect(sent.envelope_nonce).toBe(ENVELOPE_V2_NONCE);
  });

  it("stores the file list it is given", async () => {
    const manifest = [
      {
        seq: 0,
        key: "key_one",
        size: 4,
        sha256: "a".repeat(64),
        filename: "notes.txt",
        content_type: "text/plain",
        is_inline: false,
      },
    ];

    await create_sent_envelope(email, "me@example.test", undefined, manifest);

    expect(sealed_envelopes.at(-1)).toMatchObject({
      attachment_manifest: manifest,
    });
  });
});
