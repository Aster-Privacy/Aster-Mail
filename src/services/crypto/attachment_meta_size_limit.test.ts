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
import * as openpgp from "openpgp";
import { describe, it, expect, vi, beforeAll } from "vitest";

import { generate_identity_keypair } from "./key_manager_pgp";

const PASSPHRASE = "correct horse battery staple";

let public_key = "";
let secret_key = "";

vi.mock("./memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_passphrase_from_memory: vi.fn(() => null),
  get_passphrase_bytes: vi.fn(() => new TextEncoder().encode(PASSPHRASE)),
  get_vault_from_memory: vi.fn(() => ({ identity_key: secret_key })),
}));

vi.mock("@/services/crypto/inbound_attachment_keys", () => ({
  has_envelope_attachment_keys: () => false,
  attachment_keys_version: () => 0,
  get_attachment_key: vi.fn(() => ""),
  get_attachment_entry: vi.fn(() => null),
  is_opened_without_attachment_list: () => false,
}));

import { decrypt_attachment_meta } from "./attachment_crypto";

async function compressed_meta(filename: string): Promise<string> {
  const message = await openpgp.createMessage({
    text: JSON.stringify({
      filename,
      content_type: "application/pdf",
      session_key: "c2Vzc2lvbg==",
    }),
  });
  const armored = (await openpgp.encrypt({
    message: (
      message as unknown as { compress: (algorithm: number) => typeof message }
    ).compress(openpgp.enums.compression.zlib),
    encryptionKeys: await openpgp.readKey({ armoredKey: public_key }),
  })) as string;

  return btoa(armored);
}

describe("attachment metadata size limit", () => {
  beforeAll(async () => {
    const pair = await generate_identity_keypair(
      "Self",
      "self@astermail.org",
      PASSPHRASE,
    );

    public_key = pair.public_key;
    secret_key = pair.secret_key;
  }, 30000);

  it("opens compressed metadata of a normal size", async () => {
    const meta = await decrypt_attachment_meta(
      await compressed_meta("report.pdf"),
    );

    expect(meta.filename).toBe("report.pdf");
  }, 30000);

  it("rejects metadata that expands past the limit", async () => {
    const encrypted = await compressed_meta("a".repeat(2 * 1024 * 1024));

    await expect(decrypt_attachment_meta(encrypted)).rejects.toThrow(
      "attachment metadata unavailable",
    );
  }, 30000);
});
