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

const h = vi.hoisted(() => ({
  vault: null as Record<string, unknown> | null,
  entries: new Map<string, unknown>(),
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
}));

vi.mock("./vault_write_lock", () => ({
  with_vault_write_lock: <T>(fn: () => Promise<T>) => fn(),
}));

vi.mock("./vault_cas_write", () => ({
  write_vault_merged: vi.fn(async () => ({ status: "written" })),
}));

vi.mock("./contact_entries", () => ({
  open_contact: vi.fn(async (email: string) => ({ contact: { id: email } })),
  read_contact_entry: vi.fn(
    async (prefix: string, slot: { contact: { id: string } }) => {
      const key = `${prefix}${slot.contact.id}`;

      return h.entries.has(key)
        ? { state: "found", value: h.entries.get(key) }
        : { state: "absent" };
    },
  ),
  write_contact_entry: vi.fn(
    async (
      prefix: string,
      slot: { contact: { id: string } },
      value: unknown,
    ) => {
      h.entries.set(`${prefix}${slot.contact.id}`, value);
    },
  ),
  with_contact_lock: vi.fn(async (_slot: unknown, task: () => unknown) =>
    task(),
  ),
}));

import { lane_replay_key, lane_replay_message } from "./lane_replay";
import {
  pending_lane_replay,
  reset_lane_replay_queue,
} from "./lane_replay_sync";
import { claim_lane_nonce } from "./ratchet_lane_sender_pin";

const SENDER = "peer@example.com";
const OTHER_ADDRESS = "peer.old@example.com";
const CONVERSATION = "conversation";
const NONCE = "bm9uY2UtMQ==";
const SENT_AT = 1_700_000_000_000;

function claim(
  sender: string,
  message_id: string,
  nonce = NONCE,
  sent_at = SENT_AT,
) {
  return claim_lane_nonce(sender, CONVERSATION, nonce, message_id, sent_at);
}

async function recorded(message_id: string) {
  return {
    k: await lane_replay_key(CONVERSATION, NONCE),
    m: await lane_replay_message(message_id),
    t: SENT_AT,
  };
}

function hold(sender: string, record: { f: number; e: unknown[] }): void {
  h.vault = { identity_key: "account-a", lane_replay: { [sender]: record } };
}

describe("lane records of one sender under several addresses", () => {
  beforeEach(() => {
    h.vault = { identity_key: "account-a" };
    h.entries.clear();
    reset_lane_replay_queue();
  });

  it("treats a lane recorded under another address as replayed", async () => {
    hold(OTHER_ADDRESS, { f: 0, e: [await recorded("message-1")] });

    expect(await claim(SENDER, "message-2")).toBe("replayed");
    expect(h.entries.size).toBe(0);
    expect(pending_lane_replay().size).toBe(0);
  });

  it("treats a lane still waiting to be written as recorded", async () => {
    expect(await claim(OTHER_ADDRESS, "message-1")).toBe("fresh");
    expect(await claim(SENDER, "message-2")).toBe("replayed");
  });

  it("accepts the same message again after the address changed", async () => {
    hold(OTHER_ADDRESS, { f: 0, e: [await recorded("message-1")] });

    expect(await claim(SENDER, "message-1")).toBe("fresh");
  });

  it("accepts another lane from a second address", async () => {
    hold(OTHER_ADDRESS, { f: 0, e: [await recorded("message-1")] });

    expect(await claim(SENDER, "message-2", "bm9uY2UtMg==")).toBe("fresh");
  });
});

describe("lane records missing from the account copy", () => {
  beforeEach(() => {
    h.vault = { identity_key: "account-a" };
    h.entries.clear();
    reset_lane_replay_queue();
  });

  it("queues a record again when the account copy lacks it", async () => {
    expect(await claim(SENDER, "message-1")).toBe("fresh");

    reset_lane_replay_queue();

    expect(await claim(SENDER, "message-1")).toBe("fresh");
    expect(pending_lane_replay().get(SENDER)?.e).toEqual([
      await recorded("message-1"),
    ]);
  });

  it("queues nothing when the account copy holds the record", async () => {
    expect(await claim(SENDER, "message-1")).toBe("fresh");

    reset_lane_replay_queue();
    hold(SENDER, { f: 0, e: [await recorded("message-1")] });

    expect(await claim(SENDER, "message-1")).toBe("fresh");
    expect(pending_lane_replay().size).toBe(0);
  });

  it("does not queue entries again that the account copy dropped", async () => {
    expect(await claim(SENDER, "message-1")).toBe("fresh");

    reset_lane_replay_queue();
    hold(SENDER, { f: SENT_AT, e: [] });

    expect(await claim(SENDER, "message-1")).toBe("fresh");
    expect(pending_lane_replay().size).toBe(0);
  });

  it("does not keep queueing an entry dated ahead that the account copy dropped", async () => {
    const ahead = Date.now() + 3_600_000;

    expect(await claim(SENDER, "message-1", NONCE, ahead)).toBe("fresh");
    expect(pending_lane_replay().get(SENDER)?.e).toHaveLength(1);

    reset_lane_replay_queue();
    hold(SENDER, { f: Date.now(), e: [] });

    expect(await claim(SENDER, "message-1", NONCE, ahead)).toBe("fresh");
    expect(pending_lane_replay().size).toBe(0);
  });
});
