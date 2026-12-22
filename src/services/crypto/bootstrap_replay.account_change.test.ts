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
  owner: "account-a" as string | null,
  on_read: null as (() => void) | null,
  on_write: null as (() => void) | null,
  write: vi.fn(),
  queue: vi.fn(),
}));

vi.mock("./contact_entries", () => ({
  open_contact: async () => ({
    contact: { id: "contact" },
    uid: "account-a",
    storage_key: null,
  }),
  with_contact_lock: <T>(_slot: unknown, task: () => Promise<T>) => task(),
  read_contact_entry: async () => {
    h.on_read?.();

    return { state: "absent" };
  },
  write_contact_entry: async (...args: unknown[]) => {
    h.write(...args);
    h.on_write?.();
  },
}));

vi.mock("./bootstrap_replay_sync", () => ({
  queue_bootstrap_seen: h.queue,
  vault_bootstrap_replay: () => ({ f: 0, e: [] }),
  vault_bootstrap_seen: () => ({ prior: "absent", complete: true }),
}));

vi.mock("./bootstrap_seen_local", () => ({
  decrypt_write_ticket: () => ({ owner: h.owner, since: 0 }),
}));

import { claim_bootstrap } from "./bootstrap_replay";

const point = (fill: number) =>
  btoa(String.fromCharCode(4, ...new Uint8Array(64).fill(fill)));

function claim() {
  return claim_bootstrap(
    "peer@astermail.org",
    point(1),
    {
      ephemeral_key: point(2),
      header: { dh_public: point(3), message_number: 0 },
      nonce: btoa("n".repeat(12)),
      ciphertext: btoa("c".repeat(32)),
    },
    "message-1",
  );
}

describe("recording an opening while the account changes", () => {
  beforeEach(() => {
    h.owner = "account-a";
    h.on_read = null;
    h.on_write = null;
    h.write.mockReset();
    h.queue.mockReset();
  });

  it("records the opening for the account that started it", async () => {
    expect(await claim()).toBe("first");
    expect(h.write).toHaveBeenCalledTimes(1);
  });

  it("records nothing when the account changes during the read", async () => {
    h.on_read = () => {
      h.owner = "account-b";
    };

    expect(await claim()).toBe("unknown");
    expect(h.write).not.toHaveBeenCalled();
    expect(h.queue).not.toHaveBeenCalled();
  });

  it("queues nothing when the account changes during the write", async () => {
    h.on_write = () => {
      h.owner = "account-b";
    };

    expect(await claim()).toBe("unknown");
    expect(h.queue).not.toHaveBeenCalled();
  });
});
