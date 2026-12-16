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
import type { EncryptedVault } from "@/services/crypto/key_manager";
import type { DecryptedEnvelope } from "@/types/email";
import type { MailItem } from "@/services/api/mail";

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const IDENTITY = "identity-key-for-tests";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  plaintext: null as string | null,
  calls: [] as Array<{ allow_legacy_keys?: boolean } | undefined>,
}));

vi.mock("@/services/crypto/memory_key_store", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => "correct horse battery staple",
  get_passphrase_bytes: () => new Uint8Array(32).fill(1),
  wait_for_keys_ready: vi.fn(async () => {}),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({ code: "NOT_FOUND" })),
    put: vi.fn(async () => ({ data: {} })),
    post: vi.fn(async () => ({ data: {} })),
    delete: vi.fn(async () => ({})),
  },
}));

vi.mock("@/services/account_manager", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  get_current_account: vi.fn(async () => ({
    user: { id: "6f1c2a4e-9b3d-4c8e-a1f2-3d4e5f6a7b8c" },
  })),
}));

vi.mock("@/services/format_retirement", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  record_format_floor: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/vault_key_recovery", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  recover_identity_texts_from_history: vi.fn(async () => []),
}));

vi.mock("@/services/crypto/legacy_ios_envelope", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  decrypt_legacy_ios_mail_envelope: vi.fn(
    async (
      _ciphertext: Uint8Array,
      _nonce: Uint8Array,
      options?: { allow_legacy_keys?: boolean },
    ) => {
      h.calls.push(options);
      if (h.plaintext === null || options?.allow_legacy_keys === false) {
        return null;
      }

      return new TextEncoder().encode(h.plaintext).buffer;
    },
  ),
}));

import { decrypt_mail_envelope } from "@/components/email/shared/decrypt_envelope";
import {
  reset_kept_item_floors,
  settle_inbound_floor,
} from "@/components/email/shared/inbound_envelope_floor";
import { clear_envelope_cache } from "@/hooks/email_list_helpers/decrypt";
import {
  build_single_thread_message,
  process_envelope_body,
  raw_envelope_body,
} from "@/components/email/shared/build_email_from_envelope";
import {
  carried_sender_identity,
  is_unbound_envelope,
  settle_envelope_binding,
  stronger_sender_identity,
} from "@/components/email/shared/sender_identity_carry";
import { array_to_base64 } from "@/services/crypto/base64";
import { clear_vault_from_memory } from "@/services/crypto/memory_key_store";
import { reset_vault_refresh_state } from "@/services/crypto/vault_refresh";
import { reset_format_retirements } from "@/services/format_retirement/record";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
  record_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";

const FLOOR_AT = Date.UTC(2026, 11, 1);
const DAY = 86_400_000;

function v7_id(at_ms: number, tail: string): string {
  const time = at_ms.toString(16).padStart(12, "0");

  return `${time.slice(0, 8)}-${time.slice(8)}-7abc-8def-${tail}`;
}

const armed_item = v7_id(FLOOR_AT, "00000000000a");
const later_item = v7_id(FLOOR_AT + DAY / 2, "00000000000b");
const earlier_item = v7_id(FLOOR_AT - 10 * DAY, "00000000000c");

const sealed = {
  encrypted: array_to_base64(new Uint8Array(48).fill(0x41)),
  nonce: array_to_base64(new Uint8Array(12).fill(5)),
};

function body_json(extra: Record<string, unknown> = {}): string {
  return JSON.stringify({
    subject: "carried",
    body_text: "Hello",
    from: { email: "sender@example.com", name: "Sender" },
    ...extra,
  });
}

function as_base64(text: string): string {
  return array_to_base64(new TextEncoder().encode(text));
}

function item_for(id: string): MailItem {
  return {
    id,
    item_type: "received",
    created_at: new Date(FLOOR_AT + DAY / 2).toISOString(),
    is_external: true,
    is_read: true,
  } as unknown as MailItem;
}

async function open_sealed(id?: string): Promise<DecryptedEnvelope | null> {
  return decrypt_mail_envelope<DecryptedEnvelope>(
    sealed.encrypted,
    sealed.nonce,
    id,
  );
}

beforeEach(async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(FLOOR_AT + DAY);
  vi.stubEnv("VITE_INBOUND_ITEM_FLOOR_ARMED", "1");
  clear_vault_from_memory();
  reset_vault_refresh_state();
  reset_format_retirements();
  reset_kept_item_floors();
  clear_ratchet_verification_status();
  clear_envelope_cache();
  h.vault = { identity_key: IDENTITY } as unknown as EncryptedVault;
  h.plaintext = body_json({ legacy_unverified: true });
  h.calls = [];
  await settle_inbound_floor(0x08, armed_item);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("carried sender identity", () => {
  it("keeps an unverified status for a server derivable body after eviction", async () => {
    const envelope = await open_sealed(later_item);

    expect(is_unbound_envelope(envelope)).toBe(true);
    clear_ratchet_verification_status();
    expect(get_message_sender_identity(later_item)).toBeNull();

    const processed = await process_envelope_body(
      envelope!,
      undefined,
      later_item,
      undefined,
      item_for(later_item).created_at,
      item_for(later_item),
    );

    expect(processed.sender_identity).toBe("unverified");

    const message = build_single_thread_message(
      item_for(later_item),
      envelope!,
      processed.body_text,
      processed.safe_html,
      null,
      processed.e2e_verified,
      processed.sent_encryption_scope,
      processed.e2e_sender_bound,
      processed.e2e_details_sealed,
      processed.decrypted_content_tag,
      processed.sender_identity,
    );

    expect(message.sender_identity).toBe("unverified");
    expect(raw_envelope_body(envelope!).sender_identity).toBe("unverified");
  });

  it("carries the unverified status for unencrypted mail newer than the floor", async () => {
    const envelope = await decrypt_mail_envelope<DecryptedEnvelope>(
      as_base64(body_json()),
      "",
      later_item,
    );

    expect(is_unbound_envelope(envelope)).toBe(true);
    clear_ratchet_verification_status();

    const processed = await process_envelope_body(
      envelope!,
      undefined,
      later_item,
    );

    expect(processed.sender_identity).toBe("unverified");
  });

  it("drops a marking the sender wrote into the body", async () => {
    const envelope = await decrypt_mail_envelope<DecryptedEnvelope>(
      as_base64(body_json({ sender_identity_unbound: true })),
      "",
      earlier_item,
    );

    expect(envelope).not.toBeNull();
    expect(is_unbound_envelope(envelope)).toBe(false);
    expect(
      (envelope as unknown as Record<string, unknown>).sender_identity_unbound,
    ).toBeUndefined();
  });

  it("carries nothing for an older message", async () => {
    const envelope = await open_sealed(earlier_item);

    expect(is_unbound_envelope(envelope)).toBe(false);

    const processed = await process_envelope_body(
      envelope!,
      undefined,
      earlier_item,
    );

    expect(processed.sender_identity).toBeUndefined();
  });

  it("carries nothing for a body opened with a client key", async () => {
    h.plaintext = body_json({ sender_identity_unbound: true });
    const envelope = await open_sealed(later_item);

    expect(is_unbound_envelope(envelope)).toBe(false);
  });
});

describe("sender identity helpers", () => {
  it("prefers a key mismatch over an unverified status", () => {
    expect(stronger_sender_identity("unverified", "mismatch")).toBe("mismatch");
    expect(stronger_sender_identity(null, "unverified")).toBe("unverified");
    expect(stronger_sender_identity("verified", undefined)).toBeUndefined();
  });

  it("reads the live status and the envelope marking together", () => {
    const envelope = settle_envelope_binding({ subject: "x" }, true);

    expect(carried_sender_identity(envelope, later_item, false)).toBe(
      "unverified",
    );
    expect(carried_sender_identity({}, later_item, true)).toBe("unverified");
    expect(carried_sender_identity({}, later_item, false)).toBeUndefined();

    record_message_sender_identity(later_item, "mismatch");
    expect(carried_sender_identity(envelope, later_item, false)).toBe(
      "mismatch",
    );
  });

  it("clears a marking when the envelope is bound", () => {
    const envelope = settle_envelope_binding(
      { sender_identity_unbound: true },
      false,
    );

    expect(is_unbound_envelope(envelope)).toBe(false);
  });
});
