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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  acknowledged: [] as string[][],
  store: new Map<string, unknown>(),
  unreadable: new Set<string>(),
  hosted: new Set<string>(),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
}));

vi.mock("@/services/recipient_classification", () => ({
  is_internal_recipient: (email: string) =>
    email.toLowerCase().endsWith("@astermail.org") ||
    h.hosted.has(email.toLowerCase()),
  get_cached_recipient_classification: () => undefined,
  held_recipients: () => [],
  classify_recipients: async (emails: string[]) =>
    new Map(
      emails.map((email) => [
        email,
        h.hosted.has(email.toLowerCase()) ? "internal" : "external",
      ]),
    ),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_vault_from_memory: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(3),
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
}));

vi.mock("@/services/crypto/secure_memory", () => ({
  zero_uint8_array: () => undefined,
}));

vi.mock("@/services/crypto/openpgp_loader", () => ({
  load_openpgp: async () => ({
    readKey: async ({ armoredKey }: { armoredKey: string }) => ({
      getFingerprint: () => `fp_${armoredKey}`,
    }),
  }),
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) => {
    return h.store.has(key) && !h.unreadable.has(key)
      ? JSON.parse(JSON.stringify(h.store.get(key)))
      : null;
  }),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.unreadable.delete(key);
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.unreadable.delete(key);
    h.store.delete(key);
  }),
}));

vi.mock("@/services/api/keys", async (import_original) => {
  const actual = await import_original<Record<string, unknown>>();

  return {
    ...actual,
    discover_external_keys_batch: vi.fn(),
    acknowledge_external_key_fingerprint_change: vi.fn(
      async (email: string, prior: string, next: string) => {
        h.acknowledged.push([email, prior, next]);

        return { data: { acknowledged: true } };
      },
    ),
  };
});

import { discover_external_keys_batch } from "@/services/api/keys";
import { reset_contact_entry_state } from "@/services/crypto/contact_entries";
import {
  check_and_pin_identity,
  check_owner_key_pin,
  lookup_owner_key_pin,
} from "@/services/crypto/ratchet_identity_pin";
import { reset_storage_name_state } from "@/services/crypto/storage_key_names";
import {
  ensure_external_key_trust,
  KeyTrustCheckError,
  set_key_trust_prompt_handler,
  type KeyFingerprintChange,
} from "@/services/key_trust_consent";

const moved = "moved@example.org";
const settled = "settled@example.com";

function entry(email: string, public_key: string | null) {
  return {
    email,
    found: public_key !== null,
    public_key,
    fingerprint: public_key ? "ffff" : null,
    source: "wkd",
    expires_at: null,
    will_encrypt: public_key !== null,
    fingerprint_change: null,
  };
}

function answer_with(...entries: ReturnType<typeof entry>[]): void {
  vi.mocked(discover_external_keys_batch).mockImplementation(
    async () => ({ data: entries }) as never,
  );
}

async function pinned_fingerprint(email: string): Promise<string | null> {
  const pinned = await lookup_owner_key_pin(email);

  if (pinned === "unreadable") return "unreadable";

  return pinned ? pinned.fingerprint : null;
}

async function pin_identity_while_hosted(email: string): Promise<void> {
  h.hosted.add(email);
  await check_and_pin_identity(email, btoa("identity-key-material"));
  h.hosted.clear();
}

describe("key trust consent pins only the keys it showed", () => {
  beforeEach(() => {
    h.store.clear();
    h.unreadable.clear();
    h.hosted.clear();
    h.acknowledged = [];
    reset_storage_name_state();
    reset_contact_entry_state();
    vi.mocked(discover_external_keys_batch).mockReset();
    set_key_trust_prompt_handler(null);
  });

  it("never confirms a key hidden behind a missing key prompt", async () => {
    await pin_identity_while_hosted(moved);
    answer_with(entry(moved, null), entry(moved, "evil"));
    set_key_trust_prompt_handler(async () => true);

    await ensure_external_key_trust([moved]).catch(() => false);

    answer_with(entry(moved, "evil"));
    const seen: KeyFingerprintChange[] = [];

    set_key_trust_prompt_handler(async (changes) => {
      seen.push(...changes);

      return false;
    });

    const first = await ensure_external_key_trust([moved]);
    const second = await ensure_external_key_trust([moved]);

    expect(first && second).toBe(false);
    expect(seen.map((change) => change.new_fingerprint)).toContain("FP_EVIL");
  });

  it("refuses conflicting answers for one address before prompting", async () => {
    await pin_identity_while_hosted(moved);
    answer_with(entry(moved, null), entry(moved, "evil"));
    let prompted = 0;

    set_key_trust_prompt_handler(async () => {
      prompted += 1;

      return true;
    });

    await expect(ensure_external_key_trust([moved])).rejects.toBeInstanceOf(
      KeyTrustCheckError,
    );
    expect(prompted).toBe(0);
    expect(await pinned_fingerprint(moved)).toBeNull();
  });

  it("refuses two different keys for one address", async () => {
    await check_owner_key_pin(settled, "key");
    answer_with(entry(settled, "key"), entry(" Settled@Example.com", "evil"));
    set_key_trust_prompt_handler(async () => true);

    await expect(ensure_external_key_trust([settled])).rejects.toBeInstanceOf(
      KeyTrustCheckError,
    );
    expect(await pinned_fingerprint(settled)).toBe("fp_key");
  });

  it("accepts the same answer repeated for one address", async () => {
    await check_owner_key_pin(settled, "key");
    answer_with(entry(settled, "key"), entry(settled, "key"));
    let prompted = 0;

    set_key_trust_prompt_handler(async () => {
      prompted += 1;

      return true;
    });

    await expect(ensure_external_key_trust([settled])).resolves.toBe(true);
    expect(prompted).toBe(0);
  });

  it("still confirms a changed key the user accepted", async () => {
    await check_owner_key_pin(settled, "key");
    answer_with(entry(settled, "next"));
    const seen: KeyFingerprintChange[] = [];

    set_key_trust_prompt_handler(async (changes) => {
      seen.push(...changes);

      return true;
    });

    await expect(ensure_external_key_trust([settled])).resolves.toBe(true);
    expect(seen).toMatchObject([
      { prior_fingerprint: "FP_KEY", new_fingerprint: "FP_NEXT" },
    ]);
    expect(await pinned_fingerprint(settled)).toBe("fp_next");

    set_key_trust_prompt_handler(async () => false);
    await expect(ensure_external_key_trust([settled])).resolves.toBe(true);
  });

  it("still confirms a late key after the unconfirmed key prompt", async () => {
    await pin_identity_while_hosted(moved);
    answer_with(entry(moved, "fresh"));
    set_key_trust_prompt_handler(async () => false);
    await expect(ensure_external_key_trust([moved])).resolves.toBe(true);
    await expect(ensure_external_key_trust([moved])).resolves.toBe(false);

    set_key_trust_prompt_handler(async () => true);
    await expect(ensure_external_key_trust([moved])).resolves.toBe(true);

    set_key_trust_prompt_handler(async () => false);
    await expect(ensure_external_key_trust([moved])).resolves.toBe(true);
  });

  it("still lets the user accept a missing key", async () => {
    await check_owner_key_pin(settled, "key");
    answer_with(entry(settled, null));
    const seen: KeyFingerprintChange[] = [];

    set_key_trust_prompt_handler(async (changes) => {
      seen.push(...changes);

      return true;
    });

    await expect(ensure_external_key_trust([settled])).resolves.toBe(true);
    expect(seen).toMatchObject([{ missing: true, new_fingerprint: "" }]);
    expect(await pinned_fingerprint(settled)).toBe("fp_key");
  });
});
