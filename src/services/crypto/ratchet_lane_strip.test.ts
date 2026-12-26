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

const calls = vi.hoisted(() => ({
  durable: false,
  fetched: [] as string[],
}));

vi.mock("./message_escrow", () => ({
  upload_to_escrow: vi.fn(async () => calls.durable),
}));

vi.mock("@/services/api/mail", () => ({
  get_mail_item: vi.fn(async (id: string) => {
    calls.fetched.push(id);

    return { error: "not found" };
  }),
  rewrap_mail_item_envelope: vi.fn(),
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => ({ identity_key: "k" }),
}));

vi.mock("./mail_legacy_migration", () => ({
  open_resealed_text: vi.fn(),
  reseal_stored_envelope: vi.fn(),
  safe_sha256_hex: vi.fn(),
}));

import {
  escrow_and_strip_lanes,
  without_recovery_lanes,
} from "./ratchet_lane_strip";

const BINDING = {
  sender: "a@astermail.org",
  conversation_id: "c",
  owner_id: null,
};

function envelope(recovery: boolean): string {
  return JSON.stringify({
    type: "double_ratchet_v2",
    sender_identity_key: "s",
    recipients: {
      a: { ciphertext: "c", ...(recovery ? { recovery: { v: 2 } } : {}) },
      b: { ciphertext: "d" },
    },
  });
}

beforeEach(() => {
  calls.durable = false;
  calls.fetched.length = 0;
});

describe("recovery lanes leave the stored envelope", () => {
  it("removes every lane and keeps the rest of the envelope", () => {
    const stripped = without_recovery_lanes({
      body: envelope(true),
      subject: "plain",
    });

    expect(stripped?.subject).toBe("plain");
    expect(JSON.parse(stripped!.body as string).recipients).toEqual({
      a: { ciphertext: "c" },
      b: { ciphertext: "d" },
    });
  });

  it("reports no change when there is no lane", () => {
    expect(without_recovery_lanes({ body: envelope(false) })).toBeNull();
    expect(without_recovery_lanes({ body: "plain text" })).toBeNull();
  });

  it("keeps the lane until the server holds a durable copy", async () => {
    expect(await escrow_and_strip_lanes("item-1", "key", "body", BINDING)).toBe(
      false,
    );
    expect(calls.fetched).toHaveLength(0);
  });

  it("strips the lane once the copy is durable", async () => {
    calls.durable = true;

    await escrow_and_strip_lanes("item-1", "key", "body", BINDING);
    expect(calls.fetched).toEqual(["item-1"]);
  });
});
