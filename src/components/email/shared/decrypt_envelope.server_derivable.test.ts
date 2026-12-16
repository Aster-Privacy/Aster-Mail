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
import {
  clear_envelope_cache,
  decrypt_envelope,
} from "@/hooks/email_list_helpers/decrypt";
import { decrypt_envelope_for_search } from "@/hooks/use_search/envelope";
import { array_to_base64, base64_to_array } from "@/services/crypto/base64";
import { decrypt_envelope_with_identity_key } from "@/services/crypto/envelope";
import { migrate_item_envelope } from "@/services/crypto/mail_legacy_migration";
import { clear_vault_from_memory } from "@/services/crypto/memory_key_store";
import { reset_vault_refresh_state } from "@/services/crypto/vault_refresh";
import { reset_format_retirements } from "@/services/format_retirement/record";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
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

type Reader = (id?: string) => Promise<{ subject?: string } | null>;

const readers: Array<[string, Reader]> = [
  [
    "reader",
    (id) =>
      decrypt_mail_envelope<{ subject?: string }>(
        sealed.encrypted,
        sealed.nonce,
        id,
      ),
  ],
  [
    "mail list",
    async (id) =>
      (await decrypt_envelope(sealed.encrypted, sealed.nonce, id)) as {
        subject?: string;
      } | null,
  ],
  [
    "search index",
    async (id) =>
      (await decrypt_envelope_for_search(
        sealed.encrypted,
        sealed.nonce,
        id ?? "",
        "received",
      )) as { subject?: string } | null,
  ],
];

function server_derivable_body(subject: string): string {
  return JSON.stringify({
    subject,
    from: { email: "sender@example.com", name: "Sender" },
    legacy_unverified: true,
  });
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
  h.plaintext = server_derivable_body("derivable");
  h.calls = [];
  await settle_inbound_floor(0x08, armed_item);
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("bodies opened with a key the server can derive", () => {
  for (const [name, read] of readers) {
    it(`marks a newer message unverified in the ${name}`, async () => {
      expect((await read(later_item))?.subject).toBe("derivable");
      expect(get_message_sender_identity(later_item)).toBe("unverified");
    });

    it(`refuses a newer message in the ${name} once plaintext is refused`, async () => {
      vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_PLAINTEXT", "always");

      expect(await read(later_item)).toBeNull();
    });

    it(`keeps opening an older message in the ${name}`, async () => {
      vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_PLAINTEXT", "always");

      expect((await read(earlier_item))?.subject).toBe("derivable");
      expect(get_message_sender_identity(earlier_item)).not.toBe("unverified");
    });
  }

  it("keeps opening a body that carries no message id", async () => {
    vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_PLAINTEXT", "always");

    expect((await readers[0][1]())?.subject).toBe("derivable");
  });

  it("leaves a body opened with a client key alone", async () => {
    h.plaintext = JSON.stringify({ subject: "client key" });
    vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_PLAINTEXT", "always");

    expect((await readers[0][1](later_item))?.subject).toBe("client key");
    expect(get_message_sender_identity(later_item)).not.toBe("unverified");
  });
});

describe("resealing bodies the server can derive", () => {
  function stored(id: string, item_type: string) {
    return {
      id,
      item_type,
      encrypted_envelope: sealed.encrypted,
      envelope_nonce: sealed.nonce,
    } as Parameters<typeof migrate_item_envelope>[0];
  }

  function migrate(id: string, item_type: string) {
    const rewrap = vi.fn().mockResolvedValue({ data: { ok: true } });

    return {
      rewrap,
      outcome: migrate_item_envelope(
        stored(id, item_type),
        h.vault as EncryptedVault,
        new Uint8Array(32).fill(9),
        { rewrap },
      ),
    };
  }

  it("does not reseal a newer received message", async () => {
    const { rewrap, outcome } = migrate(later_item, "received");

    expect(await outcome).toBe("skipped");
    expect(rewrap).not.toHaveBeenCalled();
  });

  it("does not reseal a newer message of unknown kind", async () => {
    const { rewrap, outcome } = migrate(later_item, "");

    expect(await outcome).toBe("skipped");
    expect(rewrap).not.toHaveBeenCalled();
  });

  for (const item_type of ["sent", "draft"]) {
    it(`reseals a newer ${item_type} copy and keeps its marking`, async () => {
      const { rewrap, outcome } = migrate(later_item, item_type);

      expect(await outcome).toBe("written");

      const [, request] = rewrap.mock.calls[0];

      expect(
        await decrypt_envelope_with_identity_key(
          IDENTITY,
          base64_to_array(request.encrypted_envelope),
          base64_to_array(request.envelope_nonce),
          (plain: ArrayBuffer) => JSON.parse(new TextDecoder().decode(plain)),
          { allow_legacy_keys: false },
        ),
      ).toMatchObject({ subject: "derivable", legacy_unverified: true });
    });
  }

  it("reseals an older received message", async () => {
    const { rewrap, outcome } = migrate(earlier_item, "received");

    expect(await outcome).toBe("written");
    expect(rewrap).toHaveBeenCalledTimes(1);
  });
});
