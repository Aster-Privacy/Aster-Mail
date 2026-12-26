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
import { describe, it, expect, beforeEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  address_mode: true,
  valid: false,
  scoped_key: "",
  account_key: "",
  signed: true,
  pin_status: "first" as "ok" | "first" | "changed",
  key_lookup_fails: false,
  entry_history_fails: false,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => new Uint8Array(32).fill(3),
  on_vault_cleared: () => () => {},
}));

vi.mock("@/services/crypto/secure_memory", () => ({
  zero_uint8_array: () => undefined,
}));

vi.mock(
  "@/services/crypto/crypto_enforcement_policy",
  async (import_original) => ({
    ...(await import_original<
      typeof import("@/services/crypto/crypto_enforcement_policy")
    >()),
    is_address_identity_mode_enabled: () => h.address_mode,
  }),
);

vi.mock("@/services/api/keys", () => ({
  extract_username_from_email: (email: string) => email.split("@")[0],
  is_internal_email: (email: string) =>
    email.toLowerCase().endsWith("@astermail.org"),
  get_recipient_public_key: vi.fn(async () =>
    h.key_lookup_fails
      ? { error: "unavailable", code: "SERVER_ERROR", status: 503 }
      : { data: { public_key: "owner-key" } },
  ),
}));

vi.mock("@/services/crypto/key_manager_pgp_signing", async (original) => ({
  ...(await original<
    typeof import("@/services/crypto/key_manager_pgp_signing")
  >()),
  verify_prekey_signature_time: vi.fn(async () => (h.signed ? 1 : null)),
  verify_ratchet_prekey_bundle_detailed: vi.fn(async () => ({
    verdict: "verified" as const,
    format: "v2" as const,
    strict: true,
  })),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", async (original) => ({
  ...(await original<
    typeof import("@/services/crypto/ratchet_identity_pin")
  >()),
  check_owner_key_pin: vi.fn(async () => h.pin_status),
}));

vi.mock("@/services/crypto/address_identity_entry", async (original) => ({
  ...(await original<
    typeof import("@/services/crypto/address_identity_entry")
  >()),
  verify_address_entry: vi.fn(() => ({ valid: h.valid, endorsers: [] })),
}));

vi.mock("@/services/crypto/ratchet_prekey_bundle", () => ({
  fetch_ratchet_identity: vi.fn(
    async (_username: string, _address: string, address_scoped?: boolean) =>
      address_scoped
        ? {
            kem_identity_key: h.scoped_key,
            signed_prekey: btoa("scoped-spk"),
            signed_prekey_signature: "sig",
            address_scoped: true,
            owner_signature: btoa("owner-sig"),
          }
        : { kem_identity_key: h.account_key },
  ),
  fetch_prekey_bundle: vi.fn(async () => null),
  fetch_published_identity_history: vi.fn(
    async (_username: string, _address: string, address_scoped?: boolean) => {
      if (address_scoped && h.entry_history_fails) {
        throw new Error("unavailable");
      }

      return address_scoped
        ? {
            address_scoped: true,
            identity_keys: [h.scoped_key],
            entries: [
              {
                kem_identity_key: h.scoped_key,
                first_published_at: "2026-01-01T00:00:00Z",
                last_published_at: "2026-12-01T00:00:00Z",
              },
            ],
            history_complete: true,
          }
        : {
            identity_keys: [h.account_key],
            entries: [
              {
                kem_identity_key: h.account_key,
                first_published_at: "2026-01-01T00:00:00Z",
                last_published_at: "2026-12-01T00:00:00Z",
              },
            ],
            history_complete: true,
          };
    },
  ),
}));

import {
  clear_sender_identity_authentication_cache,
  is_sender_identity_published,
  sender_key_standing,
} from "@/services/crypto/sender_identity_authentication";

const SENDER = "someone@astermail.org";
const ACCOUNT_KEY = btoa("account-identity-key-aaaaaaaaaaa");
const SCOPED_KEY = btoa("scoped-identity-key-bbbbbbbbbbbb");
const OTHER_KEY = btoa("other-identity-key-cccccccccccccc");
const SENT_AT = Date.parse("2026-12-10T00:00:00Z");

describe.each([true, false])(
  "address entry checks, address mode %s",
  (mode) => {
    beforeEach(() => {
      h.address_mode = mode;
      h.valid = false;
      h.scoped_key = SCOPED_KEY;
      h.account_key = ACCOUNT_KEY;
      h.signed = true;
      h.pin_status = "first";
      h.key_lookup_fails = false;
      h.entry_history_fails = false;
      clear_sender_identity_authentication_cache();
    });

    it("does not count an address entry that fails verification as current", async () => {
      expect(await sender_key_standing(SENDER, SCOPED_KEY, SENT_AT)).not.toBe(
        "current",
      );
    });

    it("does not count an address entry that fails verification as published", async () => {
      expect(await is_sender_identity_published(SENDER, SCOPED_KEY)).toBe(
        false,
      );
    });

    it("accepts a verified address entry as current and published", async () => {
      h.valid = true;

      expect(await sender_key_standing(SENDER, SCOPED_KEY, SENT_AT)).toBe(
        "current",
      );
      expect(await is_sender_identity_published(SENDER, SCOPED_KEY)).toBe(true);
    });

    it("leaves an entry without a matching account signature unverified and unpublished", async () => {
      h.valid = true;
      h.signed = false;

      expect(await sender_key_standing(SENDER, SCOPED_KEY, SENT_AT)).toBe(
        "unavailable",
      );
      expect(await is_sender_identity_published(SENDER, SCOPED_KEY)).toBe(
        false,
      );
    });

    it("keeps an unknown key unlisted next to an entry without a matching account signature", async () => {
      h.valid = true;
      h.signed = false;

      expect(await sender_key_standing(SENDER, OTHER_KEY, SENT_AT)).toBe(
        "unlisted",
      );
    });

    it("leaves an entry signed by a key other than the saved one unverified and unpublished", async () => {
      h.valid = true;
      h.pin_status = "changed";

      expect(await sender_key_standing(SENDER, SCOPED_KEY, SENT_AT)).toBe(
        "unavailable",
      );
      expect(await is_sender_identity_published(SENDER, SCOPED_KEY)).toBe(
        false,
      );
    });

    it("keeps the entry key current and other keys unfinished when the entry history lookup fails", async () => {
      h.valid = true;
      h.entry_history_fails = true;

      expect(await sender_key_standing(SENDER, SCOPED_KEY, SENT_AT)).toBe(
        "current",
      );
      expect(await sender_key_standing(SENDER, OTHER_KEY, SENT_AT)).toBe(
        "unavailable",
      );
    });

    it("treats a failed account key lookup as unfinished for every key", async () => {
      h.valid = true;
      h.key_lookup_fails = true;

      expect(await sender_key_standing(SENDER, SCOPED_KEY, SENT_AT)).toBe(
        "unavailable",
      );
      expect(await sender_key_standing(SENDER, OTHER_KEY, SENT_AT)).toBe(
        "unavailable",
      );
    });
  },
);
