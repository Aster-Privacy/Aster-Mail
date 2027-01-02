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

interface QueuedEmail {
  to: string[];
  subject: string;
  body: string;
  is_plain_text: boolean;
  attachments: Array<{ name: string; mime_type: string; data: ArrayBuffer }>;
  sender_display_name?: string;
  post_quantum_grant?: unknown;
  encryption_options?: Record<string, boolean>;
  on_complete: () => void;
  on_cancel: () => void;
  on_error: (error: string) => void;
}

const queue_email = vi.fn();
const find_unconfirmed = vi.fn();
const confirm_keys = vi.fn();
const ensure_consent = vi.fn();
const classify = vi.fn();
const check_reply_send = vi.fn();
let preferences: Record<string, boolean> | null = null;
const ACCOUNT = "me@astermail.org";

vi.mock("@/services/send_queue", () => ({
  queue_email: (...args: unknown[]) => queue_email(...args),
}));

vi.mock("@/services/unconfirmed_recipient_keys", () => ({
  find_unconfirmed_recipients: (...args: unknown[]) =>
    find_unconfirmed(...args),
}));

vi.mock("@/services/key_trust_consent", () => ({
  confirm_unconfirmed_keys: (...args: unknown[]) => confirm_keys(...args),
  settle_recipient_routes: async (recipients: string[]) => {
    await classify(recipients, { require_resolved: true });

    return true;
  },
}));

vi.mock("@/services/recipient_classification", () => ({
  held_recipients: () => [],
}));

vi.mock("@/services/post_quantum_consent", () => ({
  ensure_post_quantum_consent: (...args: unknown[]) => ensure_consent(...args),
}));

vi.mock("@/services/reply_send_gate", () => ({
  check_reply_send: (...args: unknown[]) => check_reply_send(...args),
}));

vi.mock("@/services/api/preferences", () => ({
  get_cached_preferences: () => preferences,
  cached_require_encryption: () => preferences?.require_encryption ?? null,
}));

vi.mock("@/services/current_identity", () => ({
  resolve_current_user: async () => ({ email: ACCOUNT }),
}));

const {
  format_invite_range,
  party_label,
  response_label,
  send_invitations,
  send_reply,
} = await import("@/services/calendar/invite_mail");

const HOST = { email: "host@example.com", display_name: "Host" };
const GUEST = {
  email: "guest@example.com",
  display_name: null,
  response: "needs_action" as const,
  is_organizer: false,
};

const t = (key: string, params: Record<string, string | number> = {}) =>
  `${key}${Object.keys(params).length > 0 ? ` ${JSON.stringify(params)}` : ""}`;

function local_day(year: number, month: number, day: number): Date {
  return new Date(year, month, day);
}

function make_event(
  overrides: Partial<DecryptedCalendarEvent> = {},
): DecryptedCalendarEvent {
  return {
    id: "evt-1",
    calendar_id: "cal-1",
    title: "Planning",
    description: "Bring notes",
    location: "Room 4",
    starts_at: "2026-03-04T09:00:00.000Z",
    ends_at: "2026-03-04T09:30:00.000Z",
    is_all_day: false,
    status: "confirmed",
    attendees: [{ ...HOST, response: "accepted", is_organizer: true }, GUEST],
    tags: [],
    reminder_minutes: null,
    color: null,
    availability: "busy",
    visibility: "default",
    event_kind: "default",
    is_completed: false,
    working_location: null,
    conference_url: "",
    guests_can_modify: false,
    guests_can_invite: true,
    guests_can_see_guests: true,
    recurrence: null,
    recurrence_exceptions: [],
    recurrence_master_id: null,
    occurrence_start: null,
    created_at: "2026-03-01T00:00:00.000Z",
    updated_at: "2026-03-01T00:00:00.000Z",
    uid: "uid-1",
    sequence: 2,
    organizer_email: HOST.email,
    ...overrides,
  };
}

function decode(attachment: { data: ArrayBuffer }): string {
  return new TextDecoder().decode(attachment.data);
}

beforeEach(() => {
  find_unconfirmed.mockReset();
  find_unconfirmed.mockResolvedValue([]);
  confirm_keys.mockReset();
  confirm_keys.mockImplementation(async (addresses: string[]) =>
    addresses.length === 0 ? "trusted" : "declined",
  );
  ensure_consent.mockReset();
  ensure_consent.mockResolvedValue({ proceed: true });
  classify.mockReset();
  classify.mockResolvedValue(new Map());
  check_reply_send.mockReset();
  check_reply_send.mockResolvedValue(null);
  preferences = null;
  queue_email.mockReset();
  queue_email.mockImplementation((email: QueuedEmail) => {
    queueMicrotask(() => email.on_complete());

    return "queued-1";
  });
});

describe("labels", () => {
  it("formats a party with or without a display name", () => {
    expect(party_label(HOST)).toBe("Host <host@example.com>");
    expect(party_label({ email: "a@b.c", display_name: "  " })).toBe("a@b.c");
    expect(party_label({ email: "a@b.c" })).toBe("a@b.c");
  });

  it("maps responses to translation keys", () => {
    expect(response_label("accepted", t)).toBe("calendar.attendee_accepted");
    expect(response_label("declined", t)).toBe("calendar.attendee_declined");
    expect(response_label("tentative", t)).toBe("calendar.attendee_tentative");
    expect(response_label("needs_action", t)).toBe("calendar.attendee_pending");
  });
});

describe("format_invite_range", () => {
  it("renders a timed range with the year", () => {
    const text = format_invite_range(make_event(), "en-US");

    expect(text).toContain("2026");
    expect(text).toMatch(/Mar/);
  });

  it("renders a single all-day date once and a multi-day span as a range", () => {
    const single = format_invite_range(
      {
        starts_at: local_day(2026, 2, 4).toISOString(),
        ends_at: local_day(2026, 2, 5).toISOString(),
        is_all_day: true,
      },
      "en-US",
    );
    const multi = format_invite_range(
      {
        starts_at: local_day(2026, 2, 4).toISOString(),
        ends_at: local_day(2026, 2, 7).toISOString(),
        is_all_day: true,
      },
      "en-US",
    );

    expect(single).toContain("2026");
    expect(multi.length).toBeGreaterThan(single.length);
  });

  it("falls back to the default locale for an invalid language tag", () => {
    expect(() =>
      format_invite_range(make_event(), "not a locale !!"),
    ).not.toThrow();
  });
});

describe("send_invitations", () => {
  it("queues one request per guest with the ics attached", async () => {
    const result = await send_invitations({
      event: make_event(),
      guests: [GUEST, { ...GUEST, email: "second@example.com" }],
      method: "REQUEST",
      organizer: HOST,
      sequence: 3,
      t,
      language: "en-US",
    });

    expect(result).toEqual({ sent: 2, failed: 0 });
    expect(queue_email).toHaveBeenCalledTimes(2);

    const [email, delay] = queue_email.mock.calls[0] as [QueuedEmail, number];

    expect(delay).toBe(0);
    expect(email.to).toEqual(["guest@example.com"]);
    expect(email.is_plain_text).toBe(true);
    expect(email.sender_display_name).toBe("Host");
    expect(email.subject).toContain("calendar.invite_subject");
    expect(email.body).toContain("calendar.invite_body_intro");
    expect(email.body).toContain("calendar.invite_body_where");
    expect(email.body).toContain("Bring notes");
    expect(email.body).toContain("calendar.invite_body_footer");
    expect(email.attachments[0].name).toBe("invite.ics");
    expect(email.attachments[0].mime_type).toContain("method=REQUEST");

    const ics = decode(email.attachments[0]);

    expect(ics).toContain("METHOD:REQUEST");
    expect(ics).toContain("SEQUENCE:3");
    expect(ics).toContain("UID:uid-1");
  });

  it("uses the update wording and the cancel method", async () => {
    await send_invitations({
      event: make_event({ location: "", description: "" }),
      guests: [GUEST],
      method: "REQUEST",
      organizer: HOST,
      sequence: 1,
      is_update: true,
      t,
      language: "en-US",
    });

    let email = queue_email.mock.calls[0][0] as QueuedEmail;

    expect(email.subject).toContain("calendar.invite_updated_subject");
    expect(email.body).toContain("calendar.invite_body_updated");
    expect(email.body).not.toContain("calendar.invite_body_where");

    await send_invitations({
      event: make_event({ title: "   " }),
      guests: [GUEST],
      method: "CANCEL",
      organizer: { email: HOST.email },
      sequence: 4,
      t,
      language: "en-US",
    });

    email = queue_email.mock.calls[1][0] as QueuedEmail;

    expect(email.subject).toContain("calendar.invite_canceled_subject");
    expect(email.subject).toContain("calendar.untitled_event");
    expect(email.body).toContain("calendar.invite_body_canceled");
    expect(email.sender_display_name).toBeUndefined();
    expect(decode(email.attachments[0])).toContain("METHOD:CANCEL");
    expect(decode(email.attachments[0])).toContain("STATUS:CANCELLED");
  });

  it("counts cancelled, errored, and unqueued sends as failures", async () => {
    queue_email
      .mockImplementationOnce((email: QueuedEmail) => {
        queueMicrotask(() => email.on_cancel());

        return "q";
      })
      .mockImplementationOnce((email: QueuedEmail) => {
        queueMicrotask(() => email.on_error("boom"));

        return "q";
      })
      .mockImplementationOnce(() => null);

    const result = await send_invitations({
      event: make_event(),
      guests: [GUEST, GUEST, GUEST],
      method: "REQUEST",
      organizer: HOST,
      sequence: 1,
      t,
      language: "en-US",
    });

    expect(result).toEqual({ sent: 0, failed: 3 });
  });
});

describe("required encryption", () => {
  const on_refused = vi.fn();

  function reply() {
    return send_reply({
      event: make_event(),
      organizer: HOST,
      attendee: { email: GUEST.email, display_name: "Guest" },
      response: "accepted",
      on_refused,
      t,
      language: "en-US",
    });
  }

  beforeEach(() => {
    on_refused.mockReset();
  });

  it("does not queue a refused reply and reports the reason", async () => {
    preferences = { require_encryption: true };
    check_reply_send.mockResolvedValue("no key");

    expect(await reply()).toBe(false);
    expect(check_reply_send).toHaveBeenCalledWith([HOST.email], true);
    expect(on_refused).toHaveBeenCalledWith("no key");
    expect(queue_email).not.toHaveBeenCalled();
  });

  it("does not queue a refused invitation", async () => {
    preferences = { require_encryption: true };
    check_reply_send.mockResolvedValue("no key");

    const result = await send_invitations({
      event: make_event(),
      guests: [GUEST],
      method: "REQUEST",
      organizer: HOST,
      sequence: 1,
      on_refused,
      t,
      language: "en-US",
    });

    expect(result).toEqual({ sent: 0, failed: 1 });
    expect(on_refused).toHaveBeenCalledWith("no key");
    expect(queue_email).not.toHaveBeenCalled();
  });

  it("passes the encryption options on an allowed reply", async () => {
    preferences = {
      require_encryption: true,
      encrypt_emails: true,
      obscure_subject_when_encrypted: true,
    };

    expect(await reply()).toBe(true);
    expect(
      (queue_email.mock.calls[0][0] as QueuedEmail).encryption_options,
    ).toEqual({
      auto_discover_keys: true,
      encrypt_emails: true,
      require_encryption: true,
      obscure_subject: true,
    });
  });

  it("reports why a queued reply failed", async () => {
    preferences = { require_encryption: true };
    queue_email.mockImplementation((email: QueuedEmail) => {
      queueMicrotask(() => email.on_error("not encrypted"));

      return "queued-1";
    });

    expect(await reply()).toBe(false);
    expect(on_refused).toHaveBeenCalledWith("not encrypted");
  });

  it("asks for the recipient check while the setting is unknown", async () => {
    check_reply_send.mockResolvedValue("settings unavailable");

    expect(await reply()).toBe(false);
    expect(check_reply_send).toHaveBeenCalledWith([HOST.email], false);
    expect(on_refused).toHaveBeenCalledWith("settings unavailable");
    expect(queue_email).not.toHaveBeenCalled();
  });

  it("sends the reply once the setting is known", async () => {
    check_reply_send.mockResolvedValue("settings unavailable");
    expect(await reply()).toBe(false);

    preferences = { require_encryption: false };

    expect(await reply()).toBe(true);
    expect(queue_email).toHaveBeenCalledTimes(1);
  });

  it("changes nothing when encryption is not required", async () => {
    preferences = { require_encryption: false, encrypt_emails: true };

    expect(await reply()).toBe(true);
    expect(check_reply_send).not.toHaveBeenCalled();
    expect(queue_email.mock.calls[0][0]).not.toHaveProperty(
      "encryption_options",
    );
  });
});

describe("send_reply", () => {
  it("sends the reply to the organizer with the response in the subject", async () => {
    const ok = await send_reply({
      event: make_event(),
      organizer: HOST,
      attendee: { email: GUEST.email, display_name: "Guest" },
      response: "accepted",
      t,
      language: "en-US",
    });

    expect(ok).toBe(true);

    const email = queue_email.mock.calls[0][0] as QueuedEmail;

    expect(email.to).toEqual([HOST.email]);
    expect(email.subject).toContain("calendar.invite_reply_subject");
    expect(email.subject).toContain("calendar.attendee_accepted");
    expect(email.body).toContain("calendar.invite_body_reply");
    expect(email.sender_display_name).toBe("Guest");

    const ics = decode(email.attachments[0]);

    expect(ics).toContain("METHOD:REPLY");
    expect(ics).toContain("PARTSTAT=ACCEPTED");
    expect(ics).toContain("SEQUENCE:2");
  });

  it("returns false when the reply cannot be built", async () => {
    const ok = await send_reply({
      event: make_event({ starts_at: "bad", ends_at: "bad" }),
      organizer: HOST,
      attendee: { email: GUEST.email },
      response: "declined",
      t,
      language: "en-US",
    });

    expect(ok).toBe(false);
    expect(queue_email).not.toHaveBeenCalled();
  });

  it.each([
    ["declined", false, 0],
    ["unavailable", false, 0],
    ["trusted", true, 1],
  ])(
    "asks about an unconfirmed organizer key and handles %s",
    async (answer, sent, queued) => {
      find_unconfirmed.mockResolvedValue([HOST.email]);
      confirm_keys.mockResolvedValue(answer);

      const ok = await send_reply({
        event: make_event(),
        organizer: HOST,
        attendee: { email: GUEST.email },
        response: "accepted",
        t,
        language: "en-US",
      });

      expect(confirm_keys).toHaveBeenCalledWith([HOST.email]);
      expect(ok).toBe(sent);
      expect(queue_email).toHaveBeenCalledTimes(queued);
    },
  );
});

describe("header safety", () => {
  it("keeps line breaks out of the subject and sender name", async () => {
    const raw_t = (key: string, params: Record<string, string | number> = {}) =>
      [key, ...Object.values(params)].join(" ");

    await send_invitations({
      event: make_event({ title: "x\r\nBcc: y@z" }),
      guests: [GUEST],
      method: "REQUEST",
      organizer: { email: HOST.email, display_name: "Host\r\nBcc: y@z" },
      sequence: 1,
      t: raw_t,
      language: "en-US",
    });

    await send_reply({
      event: make_event({ title: "x\nBcc: y@z\u2028" }),
      organizer: HOST,
      attendee: { email: GUEST.email, display_name: "Guest\rBcc: y@z" },
      response: "accepted",
      t: raw_t,
      language: "en-US",
    });

    expect(queue_email).toHaveBeenCalledTimes(2);

    for (const [email] of queue_email.mock.calls as [QueuedEmail][]) {
      expect(email.subject).not.toMatch(/[\r\n\u2028\u2029]/);
      expect(email.sender_display_name ?? "").not.toMatch(/[\r\n\u2028\u2029]/);
      expect(email.to.join("")).not.toMatch(/[\r\n]/);
    }

    const [request_email] = queue_email.mock.calls[0] as [QueuedEmail];

    expect(request_email.subject).toContain("x Bcc: y@z");
    expect(request_email.sender_display_name).toBe("Host Bcc: y@z");
  });
});

describe("post-quantum consent", () => {
  const GRANT = { epoch: 1, recipients: [GUEST.email] };

  function invite(guests = [GUEST]) {
    return send_invitations({
      event: make_event(),
      guests,
      method: "REQUEST",
      organizer: HOST,
      sender: { email: HOST.email },
      sequence: 1,
      t,
      language: "en-US",
    });
  }

  it("carries the grant into the queued invite", async () => {
    ensure_consent.mockResolvedValue({
      proceed: true,
      post_quantum_grant: GRANT,
    });

    const result = await invite();

    expect(ensure_consent).toHaveBeenCalledWith([GUEST.email], HOST.email);
    expect(result).toEqual({ sent: 1, failed: 0 });

    const [email] = queue_email.mock.calls[0] as [QueuedEmail, number];

    expect(email.post_quantum_grant).toBe(GRANT);
  });

  it("asks once for every guest and gives each invite the shared grant", async () => {
    const second = "second@example.com";

    ensure_consent.mockResolvedValue({
      proceed: true,
      post_quantum_grant: GRANT,
    });

    const result = await invite([GUEST, { ...GUEST, email: second }]);

    expect(ensure_consent).toHaveBeenCalledTimes(1);
    expect(ensure_consent).toHaveBeenCalledWith(
      [GUEST.email, second],
      HOST.email,
    );
    expect(result).toEqual({ sent: 2, failed: 0 });

    for (const [email] of queue_email.mock.calls as [QueuedEmail, number][]) {
      expect(email.post_quantum_grant).toBe(GRANT);
    }
  });

  it("asks per guest when one address blocks the shared request", async () => {
    const second = "second@example.com";

    ensure_consent
      .mockResolvedValueOnce({
        proceed: false,
        blocked_by: "errors.recipient_not_on_aster",
      })
      .mockResolvedValueOnce({
        proceed: false,
        blocked_by: "errors.recipient_not_on_aster",
      })
      .mockResolvedValueOnce({ proceed: true, post_quantum_grant: GRANT });

    const result = await invite([GUEST, { ...GUEST, email: second }]);

    expect(ensure_consent).toHaveBeenCalledTimes(3);
    expect(ensure_consent).toHaveBeenNthCalledWith(
      2,
      [GUEST.email],
      HOST.email,
    );
    expect(ensure_consent).toHaveBeenNthCalledWith(3, [second], HOST.email);
    expect(result).toEqual({ sent: 1, failed: 1 });
    expect(queue_email).toHaveBeenCalledTimes(1);

    const [email] = queue_email.mock.calls[0] as [QueuedEmail, number];

    expect(email.to).toEqual([second]);
    expect(email.post_quantum_grant).toBe(GRANT);
  });

  it.each([
    [{ proceed: false }],
    [{ proceed: false, blocked_by: "errors.recipient_not_on_aster" }],
  ])("does not queue an invite the consent step refuses", async (answer) => {
    ensure_consent.mockResolvedValue(answer);

    const result = await invite([
      GUEST,
      { ...GUEST, email: "second@example.com" },
    ]);

    expect(result).toEqual({ sent: 0, failed: 2 });
    expect(queue_email).not.toHaveBeenCalled();
  });

  it("does not queue an invite when the consent step fails", async () => {
    ensure_consent.mockRejectedValue(new Error("offline"));

    expect(await invite()).toEqual({ sent: 0, failed: 1 });
    expect(queue_email).not.toHaveBeenCalled();
  });

  it("asks before sending a reply to the organizer", async () => {
    ensure_consent.mockResolvedValue({ proceed: false });

    const ok = await send_reply({
      event: make_event(),
      organizer: HOST,
      attendee: { email: GUEST.email },
      sender: { email: GUEST.email },
      response: "accepted",
      t,
      language: "en-US",
    });

    expect(ensure_consent).toHaveBeenCalledWith([HOST.email], GUEST.email);
    expect(ok).toBe(false);
    expect(queue_email).not.toHaveBeenCalled();
  });

  it.each([null, undefined, { email: "" }])(
    "asks with the account address when a reply has sender %s",
    async (sender) => {
      ensure_consent.mockResolvedValue({
        proceed: true,
        post_quantum_grant: GRANT,
      });

      const ok = await send_reply({
        event: make_event(),
        organizer: HOST,
        attendee: { email: GUEST.email },
        sender,
        response: "accepted",
        t,
        language: "en-US",
      });

      expect(ensure_consent).toHaveBeenCalledWith([HOST.email], ACCOUNT);
      expect(ok).toBe(true);
      expect(
        (queue_email.mock.calls[0][0] as QueuedEmail).post_quantum_grant,
      ).toBe(GRANT);
    },
  );

  it("asks with the account address when invites have no sender", async () => {
    await send_invitations({
      event: make_event(),
      guests: [GUEST],
      method: "REQUEST",
      organizer: HOST,
      sender: null,
      sequence: 1,
      t,
      language: "en-US",
    });

    expect(ensure_consent).toHaveBeenCalledWith([GUEST.email], ACCOUNT);
  });

  it("classifies the organizer before asking about a reply", async () => {
    await send_reply({
      event: make_event(),
      organizer: HOST,
      attendee: { email: GUEST.email },
      response: "accepted",
      t,
      language: "en-US",
    });

    expect(classify).toHaveBeenCalledWith([HOST.email], {
      require_resolved: true,
    });
    expect(classify.mock.invocationCallOrder[0]).toBeLessThan(
      ensure_consent.mock.invocationCallOrder[0],
    );
  });

  it("classifies every guest before asking once for the batch", async () => {
    const second = "second@example.com";

    await invite([GUEST, { ...GUEST, email: second }]);

    expect(classify).toHaveBeenCalledWith([GUEST.email, second], {
      require_resolved: true,
    });
    expect(classify.mock.invocationCallOrder[0]).toBeLessThan(
      ensure_consent.mock.invocationCallOrder[0],
    );
  });

  it("does not send a reply when the organizer cannot be classified", async () => {
    classify.mockRejectedValue(new Error("lookup"));

    const ok = await send_reply({
      event: make_event(),
      organizer: HOST,
      attendee: { email: GUEST.email },
      response: "accepted",
      t,
      language: "en-US",
    });

    expect(ok).toBe(false);
    expect(ensure_consent).not.toHaveBeenCalled();
    expect(queue_email).not.toHaveBeenCalled();
  });
});
