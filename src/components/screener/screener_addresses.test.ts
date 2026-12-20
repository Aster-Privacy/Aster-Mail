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

const mocks = vi.hoisted(() => ({
  list_all_aliases: vi.fn(),
  decrypt_aliases: vi.fn(),
  list_alias_pins: vi.fn(),
}));

vi.mock("@/services/api/aliases", () => ({
  list_all_aliases: mocks.list_all_aliases,
  decrypt_aliases: mocks.decrypt_aliases,
}));
vi.mock("@/services/api/alias_pins", () => ({
  SENDER_PIN_MODE_OFF: 0,
  list_alias_pins: mocks.list_alias_pins,
}));

import { load_screen_addresses } from "./screener_addresses";

function alias(id: string, full_address: string, extra = {}) {
  return { id, full_address, is_enabled: true, ...extra };
}

afterEach(() => {
  vi.clearAllMocks();
});

describe("load_screen_addresses", () => {
  it("lists the main address first, then aliases with their pinning", async () => {
    mocks.list_all_aliases.mockResolvedValue({ aliases: [{}, {}, {}] });
    mocks.decrypt_aliases.mockResolvedValue([
      alias("a1", "travel@me.example"),
      alias("a2", "shop@me.example"),
      alias("a3", "old@me.example", { is_enabled: false }),
    ]);
    mocks.list_alias_pins.mockImplementation(async (id: string) => ({
      data: { pins: [], mode: id === "a2" ? 2 : 0 },
    }));

    const addresses = await load_screen_addresses("me@me.example");

    expect(addresses).toEqual([
      { id: "primary", address: "me@me.example", pinned: false },
      { id: "a1", address: "travel@me.example", pinned: false },
      { id: "a2", address: "shop@me.example", pinned: true },
    ]);
  });

  it("treats an unreadable pinning mode as not pinned", async () => {
    mocks.list_all_aliases.mockResolvedValue({ aliases: [{}] });
    mocks.decrypt_aliases.mockResolvedValue([alias("a1", "travel@me.example")]);
    mocks.list_alias_pins.mockRejectedValue(new Error("offline"));

    const addresses = await load_screen_addresses("me@me.example");

    expect(addresses[1]).toEqual({
      id: "a1",
      address: "travel@me.example",
      pinned: false,
    });
  });

  it("still offers the main address when aliases fail to load", async () => {
    mocks.list_all_aliases.mockResolvedValue({ aliases: [], error: "x" });

    expect(await load_screen_addresses("me@me.example")).toEqual([
      { id: "primary", address: "me@me.example", pinned: false },
    ]);
  });

  it("skips aliases it could not decrypt", async () => {
    mocks.list_all_aliases.mockResolvedValue({ aliases: [{}] });
    mocks.decrypt_aliases.mockResolvedValue([
      alias("a1", "", { decryption_failed: true }),
    ]);

    expect(await load_screen_addresses("me@me.example")).toHaveLength(1);
  });
});
