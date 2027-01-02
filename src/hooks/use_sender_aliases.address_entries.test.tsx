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
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ALIAS_ADDRESS = "shop@astermail.org";
const DOMAIN_ADDRESS = "pat@example.com";

const h = vi.hoisted(() => ({
  vault: null as { ratchet_identity_key: string } | null,
  keys_ready: new Set<() => void>(),
  publish: vi.fn(async () => true),
  tried: [] as number[],
  refresh: vi.fn(async () => undefined),
  check_rows: vi.fn(async (..._args: unknown[]) => "checked"),
  move_rows: vi.fn(async (..._args: unknown[]) => undefined),
}));

vi.mock("@/services/api/aliases", () => ({
  list_all_aliases: vi.fn(async () => ({
    aliases: [{ id: "a1" }],
    max_aliases: -1,
    total: 1,
  })),
  decrypt_aliases: vi.fn(async () => [
    { id: "a1", full_address: ALIAS_ADDRESS, is_enabled: true },
  ]),
  compute_alias_hash: vi.fn(
    async (local: string, domain: string) => `H:${local}@${domain}`,
  ),
}));

vi.mock("@/services/api/domains", () => ({
  list_domains: vi.fn(async () => ({
    data: {
      domains: [{ id: "d1", domain_name: "example.com", status: "active" }],
    },
  })),
  list_domain_addresses: vi.fn(async () => ({ data: { addresses: [{}] } })),
  decrypt_domain_addresses: vi.fn(async () => [
    { id: "x1", local_part: "pat", is_enabled: true, local_part_hash: "L" },
  ]),
  compute_address_hash: vi.fn(async () => "A"),
  compute_address_routing_hash: vi.fn(async () => "R"),
}));

vi.mock("@/services/current_identity", () => ({
  resolve_current_user: vi.fn(async () => ({ email: "real@astermail.org" })),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  has_passphrase_in_memory: vi.fn(() => true),
  get_derived_encryption_key: vi.fn(() => new Uint8Array(32)),
  get_vault_from_memory: vi.fn(() => h.vault),
  on_keys_ready: vi.fn((callback: () => void) => {
    h.keys_ready.add(callback);

    return () => h.keys_ready.delete(callback);
  }),
}));

vi.mock("@/services/crypto/address_identity_directory", () => ({
  publish_address_entries: h.publish,
  refresh_held_address_entry: h.refresh,
}));

vi.mock("@/services/crypto/ratchet_lane_key_store", () => ({
  begin_address_round: () => 7,
  note_address_rows_tried: (round: number) => h.tried.push(round),
}));

vi.mock("@/services/crypto/lane_storage_rows", () => ({
  check_own_rows: h.check_rows,
  move_older_rows: h.move_rows,
}));

vi.mock("@/services/api/external_accounts", () => ({
  list_external_accounts: vi.fn(async () => ({ data: [] })),
}));

vi.mock("@/hooks/mail_events", () => ({
  MAIL_EVENTS: { REFRESH_REQUESTED: "refresh", MAIL_CHANGED: "changed" },
  mail_event_bus: { subscribe_multiple: vi.fn(() => () => {}) },
}));

vi.mock("@/services/api/ghost_aliases", () => ({
  GHOST_DOMAIN: "astermail.org",
  list_ghost_aliases: vi.fn(async () => ({ data: { aliases: [], total: 0 } })),
  decrypt_ghost_aliases: vi.fn(async () => []),
}));

vi.mock("@/hooks/use_plan_limits", () => ({
  use_plan_limits: () => ({ is_feature_locked: () => true }),
  is_cached_feature_unlocked: () => false,
}));

vi.mock("@/stores/ghost_alias_store", () => ({
  register_ghost_email: vi.fn(),
}));

import {
  use_sender_aliases,
  clear_sender_aliases_cache,
  is_sender_alias_cache_populated,
} from "./use_sender_aliases";

import { decrypt_aliases } from "@/services/api/aliases";
import { list_ghost_aliases } from "@/services/api/ghost_aliases";

let container: HTMLDivElement;
let root: Root;

let seen_options: { email: string }[] = [];

function Probe() {
  seen_options = use_sender_aliases([]).sender_options;

  return null;
}

async function flush() {
  await act(async () => {
    for (let i = 0; i < 5; i++) {
      await new Promise((r) => setTimeout(r, 0));
    }
  });
}

beforeEach(() => {
  h.vault = null;
  h.keys_ready.clear();
  h.publish.mockClear();
  h.tried = [];
  h.refresh.mockClear();
  h.check_rows.mockReset().mockResolvedValue("checked");
  h.move_rows.mockClear();
  clear_sender_aliases_cache();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

describe("own address entries", () => {
  it("publishes an entry for every alias and custom address once the vault unlocks", async () => {
    await act(async () => {
      root.render(<Probe />);
    });
    await flush();

    expect(is_sender_alias_cache_populated()).toBe(true);
    expect(h.publish).not.toHaveBeenCalled();

    h.vault = { ratchet_identity_key: "k" };
    await act(async () => {
      h.keys_ready.forEach((callback) => callback());
    });
    await flush();

    expect(h.publish).toHaveBeenCalledTimes(1);
    expect(h.publish).toHaveBeenCalledWith(h.vault, [
      ALIAS_ADDRESS,
      DOMAIN_ADDRESS,
    ]);
    expect(h.refresh).toHaveBeenCalledWith(h.vault, "real@astermail.org");
    expect(h.tried).toEqual([7]);
  });

  it.each(["a list that didn't load", "an entry that wasn't checked"])(
    "doesn't count the addresses as tried after %s",
    async (reason) => {
      if (reason.startsWith("a list")) {
        vi.mocked(list_ghost_aliases).mockResolvedValueOnce({
          error: "offline",
        } as never);
      } else {
        h.publish.mockResolvedValueOnce(false);
      }
      h.vault = { ratchet_identity_key: "k" };
      await act(async () => {
        root.render(<Probe />);
      });
      await flush();

      expect(h.publish).toHaveBeenCalledTimes(1);
      expect(h.tried).toEqual([]);
    },
  );
});

describe("own stored rows", () => {
  const unlock = async () => {
    h.vault = { ratchet_identity_key: "k" };
    await act(async () => {
      root.render(<Probe />);
    });
    await flush();
  };

  it("are checked and moved with every own address, the primary one included", async () => {
    await unlock();

    const own = [ALIAS_ADDRESS, DOMAIN_ADDRESS, "real@astermail.org"];

    expect(h.check_rows).toHaveBeenCalledWith(h.vault, own);
    expect(h.move_rows).toHaveBeenCalledWith(h.vault, own);
  });

  it("don't count as tried after a failed check", async () => {
    h.check_rows.mockResolvedValue("failed");
    await unlock();

    expect(h.tried).toEqual([]);
  });

  it("aren't moved while the address lists are incomplete", async () => {
    vi.mocked(list_ghost_aliases).mockResolvedValueOnce({
      error: "offline",
    } as never);
    await unlock();

    expect(h.check_rows).not.toHaveBeenCalled();
    expect(h.move_rows).not.toHaveBeenCalled();
  });
});

describe("aliases removed for safety", () => {
  it("are not offered as a sender", async () => {
    vi.mocked(decrypt_aliases).mockResolvedValueOnce([
      { id: "a1", full_address: ALIAS_ADDRESS, is_enabled: true },
      {
        id: "a2",
        full_address: "removed@astermail.org",
        is_enabled: true,
        removed_for_safety: true,
      },
    ] as never);
    await act(async () => {
      root.render(<Probe />);
    });
    await flush();

    const offered = seen_options.map((option) => option.email);

    expect(offered).toContain(ALIAS_ADDRESS);
    expect(offered).not.toContain("removed@astermail.org");
  });
});
