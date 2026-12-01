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
import { afterEach, describe, expect, it, vi } from "vitest";

import { replace_indexed_db } from "@/tests/fixtures/version_change_indexed_db";

type Handler = (() => void) | null;

type FakeRequest = {
  result: unknown;
  error: unknown;
  onerror: Handler;
  onsuccess: Handler;
  onupgradeneeded: Handler;
  onblocked: Handler;
};

function fake_request(): FakeRequest {
  return {
    result: null,
    error: null,
    onerror: null,
    onsuccess: null,
    onupgradeneeded: null,
    onblocked: null,
  };
}

function fake_db(row: unknown) {
  return {
    onversionchange: null as Handler,
    close: vi.fn(),
    objectStoreNames: { contains: () => true },
    transaction: () => {
      const tx = { oncomplete: null as Handler };

      return Object.assign(tx, {
        objectStore: () => ({
          get: () => {
            const request = fake_request();

            queueMicrotask(() => {
              request.result = row;
              request.onsuccess?.();
              tx.oncomplete?.();
            });

            return request;
          },
          put: () => {
            const request = fake_request();

            queueMicrotask(() => request.onsuccess?.());

            return request;
          },
        }),
      });
    },
  };
}

let restore_indexed_db: (() => void) | null = null;

function install_indexed_db(outcomes: Array<"fail" | "ok">, row: unknown) {
  const open = vi.fn(() => {
    const request = fake_request();
    const outcome = outcomes.shift() ?? "ok";

    queueMicrotask(() => {
      if (outcome === "fail") {
        request.error = new Error("open failed");
        request.onerror?.();

        return;
      }
      request.result = fake_db(row);
      request.onsuccess?.();
    });

    return request;
  });

  restore_indexed_db = replace_indexed_db({ open } as unknown as IDBFactory);

  return open;
}

async function load_module() {
  vi.resetModules();

  return import("./session_key_db");
}

describe("session key read", () => {
  afterEach(() => {
    restore_indexed_db?.();
    restore_indexed_db = null;
  });

  it("keeps the stored key when the first open fails", async () => {
    const stored = await crypto.subtle.generateKey(
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
    const open = install_indexed_db(["fail"], {
      id: "session_encryption_key",
      key: stored,
    });
    const { get_or_create_session_key } = await load_module();

    const key = await get_or_create_session_key();

    expect(key).toBe(stored);
    expect(open).toHaveBeenCalledTimes(2);
  });

  it("creates a key only when the row is missing", async () => {
    const open = install_indexed_db([], undefined);
    const { get_or_create_session_key } = await load_module();

    const key = await get_or_create_session_key();

    expect(key).toBeTruthy();
    expect(open).toHaveBeenCalledTimes(2);
  });
});
