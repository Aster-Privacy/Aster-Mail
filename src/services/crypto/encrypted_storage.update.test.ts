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
  encrypted_get,
  encrypted_set,
  encrypted_update,
} from "./encrypted_storage";

const database = create_transactional_indexed_db();

Object.assign(globalThis.indexedDB, {
  open: database.factory.open,
  deleteDatabase: database.factory.deleteDatabase,
});

const master = {} as CryptoKey;

describe("encrypted_update", () => {
  beforeEach(async () => {
    await encrypted_clear_all();
  });

  it("applies overlapping updates one after another without losing either", async () => {
    await encrypted_set("counter", { count: 0 }, master);

    const seen: number[] = [];
    const bump = (current: { count: number } | null) => {
      const count = current?.count ?? -1;

      seen.push(count);

      return { count: count + 1 };
    };

    await Promise.all([
      encrypted_update("counter", bump, master),
      encrypted_update("counter", bump, master),
    ]);

    expect(await encrypted_get("counter", master)).toEqual({ count: 2 });
    expect(seen).toContain(1);
  });

  it("does not write when the build step refuses", async () => {
    await encrypted_set("guarded", { value: "kept" }, master);

    await expect(
      encrypted_update(
        "guarded",
        () => {
          throw new Error("refused");
        },
        master,
      ),
    ).rejects.toThrow("refused");

    expect(await encrypted_get("guarded", master)).toEqual({ value: "kept" });
  });

  it("creates an entry that was absent", async () => {
    await encrypted_update(
      "fresh",
      (current: unknown) => ({ was_absent: current === null }),
      master,
    );

    expect(await encrypted_get("fresh", master)).toEqual({ was_absent: true });
  });
});
