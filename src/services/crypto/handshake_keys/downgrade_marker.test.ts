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
  entries: new Map<string, unknown>(),
  open: true,
  read_throws: false,
  failed_writes: 0,
  lowered: [] as string[],
}));

vi.mock("../ratchet_identity_pin", () => ({
  open_pin_contact: async (pin_id: string) =>
    h.open
      ? { contact: { id: pin_id }, uid: "user-1", storage_key: null }
      : null,
  lower_remembered_handshake: async (
    pin_id: string,
    accepts: (marker: unknown) => boolean = () => true,
  ) => {
    const name = `ratchet_handshake_downgrade_${pin_id}`;
    const marker = h.entries.has(name)
      ? { state: "found", value: h.entries.get(name) }
      : { state: "absent" };

    if (!accepts(marker)) return false;

    h.lowered.push(pin_id);
    h.entries.delete(name);

    return true;
  },
}));

vi.mock("../contact_entries", () => ({
  with_contact_lock: async (_slot: unknown, task: () => Promise<unknown>) =>
    task(),
  read_contact_entry: async (
    prefix: string,
    slot: { contact: { id: string } },
  ) => {
    if (h.read_throws) throw new Error("store closed");

    const name = `${prefix}${slot.contact.id}`;

    return h.entries.has(name)
      ? { state: "found", value: h.entries.get(name) }
      : { state: "absent" };
  },
  write_contact_entry: async (
    prefix: string,
    slot: { contact: { id: string } },
    value: unknown,
  ) => {
    if (h.failed_writes > 0) {
      h.failed_writes -= 1;
      throw new Error("quota");
    }

    h.entries.set(`${prefix}${slot.contact.id}`, value);
  },
  delete_contact_entry: async (
    prefix: string,
    slot: { contact: { id: string } },
  ) => {
    h.entries.delete(`${prefix}${slot.contact.id}`);
  },
}));

import {
  clear_ratchet_verification_status,
  get_peer_identity_event,
  record_peer_identity_event,
} from "../ratchet_verification_status";

import {
  accept_handshake_change,
  clear_unsaved_handshake_markers,
  forget_handshake_downgrade,
  handshake_change_kind,
  note_signed_handshake_drop,
  note_persistent_downgrade,
  persist_handshake_downgrade,
  restore_handshake_downgrade,
} from "./downgrade_marker";

const PEER = "peer@astermail.org";

beforeEach(() => {
  h.entries.clear();
  h.open = true;
  h.read_throws = false;
  h.failed_writes = 0;
  h.lowered = [];
  clear_ratchet_verification_status();
});

describe("handshake downgrade marker", () => {
  it("keeps the notice after the in-memory events are cleared", async () => {
    await persist_handshake_downgrade(" Peer@Astermail.org ");
    clear_ratchet_verification_status();

    expect(get_peer_identity_event(PEER)).toBeNull();
    expect(await restore_handshake_downgrade(PEER)).toBe(true);
    expect(get_peer_identity_event(PEER)?.event).toBe("downgraded");
  });

  it("records the event at once and stores it for later", async () => {
    note_persistent_downgrade(PEER);

    expect(get_peer_identity_event(PEER)?.event).toBe("downgraded");

    await vi.waitFor(() => expect(h.entries.size).toBe(1));
    clear_ratchet_verification_status();

    expect(await restore_handshake_downgrade(PEER)).toBe(true);
  });

  it("reports nothing for a contact without a stored marker", async () => {
    expect(await restore_handshake_downgrade(PEER)).toBe(false);
    expect(get_peer_identity_event(PEER)).toBeNull();
  });

  it("reports nothing when the store cannot be read or opened", async () => {
    await persist_handshake_downgrade(PEER);
    clear_ratchet_verification_status();

    h.read_throws = true;
    expect(await restore_handshake_downgrade(PEER)).toBe(false);

    h.read_throws = false;
    h.open = false;
    expect(await restore_handshake_downgrade(PEER)).toBe(false);
  });

  it("keeps a dismissed marker quiet without losing its kind", async () => {
    note_persistent_downgrade(PEER);
    await vi.waitFor(() => expect(h.entries.size).toBe(1));

    await forget_handshake_downgrade(PEER);

    expect(h.entries.size).toBe(1);
    expect([...h.entries.values()][0]).toMatchObject({
      change: "pq_stripped",
      dismissed_at: expect.any(Number),
    });
    expect(get_peer_identity_event(PEER)).toBeNull();
    expect(await restore_handshake_downgrade(PEER)).toBe(false);
  });

  it("removes a dismissed signed drop", async () => {
    await note_signed_handshake_drop(PEER);

    await forget_handshake_downgrade(PEER);

    expect(h.entries.size).toBe(0);
    expect(await restore_handshake_downgrade(PEER)).toBe(false);
  });

  it("retries a failed write before the send goes on", async () => {
    h.failed_writes = 2;

    expect(await note_persistent_downgrade(PEER)).toBe(true);
    expect(h.entries.size).toBe(1);
  });

  it("keeps the notice and writes it later when every write fails", async () => {
    h.failed_writes = 10;

    expect(await note_persistent_downgrade(PEER)).toBe(false);
    expect(h.entries.size).toBe(0);

    clear_ratchet_verification_status();
    h.failed_writes = 0;

    expect(await restore_handshake_downgrade(PEER)).toBe(true);
    expect(get_peer_identity_event(PEER)?.event).toBe("downgraded");
    expect(h.entries.size).toBe(1);
  });

  it("forgets an unsaved signed drop when the account switches", async () => {
    h.failed_writes = 10;

    expect(await note_signed_handshake_drop(PEER)).toBe(false);
    expect(h.entries.size).toBe(0);

    clear_ratchet_verification_status();
    clear_unsaved_handshake_markers();
    h.failed_writes = 0;

    expect(await restore_handshake_downgrade(PEER)).toBe(false);
    await expect(accept_handshake_change(PEER)).rejects.toMatchObject({
      name: "HandshakeChangeUnsignedError",
    });
    expect(h.entries.size).toBe(0);
    expect(h.lowered).toEqual([]);
  });
});

describe("handshake change kinds", () => {
  it("restores a signed drop as a change the user can accept", async () => {
    expect(await note_signed_handshake_drop(PEER)).toBe(true);
    clear_ratchet_verification_status();

    expect(await restore_handshake_downgrade(PEER)).toBe(true);
    expect(handshake_change_kind(PEER)).toBe("lowered");

    await accept_handshake_change(PEER);

    expect(h.lowered).toEqual([PEER]);
    expect(get_peer_identity_event(PEER)).toBeNull();
  });

  it("warns about a signed drop once per contact until the session is cleared", async () => {
    expect(await note_signed_handshake_drop(PEER)).toBe(true);
    expect(await note_signed_handshake_drop(PEER)).toBe(false);
    expect(await note_signed_handshake_drop(" PEER@astermail.org ")).toBe(
      false,
    );

    clear_ratchet_verification_status();

    expect(await note_signed_handshake_drop(PEER)).toBe(true);
  });

  it("refuses to accept a change that arrived without the account signature", async () => {
    await note_persistent_downgrade(PEER, "unsigned");

    await expect(accept_handshake_change(PEER)).rejects.toMatchObject({
      name: "HandshakeChangeUnsignedError",
    });
    expect(h.lowered).toEqual([]);
    expect(get_peer_identity_event(PEER)?.event).toBe("downgraded");
  });

  it("refuses to accept a stored marker that names no kind", async () => {
    await persist_handshake_downgrade(PEER);
    clear_ratchet_verification_status();
    await restore_handshake_downgrade(PEER);

    expect(handshake_change_kind(PEER)).toBe("pq_stripped");
    await expect(accept_handshake_change(PEER)).rejects.toMatchObject({
      name: "HandshakeChangeUnsignedError",
    });
  });

  it("keeps the stronger kind when a signed drop follows a stripped signature", async () => {
    await note_persistent_downgrade(PEER, "unsigned");
    await note_signed_handshake_drop(PEER);

    expect(handshake_change_kind(PEER)).toBe("unsigned");

    clear_ratchet_verification_status();
    await restore_handshake_downgrade(PEER);

    expect(handshake_change_kind(PEER)).toBe("unsigned");
  });

  it("reads a marker stored before kinds existed as a post-quantum change", async () => {
    await persist_handshake_downgrade(PEER);
    for (const [name, value] of h.entries) {
      h.entries.set(name, {
        marked_at: (value as { marked_at: number }).marked_at,
      });
    }
    clear_ratchet_verification_status();

    expect(await restore_handshake_downgrade(PEER)).toBe(true);
    expect(handshake_change_kind(PEER)).toBe("pq_stripped");
  });
});

describe("handshake change kinds shared across tabs", () => {
  function store_change(change: string, dismissed = false): void {
    h.entries.set(`ratchet_handshake_downgrade_${PEER}`, {
      marked_at: 1,
      change,
      ...(dismissed ? { dismissed_at: 2 } : {}),
    });
  }

  it("refuses to accept when the stored change is stronger than the shown one", async () => {
    await note_signed_handshake_drop(PEER);
    store_change("unsigned");

    await expect(accept_handshake_change(PEER)).rejects.toMatchObject({
      name: "HandshakeChangeUnsignedError",
    });
    expect(h.lowered).toEqual([]);
    expect(h.entries.size).toBe(1);
    expect(handshake_change_kind(PEER)).toBe("unsigned");
  });

  it("keeps an unsigned change after it is dismissed and a signed drop follows", async () => {
    await note_persistent_downgrade(PEER, "unsigned");
    await forget_handshake_downgrade(PEER);
    await note_signed_handshake_drop(PEER);

    expect(handshake_change_kind(PEER)).toBe("unsigned");
    await expect(accept_handshake_change(PEER)).rejects.toMatchObject({
      name: "HandshakeChangeUnsignedError",
    });
    expect(h.lowered).toEqual([]);

    clear_ratchet_verification_status();

    expect(await restore_handshake_downgrade(PEER)).toBe(true);
    expect(handshake_change_kind(PEER)).toBe("unsigned");
  });

  it("raises a shown change to the stronger stored kind on restore", async () => {
    record_peer_identity_event(PEER, "downgraded", "lowered");
    store_change("pq_stripped");

    expect(await restore_handshake_downgrade(PEER)).toBe(true);
    expect(handshake_change_kind(PEER)).toBe("pq_stripped");
  });

  it("stays quiet for a dismissed stored change after a reload", async () => {
    store_change("unsigned", true);

    expect(await restore_handshake_downgrade(PEER)).toBe(false);
    expect(get_peer_identity_event(PEER)).toBeNull();
  });
});
