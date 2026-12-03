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

const hoisted = vi.hoisted(() => ({
  folders: [] as Record<string, unknown>[],
  recover: vi.fn(async (): Promise<string[]> => []),
}));

vi.mock("@/services/api/folders", () => ({
  list_folders: async () => ({
    data: { folders: hoisted.folders, total: hoisted.folders.length },
    error: null,
  }),
  list_all_folders: async () => ({
    data: { folders: hoisted.folders, total: hoisted.folders.length },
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
  get_vault_from_memory: () => ({
    identity_key: "current-text",
    previous_keys: [],
    legacy_identity_keys: ["legacy-text"],
  }),
  has_passphrase_in_memory: () => true,
  on_keys_ready: (callback: () => void) => {
    callback();

    return () => {};
  },
}));

vi.mock("@/services/crypto/vault_key_recovery", () => ({
  recover_identity_texts_from_history: () => hoisted.recover(),
}));

vi.mock("@/contexts/auth_context", () => ({
  use_auth_safe: () => ({ user: { id: "u1" } }),
}));

vi.mock("@/lib/i18n/context", () => {
  const stable_t = (k: string) => k;
  const i18n = { t: stable_t };

  return { use_i18n: () => i18n };
});

import { use_folders, clear_folders_cache } from "./use_folders";
import { encrypt_folder_field } from "./use_folders/crypto";

type HookReturn = ReturnType<typeof use_folders>;

let latest: HookReturn | null = null;

function Harness() {
  latest = use_folders();

  return null;
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;

async function folder_sealed_with(id: string, name: string, text: string) {
  const sealed = await encrypt_folder_field(name, text);

  return {
    id,
    folder_token: `tok-${id}`,
    encrypted_name: sealed.encrypted,
    name_nonce: sealed.nonce,
    is_system: false,
    folder_type: "custom",
    sort_order: 0,
  };
}

async function load_folders(): Promise<HookReturn> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  await act(async () => {
    root!.render(createElement(Harness));
  });

  await act(async () => {
    await latest!.fetch_folders();
  });

  return latest!;
}

function name_of(hook: HookReturn, id: string): string | undefined {
  return hook.state.folders.find((folder) => folder.id === id)?.name;
}

describe("folders sealed with earlier texts of the identity key", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clear_folders_cache();
    hoisted.recover.mockResolvedValue([]);
  });

  afterEach(() => {
    act(() => {
      root?.unmount();
    });
    container?.remove();
    root = null;
    container = null;
    latest = null;
  });

  it("opens folders sealed with any key text the vault holds", async () => {
    hoisted.folders = [
      await folder_sealed_with("f1", "Work", "current-text"),
      await folder_sealed_with("f2", "Receipts", "legacy-text"),
    ];

    const hook = await load_folders();

    expect(name_of(hook, "f1")).toBe("Work");
    expect(name_of(hook, "f2")).toBe("Receipts");
    expect(hoisted.recover).not.toHaveBeenCalled();
  });

  it("recovers a text from vault history for folders nothing else opens", async () => {
    hoisted.folders = [
      await folder_sealed_with("f1", "Work", "current-text"),
      await folder_sealed_with("f2", "Imported", "history-text"),
    ];
    hoisted.recover.mockResolvedValue(["history-text"]);

    const hook = await load_folders();

    expect(name_of(hook, "f1")).toBe("Work");
    expect(name_of(hook, "f2")).toBe("Imported");
    expect(hoisted.recover).toHaveBeenCalled();
  });

  it("keeps the placeholder when history holds no matching text", async () => {
    hoisted.folders = [
      await folder_sealed_with("f1", "Work", "current-text"),
      await folder_sealed_with("f2", "Lost", "unknown-text"),
    ];

    const hook = await load_folders();

    expect(name_of(hook, "f2")).toBe("common.unable_to_decrypt");
  });
});
