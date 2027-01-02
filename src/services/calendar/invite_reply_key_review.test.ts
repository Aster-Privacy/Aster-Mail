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
import type { DecryptedCalendarEvent } from "@/types/calendar";

import { beforeEach, describe, expect, it, vi } from "vitest";

const ACCOUNT = "me@astermail.org";
const ORGANIZER = "host@astermail.org";

interface QueuedEmail {
  to: string[];
  sender_email?: string;
  on_complete: () => void;
  on_error: (error: string) => void;
}

const h = vi.hoisted(() => ({
  held: true,
  version: 2,
  reviews: 0,
  sent: [] as string[][],
  conversation: "",
}));

vi.mock("@/services/current_identity", () => ({
  resolve_current_user: async () => ({ email: "me@astermail.org" }),
}));

vi.mock("@/services/api/preferences", () => ({
  get_cached_preferences: () => null,
  cached_require_encryption: () => false,
}));

vi.mock("@/services/send_encryption_setting", () => ({
  send_awaits_settings: () => false,
}));

vi.mock("@/services/reply_send_gate", () => ({
  check_reply_send: async () => null,
}));

vi.mock("@/services/recipient_classification", () => ({
  classify_recipients: async () => new Map(),
  is_internal_recipient: () => true,
}));

vi.mock("@/services/post_quantum_consent", () => ({
  ensure_post_quantum_consent: async () => ({ proceed: true }),
}));

vi.mock("@/services/send_private_bcc", () => ({
  own_address_forms: async () => new Set<string>(),
  learn_own_addresses: async () => 0,
}));

vi.mock("@/services/send_queue_body_encryption", () => ({
  resolve_ratchet_sender: async (address: string) => address,
}));

vi.mock("@/services/crypto/ratchet_identity_pin", () => ({
  identity_pin_presence: async () => "present",
  lookup_owner_key_pin: async () => ({ fingerprint: "saved", held: h.held }),
  read_peer_downgrade_floor: async () => ({ x3dh_version: 0 }),
}));

vi.mock("@/services/crypto/ratchet_state_store", () => ({
  load_ratchet_state: async (conversation: string) =>
    conversation === h.conversation
      ? {
          get_reply_binding: () => null,
          get_bootstrap: () => ({ x3dh_version: h.version }),
        }
      : null,
}));

vi.mock("@/services/key_trust_consent", () => ({
  confirm_unconfirmed_keys: async (addresses: string[]) => {
    if (addresses.length > 0) {
      h.reviews += 1;
      h.held = false;
    }

    return "trusted";
  },
}));

vi.mock("@/services/send_queue", () => ({
  queue_email: (email: QueuedEmail) => {
    void (async () => {
      const { sent_body_lists_files } =
        await import("@/services/listed_file_support");
      const readable = await sent_body_lists_files(
        email.to[0],
        email.sender_email || "me@astermail.org",
      );

      if (h.held && !readable) return email.on_error("key not confirmed");
      h.sent.push(email.to);
      email.on_complete();
    })();

    return "queued";
  },
}));

import { send_reply } from "./invite_mail";

import { derive_conversation_id } from "@/services/crypto/ratchet_conversation";

const event = {
  id: "evt-1",
  uid: "uid-1",
  calendar_id: "cal-1",
  title: "Planning",
  description: "",
  location: "",
  starts_at: "2026-03-04T09:00:00.000Z",
  ends_at: "2026-03-04T09:30:00.000Z",
  is_all_day: false,
  status: "confirmed",
  attendees: [],
  sequence: 2,
  recurrence: null,
  recurrence_exceptions: [],
  conference_url: "",
  event_kind: "default",
  availability: "busy",
  visibility: "default",
  created_at: "2026-03-01T00:00:00.000Z",
  updated_at: "2026-03-01T00:00:00.000Z",
  recurrence_master_id: null,
  occurrence_start: null,
  organizer_email: ORGANIZER,
} as unknown as DecryptedCalendarEvent;

function reply(sender: { email: string } | null): Promise<boolean> {
  return send_reply({
    event,
    organizer: { email: ORGANIZER },
    attendee: { email: ACCOUNT },
    sender,
    response: "accepted",
    t: (key) => key,
    language: "en-US",
  });
}

describe("a reply to an organizer whose key isn't confirmed", () => {
  beforeEach(async () => {
    h.held = true;
    h.version = 2;
    h.reviews = 0;
    h.sent = [];
    h.conversation = await derive_conversation_id(ACCOUNT, ORGANIZER);
  });

  it.each([
    ["the main address", null],
    ["a chosen address", { email: ACCOUNT }],
  ])("goes out after one review from %s", async (_name, sender) => {
    expect(await reply(sender)).toBe(true);
    expect(await reply(sender)).toBe(true);
    expect(h.reviews).toBe(1);
    expect(h.sent).toEqual([[ORGANIZER], [ORGANIZER]]);
  });

  it("needs no review when the message can list its file", async () => {
    h.version = 3;
    expect(await reply(null)).toBe(true);
    expect(h.reviews).toBe(0);
    expect(h.sent).toEqual([[ORGANIZER]]);
  });
});
