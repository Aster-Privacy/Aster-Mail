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
  account: "uid-a",
  entries: new Map<string, unknown>(),
  stored: new Map<string, unknown>(),
  status: "written" as string,
  during_read: null as null | (() => void),
}));

vi.mock("./memory_key_store", () => ({
  get_vault_from_memory: () => h.vault,
}));

vi.mock("./vault_write_lock", () => ({
  with_vault_write_lock: <T>(fn: () => Promise<T>) => fn(),
}));

vi.mock("./vault_cas_write", () => ({
  write_vault_merged: vi.fn(async () => ({ status: h.status })),
}));

vi.mock("./encrypted_storage", () => ({
  encrypted_get: vi.fn(async (key: string) => h.stored.get(key) ?? null),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.stored.set(key, structuredClone(value));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.stored.delete(key);
  }),
}));

vi.mock("./ratchet_session_owner", () => ({
  capture_session_owner: vi.fn(async () => h.account),
  RatchetSessionOwnerError: class extends Error {
    constructor() {
      super("Ratchet session belongs to a different account");
      this.name = "RatchetSessionOwnerError";
    }
  },
}));

vi.mock("./contact_entries", () => ({
  open_contact: vi.fn(async (email: string) => ({ contact: { id: email } })),
  read_contact_entry: vi.fn(
    async (prefix: string, slot: { contact: { id: string } }) => {
      h.during_read?.();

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

import {
  flush_lane_replay,
  pending_lane_replay,
  reset_lane_replay_queue,
} from "./lane_replay_sync";
import { claim_lane_nonce } from "./ratchet_lane_sender_pin";

const SENDER = "peer@example.com";
const OTHER_SENDER = "second@example.com";
const SENT_AT = 1_700_000_000_000;

function claim(sender: string, message_id: string, nonce: string) {
  return claim_lane_nonce(sender, "conversation", nonce, message_id, SENT_AT);
}

async function fail_every_write(): Promise<void> {
  h.status = "conflict";

  for (let attempt = 0; attempt < 5; attempt += 1) await flush_lane_replay();
}

function reload(): void {
  reset_lane_replay_queue();
  h.entries.clear();
  h.status = "written";
}

describe("lane records and the account that owns them", () => {
  beforeEach(() => {
    h.vault = { identity_key: "account-a" };
    h.account = "uid-a";
    h.status = "written";
    h.during_read = null;
    h.entries.clear();
    h.stored.clear();
    reset_lane_replay_queue();
  });

  it("records nothing when the account changes during a claim", async () => {
    h.during_read = () => {
      h.vault = {
        identity_key: "account-b",
        lane_replay: {
          [SENDER]: { f: 0, e: [{ k: "other", m: "other", t: 1 }] },
        },
      };
    };

    await expect(claim(SENDER, "message-1", "bm9uY2UtMQ==")).rejects.toThrow(
      "different account",
    );
    expect(h.entries.size).toBe(0);
    expect(pending_lane_replay().size).toBe(0);
  });

  it("keeps records that were never written across a reload", async () => {
    await claim(SENDER, "message-1", "bm9uY2UtMQ==");
    await fail_every_write();
    reload();

    await claim(OTHER_SENDER, "message-2", "bm9uY2UtMg==");

    expect(pending_lane_replay().get(SENDER)?.e).toHaveLength(1);
  });

  it("drops the kept copy once it is written", async () => {
    await claim(SENDER, "message-1", "bm9uY2UtMQ==");
    await fail_every_write();
    await vi.waitFor(() => expect(h.stored.size).toBe(1));
    h.status = "written";

    expect(await flush_lane_replay()).toBe(true);
    expect(h.stored.size).toBe(0);
  });

  it("never restores the records of another account", async () => {
    await claim(SENDER, "message-1", "bm9uY2UtMQ==");
    await fail_every_write();
    reload();
    h.vault = { identity_key: "account-b" };
    h.account = "uid-b";

    await claim(OTHER_SENDER, "message-2", "bm9uY2UtMg==");

    expect(pending_lane_replay().has(SENDER)).toBe(false);
  });
});
