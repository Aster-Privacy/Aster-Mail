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
import type { EncryptedVault } from "../key_manager_core";

import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

interface ServerVault {
  encrypted_vault: string;
  vault_nonce: string;
  vault_sha256: string;
}

const server: {
  vault: ServerVault | null;
  online: boolean;
  conflicts: number;
  legacy: boolean;
  on_read: () => void;
} = {
  vault: null,
  online: true,
  conflicts: 0,
  legacy: false,
  on_read: () => undefined,
};

async function sha_of(value: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );

  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const account = vi.hoisted(() => ({
  id: "11111111-2222-4333-8444-555555555555" as string | null,
}));

vi.mock("@/services/account_manager", () => ({
  accounts_storage_unreadable: () => false,
  get_current_account_id: async () => account.id,
  get_current_account: async () =>
    account.id ? { user: { id: account.id } } : null,
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async () => {
      if (!server.online) throw new TypeError("Failed to fetch");
      server.on_read();

      if (server.vault && server.legacy) {
        return {
          data: {
            encrypted_vault: server.vault.encrypted_vault,
            vault_nonce: server.vault.vault_nonce,
          },
        };
      }

      return server.vault
        ? { data: { ...server.vault } }
        : { error: "missing", code: "NOT_FOUND" };
    },
    put: async (_path: string, body: Record<string, string>) => {
      if (!server.online) throw new TypeError("Failed to fetch");
      if (server.conflicts > 0) {
        server.conflicts -= 1;

        return { error: "conflict", status: 409 };
      }
      if (
        !server.vault ||
        body.expected_vault_sha256 !== server.vault.vault_sha256
      ) {
        return { error: "conflict", status: 409 };
      }
      server.vault = {
        encrypted_vault: body.encrypted_vault,
        vault_nonce: body.vault_nonce,
        vault_sha256: await sha_of(body.encrypted_vault),
      };

      return { data: { success: true } };
    },
  },
}));

const waiting_copies = vi.hoisted(() => ({ sent: vi.fn(async () => {}) }));

vi.mock("../waiting_escrow_copies", () => ({
  send_waiting_escrow_copies: waiting_copies.sent,
}));

vi.mock("../vault_key_fingerprints", () => ({
  collect_vault_key_fingerprints: async () => [],
}));

import { array_to_base64 } from "../base64";
import { decrypt_vault, encrypt_vault } from "../key_manager";
import { decrypt_aes_gcm_with_fallback } from "../legacy_keks";
import {
  STORAGE_KDF_VERSION_LEGACY,
  clear_vault_from_memory,
  has_vault_in_memory,
  derive_encryption_key_from_passphrase,
  get_or_create_derived_encryption_crypto_key,
  store_vault_in_memory,
} from "../memory_key_store";
import { clear_all_ratchet_states } from "../ratchet_state_store";
import { load_storage_write_key_bytes } from "../storage_write_key";
import {
  is_first_storage_step_pending,
  set_storage_key_runner,
  storage_key_waiter_count,
} from "../storage_key_gate";

import {
  STORAGE_KEY_PENDING_RETRY_DELAYS_MS,
  hold_vault_step,
  is_storage_key_rotation_pending,
  prepare_storage_key_gate,
  retry_storage_key_step,
  run_vault_step,
  stop_storage_key_retries,
} from "./background";
import {
  STORAGE_KEY_PENDING_EVENT,
  type StorageKeyPendingDetail,
} from "./pending_event";

const PASSWORD = "Gate-Step-Passw0rd-31";
const USER_ID = "11111111-2222-4333-8444-555555555555";
const OTHER_USER_ID = "22222222-2222-4333-8444-555555555555";
const LONG_TEST = { timeout: 180000 };

let password_key_b64: string;

function weak_vault(): EncryptedVault {
  return {
    identity_key: "identity",
    signed_prekey: "prekey",
    signed_prekey_private: "prekey_private",
    recovery_codes: [],
    vault_format: 2,
    data_kek: password_key_b64,
  };
}

async function put_server_vault(vault: EncryptedVault): Promise<void> {
  const { encrypted_vault, vault_nonce } = await encrypt_vault(vault, PASSWORD);

  server.vault = {
    encrypted_vault,
    vault_nonce,
    vault_sha256: await sha_of(encrypted_vault),
  };
}

async function read_server_vault(): Promise<EncryptedVault> {
  if (!server.vault) throw new Error("no vault");

  return decrypt_vault(
    server.vault.encrypted_vault,
    server.vault.vault_nonce,
    PASSWORD,
  );
}

async function settle(): Promise<void> {
  for (let i = 0; i < 20; i++) await Promise.resolve();
}

interface Tracked {
  done: boolean;
  failed: unknown;
  bytes: Uint8Array | null;
  promise: Promise<void>;
}

function track_writer(): Tracked {
  const tracked: Tracked = {
    done: false,
    failed: null,
    bytes: null,
    promise: Promise.resolve(),
  };

  tracked.promise = load_storage_write_key_bytes().then(
    (bytes) => {
      tracked.done = true;
      tracked.bytes = bytes;
    },
    (caught) => {
      tracked.failed = caught ?? "rejected";
    },
  );

  return tracked;
}

async function unlock_weak_session(): Promise<void> {
  const vault = weak_vault();

  await put_server_vault(vault);
  prepare_storage_key_gate();
  await store_vault_in_memory(vault, PASSWORD, USER_ID);
}

describe("storage key gate", () => {
  beforeAll(async () => {
    const raw = await derive_encryption_key_from_passphrase(
      new TextEncoder().encode(PASSWORD),
      STORAGE_KDF_VERSION_LEGACY,
    );

    password_key_b64 = array_to_base64(raw);
  }, 120000);

  beforeEach(() => {
    localStorage.clear();
    server.vault = null;
    server.online = true;
    server.conflicts = 0;
    server.legacy = false;
    server.on_read = () => undefined;
    account.id = USER_ID;
    clear_vault_from_memory();
  });

  afterEach(() => {
    stop_storage_key_retries();
    set_storage_key_runner(null);
    clear_vault_from_memory();
  });

  it("holds a save while offline and finishes it once the key is installed", LONG_TEST, async () => {
    await unlock_weak_session();
    server.online = false;

    const writer = track_writer();
    waiting_copies.sent.mockClear();
    const offline = await run_vault_step(PASSWORD);

    await settle();

    expect(offline.status).toBe("skipped");
    expect(writer.done).toBe(false);
    expect(writer.failed).toBeNull();
    expect(storage_key_waiter_count()).toBeGreaterThan(0);

    server.online = true;

    expect(waiting_copies.sent).not.toHaveBeenCalled();

    const online = await run_vault_step(PASSWORD);
    expect(waiting_copies.sent).toHaveBeenCalled();

    await writer.promise;

    const stored = await read_server_vault();

    expect(online.status).toBe("rotated");
    expect(writer.failed).toBeNull();
    expect(writer.done).toBe(true);
    expect(stored.data_kek_random).toBe(true);
    expect(array_to_base64(writer.bytes!)).toBe(stored.data_kek);
    expect(array_to_base64(writer.bytes!)).not.toBe(password_key_b64);
  });

  it("holds a save through repeated conflicts and never uses the password key", LONG_TEST, async () => {
    await unlock_weak_session();
    server.conflicts = 100;

    const writer = track_writer();
    const conflicted = await run_vault_step(PASSWORD);

    await settle();

    expect(conflicted.status).toBe("skipped");
    expect(writer.done).toBe(false);
    expect(writer.failed).toBeNull();

    server.conflicts = 0;

    const online = await run_vault_step(PASSWORD);

    await writer.promise;

    expect(online.status).toBe("rotated");
    expect(writer.failed).toBeNull();
    expect(array_to_base64(writer.bytes!)).not.toBe(password_key_b64);
    expect(array_to_base64(writer.bytes!)).toBe(
      (await read_server_vault()).data_kek,
    );
  });

  it("lets saves continue but records the step as pending when the server withholds the vault hash", LONG_TEST, async () => {
    await unlock_weak_session();
    server.legacy = true;

    const announced: boolean[] = [];
    const listener = (event: Event) =>
      announced.push(
        (event as CustomEvent<StorageKeyPendingDetail>).detail.pending,
      );

    window.addEventListener(STORAGE_KEY_PENDING_EVENT, listener);

    try {
      const writer = track_writer();
      const outcome = await run_vault_step(PASSWORD);

      await writer.promise;

      expect(outcome).toEqual({ status: "skipped", reason: "unsupported" });
      expect(writer.failed).toBeNull();
      expect(writer.done).toBe(true);
      expect(is_storage_key_rotation_pending()).toBe(true);
      expect(announced).toEqual([true]);
    } finally {
      window.removeEventListener(STORAGE_KEY_PENDING_EVENT, listener);
    }
  });

  it("keeps the pending state and announces it again when a retry still has no vault hash", LONG_TEST, async () => {
    await unlock_weak_session();
    server.legacy = true;
    await run_vault_step(PASSWORD);

    const announced: boolean[] = [];
    const listener = (event: Event) =>
      announced.push(
        (event as CustomEvent<StorageKeyPendingDetail>).detail.pending,
      );

    window.addEventListener(STORAGE_KEY_PENDING_EVENT, listener);

    try {
      await expect(retry_storage_key_step()).resolves.toBe(true);
      expect(is_storage_key_rotation_pending()).toBe(true);
      expect(announced).toEqual([true]);
      expect((await read_server_vault()).data_kek_random).not.toBe(true);
    } finally {
      window.removeEventListener(STORAGE_KEY_PENDING_EVENT, listener);
    }
  });

  it("installs a random key and clears the pending state once the server sends the vault hash", LONG_TEST, async () => {
    await unlock_weak_session();
    server.legacy = true;
    await run_vault_step(PASSWORD);
    expect(is_storage_key_rotation_pending()).toBe(true);

    const announced: boolean[] = [];
    const listener = (event: Event) =>
      announced.push(
        (event as CustomEvent<StorageKeyPendingDetail>).detail.pending,
      );

    window.addEventListener(STORAGE_KEY_PENDING_EVENT, listener);

    try {
      server.legacy = false;

      await expect(retry_storage_key_step()).resolves.toBe(false);

      const stored = await read_server_vault();
      const writer = track_writer();

      await writer.promise;

      expect(is_storage_key_rotation_pending()).toBe(false);
      expect(announced).toEqual([false]);
      expect(stored.data_kek_random).toBe(true);
      expect(array_to_base64(writer.bytes!)).toBe(stored.data_kek);
      expect(array_to_base64(writer.bytes!)).not.toBe(password_key_b64);
    } finally {
      window.removeEventListener(STORAGE_KEY_PENDING_EVENT, listener);
    }
  });

  it("schedules another attempt while the step is pending", LONG_TEST, async () => {
    await unlock_weak_session();
    server.legacy = true;

    const timeout_spy = vi.spyOn(globalThis, "setTimeout");

    try {
      await run_vault_step(PASSWORD);

      expect(
        timeout_spy.mock.calls.some(
          ([, delay]) => delay === STORAGE_KEY_PENDING_RETRY_DELAYS_MS[0],
        ),
      ).toBe(true);
    } finally {
      timeout_spy.mockRestore();
    }
  });

  it("marks the first step as pending from unlock until the step ends", LONG_TEST, async () => {
    const key = crypto.getRandomValues(new Uint8Array(32));

    prepare_storage_key_gate();
    await store_vault_in_memory(
      { ...weak_vault(), data_kek: array_to_base64(key), data_kek_random: true },
      PASSWORD,
      USER_ID,
    );
    expect(is_first_storage_step_pending()).toBe(true);

    server.online = false;
    waiting_copies.sent.mockClear();
    const outcome = await run_vault_step(PASSWORD);

    expect(outcome.status).toBe("skipped");
    expect(is_first_storage_step_pending()).toBe(false);
    expect(waiting_copies.sent).toHaveBeenCalled();
  });

  it("waits for the sign-in to finish and then completes a held save", LONG_TEST, async () => {
    const { release } = hold_vault_step();

    account.id = null;
    await unlock_weak_session();

    const writer = track_writer();

    await settle();
    expect(writer.done).toBe(false);
    expect((await read_server_vault()).data_kek_random).toBeUndefined();

    account.id = USER_ID;
    release();
    await writer.promise;

    const stored = await read_server_vault();

    expect(stored.data_kek_random).toBe(true);
    expect(array_to_base64(writer.bytes!)).toBe(stored.data_kek);
  });

  it("checks the key again at the next sign-in after it was let through", LONG_TEST, async () => {
    server.legacy = true;
    await unlock_weak_session();
    await run_vault_step(PASSWORD);
    clear_vault_from_memory();
    server.legacy = false;

    const { release } = hold_vault_step();

    await unlock_weak_session();

    const writer = track_writer();

    await settle();
    expect(writer.done).toBe(false);

    release();
    await writer.promise;
    expect(array_to_base64(writer.bytes!)).not.toBe(password_key_b64);
  });

  it("starts the check for a save after an unlock that follows an earlier retry", LONG_TEST, async () => {
    server.legacy = true;
    await unlock_weak_session();
    await run_vault_step(PASSWORD);
    clear_vault_from_memory();
    server.legacy = false;
    await unlock_weak_session();

    const writer = track_writer();

    await Promise.race([
      writer.promise,
      new Promise((resolve) => setTimeout(resolve, 60000)),
    ]);
    expect(writer.done).toBe(true);
    expect(array_to_base64(writer.bytes!)).not.toBe(password_key_b64);
  });

  it("opens stored data after an offline unlock while a save waits", LONG_TEST, async () => {
    server.legacy = true;
    await unlock_weak_session();
    await run_vault_step(PASSWORD);

    const nonce = crypto.getRandomValues(new Uint8Array(12));
    const sealed = new Uint8Array(
      await crypto.subtle.encrypt(
        { name: "AES-GCM", iv: nonce },
        (await get_or_create_derived_encryption_crypto_key())!,
        new TextEncoder().encode("stored before"),
      ),
    );

    stop_storage_key_retries();
    clear_vault_from_memory();
    server.legacy = false;
    await unlock_weak_session();
    server.online = false;

    const writer = track_writer();

    await run_vault_step(PASSWORD);

    const opened = await decrypt_aes_gcm_with_fallback(
      (await get_or_create_derived_encryption_crypto_key())!,
      sealed,
      nonce,
    );

    expect(new TextDecoder().decode(opened)).toBe("stored before");
    expect(writer.done).toBe(false);

    server.online = true;
    await run_vault_step(PASSWORD);
    await writer.promise;
    expect(array_to_base64(writer.bytes!)).not.toBe(password_key_b64);
  });

  it("clears saved chats without waiting for the step", LONG_TEST, async () => {
    const { release } = hold_vault_step();

    await unlock_weak_session();

    const finished = await Promise.race([
      clear_all_ratchet_states().then(() => "cleared"),
      new Promise((resolve) => setTimeout(() => resolve("waiting"), 3000)),
    ]);

    release();
    expect(finished).toBe("cleared");
  });

  it("lets saves through for good when the step is given up", LONG_TEST, async () => {
    await unlock_weak_session();
    server.online = false;
    await run_vault_step(PASSWORD);

    const { abandon } = hold_vault_step();

    const writer = track_writer();

    await settle();
    expect(writer.done).toBe(false);

    server.online = true;
    account.id = null;
    abandon();
    await writer.promise;
    window.dispatchEvent(new Event("online"));
    await settle();
    expect((await run_vault_step(PASSWORD)).status).toBe("skipped");

    const later = track_writer();

    await later.promise;
    expect(later.done).toBe(true);
    expect((await read_server_vault()).data_kek_random).toBeUndefined();
  });

  it("keeps the newer sign-in waiting when an earlier one is given up", LONG_TEST, async () => {
    const earlier = hold_vault_step();
    const newer = hold_vault_step();

    await unlock_weak_session();

    const writer = track_writer();

    earlier.abandon();
    await settle();
    expect(writer.done).toBe(false);

    newer.release();
    await writer.promise;
    expect((await read_server_vault()).data_kek_random).toBe(true);
  });

  it("writes nothing when the vault is closed during the step", LONG_TEST, async () => {
    await unlock_weak_session();

    const before = server.vault;

    server.on_read = () => clear_vault_from_memory();

    const outcome = await run_vault_step(PASSWORD);

    expect(outcome.status).toBe("skipped");
    expect(server.vault).toBe(before);
    expect(has_vault_in_memory()).toBe(false);
  });

  it("changes nothing while another account is the saved one", LONG_TEST, async () => {
    await unlock_weak_session();
    account.id = OTHER_USER_ID;

    const outcome = await run_vault_step(PASSWORD);

    expect(outcome).toEqual({ status: "skipped", reason: "no_account" });
    expect(is_first_storage_step_pending()).toBe(true);
    expect((await read_server_vault()).data_kek_random).toBeUndefined();

    account.id = USER_ID;
    expect((await run_vault_step(PASSWORD)).status).toBe("rotated");
    expect(is_first_storage_step_pending()).toBe(false);
  });

  it("checks the next account after the step of the previous one", LONG_TEST, async () => {
    await unlock_weak_session();

    const previous = run_vault_step(PASSWORD);

    clear_vault_from_memory();
    account.id = OTHER_USER_ID;
    await put_server_vault(weak_vault());
    prepare_storage_key_gate();
    await store_vault_in_memory(weak_vault(), PASSWORD, OTHER_USER_ID);

    const next = run_vault_step(PASSWORD);

    await previous;
    expect(is_first_storage_step_pending()).toBe(true);

    const outcome = await next;

    expect(outcome.status).toBe("rotated");
    expect(is_first_storage_step_pending()).toBe(false);
  });

  it("does not hold saves when no unlock registered the step", LONG_TEST, async () => {
    const vault = weak_vault();

    set_storage_key_runner(null);
    await store_vault_in_memory(vault, PASSWORD, USER_ID);

    const writer = track_writer();

    await writer.promise;

    expect(writer.done).toBe(true);
    expect(array_to_base64(writer.bytes!)).toBe(password_key_b64);
  });
});
