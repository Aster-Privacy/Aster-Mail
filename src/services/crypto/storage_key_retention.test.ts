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
import type { EncryptedVault } from "./key_manager_core";
import type { MailItemMetadata } from "@/types/email";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { array_to_base64, base64_to_array } from "./base64";
import {
  clear_vault_from_memory,
  store_vault_in_memory,
} from "./memory_key_store";
import {
  decrypt_mail_metadata,
  encrypt_mail_metadata,
} from "./mail_metadata_core";
import {
  collect_storage_key_ids,
  storage_key_fields,
  is_storage_key_retention_conflict,
  storage_key_id,
  STORAGE_KEY_RETENTION_CODE,
} from "./storage_key_ids";
import { carry_missing_storage_keys } from "./storage_key_union";
import { storage_fallback_key_bytes } from "./storage_write_key";
import { envelope_v2_keys_from_vault } from "./envelope_v2";

const PASSWORD = "Storage-Retention-Passw0rd-7";
const LONG_TEST = 120000;
const NOW = "2026-12-08T00:00:00.000Z";

function random_key(): string {
  return array_to_base64(crypto.getRandomValues(new Uint8Array(32)));
}

function make_vault(overrides: Partial<EncryptedVault> = {}): EncryptedVault {
  return {
    identity_key: "test-identity-key",
    signed_prekey: "test-signed-prekey",
    signed_prekey_private: "test-signed-prekey-private",
    recovery_codes: [],
    vault_format: 2,
    data_kek_random: true,
    ...overrides,
  };
}

function metadata_fixture(): MailItemMetadata {
  return {
    is_read: true,
    is_starred: false,
    is_pinned: false,
    is_trashed: false,
    is_archived: false,
    is_spam: false,
    size_bytes: 1024,
    has_attachments: false,
    attachment_count: 0,
    message_ts: NOW,
    item_type: "received",
  };
}

async function seal_with(data_kek: string) {
  await store_vault_in_memory(make_vault({ data_kek }), PASSWORD);

  const sealed = await encrypt_mail_metadata(metadata_fixture());

  expect(sealed).not.toBeNull();

  return sealed!;
}

afterEach(() => {
  clear_vault_from_memory();
});

describe("storage key ids", () => {
  it("matches the shared id vector for an all-zero key", () => {
    expect(storage_key_id(new Uint8Array(32))).toBe(
      "GvBHwGOtmA7h68hcMxJfrz1rQUcMSuSy/PT0B5cNncc=",
    );
    expect(storage_key_id(Uint8Array.from({ length: 32 }, (_, i) => i))).toBe(
      "VPcIuEL6bDPAedto8q2VwmVNDTJdnIznvQpz1MBTVnE=",
    );
  });

  it("reports the current key and the replaced one when both are random", () => {
    const current = random_key();
    const previous = random_key();
    const ids = collect_storage_key_ids(
      make_vault({
        data_kek: current,
        data_kek_random: true,
        legacy_keks: [{ k: previous, added_at: NOW }],
      }),
      make_vault({ data_kek: previous, data_kek_random: true }),
    );

    expect(ids).toEqual({
      current: storage_key_id(base64_to_array(current)),
      retained: [storage_key_id(base64_to_array(previous))],
    });
  });

  it("reports a replaced key held only as a prior key", () => {
    const current = random_key();
    const previous = random_key();
    const ids = collect_storage_key_ids(
      make_vault({
        data_kek: current,
        storage_rekey: { state: "pending", prior_keys: [previous] },
      }),
      make_vault({ data_kek: previous }),
    );

    expect(ids?.retained).toEqual([storage_key_id(base64_to_array(previous))]);
  });

  it("does not report a replaced key the vault no longer holds", () => {
    const current = random_key();
    const previous = random_key();
    const ids = collect_storage_key_ids(
      make_vault({
        data_kek: current,
        legacy_keks: [{ k: random_key(), added_at: NOW }],
      }),
      make_vault({ data_kek: previous }),
    );

    expect(ids?.retained).toEqual([]);
  });

  it("reports no id for a kept key or a replaced key that is not random", () => {
    const current = random_key();
    const derived = random_key();
    const vault = make_vault({
      data_kek: current,
      data_kek_random: true,
      legacy_keks: [{ k: derived, added_at: NOW }],
      storage_rekey: { state: "pending", prior_keys: [derived] },
    });
    const fields = storage_key_fields(
      vault,
      make_vault({ data_kek: derived, data_kek_random: undefined }),
    );

    expect(JSON.stringify(fields)).not.toContain(
      storage_key_id(base64_to_array(derived)),
    );
    expect(fields.storage_key_ids?.retained).toEqual([]);
  });

  it("sends no ids while the current key is not random", () => {
    const vault = make_vault({
      data_kek: random_key(),
      data_kek_random: undefined,
    });

    expect(collect_storage_key_ids(vault)).toBeNull();
    expect(storage_key_fields(vault)).toEqual({ storage_key_ids_version: 2 });
  });

  it("recognizes the retention conflict code", () => {
    expect(
      is_storage_key_retention_conflict({ code: STORAGE_KEY_RETENTION_CODE }),
    ).toBe(true);
    expect(is_storage_key_retention_conflict({ code: "OTHER" })).toBe(false);
  });
});

describe("carry_missing_storage_keys", () => {
  it("keeps the current key when a stale copy replaces the vault", () => {
    const old_key = random_key();
    const new_key = random_key();
    const rotated = make_vault({
      data_kek: new_key,
      legacy_keks: [{ k: old_key, added_at: NOW }],
    });
    const stale = make_vault({ data_kek: old_key });

    const merged = carry_missing_storage_keys(stale, [rotated], NOW);

    expect(merged.data_kek).toBe(old_key);
    expect(merged.legacy_keks?.map((entry) => entry.k)).toEqual([new_key]);
  });

  it("returns the same vault when nothing is missing", () => {
    const vault = make_vault({ data_kek: random_key() });

    expect(carry_missing_storage_keys(vault, [vault], NOW)).toBe(vault);
  });

  it("carries prior keys of a pending rekey", () => {
    const prior = random_key();
    const target = make_vault({ data_kek: random_key() });
    const merged = carry_missing_storage_keys(
      target,
      [
        {
          data_kek: target.data_kek,
          storage_rekey: { state: "pending", prior_keys: [prior] },
        } as EncryptedVault,
      ],
      NOW,
    );

    expect(merged.legacy_keks?.map((entry) => entry.k)).toEqual([prior]);
  });
});

describe("storage key fallbacks", () => {
  it("offers prior and legacy keys but never the current key", () => {
    const current = random_key();
    const prior = random_key();
    const legacy = random_key();
    const keys = storage_fallback_key_bytes(
      make_vault({
        data_kek: current,
        legacy_keks: [{ k: legacy, added_at: NOW }],
        storage_rekey: { state: "pending", prior_keys: [prior, current] },
      }),
    ).map((raw) => array_to_base64(raw));

    expect(keys).toEqual([prior, legacy]);
  });

  it("includes rekey prior keys in envelope v2 keys", () => {
    const current = random_key();
    const prior = random_key();
    const keys = envelope_v2_keys_from_vault(
      make_vault({
        data_kek: current,
        storage_rekey: { state: "pending", prior_keys: [prior] },
      }),
    ).map((raw) => array_to_base64(raw));

    expect(keys).toContain(prior);
  });
});

describe("mail metadata after a rotation and a stale vault write", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_FORMAT_REFUSAL_MAIL_PUBLIC_KEK", "always");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it(
    "opens metadata sealed under a retained key",
    async () => {
      const old_key = random_key();
      const new_key = random_key();
      const sealed = await seal_with(old_key);

      await store_vault_in_memory(
        make_vault({
          data_kek: new_key,
          legacy_keks: [{ k: old_key, added_at: NOW }],
        }),
        PASSWORD,
      );

      const opened = await decrypt_mail_metadata(
        sealed.encrypted_metadata,
        sealed.metadata_nonce,
      );

      expect(opened?.size_bytes).toBe(1024);
    },
    LONG_TEST,
  );

  it(
    "opens metadata again after history recovery merges a clobbered vault",
    async () => {
      const old_key = random_key();
      const new_key = random_key();
      const sealed = await seal_with(new_key);
      const rotated = make_vault({
        data_kek: new_key,
        legacy_keks: [{ k: old_key, added_at: NOW }],
      });
      const stale = make_vault({ data_kek: old_key });

      await store_vault_in_memory(stale, PASSWORD);

      expect(
        await decrypt_mail_metadata(
          sealed.encrypted_metadata,
          sealed.metadata_nonce,
        ),
      ).toBeNull();

      await store_vault_in_memory(
        carry_missing_storage_keys(stale, [rotated], NOW),
        PASSWORD,
      );

      const opened = await decrypt_mail_metadata(
        sealed.encrypted_metadata,
        sealed.metadata_nonce,
      );

      expect(opened?.size_bytes).toBe(1024);
    },
    LONG_TEST,
  );
});
