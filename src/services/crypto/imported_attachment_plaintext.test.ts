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
import { describe, it, expect, vi } from "vitest";

vi.mock("./memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_passphrase_bytes: vi.fn(() => new Uint8Array(32).fill(9)),
  get_vault_from_memory: vi.fn(() => null),
}));

vi.mock("./key_manager", () => ({
  encrypt_message_multi: vi.fn(async () => {
    throw new Error("encrypt_message_multi must not run here");
  }),
  decrypt_message_with_any_key: vi.fn(async () => {
    throw new Error("decrypt_message_with_any_key must not run here");
  }),
}));

vi.mock("@/services/crypto/inbound_attachment_keys", () => ({
  has_envelope_attachment_keys: () => false,
  attachment_keys_version: () => 0,
  get_attachment_key: vi.fn(() => ""),
  get_attachment_entry: vi.fn(() => null),
}));

import {
  decrypt_attachment_meta,
  decrypt_attachment_data,
} from "./attachment_crypto";
import { array_to_base64 } from "./envelope";

const PDF_BYTES = new Uint8Array([
  0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3, 0xcf,
  0xd3, 0x0a, 0x31, 0x20, 0x30, 0x20, 0x6f, 0x62, 0x6a, 0x0a,
]);

function imported_row(bytes: Uint8Array) {
  const zero_nonce = array_to_base64(new Uint8Array(12));

  return {
    encrypted_data: array_to_base64(bytes),
    data_nonce: zero_nonce,
    meta_nonce: zero_nonce,
    encrypted_meta: array_to_base64(
      new TextEncoder().encode(
        JSON.stringify({
          filename: "invoice.pdf",
          content_type: "application/pdf",
          session_key: "",
        }),
      ),
    ),
  };
}

describe("imported mail attachments stored without encryption", () => {
  it("does not trust plain imported metadata", async () => {
    const row = imported_row(PDF_BYTES);

    await expect(
      decrypt_attachment_meta(row.encrypted_meta, row.meta_nonce),
    ).rejects.toThrow(/metadata unavailable/);
  });

  it.each([0, 1, PDF_BYTES.byteLength, 200_000, 4_188_019])(
    "refuses unauthenticated imported data of length %i",
    async (length) => {
      const row = imported_row(length === PDF_BYTES.byteLength ? PDF_BYTES : new Uint8Array(length));

      await expect(
        decrypt_attachment_data(row.encrypted_data, row.data_nonce, "", "mail-1", 0),
      ).rejects.toThrow(/refusing to return ciphertext/);
    },
  );

  it("still refuses to return ciphertext when the nonce is a real random nonce", async () => {
    const nonce = array_to_base64(crypto.getRandomValues(new Uint8Array(12)));

    await expect(
      decrypt_attachment_data(
        array_to_base64(crypto.getRandomValues(new Uint8Array(64))),
        nonce,
        "",
        "0f3d4b2a-0000-4000-8000-000000000004",
        0,
      ),
    ).rejects.toThrow(/refusing to return ciphertext/);
  });

  it("still refuses when only some nonce bytes are zero", async () => {
    const nonce_bytes = new Uint8Array(12);

    nonce_bytes[11] = 1;

    await expect(
      decrypt_attachment_data(
        array_to_base64(crypto.getRandomValues(new Uint8Array(64))),
        array_to_base64(nonce_bytes),
        "",
        "0f3d4b2a-0000-4000-8000-000000000005",
        0,
      ),
    ).rejects.toThrow(/refusing to return ciphertext/);
  });

  it("still refuses when the nonce is absent or the wrong length", async () => {
    for (const nonce of ["", array_to_base64(new Uint8Array(16))]) {
      await expect(
        decrypt_attachment_data(
          array_to_base64(crypto.getRandomValues(new Uint8Array(64))),
          nonce,
          "",
          "0f3d4b2a-0000-4000-8000-000000000006",
          0,
        ),
      ).rejects.toThrow(/refusing to return ciphertext/);
    }
  });
});
