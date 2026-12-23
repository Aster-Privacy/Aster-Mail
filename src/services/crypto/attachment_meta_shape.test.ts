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
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

import { generate_identity_keypair } from "./key_manager_pgp";

const PASSPHRASE = "correct horse battery staple";

let recipient_public_key = "";
let recipient_secret_key = "";

vi.mock("./memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_account_epoch: () => 0,
  get_passphrase_from_memory: vi.fn(() => null),
  get_passphrase_bytes: vi.fn(() => new TextEncoder().encode(PASSPHRASE)),
  get_vault_from_memory: vi.fn(() => ({ identity_key: recipient_secret_key })),
}));

vi.mock("@/services/crypto/inbound_attachment_keys", () => ({
  has_envelope_attachment_keys: () => false,
  attachment_keys_version: () => 0,
  get_attachment_key: vi.fn(() => ""),
  get_attachment_entry: vi.fn(() => null),
  is_opened_without_attachment_list: () => false,
}));

import { resolve_attachment_meta } from "./attachment_crypto";

async function seal(details: unknown): Promise<string> {
  const armored = await openpgp.encrypt({
    message: await openpgp.createMessage({ text: JSON.stringify(details) }),
    encryptionKeys: await openpgp.readKey({ armoredKey: recipient_public_key }),
  });

  return btoa(armored as string);
}

describe("attachment details written by the sender", () => {
  beforeAll(async () => {
    const pair = await generate_identity_keypair(
      "Self",
      "self@astermail.org",
      PASSPHRASE,
    );

    recipient_public_key = pair.public_key;
    recipient_secret_key = pair.secret_key;
  }, 30000);

  beforeEach(() => vi.clearAllMocks());

  it("keeps well-formed details as written", async () => {
    const details = {
      filename: "report.pdf",
      content_type: "application/pdf",
      session_key: "a2V5",
      content_id: "part-1",
      is_inline: true,
      size_bytes: 42,
    };

    expect(
      await resolve_attachment_meta({ encrypted_meta: await seal(details) }),
    ).toEqual({ ...details, data_version: 1, is_placeholder: false });
  });

  it.each([{ name: "x" }, ["x"], 7, true, null])(
    "treats a file name of %j as missing",
    async (filename) => {
      const meta = await resolve_attachment_meta({
        encrypted_meta: await seal({
          filename,
          content_type: "",
          session_key: "a2V5",
        }),
      });

      expect(meta.filename).toBeNull();
      expect(meta.is_placeholder).toBe(true);
      expect(meta.session_key).toBe("a2V5");
    },
  );

  it("drops every other field that has the wrong type", async () => {
    const meta = await resolve_attachment_meta({
      encrypted_meta: await seal({
        filename: "report.bin",
        content_type: { type: "image/png" },
        session_key: 5,
        content_id: { id: "part-1" },
        is_inline: "yes",
        size_bytes: -1,
      }),
      size_bytes: 10,
    });

    expect(meta).toMatchObject({
      filename: "report.bin",
      session_key: "",
      size_bytes: 10,
    });
    expect(typeof meta.content_type).toBe("string");
    expect(meta.content_id).toBeUndefined();
    expect(meta.is_inline).toBeUndefined();
  });
});
