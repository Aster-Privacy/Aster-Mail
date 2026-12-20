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
import { describe, it, expect, vi, beforeEach } from "vitest";

const { keyring_fallback } = vi.hoisted(() => ({
  keyring_fallback: vi.fn(async () => new ArrayBuffer(4)),
}));

vi.mock("./memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_passphrase_bytes: vi.fn(() => null),
  get_vault_from_memory: vi.fn(() => null),
  get_vault_owner_id: () => null,
}));

vi.mock("./legacy_keks", () => ({
  decrypt_aes_gcm_with_fallback: keyring_fallback,
}));

import { decrypt_attachment_data } from "./attachment_crypto";
import { array_to_base64 } from "./envelope";
import {
  clear_attachment_keys,
  is_attachment_row_listed,
  register_sealed_attachment_manifest,
} from "./inbound_attachment_keys";

import {
  build_subject_bundle,
  extract_subject_bundle,
} from "@/utils/email_crypto";

const BYTES = new Uint8Array([1, 2, 3, 4]);
const ZERO_NONCE = array_to_base64(new Uint8Array(12));

function item_id_at(at: number): string {
  const hex = at.toString(16).padStart(12, "0");

  return `${hex.slice(0, 8)}-${hex.slice(8)}-7000-8000-000000000001`;
}

beforeEach(() => {
  clear_attachment_keys();
  keyring_fallback.mockClear();
});

describe("attachments stored without encryption", () => {
  it.each([8, 11])("refuses unauthenticated data regardless of date (%i)", async (month) => {
    await expect(
      decrypt_attachment_data(
        array_to_base64(BYTES),
        ZERO_NONCE,
        "",
        item_id_at(Date.UTC(2026, month, 1)),
        0,
      ),
    ).rejects.toThrow();
  });
});

describe("attachment data bound to its position", () => {
  async function sealed_for(seq: number) {
    const raw = crypto.getRandomValues(new Uint8Array(32));
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, [
      "encrypt",
    ]);
    const nonce = crypto.getRandomValues(new Uint8Array(12));
    const data = await crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv: nonce,
        additionalData: new TextEncoder().encode(
          `aster-attachment-v2|att=${seq}|part=data`,
        ),
      },
      key,
      BYTES,
    );

    return {
      data: array_to_base64(new Uint8Array(data)),
      nonce: array_to_base64(nonce),
      key: array_to_base64(raw),
    };
  }

  it("does not open at another position or with other account keys", async () => {
    const row = await sealed_for(1);

    await expect(
      decrypt_attachment_data(row.data, row.nonce, row.key, "item", 0),
    ).rejects.toThrow();
    expect(keyring_fallback).not.toHaveBeenCalled();
  });
});

describe("a sealed message that declares no attachments", () => {
  it("carries the declaration and hides every stored row", () => {
    const bundle = extract_subject_bundle(build_subject_bundle("s", "b", []));

    expect(bundle.attachment_manifest).toEqual([]);

    register_sealed_attachment_manifest("item", bundle.attachment_manifest);

    expect(is_attachment_row_listed("item", 0)).toBe(false);
  });

  it("keeps rows for senders that do not declare it", () => {
    const older = extract_subject_bundle(
      '\u0001ASTER_BUNDLE_V2\u0001{"s":"s","b":"b","attachment_manifest":[]}',
    );

    expect(older.attachment_manifest).toBeUndefined();

    register_sealed_attachment_manifest("item", older.attachment_manifest);

    expect(is_attachment_row_listed("item", 0)).toBe(true);
  });
});
