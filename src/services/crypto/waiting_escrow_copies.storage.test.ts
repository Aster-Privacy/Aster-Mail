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

const OWNER = "11111111-2222-4333-8444-555555555555";

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "11111111-2222-4333-8444-555555555555",
  get_vault_account_epoch: () => 1,
  get_derived_encryption_key: () => new Uint8Array(32).fill(5),
  get_vault_from_memory: () => null,
}));

import { account_write_epoch } from "./account_write_gate";
import { encrypted_clear_all, encrypted_get } from "./encrypted_storage";
import { ESCROW_WAITING_PREFIX, scoped_storage_name } from "./storage_key_names";
import { hold_escrow_copy } from "./waiting_escrow_copies";

const database = create_transactional_indexed_db();

Object.assign(globalThis.indexedDB, {
  open: database.factory.open,
  deleteDatabase: database.factory.deleteDatabase,
});

describe("the list of waiting copies", () => {
  beforeEach(async () => {
    await encrypted_clear_all();
  });

  it("keeps every message of a long conversation opened at once", async () => {
    const keys = Array.from({ length: 20 }, (_, index) => `m${index}`);
    const held = await Promise.allSettled(
      keys.map((key) =>
        hold_escrow_copy(
          key,
          {
            binding: {
              sender: "dana@astermail.org",
              conversation_id: "conversation-1",
              owner_id: OWNER,
            },
            unconfirmed_sender: false,
            downgraded: false,
            opening: {},
          },
          account_write_epoch(),
        ),
      ),
    );
    const list = await encrypted_get<Record<string, unknown>>(
      await scoped_storage_name(ESCROW_WAITING_PREFIX, OWNER, "list"),
    );

    expect(held.every((result) => result.status === "fulfilled")).toBe(true);
    expect(Object.keys(list ?? {}).sort()).toEqual([...keys].sort());
  });
});
