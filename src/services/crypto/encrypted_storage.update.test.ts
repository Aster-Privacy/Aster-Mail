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

import { create_transactional_indexed_db } from "@/tests/fixtures/transactional_indexed_db";

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_derived_encryption_key: () => new Uint8Array(32).fill(5),
}));

import {
  encrypted_clear_all,
  encrypted_delete,
  encrypted_get,
  encrypted_set,
  encrypted_update,
} from "./encrypted_storage";

const database = create_transactional_indexed_db();

Object.assign(globalThis.indexedDB, {
  open: database.factory.open,
  deleteDatabase: database.factory.deleteDatabase,
});


describe("encrypted_update", () => {
  beforeEach(async () => {
    await encrypted_clear_all();
  });

  it("applies overlapping updates one after another without losing either", async () => {
    await encrypted_set("counter", { count: 0 });

    const seen: number[] = [];
    const bump = (current: { count: number } | null) => {
      const count = current?.count ?? -1;

      seen.push(count);

      return { count: count + 1 };
    };

    await Promise.all([
      encrypted_update("counter", bump),
      encrypted_update("counter", bump),
    ]);

    expect(await encrypted_get("counter")).toEqual({ count: 2 });
    expect(seen).toContain(1);
  });

  it("does not write when the build step refuses", async () => {
    await encrypted_set("guarded", { value: "kept" });

    await expect(
      encrypted_update(
        "guarded",
        () => {
          throw new Error("refused");
        },
      ),
    ).rejects.toThrow("refused");

    expect(await encrypted_get("guarded")).toEqual({ value: "kept" });
  });

  it("creates an entry that was absent", async () => {
    await encrypted_update(
      "fresh",
      (current: unknown) => ({ was_absent: current === null }),
    );

    expect(await encrypted_get("fresh")).toEqual({ was_absent: true });
  });
});

describe("encrypted_set and encrypted_delete", () => {
  it("rejects a write whose transaction is aborted", async () => {
    await encrypted_set("entry", { value: "kept" });
    database.abort_next_write();

    await expect(encrypted_set("entry", { value: "new" })).rejects.toThrow(
      "Failed to store encrypted data",
    );
    expect(await encrypted_get("entry")).toEqual({ value: "kept" });
  });

  it("rejects a delete whose transaction is aborted", async () => {
    await encrypted_set("entry", { value: "kept" });
    database.abort_next_write();

    await expect(encrypted_delete("entry")).rejects.toThrow(
      "Failed to delete encrypted data",
    );
    expect(await encrypted_get("entry")).toEqual({ value: "kept" });
  });
});
