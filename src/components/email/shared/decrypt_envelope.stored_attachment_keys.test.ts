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
import type { EncryptedVault } from "@/services/crypto/key_manager_core";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/api/account_key", () => ({
  peek_account_key_capabilities: () => ({ bound_envelope_writes: false }),
}));

vi.mock("@/services/crypto/vault_level2", () => ({
  is_level2_admitted: () => true,
}));

import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import { array_to_base64 } from "@/services/crypto/base64";
import { encrypt_envelope_v2 } from "@/services/crypto/envelope_v2";
import { encrypt_envelope_with_bytes } from "@/services/crypto/envelope";
import {
  AttachmentKeyUnavailableError,
  decrypt_attachment_meta,
} from "@/services/crypto/attachment_crypto";
import {
  clear_attachment_keys,
  get_attachment_key,
} from "@/services/crypto/inbound_attachment_keys";
import {
  MASTER_KEY_VAULT_FORMAT,
  clear_vault_from_memory,
  store_vault_in_memory,
} from "@/services/crypto/memory_key_store";

const VAULT_PHRASE = "attachment-phrase-for-tests";
const OWNER = "21111111-2222-4333-8444-555555555555";
const LONG_TEST = { timeout: 120000 };
const ATTACHMENT_KEY = array_to_base64(new Uint8Array(32).fill(7));
const UNREADABLE_META = array_to_base64(new Uint8Array(48).fill(9));

function received_envelope(): Record<string, unknown> {
  return {
    subject: "Quarterly report",
    body_text: "See the attached file.",
    from: { name: "", email: "sender@example.com" },
    to: [{ name: "", email: "owner@astermail.org" }],
    cc: [],
    bcc: [],
    sent_at: "2026-12-01T10:00:00.000Z",
    attachment_keys: [
      {
        seq: 1,
        key: ATTACHMENT_KEY,
        filename: "report.pdf",
        content_type: "application/pdf",
      },
    ],
  };
}

async function unlock(): Promise<Uint8Array> {
  const key = crypto.getRandomValues(new Uint8Array(32));
  const vault = {
    identity_key: "test-identity-key",
    signed_prekey: "test-signed-prekey",
    signed_prekey_private: "test-signed-prekey-private",
    recovery_codes: [],
    data_kek: array_to_base64(key),
    data_kek_random: true,
    vault_format: MASTER_KEY_VAULT_FORMAT,
  } as EncryptedVault;

  await store_vault_in_memory(vault, VAULT_PHRASE, OWNER);

  return key;
}

beforeEach(() => {
  clear_attachment_keys();
});

afterEach(() => {
  clear_vault_from_memory();
  clear_attachment_keys();
});

describe("attachment keys from envelopes kept in storage formats", () => {
  it("registers keys from a stored envelope opened in a thread", LONG_TEST, async () => {
    const key = await unlock();
    const sealed = await encrypt_envelope_v2(received_envelope(), key, {
      owner_id: OWNER,
      item_id: "item-stored",
    });

    const opened = await decrypt_mail_envelope<Record<string, unknown>>(
      sealed.encrypted,
      sealed.nonce,
      "item-stored",
    );

    expect(opened?.subject).toBe("Quarterly report");
    expect(get_attachment_key("item-stored", 1)).toBe(ATTACHMENT_KEY);

    const meta = await decrypt_attachment_meta(
      UNREADABLE_META,
      undefined,
      "item-stored",
      1,
    );

    expect(meta.filename).toBe("report.pdf");
    expect(meta.content_type).toBe("application/pdf");
    expect(meta.session_key).toBe(ATTACHMENT_KEY);
  });

  it("registers keys from a passphrase sealed envelope", LONG_TEST, async () => {
    await unlock();
    const sealed = await encrypt_envelope_with_bytes(
      received_envelope(),
      new TextEncoder().encode(VAULT_PHRASE),
    );

    const opened = await decrypt_mail_envelope<Record<string, unknown>>(
      sealed.encrypted,
      array_to_base64(new Uint8Array([1])),
      "item-legacy",
    );

    expect(opened?.subject).toBe("Quarterly report");
    expect(get_attachment_key("item-legacy", 1)).toBe(ATTACHMENT_KEY);
  });

  it("still refuses an attachment whose envelope was never opened", LONG_TEST, async () => {
    await unlock();

    await expect(
      decrypt_attachment_meta(UNREADABLE_META, undefined, "item-unopened", 1),
    ).rejects.toBeInstanceOf(AttachmentKeyUnavailableError);
  });
});
