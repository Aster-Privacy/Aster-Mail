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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("@/services/crypto/key_manager_pgp", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/key_manager_pgp")
  >()),
  decrypt_message_with_any_key: vi.fn(),
}));

vi.mock("@/services/error_reporter", async (import_original) => ({
  ...(await import_original<typeof import("@/services/error_reporter")>()),
  report_client_error: vi.fn(),
}));

import { report_client_error } from "@/services/error_reporter";
import { decrypt_message_with_any_key } from "@/services/crypto/key_manager_pgp";

class fake_worker {
  static instances: fake_worker[] = [];
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: ErrorEvent) => void) | null = null;
  onmessageerror: ((event: MessageEvent) => void) | null = null;
  posted: unknown[] = [];
  terminated = false;

  constructor() {
    fake_worker.instances.push(this);
  }

  postMessage(message: unknown): void {
    this.posted.push(message);
  }

  terminate(): void {
    this.terminated = true;
  }
}

async function load_pool() {
  vi.resetModules();

  return import("./pgp_decrypt_pool");
}

describe("decrypt_pgp_message_parallel", () => {
  beforeEach(() => {
    fake_worker.instances = [];
    vi.stubGlobal("Worker", fake_worker);
    vi.stubGlobal("navigator", { hardwareConcurrency: 2 });
    vi.mocked(decrypt_message_with_any_key).mockReset();
    vi.mocked(decrypt_message_with_any_key).mockResolvedValue("fallback");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("resolves with the worker plaintext", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const promise = decrypt_pgp_message_parallel("cipher", ["key"], "pass");
    const worker = fake_worker.instances[0];
    const request = worker.posted[0] as { id: number };

    worker.onmessage?.({
      data: { id: request.id, plaintext: "hello" },
    } as MessageEvent);

    await expect(promise).resolves.toBe("hello");
    expect(decrypt_message_with_any_key).not.toHaveBeenCalled();
  });

  it("rejects without an in-thread retry when the worker cannot decrypt", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const promise = decrypt_pgp_message_parallel("cipher", ["key"], "pass");
    const worker = fake_worker.instances[0];
    const request = worker.posted[0] as { id: number };

    worker.onmessage?.({
      data: { id: request.id, error: "decrypt_failed" },
    } as MessageEvent);

    await expect(promise).rejects.toThrow("decrypt_failed");
    expect(decrypt_message_with_any_key).not.toHaveBeenCalled();
  });

  it("falls back in-thread and tears down the pool on worker error", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const first = decrypt_pgp_message_parallel("cipher", ["key"], "pass");
    const worker = fake_worker.instances[0];

    worker.onerror?.(new ErrorEvent("error", { message: "boom" }));

    await expect(first).resolves.toBe("fallback");
    expect(fake_worker.instances.every((w) => w.terminated)).toBe(true);

    const created_before = fake_worker.instances.length;

    await expect(
      decrypt_pgp_message_parallel("cipher", ["key"], "pass"),
    ).resolves.toBe("fallback");
    expect(fake_worker.instances.length).toBe(created_before);
    expect(decrypt_message_with_any_key).toHaveBeenCalledTimes(2);
  });

  it("keeps a worker failure off the page and names it once", async () => {
    vi.mocked(report_client_error).mockClear();

    const { decrypt_pgp_message_parallel } = await load_pool();
    const promise = decrypt_pgp_message_parallel("cipher", ["key"], "pass");
    const event = new ErrorEvent("error", {
      message: "boom",
      cancelable: true,
    });

    fake_worker.instances[0].onerror?.(event);

    await expect(promise).resolves.toBe("fallback");
    expect(event.defaultPrevented).toBe(true);
    expect(report_client_error).toHaveBeenCalledTimes(1);
    expect(report_client_error).toHaveBeenCalledWith({
      feature: "crypto_keys",
      error_code: "decrypt_worker_failed",
      severity: "warn",
    });
  });

  it("falls back in-thread on messageerror", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const promise = decrypt_pgp_message_parallel("cipher", ["key"], "pass");
    const worker = fake_worker.instances[0];

    worker.onmessageerror?.(new MessageEvent("messageerror"));

    await expect(promise).resolves.toBe("fallback");
  });

  it("falls back in-thread when the worker never replies", async () => {
    vi.useFakeTimers();

    const { decrypt_pgp_message_parallel } = await load_pool();
    const promise = decrypt_pgp_message_parallel("cipher", ["key"], "pass");

    await vi.advanceTimersByTimeAsync(60_000);

    await expect(promise).resolves.toBe("fallback");
    expect(decrypt_message_with_any_key).toHaveBeenCalledTimes(1);
  });

  it("terminates every worker and drops pending work when the vault is cleared", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const { clear_vault_from_memory } =
      await import("@/services/crypto/memory_key_store");
    const pending = [1, 2].map(() =>
      decrypt_pgp_message_parallel("cipher", ["key"], "pass"),
    );
    const before = [...fake_worker.instances];

    expect(before.length).toBe(2);

    clear_vault_from_memory();

    for (const request of pending) {
      await expect(request).rejects.toThrow("vault was cleared");
    }
    expect(before.every((w) => w.terminated)).toBe(true);
    expect(before.every((w) => w.onmessage === null)).toBe(true);
    expect(decrypt_message_with_any_key).not.toHaveBeenCalled();
  });

  it("terminates the workers when the vault is cleared for the same owner", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const { clear_vault_from_memory } =
      await import("@/services/crypto/memory_key_store");

    void decrypt_pgp_message_parallel("cipher", ["key"], "pass").catch(
      () => undefined,
    );

    const before = [...fake_worker.instances];

    clear_vault_from_memory({ keep_account_keys: true });

    expect(before.every((w) => w.terminated)).toBe(true);
  });

  it("starts fresh workers for the next unlock after a vault clear", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const { clear_vault_from_memory } =
      await import("@/services/crypto/memory_key_store");

    void decrypt_pgp_message_parallel("cipher", ["key"], "pass").catch(
      () => undefined,
    );

    const before = [...fake_worker.instances];

    clear_vault_from_memory();

    const promise = decrypt_pgp_message_parallel("cipher", ["key"], "pass");
    const fresh = fake_worker.instances.filter((w) => !before.includes(w));

    expect(fresh.length).toBe(1);
    expect(fresh.every((w) => !w.terminated)).toBe(true);

    const request = fresh[0].posted[0] as { id: number };

    fresh[0].onmessage?.({
      data: { id: request.id, plaintext: "hello" },
    } as MessageEvent);

    await expect(promise).resolves.toBe("hello");
  });
});

describe("idle worker release", () => {
  beforeEach(() => {
    fake_worker.instances = [];
    vi.stubGlobal("Worker", fake_worker);
    vi.stubGlobal("navigator", { hardwareConcurrency: 2 });
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  const reply = (worker: fake_worker, index: number) => {
    const request = worker.posted[index] as { id: number };

    worker.onmessage?.({
      data: { id: request.id, plaintext: "hello" },
    } as MessageEvent);
  };

  it("terminates the workers once they have been idle", async () => {
    const { decrypt_pgp_message_parallel, IDLE_RELEASE_MS } = await load_pool();
    const promise = decrypt_pgp_message_parallel("cipher", ["key"], "pass");

    await vi.advanceTimersByTimeAsync(0);
    reply(fake_worker.instances[0], 0);
    await promise;

    await vi.advanceTimersByTimeAsync(IDLE_RELEASE_MS - 1);
    expect(fake_worker.instances.some((w) => w.terminated)).toBe(false);

    await vi.advanceTimersByTimeAsync(1);
    expect(fake_worker.instances.every((w) => w.terminated)).toBe(true);
  });

  it("keeps the workers while a request is still running", async () => {
    const { decrypt_pgp_message_parallel, IDLE_RELEASE_MS } = await load_pool();
    const first = decrypt_pgp_message_parallel("cipher", ["key"], "pass");

    await vi.advanceTimersByTimeAsync(0);

    const second = decrypt_pgp_message_parallel("cipher", ["key"], "pass");

    await vi.advanceTimersByTimeAsync(0);
    reply(fake_worker.instances[0], 0);
    await first;
    await vi.advanceTimersByTimeAsync(IDLE_RELEASE_MS - 1);
    expect(fake_worker.instances.some((w) => w.terminated)).toBe(false);

    reply(fake_worker.instances[1], 0);
    await second;
  });

  it("starts new workers for the next message", async () => {
    const { decrypt_pgp_message_parallel, IDLE_RELEASE_MS } = await load_pool();
    const first = decrypt_pgp_message_parallel("cipher", ["key"], "pass");

    await vi.advanceTimersByTimeAsync(0);
    reply(fake_worker.instances[0], 0);
    await first;
    await vi.advanceTimersByTimeAsync(IDLE_RELEASE_MS);

    const next = decrypt_pgp_message_parallel("cipher", ["key"], "pass");

    await vi.advanceTimersByTimeAsync(0);
    expect(fake_worker.instances).toHaveLength(2);
    reply(fake_worker.instances[1], 0);
    await expect(next).resolves.toBe("hello");
  });
});

describe("starting workers on demand", () => {
  beforeEach(() => {
    fake_worker.instances = [];
    vi.stubGlobal("Worker", fake_worker);
    vi.stubGlobal("navigator", { hardwareConcurrency: 4 });
    vi.useFakeTimers();
    vi.mocked(decrypt_message_with_any_key).mockReset();
    vi.mocked(decrypt_message_with_any_key).mockResolvedValue("fallback");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  const reply = (worker: fake_worker, index: number) => {
    const request = worker.posted[index] as { id: number };

    worker.onmessage?.({
      data: { id: request.id, plaintext: "hello" },
    } as MessageEvent);
  };

  it("starts one worker for one message and reuses it for the next", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();

    for (let index = 0; index < 3; index++) {
      const promise = decrypt_pgp_message_parallel("cipher", ["key"], "pass");

      expect(fake_worker.instances).toHaveLength(1);
      reply(fake_worker.instances[0], index);
      await expect(promise).resolves.toBe("hello");
    }
  });

  it("adds a worker for each waiting message and stops at the limit", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const counts = Array.from({ length: 12 }, () => {
      void decrypt_pgp_message_parallel("cipher", ["key"], "pass");

      return fake_worker.instances.length;
    });

    expect(counts).toEqual([1, 2, 3, 4, 4, 4, 4, 4, 4, 4, 4, 4]);
    expect(fake_worker.instances.map((w) => w.posted.length)).toEqual([
      3, 3, 3, 3,
    ]);
  });

  it("stops using a worker that never replied", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const stuck = decrypt_pgp_message_parallel("cipher", ["key"], "pass");
    const other = decrypt_pgp_message_parallel("cipher", ["key"], "pass");

    reply(fake_worker.instances[1], 0);
    await expect(other).resolves.toBe("hello");
    await vi.advanceTimersByTimeAsync(60_000);
    await expect(stuck).resolves.toBe("fallback");
    expect(fake_worker.instances.map((w) => w.terminated)).toEqual([
      true,
      false,
    ]);

    const next = decrypt_pgp_message_parallel("cipher", ["key"], "pass");

    expect(fake_worker.instances).toHaveLength(2);
    reply(fake_worker.instances[1], 1);
    await expect(next).resolves.toBe("hello");
  });

  it("stops using a worker that hung after an earlier reply", async () => {
    vi.stubGlobal("navigator", { hardwareConcurrency: 2 });

    const { decrypt_pgp_message_parallel } = await load_pool();
    const pending = Array.from({ length: 3 }, () =>
      decrypt_pgp_message_parallel("cipher", ["key"], "pass"),
    );
    const worker = fake_worker.instances[0];

    await vi.advanceTimersByTimeAsync(5_000);
    reply(worker, 0);
    await vi.advanceTimersByTimeAsync(55_000);
    await expect(pending[2]).resolves.toBe("fallback");
    expect(worker.terminated).toBe(true);
  });

  it("keeps a busy worker that is still replying", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const pending = Array.from({ length: 5 }, () =>
      decrypt_pgp_message_parallel("cipher", ["key"], "pass"),
    );
    const worker = fake_worker.instances[0];

    expect(worker.posted).toHaveLength(2);
    await vi.advanceTimersByTimeAsync(50_000);
    fake_worker.instances.forEach((w) => reply(w, 0));
    await vi.advanceTimersByTimeAsync(10_000);
    await expect(pending[4]).resolves.toBe("fallback");
    expect(worker.terminated).toBe(false);
  });

  it("keeps the working workers when an added one fails to load", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const first = decrypt_pgp_message_parallel("cipher", ["key"], "pass");
    const second = decrypt_pgp_message_parallel("cipher", ["key"], "pass");
    const [working, broken] = fake_worker.instances;

    broken.onerror?.(new ErrorEvent("error", { message: "load failed" }));
    await expect(second).resolves.toBe("fallback");
    expect(broken.terminated).toBe(true);
    expect(working.terminated).toBe(false);

    const third = decrypt_pgp_message_parallel("cipher", ["key"], "pass");

    expect(fake_worker.instances).toHaveLength(2);
    reply(working, 0);
    reply(working, 1);
    await expect(first).resolves.toBe("hello");
    await expect(third).resolves.toBe("hello");
  });

  it("keeps working with the workers it has when another cannot start", async () => {
    const { decrypt_pgp_message_parallel } = await load_pool();
    const pending = [decrypt_pgp_message_parallel("cipher", ["key"], "pass")];

    vi.stubGlobal(
      "Worker",
      class {
        constructor() {
          throw new Error("no more workers");
        }
      },
    );
    pending.push(decrypt_pgp_message_parallel("cipher", ["key"], "pass"));

    const worker = fake_worker.instances[0];

    expect(worker.posted).toHaveLength(2);
    [0, 1].forEach((index) => reply(worker, index));
    await expect(Promise.all(pending)).resolves.toEqual(["hello", "hello"]);
  });
});
