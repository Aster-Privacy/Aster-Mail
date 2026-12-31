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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  vault_cleared: new Set<() => void>(),
  keys_ready: new Set<() => void>(),
  identity_attempts: 0,
  legacy_attempts: 0,
  vault_fetches: 0,
  vault_refresh_fails: false,
  first_byte: 0,
  ecies_attempts: 0,
  ecies_throws: false,
}));

vi.mock("@/services/crypto/vault_key_recovery", () => ({
  recover_identity_texts_from_history: async () => [],
  keys_added_by_recovery: () => [],
  recover_pgp_keys_from_history: async () => null,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => "correct horse battery staple",
  get_passphrase_bytes: () => new Uint8Array(32).fill(1),
  wait_for_keys_ready: vi.fn(async () => true),
  on_vault_cleared: (callback: () => void) => {
    h.vault_cleared.add(callback);

    return () => h.vault_cleared.delete(callback);
  },
  on_keys_ready: (callback: () => void) => {
    h.keys_ready.add(callback);

    return () => h.keys_ready.delete(callback);
  },
}));

vi.mock("@/services/crypto/vault_refresh", () => ({
  fetch_refreshed_vault: vi.fn(async () => {
    h.vault_fetches += 1;

    if (h.vault_refresh_fails) return null;

    return {
      vault: h.vault,
      encrypted_vault: "server_vault",
      vault_nonce: "n1",
      user_id: "user-1",
    };
  }),
  adopt_refreshed_vault: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/envelope", async (importOriginal) => {
  const original =
    await importOriginal<typeof import("@/services/crypto/envelope")>();

  return {
    ...original,
    first_base64_byte: () => h.first_byte,
    decrypt_envelope_with_identity_key: vi.fn(
      async (
        ...args: Parameters<typeof original.decrypt_envelope_with_identity_key>
      ) => {
        h.identity_attempts += 1;

        return original.decrypt_envelope_with_identity_key(...args);
      },
    ),
  };
});

vi.mock("@/services/crypto/legacy_ios_envelope", () => ({
  decrypt_legacy_ios_mail_envelope: vi.fn(async () => {
    h.legacy_attempts += 1;

    return null;
  }),
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: vi.fn(async () => {
    h.ecies_attempts += 1;
    if (h.ecies_throws) throw new Error("chunk failed to load");

    return null;
  }),
}));

import {
  clear_envelope_cache,
  decrypt_envelope,
} from "@/hooks/email_list_helpers/decrypt";
import {
  note_decrypt_key_change,
  on_pending_decrypt_retry,
} from "@/services/crypto/decrypt_readiness";
import {
  array_to_base64,
  encrypt_envelope_with_identity_key,
} from "@/services/crypto/envelope";
import { derive_account_data_key_raw } from "@/services/crypto/account_data_key";
import {
  clear_account_key_derived_keks,
  get_account_key_generation,
  load_account_key_derived_keks_into_memory,
} from "@/services/crypto/legacy_keks";

const STALE_VAULT = {
  identity_key: "identity-key-a",
  previous_keys: ["identity-key-b", "identity-key-c"],
};
const HEALED_VAULT = {
  identity_key: "identity-key-a",
  previous_keys: ["identity-key-b", "identity-key-c", "identity-key-d"],
};

function attempts(): number {
  return h.identity_attempts + h.legacy_attempts;
}

async function sealed_to_missing_key() {
  return encrypt_envelope_with_identity_key(
    {
      subject: "Quarterly report",
      from: { name: "A", email: "a@example.test" },
    },
    "identity-key-d",
  );
}

async function sealed_to_account_key(account_key: Uint8Array) {
  const raw = await derive_account_data_key_raw(
    account_key,
    "astermail-draft-v2",
  );
  const crypto_key = await crypto.subtle.importKey(
    "raw",
    raw,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt"],
  );
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    crypto_key,
    new TextEncoder().encode(
      JSON.stringify({
        subject: "Sealed to the account key",
        from: { name: "A", email: "a@example.test" },
      }),
    ),
  );

  return {
    encrypted: array_to_base64(new Uint8Array(encrypted)),
    nonce: array_to_base64(nonce),
  };
}

async function hold_retry_timers() {
  note_decrypt_key_change();
  await new Promise((resolve) => setTimeout(resolve, 5));
  vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
}

async function run_retry_rounds(attempt: () => Promise<unknown>) {
  let running: Promise<unknown> = attempt();
  const stop = on_pending_decrypt_retry(() => {
    running = attempt();
  });

  await running;
  for (let round = 0; round < 12; round += 1) {
    await vi.advanceTimersByTimeAsync(20_000);
    await running;
  }
  stop();
  vi.useRealTimers();
}

describe("email list envelopes that fail to decrypt", () => {
  beforeEach(() => {
    h.vault = STALE_VAULT;
    h.identity_attempts = 0;
    h.legacy_attempts = 0;
    h.vault_fetches = 0;
    h.vault_refresh_fails = false;
    h.first_byte = 0;
    h.ecies_attempts = 0;
    h.ecies_throws = false;
    clear_account_key_derived_keks();
    clear_envelope_cache();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("does not retry every key on the next list refresh", async () => {
    const sealed = await sealed_to_missing_key();

    await hold_retry_timers();

    expect(await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1")).toBe(
      null,
    );

    expect(attempts()).toBe(4);

    await run_retry_rounds(() =>
      decrypt_envelope(sealed.encrypted, sealed.nonce, "m1"),
    );
    const first_refresh = attempts();
    const vault_fetches = h.vault_fetches;

    expect(await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1")).toBe(
      null,
    );
    expect(attempts()).toBe(first_refresh);
    expect(h.vault_fetches).toBe(vault_fetches);
  });

  it("decrypts once the vault is reloaded with the missing key", async () => {
    const sealed = await sealed_to_missing_key();

    await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    h.vault = HEALED_VAULT;
    h.vault_cleared.forEach((callback) => callback());

    const result = await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    expect(result?.subject).toBe("Quarterly report");
  });

  it("retries when the keys become ready", async () => {
    const sealed = await sealed_to_missing_key();

    await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    h.vault = HEALED_VAULT;
    h.keys_ready.forEach((callback) => callback());

    const result = await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    expect(result?.subject).toBe("Quarterly report");
  });

  it("does not remember a failure when the keys change during the attempt", async () => {
    const sealed = await sealed_to_missing_key();
    const pending = decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    h.vault_cleared.forEach((callback) => callback());
    await pending;
    h.vault = HEALED_VAULT;

    const result = await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    expect(result?.subject).toBe("Quarterly report");
  });

  it("does not remember a failure from an attempt that began before the keys were ready", async () => {
    const sealed = await sealed_to_missing_key();
    const early = decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    h.keys_ready.forEach((callback) => callback());

    const joined = decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    await Promise.all([early, joined]);
    h.vault = HEALED_VAULT;

    const result = await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    expect(result?.subject).toBe("Quarterly report");
  });

  it("retries when the account keys finish loading after the keys are ready", async () => {
    const account_key = crypto.getRandomValues(new Uint8Array(32));
    const sealed = await sealed_to_account_key(account_key);

    await hold_retry_timers();
    h.keys_ready.forEach((callback) => callback());

    expect(await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1")).toBe(
      null,
    );

    await run_retry_rounds(() =>
      decrypt_envelope(sealed.encrypted, sealed.nonce, "m1"),
    );
    const first_refresh = attempts();

    expect(await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1")).toBe(
      null,
    );
    expect(attempts()).toBe(first_refresh);

    expect(
      await load_account_key_derived_keks_into_memory(
        account_key,
        get_account_key_generation(),
      ),
    ).toBe(true);

    const result = await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    expect(result?.subject).toBe("Sealed to the account key");
  });

  it("does not remember a failure from an attempt that began before the account keys loaded", async () => {
    const account_key = crypto.getRandomValues(new Uint8Array(32));
    const sealed = await sealed_to_account_key(account_key);
    const early = decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    await load_account_key_derived_keks_into_memory(
      account_key,
      get_account_key_generation(),
    );
    await early;

    const result = await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    expect(result?.subject).toBe("Sealed to the account key");
  });

  it("does not remember a failure when the vault refresh is unavailable", async () => {
    const sealed = await sealed_to_missing_key();

    h.vault_refresh_fails = true;

    expect(await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1")).toBe(
      null,
    );

    const first_refresh = attempts();

    expect(await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1")).toBe(
      null,
    );
    expect(attempts()).toBe(first_refresh * 2);
    expect(h.vault_fetches).toBe(2);
  });

  it("does not remember a failure when the decrypt step throws", async () => {
    const sealed = await encrypt_envelope_with_identity_key(
      {
        subject: "Quarterly report",
        from: { name: "A", email: "a@example.test" },
      },
      "identity-key-a",
    );

    h.first_byte = 2;
    h.ecies_throws = true;

    expect(await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1")).toBe(
      null,
    );
    expect(h.ecies_attempts).toBe(1);
    expect(attempts()).toBe(0);

    h.ecies_throws = false;

    const result = await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    expect(h.ecies_attempts).toBe(2);
    expect(result?.subject).toBe("Quarterly report");
  });

  it("tries again after a few minutes", async () => {
    const sealed = await sealed_to_missing_key();
    const start = Date.now();
    const now = vi.spyOn(Date, "now").mockReturnValue(start);

    await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");
    const first_refresh = attempts();

    now.mockReturnValue(start + 5 * 60 * 1000 + 1);
    await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    expect(attempts()).toBe(first_refresh * 2);
  });

  it("decrypts a changed envelope for the same message", async () => {
    const sealed = await sealed_to_missing_key();

    await decrypt_envelope(sealed.encrypted, sealed.nonce, "m1");

    const resealed = await encrypt_envelope_with_identity_key(
      { subject: "Resent", from: { name: "A", email: "a@example.test" } },
      "identity-key-a",
    );
    const result = await decrypt_envelope(
      resealed.encrypted,
      resealed.nonce,
      "m1",
    );

    expect(result?.subject).toBe("Resent");
  });
});
