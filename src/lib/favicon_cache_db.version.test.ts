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

async function load_cache_db() {
  vi.resetModules();

  return import("./favicon_cache_db");
}

describe("favicon cache version", () => {
  let open_spy: ReturnType<typeof vi.spyOn>;
  let delete_spy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    open_spy = vi
      .spyOn(globalThis.indexedDB, "open")
      .mockImplementation(() => {
        throw new Error("unavailable");
      });
    delete_spy = vi
      .spyOn(globalThis.indexedDB, "deleteDatabase")
      .mockImplementation(() => ({}) as IDBOpenDBRequest);
  });

  afterEach(() => {
    open_spy.mockRestore();
    delete_spy.mockRestore();
  });

  it("stores sender pictures in a new database", async () => {
    const db = await load_cache_db();

    expect(db.FAVICON_DB_NAME).not.toBe("astermail_favicon_cache");
    expect(db.RETIRED_FAVICON_DB_NAMES).toContain("astermail_favicon_cache");

    await db.get_favicon_object_url("shop.example");

    expect(open_spy).toHaveBeenCalledWith(db.FAVICON_DB_NAME, 1);
  });

  it("deletes the database the previous version filled", async () => {
    const db = await load_cache_db();

    await db.get_favicon_object_url("shop.example");

    expect(delete_spy).toHaveBeenCalledWith("astermail_favicon_cache");
  });

  it("deletes the previous database again when the cache is purged", async () => {
    const db = await load_cache_db();

    await db.purge_favicon_cache();

    expect(delete_spy).toHaveBeenCalledWith("astermail_favicon_cache");
  });
});
