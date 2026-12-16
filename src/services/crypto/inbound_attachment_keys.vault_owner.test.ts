//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect, beforeEach, vi } from "vitest";

const vault_state = vi.hoisted(() => ({
  listeners: [] as Array<(event: { same_owner: boolean }) => void>,
}));

vi.mock("./memory_key_store", () => ({
  on_vault_cleared: (callback: (event: { same_owner: boolean }) => void) => {
    vault_state.listeners.push(callback);

    return () => {};
  },
}));

type KeysModule = typeof import("./inbound_attachment_keys");

const load_fresh_module = async (): Promise<KeysModule> => {
  vi.resetModules();

  return import("./inbound_attachment_keys");
};

const clear_vault = (same_owner: boolean): void => {
  for (const listener of vault_state.listeners) listener({ same_owner });
};

const server_keys = {
  attachment_keys: [{ seq: 1, key: "server_key", filename: "other.pdf" }],
};

describe("inbound attachment keys across vault owner changes", () => {
  beforeEach(() => {
    vault_state.listeners.length = 0;
  });

  it("drops an empty verified list when a different owner clears the vault", async () => {
    const keys = await load_fresh_module();

    expect(keys.register_sealed_attachment_manifest("item_a", [])).toBe(true);

    clear_vault(false);

    keys.register_envelope_attachment_keys("item_a", server_keys);
    keys.register_sealed_attachment_manifest("item_a", undefined);

    expect(keys.has_sealed_attachment_manifest("item_a")).toBe(false);
    expect(keys.is_attachment_row_listed("item_a", 1)).toBe(true);
    expect(keys.get_attachment_key("item_a", 1)).toBe("server_key");
  });

  it("keeps an empty verified list when the same owner locks the vault", async () => {
    const keys = await load_fresh_module();

    keys.register_sealed_attachment_manifest("item_b", []);

    clear_vault(true);

    keys.register_envelope_attachment_keys("item_b", server_keys);
    keys.register_sealed_attachment_manifest("item_b", undefined);

    expect(keys.has_sealed_attachment_manifest("item_b")).toBe(true);
    expect(keys.is_attachment_row_listed("item_b", 1)).toBe(false);
    expect(keys.get_attachment_key("item_b", 1)).toBe("");
  });

  it("subscribes once a message with no files is seen", async () => {
    const keys = await load_fresh_module();

    keys.register_envelope_attachment_keys("item_c", { attachment_keys: [] });
    keys.register_envelope_attachment_keys("item_d", {});

    expect(vault_state.listeners).toHaveLength(1);

    const before = keys.attachment_keys_version();

    clear_vault(false);

    expect(keys.attachment_keys_version()).toBeGreaterThan(before);
  });

  it("subscribes only once across every kind of registration", async () => {
    const keys = await load_fresh_module();

    keys.register_sealed_attachment_manifest("item_e", []);
    keys.register_envelope_attachment_keys("item_f", server_keys);
    keys.register_sealed_attachment_manifest("item_g", [
      { seq: 0, key: "sealed_key", filename: "a.pdf" },
    ]);

    expect(vault_state.listeners).toHaveLength(1);
  });
});
