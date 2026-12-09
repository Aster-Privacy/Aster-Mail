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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const invoke_mock = vi.fn();

vi.mock("@tauri-apps/api/core", () => ({
  invoke: (cmd: string, args?: Record<string, unknown>) =>
    args === undefined ? invoke_mock(cmd) : invoke_mock(cmd, args),
}));

type Handler = ((event: { preventDefault: () => void }) => void) | null;

interface FakeRequest {
  result: unknown;
  error: Error | null;
  onsuccess: Handler;
  onerror: Handler;
  onblocked?: Handler;
  onupgradeneeded?: Handler;
}

const stored = new Map<string, unknown>();
let failing_reads = 0;
const failing_reads_for = new Map<string, number>();

function fake_request(): FakeRequest {
  return { result: undefined, error: null, onsuccess: null, onerror: null };
}

function later(fn: () => void): void {
  setTimeout(fn, 0);
}

function fake_transaction() {
  const tx = {
    error: null as Error | null,
    oncomplete: null as (() => void) | null,
    onabort: null as (() => void) | null,
    onerror: null as (() => void) | null,
    pending: 0,
    finish() {
      if (tx.pending === 0) later(() => tx.oncomplete?.());
    },
    objectStore() {
      return {
        get(id: string) {
          const request = fake_request();

          tx.pending += 1;
          later(() => {
            tx.pending -= 1;
            const failing_for_id = failing_reads_for.get(id) ?? 0;

            if (failing_for_id > 0) failing_reads_for.set(id, failing_for_id - 1);
            if (failing_for_id > 0 || failing_reads > 0) {
              if (failing_for_id === 0) failing_reads -= 1;
              request.error = new Error("read failed");
              request.onerror?.({ preventDefault: () => undefined });
              tx.onerror?.();
            } else {
              request.result = stored.get(id);
              request.onsuccess?.({ preventDefault: () => undefined });
            }
            tx.finish();
          });

          return request;
        },
        put(value: unknown, id: string) {
          stored.set(id, value);
        },
        add(value: unknown, id: string) {
          const request = fake_request();

          tx.pending += 1;
          later(() => {
            tx.pending -= 1;
            if (stored.has(id)) {
              let prevented = false;

              request.error = new Error("ConstraintError");
              request.onerror?.({
                preventDefault: () => {
                  prevented = true;
                },
              });
              if (!prevented) {
                tx.onabort?.();

                return;
              }
            } else {
              stored.set(id, value);
              request.onsuccess?.({ preventDefault: () => undefined });
            }
            tx.finish();
          });

          return request;
        },
        delete(id: string) {
          stored.delete(id);
          tx.finish();
        },
      };
    },
  };

  return tx;
}

function install_fake_indexed_db(): void {
  const db = {
    objectStoreNames: { contains: () => true },
    transaction: () => fake_transaction(),
    close: () => undefined,
  };

  (globalThis as unknown as Record<string, unknown>).indexedDB = {
    open() {
      const request = fake_request();

      later(() => {
        request.result = db;
        request.onsuccess?.({ preventDefault: () => undefined });
      });

      return request;
    },
    deleteDatabase() {
      const request = fake_request();

      later(() => {
        stored.clear();
        request.onsuccess?.({ preventDefault: () => undefined });
      });

      return request;
    },
  };
}

async function make_key(): Promise<CryptoKey> {
  return crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, [
    "encrypt",
    "decrypt",
  ]);
}

function fail_encrypt_times(count: number) {
  const original = crypto.subtle.encrypt.bind(crypto.subtle);
  let remaining = count;

  return vi
    .spyOn(crypto.subtle, "encrypt")
    .mockImplementation((...args: Parameters<SubtleCrypto["encrypt"]>) => {
      if (remaining > 0) {
        remaining -= 1;

        return Promise.reject(new Error("encrypt failed"));
      }

      return original(...args);
    });
}

const PRIMARY = "device_wrap_key_v2";
const SPARE = "device_wrap_key_v2_spare_1";

function record_old_failures(): void {
  const now = Date.now();

  localStorage.setItem(
    "astermail_wrap_key_failure",
    JSON.stringify({ first: now - 3_600_000, count: 2, last: now - 600_000 }),
  );
}

function fail_encrypt_for(failing: CryptoKey) {
  const original = crypto.subtle.encrypt.bind(crypto.subtle);

  return vi
    .spyOn(crypto.subtle, "encrypt")
    .mockImplementation((...args: Parameters<SubtleCrypto["encrypt"]>) =>
      args[1] === failing
        ? Promise.reject(new Error("encrypt failed"))
        : original(...args),
    );
}

beforeEach(() => {
  vi.resetModules();
  localStorage.clear();
  stored.clear();
  failing_reads = 0;
  failing_reads_for.clear();
  invoke_mock.mockReset();
  invoke_mock.mockResolvedValue(undefined);
  install_fake_indexed_db();
  (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__ = {};
});

afterEach(() => {
  vi.restoreAllMocks();
  delete (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__;
});

describe("device wrap key store", () => {
  it("keeps the stored key when one self-test fails", async () => {
    const existing = await make_key();

    stored.set("device_wrap_key_v2", existing);
    fail_encrypt_times(1);
    const module = await import("./device_key_store");

    await expect(module.get_device_wrap_key()).resolves.toBe(existing);
    expect(stored.get("device_wrap_key_v2")).toBe(existing);
  });

  it("keeps the stored key when one read fails", async () => {
    const existing = await make_key();

    stored.set("device_wrap_key_v2", existing);
    failing_reads = 1;
    const module = await import("./device_key_store");

    await expect(module.get_device_wrap_key()).resolves.toBe(existing);
    expect(stored.get("device_wrap_key_v2")).toBe(existing);
  });

  it("keeps a stored key that fails every self-test", async () => {
    const existing = await make_key();

    stored.set(PRIMARY, existing);
    fail_encrypt_times(3);
    const module = await import("./device_key_store");

    await expect(module.get_device_wrap_key()).resolves.toBeNull();
    expect(stored.get(PRIMARY)).toBe(existing);
    expect(stored.size).toBe(1);
    expect(invoke_mock).not.toHaveBeenCalled();
  });

  it("keeps a stored key that cannot be read at all", async () => {
    const existing = await make_key();

    stored.set(PRIMARY, existing);
    failing_reads = 1000;
    const module = await import("./device_key_store");

    await expect(module.get_device_wrap_key()).resolves.toBeNull();
    expect(stored.get(PRIMARY)).toBe(existing);
    expect(stored.size).toBe(1);
    expect(invoke_mock).not.toHaveBeenCalled();
  });

  it("keeps a stored record that does not come back as a key", async () => {
    const record = {};

    stored.set(PRIMARY, record);
    const module = await import("./device_key_store");

    await expect(module.get_device_wrap_key()).resolves.toBeNull();
    expect(stored.get(PRIMARY)).toBe(record);
    expect(stored.size).toBe(1);
  });

  it("adds a spare key beside a key that keeps failing", async () => {
    const existing = await make_key();

    stored.set(PRIMARY, existing);
    record_old_failures();
    fail_encrypt_for(existing);
    const module = await import("./device_key_store");
    const key = await module.get_device_wrap_key();

    expect(key).not.toBeNull();
    expect(key).not.toBe(existing);
    expect(stored.get(PRIMARY)).toBe(existing);
    expect(stored.get(SPARE)).toBe(key);
    expect(invoke_mock).not.toHaveBeenCalled();
  });

  it("keeps offering the first key once it works beside a spare", async () => {
    const existing = await make_key();
    const spare = await make_key();

    stored.set(PRIMARY, existing);
    stored.set(SPARE, spare);
    const module = await import("./device_key_store");

    await expect(module.get_device_wrap_key()).resolves.toBe(spare);
    await expect(module.get_other_device_wrap_keys()).resolves.toEqual([
      existing,
    ]);
  });

  it("reports a partial key set when one slot cannot be read", async () => {
    const existing = await make_key();
    const spare = await make_key();

    stored.set(PRIMARY, existing);
    stored.set(SPARE, spare);
    failing_reads_for.set(SPARE, 3);
    const module = await import("./device_key_store");

    await expect(module.get_device_wrap_key()).resolves.toBe(existing);
    expect(module.device_wrap_keys_incomplete()).toBe(true);
    expect(stored.get(SPARE)).toBe(spare);
  });

  it("still opens saved data when the slot holding its key misreads once", async () => {
    const existing = await make_key();
    const spare = await make_key();
    const nonce = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: nonce },
      spare,
      new TextEncoder().encode("saved accounts"),
    );
    const to_base64 = (bytes: Uint8Array) =>
      btoa(String.fromCharCode(...bytes));
    const payload = JSON.stringify({
      v: 2,
      n: to_base64(nonce),
      c: to_base64(new Uint8Array(ciphertext)),
    });

    stored.set(PRIMARY, existing);
    stored.set(SPARE, spare);
    failing_reads_for.set(SPARE, 3);
    const storage = await import("./secure_storage");

    await expect(storage.device_decrypt(payload)).resolves.toBe(
      "saved accounts",
    );
  });

  it("does not reset the keychain when a new key fails once", async () => {
    fail_encrypt_times(1);
    const module = await import("./device_key_store");
    const key = await module.get_device_wrap_key();

    expect(key).not.toBeNull();
    expect(invoke_mock).not.toHaveBeenCalled();
  });

  it("resets the keychain when a new key never works", async () => {
    fail_encrypt_times(100);
    const module = await import("./device_key_store");

    await expect(module.get_device_wrap_key()).resolves.toBeNull();
    expect(invoke_mock).toHaveBeenCalledWith("reset_webkit_crypto_keychain");
  });
});

function emulated_key(): object {
  return Object.freeze({
    type: "secret",
    algorithm: Object.freeze({ name: "AES-GCM", length: 256 }),
    extractable: false,
    usages: Object.freeze(["encrypt", "decrypt"]),
  });
}

function emulate_subtle_keys(): void {
  const original = crypto.subtle.generateKey.bind(crypto.subtle);

  vi.spyOn(crypto.subtle, "generateKey").mockImplementation(((
    ...args: Parameters<SubtleCrypto["generateKey"]>
  ) =>
    (args[0] as { name?: string }).name === "AES-GCM"
      ? Promise.resolve(emulated_key())
      : original(...args)) as SubtleCrypto["generateKey"]);
}

const sealed_box = new Map<string, string>();
let keychain_refuses = false;

function install_native_seal(): void {
  sealed_box.clear();
  keychain_refuses = false;
  invoke_mock.mockImplementation(
    async (cmd: string, args?: Record<string, unknown>) => {
      if (cmd === "device_seal_local_secret") {
        if (keychain_refuses) throw new Error("keychain_store_failed");
        const handle = `h${sealed_box.size}x`;

        sealed_box.set(handle, args?.valueB64 as string);

        return handle;
      }
      if (cmd === "device_open_local_secret") {
        if (keychain_refuses) throw new Error("keychain_unavailable");

        return sealed_box.get(args?.sealedB64 as string) ?? null;
      }

      return undefined;
    },
  );
}

async function seal_text(key: CryptoKey, text: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(text),
  );

  return { iv, data };
}

async function open_text(
  key: CryptoKey,
  sealed: { iv: Uint8Array; data: ArrayBuffer },
): Promise<string> {
  const plain = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: sealed.iv },
    key,
    sealed.data,
  );

  return new TextDecoder().decode(plain);
}

describe("device wrap key store with emulated web crypto keys", () => {
  beforeEach(() => {
    emulate_subtle_keys();
    install_native_seal();
  });

  it("keeps the wrap key in the native store instead of an empty record", async () => {
    const module = await import("./device_key_store");
    const key = await module.get_device_wrap_key();

    expect(key).not.toBeNull();
    expect(stored.get(PRIMARY)).toMatch(/^n1:[A-Za-z0-9_-]+$/);
    expect(sealed_box.size).toBe(1);
    expect(invoke_mock).not.toHaveBeenCalledWith("reset_webkit_crypto_keychain");
  });

  it("opens the same wrap key after a relaunch", async () => {
    const first_launch = await import("./device_key_store");
    const first_key = await first_launch.get_device_wrap_key();
    const sealed = await seal_text(first_key as CryptoKey, "roster");

    vi.resetModules();
    const second_launch = await import("./device_key_store");
    const second_key = await second_launch.get_device_wrap_key();

    expect(second_key).not.toBeNull();
    await expect(open_text(second_key as CryptoKey, sealed)).resolves.toBe(
      "roster",
    );
    expect(sealed_box.size).toBe(1);
  });

  it("replaces a key record that was stored without its key material", async () => {
    stored.set(PRIMARY, emulated_key());
    localStorage.setItem(
      "astermail_wrap_key_failure",
      JSON.stringify({ first: Date.now(), count: 1, last: Date.now() }),
    );
    const module = await import("./device_key_store");
    const key = await module.get_device_wrap_key();

    expect(key).not.toBeNull();
    expect(stored.get(PRIMARY)).toMatch(/^n1:/);
    expect(stored.size).toBe(1);
    expect(localStorage.getItem("astermail_wrap_key_failure")).toBeNull();
    expect(invoke_mock).not.toHaveBeenCalledWith("reset_webkit_crypto_keychain");
  });

  it("replaces every empty key record left by earlier launches", async () => {
    stored.set(PRIMARY, emulated_key());
    stored.set(SPARE, emulated_key());
    const module = await import("./device_key_store");

    await expect(module.get_device_wrap_key()).resolves.not.toBeNull();
    await expect(module.get_other_device_wrap_keys()).resolves.toEqual([]);
    expect(stored.get(PRIMARY)).toMatch(/^n1:/);
    expect(stored.has(SPARE)).toBe(false);
  });

  it("keeps a sealed key while the keychain refuses to open it", async () => {
    const first_launch = await import("./device_key_store");

    await first_launch.get_device_wrap_key();
    const record = stored.get(PRIMARY);

    keychain_refuses = true;
    vi.resetModules();
    const second_launch = await import("./device_key_store");

    await expect(second_launch.get_device_wrap_key()).resolves.toBeNull();
    expect(stored.get(PRIMARY)).toBe(record);
    expect(stored.size).toBe(1);

    keychain_refuses = false;
    second_launch.clear_device_wrap_key_cache();
    await expect(second_launch.get_device_wrap_key()).resolves.not.toBeNull();
    expect(stored.get(PRIMARY)).toBe(record);
  });

  it("stores nothing when the keychain cannot seal a new key", async () => {
    keychain_refuses = true;
    const module = await import("./device_key_store");

    await expect(module.get_device_wrap_key()).resolves.toBeNull();
    expect(stored.size).toBe(0);
    expect(invoke_mock).not.toHaveBeenCalledWith("reset_webkit_crypto_keychain");
  });
});
