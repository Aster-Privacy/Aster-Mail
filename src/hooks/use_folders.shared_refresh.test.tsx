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
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

(
  globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const mocks = vi.hoisted(() => ({
  names: ["Work", "Travel", "Bills"],
}));

vi.mock("@/services/api/folders", () => ({
  list_all_folders: async () => ({
    data: {
      folders: mocks.names.map((name, index) => ({
        id: `folder-${index}`,
        folder_token: `token-${index}`,
        encrypted_name: btoa(name),
        name_nonce: "AAAAAAAAAAAAAAAA",
        is_system: false,
        folder_type: "custom",
        sort_order: index,
      })),
      total: mocks.names.length,
    },
    error: null,
  }),
  create_folder: vi.fn(),
  update_folder: vi.fn(),
  delete_folder: vi.fn(),
  bulk_reorder_folders: vi.fn(),
  get_folder_counts: async () => ({ data: { counts: [] }, error: null }),
}));

vi.mock("@/services/api/mail", () => ({
  add_mail_item_folder: vi.fn(),
  remove_mail_item_folder: vi.fn(),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({ identity_key: "identity" }),
  has_passphrase_in_memory: () => true,
  on_keys_ready: (callback: () => void) => {
    callback();

    return () => {};
  },
}));

vi.mock("@/services/crypto/legacy_keks", () => ({
  decrypt_account_context_with_fallback: async (
    _context: string,
    _key: CryptoKey,
    encrypted: Uint8Array,
  ) => encrypted,
}));

vi.mock("@/services/crypto/vault_key_recovery", () => ({
  recover_identity_texts_from_history: async () => [],
}));

vi.mock("@/contexts/auth_context", () => {
  const auth = { user: { id: "u1" } };

  return { use_auth_safe: () => auth };
});

vi.mock("@/lib/i18n/context", () => {
  const i18n = { t: (key: string) => key };

  return { use_i18n: () => i18n };
});

import { use_folders, clear_folders_cache } from "./use_folders";
import { emit_folders_changed } from "./mail_events";

const CONSUMERS = 4;

describe("use_folders shared refresh", () => {
  let container: HTMLDivElement;
  let root: Root;
  let lists: ReturnType<typeof use_folders>["state"]["folders"][];

  function Consumer({ index }: { index: number }) {
    lists[index] = use_folders().state.folders;

    return null;
  }

  async function pass(ms: number): Promise<void> {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, ms));
    });
  }

  beforeEach(async () => {
    clear_folders_cache();
    lists = [];
    mocks.names = ["Work", "Travel", "Bills"];
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    await act(async () => {
      root.render(
        Array.from({ length: CONSUMERS }, (_, index) =>
          createElement(Consumer, { key: index, index }),
        ),
      );
    });
    await pass(50);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
  });

  it("keeps the same list when a refetch changes nothing", async () => {
    const before = [...lists];

    act(() => emit_folders_changed());
    await pass(450);

    expect(before[0]).toHaveLength(3);
    lists.forEach((list, index) => expect(list).toBe(before[index]));
  });

  it("replaces only the folder that changed", async () => {
    const before = lists[0];

    mocks.names = ["Work", "Trips", "Bills"];
    act(() => emit_folders_changed());
    await pass(450);

    for (const list of lists) {
      expect(list[1].name).toBe("Trips");
      expect(list[0]).toBe(before[0]);
      expect(list[2]).toBe(before[2]);
    }
  });
});
