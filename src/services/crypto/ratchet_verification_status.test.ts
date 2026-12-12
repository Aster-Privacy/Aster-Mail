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

import {
  clear_ratchet_verification_status,
  dismiss_peer_identity_event,
  get_message_sender_identity,
  get_peer_identity_event,
  note_unbound_opening,
  record_message_sender_identity,
  record_peer_identity_event,
  record_peer_identity_event_once,
  subscribe_message_sender_identity,
  subscribe_peer_identity_events,
} from "./ratchet_verification_status";

describe("message sender identity", () => {
  afterEach(() => {
    clear_ratchet_verification_status();
  });

  it("tells listeners when a message status is recorded", () => {
    const listener = vi.fn();
    const stop = subscribe_message_sender_identity(listener);

    record_message_sender_identity("mail-1", "unverified");

    expect(listener).toHaveBeenCalledTimes(1);
    expect(get_message_sender_identity("mail-1")).toBe("unverified");
    stop();
  });

  it("tells listeners when a status changes but not when it repeats", () => {
    const listener = vi.fn();
    const stop = subscribe_message_sender_identity(listener);

    record_message_sender_identity("mail-1", "verified");
    record_message_sender_identity("mail-1", "verified");
    record_message_sender_identity("mail-1", "mismatch");

    expect(listener).toHaveBeenCalledTimes(2);
    expect(get_message_sender_identity("mail-1")).toBe("mismatch");
    stop();
  });

  it("stops telling a listener after it unsubscribes", () => {
    const listener = vi.fn();
    const stop = subscribe_message_sender_identity(listener);

    stop();
    record_message_sender_identity("mail-1", "unverified");

    expect(listener).not.toHaveBeenCalled();
  });

  it("tells listeners when every status is cleared", () => {
    record_message_sender_identity("mail-1", "unverified");

    const listener = vi.fn();
    const stop = subscribe_message_sender_identity(listener);

    clear_ratchet_verification_status();

    expect(listener).toHaveBeenCalledTimes(1);
    expect(get_message_sender_identity("mail-1")).toBeNull();
    stop();
  });

  it("ignores a record with no message key", () => {
    const listener = vi.fn();
    const stop = subscribe_message_sender_identity(listener);

    record_message_sender_identity("", "mismatch");

    expect(listener).not.toHaveBeenCalled();
    stop();
  });
});

describe("unbound openings from a contact", () => {
  afterEach(() => {
    clear_ratchet_verification_status();
  });

  it("warns once per contact across many openings", () => {
    const listener = vi.fn();
    const stop = subscribe_peer_identity_events(listener);

    for (let opening = 0; opening < 5; opening += 1) {
      note_unbound_opening("Bob@astermail.org");
    }

    stop();
    expect(listener).toHaveBeenCalledTimes(1);
    expect(get_peer_identity_event("bob@astermail.org")).toMatchObject({
      event: "downgraded",
      change: "unsigned",
    });
  });

  it("stays dismissed for the rest of the session", () => {
    note_unbound_opening("bob@astermail.org");
    dismiss_peer_identity_event("bob@astermail.org");
    note_unbound_opening("bob@astermail.org");

    expect(get_peer_identity_event("bob@astermail.org")).toBeNull();
  });

  it("does not hide a post-quantum change that follows", () => {
    note_unbound_opening("bob@astermail.org");
    dismiss_peer_identity_event("bob@astermail.org");
    record_peer_identity_event("bob@astermail.org", "downgraded");

    expect(get_peer_identity_event("bob@astermail.org")).toMatchObject({
      event: "downgraded",
    });
    expect(get_peer_identity_event("bob@astermail.org")?.change).not.toBe(
      "unsigned",
    );
  });

  it("keeps the stronger kind when a weaker one follows", () => {
    record_peer_identity_event("bob@astermail.org", "downgraded");
    note_unbound_opening("bob@astermail.org");

    expect(get_peer_identity_event("bob@astermail.org")?.change).not.toBe(
      "unsigned",
    );
  });

  it("does not hide a signed drop seen later in the session", () => {
    note_unbound_opening("bob@astermail.org");
    dismiss_peer_identity_event("bob@astermail.org");

    expect(
      record_peer_identity_event_once(
        "bob@astermail.org",
        "downgraded",
        "lowered",
      ),
    ).toBe(true);
    expect(get_peer_identity_event("bob@astermail.org")?.change).toBe(
      "lowered",
    );
  });

  it("names an older opening from a known sender without blaming the signature", () => {
    note_unbound_opening("bob@astermail.org", true);

    expect(get_peer_identity_event("bob@astermail.org")?.change).toBe(
      "older_opening",
    );
  });

  it("lets an unproven opening outrank an older opening from a known sender", () => {
    note_unbound_opening("bob@astermail.org", true);
    note_unbound_opening("bob@astermail.org");

    expect(get_peer_identity_event("bob@astermail.org")?.change).toBe(
      "unsigned",
    );
  });

  it("lets a signed drop outrank an older opening", () => {
    note_unbound_opening("bob@astermail.org", true);
    record_peer_identity_event_once(
      "bob@astermail.org",
      "downgraded",
      "lowered",
    );

    expect(get_peer_identity_event("bob@astermail.org")?.change).toBe(
      "lowered",
    );
  });

  it("warns again after the session is cleared", () => {
    note_unbound_opening("bob@astermail.org");
    clear_ratchet_verification_status();
    note_unbound_opening("bob@astermail.org");

    expect(get_peer_identity_event("bob@astermail.org")?.change).toBe(
      "unsigned",
    );
  });
});
