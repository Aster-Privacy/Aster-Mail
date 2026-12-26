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

const SENDER = "jo.hn@astermail.org";
const OTHER = "john@astermail.org";

const h = vi.hoisted(() => ({
  records: new Map<string, unknown>(),
  incomplete: new Set<string>(),
  priors: new Map<string, string>(),
  queue: vi.fn(),
  written: [] as { e: { k: string; m: string }[] }[],
}));

vi.mock("./contact_entries", () => ({
  open_contact: async () => ({
    contact: {
      id: "john@astermail.org",
      kind: "builtin",
      address: "john@astermail.org",
      spellings: ["john@astermail.org", "jo.hn@astermail.org"],
      former_ids: [],
    },
    uid: "account-a",
    storage_key: null,
  }),
  with_contact_lock: <T>(_slot: unknown, task: () => Promise<T>) => task(),
  read_contact_entry: async () => ({ state: "absent" }),
  write_contact_entry: async (
    _prefix: string,
    _slot: unknown,
    record: { e: { k: string; m: string }[] },
  ) => {
    h.written.push(record);
  },
}));

vi.mock("./bootstrap_replay_sync", () => ({
  queue_bootstrap_seen: h.queue,
  vault_bootstrap_replay: (spelling: string) =>
    h.records.get(spelling) ?? { f: 0, e: [] },
  vault_bootstrap_seen: (spelling: string) => ({
    prior: h.priors.get(spelling) ?? "absent",
    complete: !h.incomplete.has(spelling),
  }),
}));

vi.mock("./bootstrap_seen_local", () => ({
  decrypt_write_ticket: () => ({ owner: "account-a", since: 0 }),
}));

import { claim_bootstrap } from "./bootstrap_replay";

const point = (fill: number) =>
  btoa(String.fromCharCode(4, ...new Uint8Array(64).fill(fill)));

function claim(message_id: string) {
  return claim_bootstrap(
    SENDER,
    point(1),
    {
      ephemeral_key: point(2),
      header: { dh_public: point(3), message_number: 0 },
      nonce: btoa("n".repeat(12)),
      ciphertext: btoa("c".repeat(32)),
    },
    message_id,
  );
}

async function record_under_other_spelling(message_id: string) {
  expect(await claim(message_id)).toBe("first");

  const [{ k, m }] = h.written[0].e;

  h.records.set(OTHER, { f: 0, e: [{ k, m, t: 1_700_000_000_000 }] });
  h.written = [];
  h.queue.mockReset();
}

describe("session starts recorded under other spellings", () => {
  beforeEach(() => {
    h.records.clear();
    h.incomplete.clear();
    h.priors.clear();
    h.queue.mockReset();
    h.written = [];
  });

  it("finds a session start recorded under another spelling of the address", async () => {
    await record_under_other_spelling("message-1");

    expect(await claim("message-2")).toBe("replayed");
    expect(h.written).toEqual([]);
    expect(h.queue).not.toHaveBeenCalled();
  });

  it("keeps the recorded message itself readable as the same message", async () => {
    await record_under_other_spelling("message-1");

    expect(await claim("message-1")).toBe("same_message");
  });

  it("leaves a start undecided when another spelling is incomplete", async () => {
    h.incomplete.add(OTHER);

    expect(await claim("message-1")).toBe("unknown");
    expect(h.queue).not.toHaveBeenCalled();
  });

  it("keeps a start recorded for this message when another spelling is incomplete", async () => {
    h.priors.set(SENDER, "same_message");
    h.incomplete.add(OTHER);

    expect(await claim("message-1")).toBe("same_message");
  });

  it("keeps a start recorded for this message when another spelling dropped entries", async () => {
    h.priors.set(SENDER, "same_message");
    h.records.set(OTHER, { f: 1, e: [] });

    expect(await claim("message-1")).toBe("same_message");
  });

  it("still reports a start another spelling holds for a different message", async () => {
    await record_under_other_spelling("message-1");
    h.priors.set(SENDER, "same_message");

    expect(await claim("message-2")).toBe("replayed");
  });

  it("accepts a first start under a new spelling", async () => {
    h.records.set(OTHER, {
      f: 0,
      e: [{ k: "another-start", m: "another-message", t: 1_700_000_000_000 }],
    });

    expect(await claim("message-1")).toBe("first");
    expect(h.queue).toHaveBeenCalledTimes(1);
    expect(h.queue.mock.calls[0][0]).toBe(SENDER);
  });
});
