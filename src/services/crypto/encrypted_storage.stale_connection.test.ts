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
import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
}));

const master = {} as CryptoKey;

async function load_storage() {
  vi.resetModules();

  return import("./encrypted_storage");
}

function current_connection(): IDBDatabase {
  const requests = vi.mocked(indexedDB.open).mock.results;

  return (requests[requests.length - 1].value as IDBOpenDBRequest).result;
}

function closing_connection_error(): DOMException {
  return new DOMException("connection is closing", "InvalidStateError");
}

describe("encrypted storage stale connection recovery", () => {
  beforeEach(() => {
    vi.mocked(indexedDB.open).mockClear();
  });

  it("reopens the database when a read hits a closed connection", async () => {
    const { encrypted_get, encrypted_set } = await load_storage();

    await encrypted_set("pin", { value: 1 }, master);

    const connection = current_connection();
    const opens_before = vi.mocked(indexedDB.open).mock.calls.length;

    vi.spyOn(connection, "transaction").mockImplementationOnce(() => {
      throw closing_connection_error();
    });

    expect(await encrypted_get("pin", master)).toEqual({ value: 1 });
    expect(vi.mocked(indexedDB.open).mock.calls.length).toBe(opens_before + 1);
  });

  it("reopens the database when a write hits a closed connection", async () => {
    const { encrypted_get, encrypted_set } = await load_storage();

    await encrypted_set("first", { value: 1 }, master);

    const connection = current_connection();

    vi.spyOn(connection, "transaction").mockImplementationOnce(() => {
      throw closing_connection_error();
    });

    await encrypted_set("second", { value: 2 }, master);

    expect(await encrypted_get("second", master)).toEqual({ value: 2 });
  });

  it("still rejects other storage errors", async () => {
    const { encrypted_get, encrypted_set } = await load_storage();

    await encrypted_set("kept", { value: 1 }, master);

    vi.spyOn(current_connection(), "transaction").mockImplementationOnce(() => {
      throw new DOMException("denied", "SecurityError");
    });

    await expect(encrypted_get("kept", master)).rejects.toThrow();
  });
});
