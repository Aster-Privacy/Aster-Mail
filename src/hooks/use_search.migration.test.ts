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
import type { DecryptedEnvelope } from "@/types/email";

import { describe, it, expect, vi, beforeEach } from "vitest";

const reencrypt_mail_item_envelope = vi.fn(async () => ({
  data: { success: true },
}));
const encrypt_envelope_with_identity_key = vi.fn(async (envelope: object) => ({
  encrypted: JSON.stringify(envelope),
  nonce: "bm9uY2U=",
}));
const get_vault_from_memory = vi.fn(() => ({ identity_key: "identity" }));

vi.mock("@/services/crypto/legacy_keks", () => ({
  decrypt_aes_gcm_with_fallback: vi.fn(),
}));
vi.mock("@/services/api/mail", () => ({
  list_encrypted_mail_items: vi.fn(),
  reencrypt_mail_item_envelope: (...args: unknown[]) =>
    reencrypt_mail_item_envelope(...(args as [])),
}));
vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: vi.fn(),
}));
vi.mock("@/services/crypto/envelope", () => ({
  decrypt_envelope_with_bytes: vi.fn(),
  encrypt_envelope_with_identity_key: (...args: unknown[]) =>
    encrypt_envelope_with_identity_key(...(args as [object])),
  base64_to_array: vi.fn(),
  normalize_envelope_from: vi.fn(),
}));
vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_passphrase_bytes: vi.fn(),
  get_passphrase_from_memory: vi.fn(),
  get_vault_from_memory: () => get_vault_from_memory(),
}));
vi.mock("@/workers/pgp_decrypt_pool", () => ({
  decrypt_pgp_message_parallel: vi.fn(),
}));

import {
  schedule_legacy_envelope_migration,
  reset_legacy_migration_state,
} from "@/hooks/use_search";

function make_envelope(
  overrides: Partial<DecryptedEnvelope> = {},
): DecryptedEnvelope {
  return {
    subject: "Subject",
    body_text: "the real body text",
    body_html: "<p>the real body</p>",
    from: { name: "Alice", email: "alice@example.com" },
    to: [],
    cc: [],
    bcc: [],
    sent_at: "2026-01-01T00:00:00Z",
    ...overrides,
  } as DecryptedEnvelope;
}

const flush = () => new Promise((r) => setTimeout(r, 0));

describe("schedule_legacy_envelope_migration", () => {
  beforeEach(() => {
    reencrypt_mail_item_envelope.mockClear();
    encrypt_envelope_with_identity_key.mockClear();
    get_vault_from_memory.mockClear();
    get_vault_from_memory.mockReturnValue({ identity_key: "identity" });
    reset_legacy_migration_state();
  });

  it("re-encrypts the body captured at schedule time even if the caller later strips it", async () => {
    const envelope = make_envelope();

    schedule_legacy_envelope_migration("mut-1", "received", envelope);

    envelope.body_text = "";
    envelope.body_html = "";
    (envelope as { html_body?: string }).html_body = "";

    await flush();

    expect(reencrypt_mail_item_envelope).toHaveBeenCalledTimes(1);
    const sent = encrypt_envelope_with_identity_key.mock
      .calls[0][0] as unknown as DecryptedEnvelope;

    expect(sent.body_text).toBe("the real body text");
    expect(sent.body_html).toBe("<p>the real body</p>");
  });

  it("never re-encrypts an envelope that has no body", async () => {
    schedule_legacy_envelope_migration(
      "empty-1",
      "received",
      make_envelope({
        body_text: "",
        body_html: "",
      }),
    );

    await flush();

    expect(reencrypt_mail_item_envelope).not.toHaveBeenCalled();
  });

  it("only ever migrates a given item once", async () => {
    const env = make_envelope();

    schedule_legacy_envelope_migration("once-1", "received", env);
    schedule_legacy_envelope_migration("once-1", "received", env);

    await flush();

    expect(reencrypt_mail_item_envelope).toHaveBeenCalledTimes(1);
  });

  it("leaves a queued item alone once another vault is open", async () => {
    let finish = () => {};

    reencrypt_mail_item_envelope.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = () => resolve({ data: { success: true } });
        }),
    );

    schedule_legacy_envelope_migration("held-1", "received", make_envelope());
    schedule_legacy_envelope_migration("held-2", "received", make_envelope());
    await flush();
    expect(reencrypt_mail_item_envelope).toHaveBeenCalledTimes(1);

    get_vault_from_memory.mockReturnValue({ identity_key: "another" });
    finish();
    await flush();

    expect(encrypt_envelope_with_identity_key).toHaveBeenCalledTimes(1);
    expect(reencrypt_mail_item_envelope).toHaveBeenCalledTimes(1);
  });

  it("sends nothing when another vault opens while the item is sealed", async () => {
    encrypt_envelope_with_identity_key.mockImplementationOnce(
      async (envelope: object) => {
        get_vault_from_memory.mockReturnValue({ identity_key: "another" });

        return { encrypted: JSON.stringify(envelope), nonce: "bm9uY2U=" };
      },
    );

    schedule_legacy_envelope_migration("sealed-1", "received", make_envelope());
    await flush();

    expect(encrypt_envelope_with_identity_key).toHaveBeenCalledTimes(1);
    expect(reencrypt_mail_item_envelope).not.toHaveBeenCalled();
  });

  it("ignores non-received items", async () => {
    schedule_legacy_envelope_migration("sent-1", "sent", make_envelope());

    await flush();

    expect(reencrypt_mail_item_envelope).not.toHaveBeenCalled();
  });

  it("stops for the session when the very first migration is refused", async () => {
    reencrypt_mail_item_envelope.mockResolvedValueOnce(
      {} as { data: { success: boolean } },
    );

    schedule_legacy_envelope_migration("gate-1", "received", make_envelope());
    await flush();

    schedule_legacy_envelope_migration("gate-2", "received", make_envelope());
    await flush();

    expect(reencrypt_mail_item_envelope).toHaveBeenCalledTimes(1);
  });

  it("keeps migrating the rest after a single item is refused", async () => {
    schedule_legacy_envelope_migration("ok-1", "received", make_envelope());
    await flush();

    reencrypt_mail_item_envelope.mockResolvedValueOnce(
      {} as { data: { success: boolean } },
    );

    schedule_legacy_envelope_migration("gone-1", "received", make_envelope());
    await flush();

    schedule_legacy_envelope_migration("ok-2", "received", make_envelope());
    await flush();

    expect(reencrypt_mail_item_envelope).toHaveBeenCalledTimes(3);
  });

  it("keeps migrating after an answer arrives for a vault that is no longer open", async () => {
    let finish = () => {};

    reencrypt_mail_item_envelope.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = () =>
            resolve({ error: "gone", status: 410 } as unknown as {
              data: { success: boolean };
            });
        }),
    );

    schedule_legacy_envelope_migration("late-1", "received", make_envelope());
    await flush();

    get_vault_from_memory.mockReturnValue({ identity_key: "another" });
    finish();
    await flush();

    schedule_legacy_envelope_migration("late-2", "received", make_envelope());
    await flush();

    expect(reencrypt_mail_item_envelope).toHaveBeenCalledTimes(2);
  });

  it("keeps migrating after a request fails for a vault that is no longer open", async () => {
    let fail = () => {};

    reencrypt_mail_item_envelope.mockImplementationOnce(
      () =>
        new Promise((_resolve, reject) => {
          fail = () => reject(new Error("offline"));
        }),
    );

    schedule_legacy_envelope_migration("drop-1", "received", make_envelope());
    await flush();

    get_vault_from_memory.mockReturnValue({ identity_key: "another" });
    fail();
    await flush();

    schedule_legacy_envelope_migration("drop-2", "received", make_envelope());
    await flush();

    expect(reencrypt_mail_item_envelope).toHaveBeenCalledTimes(2);
  });

  it("retires the migration for good once the server reports the endpoint is gone", async () => {
    reencrypt_mail_item_envelope.mockResolvedValueOnce({
      error: "gone",
      status: 410,
    } as unknown as { data: { success: boolean } });

    schedule_legacy_envelope_migration("retired-1", "received", make_envelope());
    await flush();

    reset_legacy_migration_state();

    schedule_legacy_envelope_migration("retired-2", "received", make_envelope());
    await flush();

    expect(reencrypt_mail_item_envelope).toHaveBeenCalledTimes(1);
  });
});
