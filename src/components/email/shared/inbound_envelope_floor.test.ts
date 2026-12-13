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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const recorded = vi.hoisted(() => vi.fn(async () => true));
const owner = vi.hoisted(() => ({ id: null as string | null }));

vi.mock("@/services/format_retirement", () => ({
  record_format_floor: recorded,
}));

vi.mock("@/services/crypto/memory_key_store", async (importOriginal) => ({
  ...(await importOriginal<Record<string, unknown>>()),
  get_vault_owner_id: () => owner.id,
}));

import {
  item_floor_at,
  opened_below_floor,
  opened_below_item_floor,
  reset_kept_item_floors,
  settle_inbound_floor,
  settle_unbound_body,
} from "./inbound_envelope_floor";

import {
  reset_format_retirements,
  sync_format_retirements,
  with_format_retired,
} from "@/services/format_retirement/record";
import {
  clear_ratchet_verification_status,
  get_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";

function set_floor(): void {
  sync_format_retirements({
    format_retirements: with_format_retired({}, "inbound_pq_floor", 1, 0),
  });
}

beforeEach(() => {
  vi.stubEnv("VITE_INBOUND_ITEM_FLOOR_ARMED", "1");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  reset_format_retirements();
  reset_kept_item_floors();
  globalThis.localStorage.clear();
  owner.id = null;
  clear_ratchet_verification_status();
  recorded.mockClear();
  vi.useRealTimers();
});

const NOW = Date.UTC(2026, 11, 12);
const DAY = 86_400_000;

function v7_at(at_ms: number, tail = "00000000000a"): string {
  const time = at_ms.toString(16).padStart(12, "0");

  return `${time.slice(0, 8)}-${time.slice(8)}-7abc-8def-${tail}`;
}

function at_now(): void {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW);
}

function sync_item_floor(at: number | null): void {
  sync_format_retirements(
    at === null
      ? {}
      : {
          format_retirements: with_format_retired(
            {},
            "inbound_item_floor",
            1,
            at,
          ),
        },
  );
}

describe("inbound envelope floor", () => {
  it("never writes the account floor when a bound post-quantum envelope opens", async () => {
    settle_inbound_floor(0x06);
    settle_inbound_floor(0x07);
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(recorded).not.toHaveBeenCalled();
  });

  it("does not record the floor for older envelopes", async () => {
    for (const marker of [0x02, 0x03, 0x04, 0x05]) settle_inbound_floor(marker);
    await Promise.resolve();

    expect(recorded).not.toHaveBeenCalled();
  });

  it("reports nothing below the floor before it is set", () => {
    for (const marker of [0x02, 0x03, 0x04, 0x05, 0x06, 0x07]) {
      expect(opened_below_floor(marker)).toBe(false);
    }
  });

  it("reports older bound and post-quantum markers once the floor is set", () => {
    set_floor();

    for (const marker of [0x02, 0x03, 0x04, 0x05]) {
      expect(opened_below_floor(marker)).toBe(true);
    }
    for (const marker of [0x06, 0x07]) {
      expect(opened_below_floor(marker)).toBe(false);
    }
  });

  it("reports nothing when the switch accepts older envelopes", () => {
    vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_PQ_FLOOR", "accept");
    set_floor();

    expect(opened_below_floor(0x04)).toBe(false);
  });

  it("only logs an envelope below the floor", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

    set_floor();
    settle_inbound_floor(0x04);
    settle_inbound_floor(0x07);

    expect(warn).toHaveBeenCalledTimes(1);
  });

  it("waits for the floor write before an item-bound envelope settles", async () => {
    let finished = false;

    recorded.mockImplementationOnce(async () => {
      await new Promise((resolve) => setTimeout(resolve, 5));
      finished = true;

      return true;
    });

    await settle_inbound_floor(0x08);
    expect(recorded).toHaveBeenCalledWith("inbound_item_floor");
    expect(finished).toBe(true);
  });

  it("does not arm the item floor from the vault alone", () => {
    const at = Date.UTC(2026, 11, 1);
    const later_item = "01a22ee7-9a60-7abc-8def-00000000000b";

    sync_item_floor(at);

    expect(item_floor_at()).toBeNull();
    expect(opened_below_item_floor(0x07, later_item)).toBe(false);
  });

  it("arms the item floor once this client opens an item-bound envelope", async () => {
    const at = Date.UTC(2026, 11, 1);
    const later_item = "01a22ee7-9a60-7abc-8def-00000000000b";

    sync_item_floor(at);
    await settle_inbound_floor(0x08);

    expect(item_floor_at()).toBe(at);
    expect(opened_below_item_floor(0x07, later_item)).toBe(true);
  });

  it("keeps the item floor when a later vault drops or raises it", async () => {
    const at = Date.UTC(2026, 11, 1);

    await settle_inbound_floor(0x08);
    sync_item_floor(at);
    expect(item_floor_at()).toBe(at);

    sync_item_floor(null);
    expect(item_floor_at()).toBe(at);

    sync_item_floor(at + 86_400_000);
    expect(item_floor_at()).toBe(at);
  });

  it("keeps the item floor across a reload for the same account", async () => {
    const at = Date.UTC(2026, 11, 1);

    owner.id = "6f1c2a4e-9b3d-4c8e-a1f2-3d4e5f6a7b8c";
    await settle_inbound_floor(0x08);
    sync_item_floor(at);
    expect(item_floor_at()).toBe(at);

    reset_kept_item_floors();
    sync_item_floor(null);
    expect(item_floor_at()).toBe(at);

    owner.id = "0b7d3c2a-1e4f-4a5b-8c6d-7e8f9a0b1c2d";
    expect(item_floor_at()).toBeNull();
  });

  it("does not write the floor again once one is known", async () => {
    await settle_inbound_floor(0x08);
    recorded.mockClear();

    await settle_inbound_floor(0x09);

    expect(recorded).not.toHaveBeenCalled();
  });

  it("takes the item floor from the opened message rather than the clock", async () => {
    at_now();
    const opened_at = NOW - 2 * 3_600_000;

    await settle_inbound_floor(0x08, v7_at(opened_at));

    expect(item_floor_at()).toBe(opened_at);
    expect(opened_below_item_floor(0x07, v7_at(opened_at + 60_000))).toBe(true);
  });

  it("limits how far back an item-bound message can move the floor", async () => {
    at_now();

    await settle_inbound_floor(0x08, v7_at(NOW - 400 * DAY));

    expect(item_floor_at()).toBe(NOW - 30 * DAY);
    expect(opened_below_item_floor(0x07, v7_at(NOW - 60 * DAY))).toBe(false);
  });

  for (const mode of ["after_marker", "always"]) {
    it(`only flags fallback mail between two item-bound messages when the switch says ${mode}`, async () => {
      at_now();
      vi.spyOn(console, "warn").mockImplementation(() => {});
      vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_ITEM_FLOOR", mode);
      const sealed = v7_at(NOW - 5 * DAY);
      const plain = v7_at(NOW - 5 * DAY, "00000000000c");

      await settle_inbound_floor(0x08, v7_at(NOW - 10 * DAY));
      await settle_inbound_floor(0x08, v7_at(NOW - DAY, "00000000000b"));
      await settle_inbound_floor(0x07, sealed);
      settle_unbound_body(plain);

      expect(get_message_sender_identity(sealed)).toBe("unverified");
      expect(get_message_sender_identity(plain)).toBe("unverified");
    });
  }

  it("opens and flags unbound mail newer than every item-bound message, even when the switch says always", async () => {
    at_now();
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.stubEnv("VITE_FORMAT_REFUSAL_INBOUND_ITEM_FLOOR", "always");
    const sealed = v7_at(NOW - DAY);
    const plain = v7_at(NOW - DAY, "00000000000b");

    await settle_inbound_floor(0x08, v7_at(NOW - 10 * DAY));
    sync_item_floor(NOW - 10 * DAY);
    await settle_inbound_floor(0x05, sealed);
    settle_unbound_body(plain);

    expect(get_message_sender_identity(sealed)).toBe("unverified");
    expect(get_message_sender_identity(plain)).toBe("unverified");
  });

  it("starts a new kept floor when the floor epoch changes", async () => {
    at_now();
    owner.id = "6f1c2a4e-9b3d-4c8e-a1f2-3d4e5f6a7b8c";

    await settle_inbound_floor(0x08, v7_at(NOW - DAY));
    expect(item_floor_at()).toBe(NOW - DAY);

    vi.stubEnv("VITE_INBOUND_ITEM_FLOOR_EPOCH", "r2");
    reset_kept_item_floors();

    expect(item_floor_at()).toBeNull();
  });
});
