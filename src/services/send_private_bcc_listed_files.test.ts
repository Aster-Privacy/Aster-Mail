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

const PASSPHRASE = "correct horse battery staple";

const h = vi.hoisted(() => ({
  public_keys: {} as Record<string, string>,
  secret_keys: {} as Record<string, string>,
  unproven: new Set<string>(),
  split_copies: true,
  reader: "",
}));

vi.mock("@/services/account_manager", async (original) => ({
  ...(await original<object>()),
  get_current_account_id: vi.fn(async () => "acct-1"),
  get_current_account: vi.fn(async () => ({
    user: { id: "user-1", email: "me@astermail.org", username: "me" },
  })),
}));

vi.mock("@/services/crypto/memory_key_store", async (original) => ({
  ...(await original<object>()),
  get_passphrase_from_memory: () => PASSPHRASE,
  get_passphrase_bytes: () => new TextEncoder().encode(PASSPHRASE),
  get_vault_from_memory: () => ({ identity_key: h.secret_keys[h.reader] }),
}));

vi.mock("@/services/api/account_key", async (original) => ({
  ...(await original<object>()),
  get_account_key_capabilities: async () => ({
    split_attachment_copies: h.split_copies,
  }),
}));

vi.mock("@/utils/email_crypto", async (original) => ({
  ...(await original<object>()),
  derive_own_public_key: async () => h.public_keys["me@astermail.org"],
}));

vi.mock("./send_queue_recipients", () => ({
  fetch_internal_public_keys: async (addresses: string[]) =>
    addresses.map((address) => h.public_keys[address]),
}));

vi.mock("./account_key_standing", () => ({
  is_account_key_unproven: async (address: string) => h.unproven.has(address),
  is_account_key_awaiting_proof: async () => false,
}));

vi.mock("./listed_file_support", () => ({
  has_session: async () => false,
  sent_body_lists_files: async () => true,
}));

import { encrypt_attachments_with_private_bcc } from "./send_private_bcc";
import {
  decrypt_attachment_data,
  plan_sealed_attachments,
} from "./crypto/attachment_crypto";
import { decrypt_message } from "./crypto/key_manager";
import { generate_identity_keypair } from "./crypto/key_manager_pgp";

import type { Attachment } from "@/components/compose/compose_shared";

const ME = "me@astermail.org";
const KNOWN = "known@astermail.org";
const HELD = "Held@astermail.org";
const HIDDEN = "hidden@astermail.org";
const HIDDEN_HELD = "hidden_held@astermail.org";
const OUTSIDE = "someone@example.com";
const EMPTY = {
  data_version: 2,
  filename: "",
  content_type: "",
  session_key: "",
};
const files = [
  {
    id: "one",
    name: "plan.pdf",
    mime_type: "application/pdf",
    size_bytes: 3,
    data: new Uint8Array([1, 2, 3]).buffer,
  },
] as unknown as Attachment[];

async function read_copy(copy: string | undefined, reader: string) {
  return JSON.parse(
    await decrypt_message(atob(copy ?? ""), h.secret_keys[reader], PASSPHRASE),
  );
}

async function seal(to: string[], bcc: string[]) {
  const plan = await plan_sealed_attachments(files);
  const key = plan.manifest[0].key;
  const [file] = await encrypt_attachments_with_private_bcc(
    files,
    { to, cc: [], bcc },
    true,
    false,
    plan.session_keys,
    ME,
  );

  return { file, key };
}

describe("files sent to several people", () => {
  beforeAll(async () => {
    for (const address of [ME, KNOWN, HELD, HIDDEN, HIDDEN_HELD]) {
      const pair = await generate_identity_keypair("", address, PASSPHRASE);

      h.public_keys[address] = pair.public_key;
      h.secret_keys[address] = pair.secret_key;
    }
  });

  beforeEach(() => {
    h.unproven = new Set([HELD, HIDDEN_HELD]);
    h.split_copies = true;
  });

  it("give each person the copy that fits them", async () => {
    const { file, key } = await seal(
      [KNOWN, HELD, ME, OUTSIDE],
      [HIDDEN, HIDDEN_HELD],
    );
    const copies = file.recipient_metas!;

    for (const reader of [KNOWN, ME]) {
      expect(await read_copy(copies[KNOWN], reader)).toMatchObject({
        filename: "plan.pdf",
        session_key: key,
      });
    }
    expect(await read_copy(copies[HIDDEN], HIDDEN)).toMatchObject({
      session_key: key,
    });
    expect(await read_copy(copies[HELD], HELD)).toEqual(EMPTY);
    expect(await read_copy(copies[HIDDEN_HELD], HIDDEN_HELD)).toEqual(EMPTY);

    for (const address of [KNOWN, HIDDEN]) {
      await expect(read_copy(copies[address], HELD)).rejects.toThrow();
    }

    const outside = JSON.parse(atob(file.recipient_encrypted_meta ?? ""));

    expect(outside.filename).toBe("plan.pdf");
    expect(outside.session_key).not.toBe(key);
    expect(
      Array.from(
        new Uint8Array(
          await decrypt_attachment_data(
            file.encrypted_data,
            file.data_nonce,
            outside.session_key,
            undefined,
            0,
            2,
          ),
        ),
      ),
    ).toEqual([1, 2, 3]);
  });

  it("keep every other field free of the key", async () => {
    const { file, key } = await seal([HELD], []);

    expect(Object.keys(file.recipient_metas!)).toEqual([HELD]);
    expect(await read_copy(file.recipient_metas![HELD], HELD)).toEqual(EMPTY);
    await expect(
      read_copy(file.recipient_encrypted_meta, HELD),
    ).rejects.toThrow();
    expect(await read_copy(file.recipient_encrypted_meta, ME)).toMatchObject({
      session_key: key,
    });
    for (const value of Object.values(file)) {
      if (typeof value !== "string") continue;
      expect(value).not.toContain(key);
      expect(atob(value)).not.toContain(key);
      expect(atob(value)).not.toContain("plan.pdf");
    }
  });

  it("are sealed as before when every key is known", async () => {
    h.unproven = new Set();

    const { file, key } = await seal([KNOWN, HELD], []);

    expect(file).not.toHaveProperty("recipient_metas");
    for (const reader of [KNOWN, HELD]) {
      expect(
        await read_copy(file.recipient_encrypted_meta, reader),
      ).toMatchObject({ filename: "plan.pdf", session_key: key });
    }
  });
});
