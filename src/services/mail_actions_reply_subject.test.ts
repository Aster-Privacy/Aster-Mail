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
import { describe, it, expect, vi, beforeEach } from "vitest";

const { queue_email, queue_email_to_server } = vi.hoisted(() => ({
  queue_email: vi.fn((_email: Record<string, unknown>) => "queued-local-id"),
  queue_email_to_server: vi.fn(async (_email: Record<string, unknown>) => ({
    queue_id: "queued-server-id",
  })),
}));

vi.mock("./send_queue", () => ({
  queue_email,
  queue_email_to_server,
  cancel_send: vi.fn(),
  send_now: vi.fn(),
  cancel_server_queued_email: vi.fn(),
  send_server_queued_immediately: vi.fn(),
}));

vi.mock("./reply_send_gate", () => ({
  check_reply_send: vi.fn(async () => null),
}));

vi.mock("./key_trust_consent", () => ({
  ensure_external_key_trust: vi.fn(async () => true),
  settle_recipient_routes: vi.fn(async () => true),
}));

vi.mock("./post_quantum_consent", () => ({
  ensure_post_quantum_consent: vi.fn(async () => ({
    proceed: true,
    allow_non_post_quantum: false,
  })),
}));

vi.mock("./thread_service", () => ({
  get_or_create_thread_token: vi.fn(async () => undefined),
}));

vi.mock("./account_manager", () => ({
  get_current_account: vi.fn(async () => ({
    user: { email: "me@astermail.org" },
  })),
}));

vi.mock("@/components/compose/compose_shared_core", () => ({
  get_aster_footer: vi.fn(() => ""),
}));

vi.mock("@/lib/html_sanitizer", () => ({
  sanitize_outgoing_html: vi.fn((s: string) => s),
}));

import { send_reply } from "./mail_actions";

const original = {
  sender_email: "sender@example.com",
  sender_name: "Sender",
  subject: "Hello",
  body: "hi",
  timestamp: new Date(0).toISOString(),
  to: ["me@astermail.org"],
  cc: ["alice@example.com"],
};

const callbacks = {
  on_complete: vi.fn(),
  on_cancel: vi.fn(),
  on_error: vi.fn(),
};

describe("send_reply subject", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("prefixes the original subject when the composer passes none", async () => {
    await send_reply({ original, message: "body", reply_all: true }, callbacks);

    const payload = queue_email.mock.calls[0][0];

    expect(payload.subject).toBe("Re: Hello");
    expect(payload.envelope_subject).toBe("Hello");
  });

  it.each([0, 5000])(
    "sends an edited reply-all subject and keeps the threading headers (delay %i)",
    async (delay) => {
      await send_reply(
        {
          original,
          message: "body",
          reply_all: true,
          subject: "Re: Updated plan",
          in_reply_to: "<original@example.com>",
          thread_token: "thread-1",
        },
        callbacks,
        delay,
      );

      const payload = delay
        ? queue_email_to_server.mock.calls[0][0]
        : queue_email.mock.calls[0][0];

      expect(payload.subject).toBe("Re: Updated plan");
      expect(payload.envelope_subject).toBe("Updated plan");
      expect(payload.in_reply_to).toBe("<original@example.com>");
      expect(payload.thread_id).toBe("thread-1");
      expect(payload.cc).toEqual(["alice@example.com"]);
    },
  );

  it("sends an edited subject without a prefix as typed", async () => {
    await send_reply(
      { original, message: "body", subject: "Different topic" },
      callbacks,
    );

    const payload = queue_email.mock.calls[0][0];

    expect(payload.subject).toBe("Different topic");
    expect(payload.envelope_subject).toBe("Different topic");
  });

  it("sends an empty subject when the user clears it", async () => {
    await send_reply({ original, message: "body", subject: "" }, callbacks);

    expect(queue_email.mock.calls[0][0].subject).toBe("");
  });

  it("folds line breaks and limits the length", async () => {
    await send_reply(
      {
        original,
        message: "body",
        subject: `New\r\nBcc: x@example.com ${"a".repeat(1200)}`,
      },
      callbacks,
    );

    const subject = queue_email.mock.calls[0][0].subject as string;

    expect(subject.startsWith("New Bcc: x@example.com a")).toBe(true);
    expect(subject).toHaveLength(998);
  });

  it.each([
    ["internal", ["bob@astermail.org"]],
    ["outside", ["bob@example.com"]],
    ["mixed", ["bob@astermail.org", "carol@example.com"]],
  ])(
    "changes only the subject fields for %s recipients",
    async (_kind, to_recipients) => {
      const params = {
        original,
        message: "body",
        to_recipients,
        thread_token: "thread-1",
        in_reply_to: "<original@example.com>",
        expires_at: "2030-01-01T00:00:00.000Z",
        require_encryption: true,
      };

      await send_reply(params, callbacks, 5000);
      await send_reply({ ...params, subject: "Secret plan" }, callbacks, 5000);

      const [[untouched], [edited]] = queue_email_to_server.mock.calls;

      expect(edited).toEqual({
        ...untouched,
        subject: "Secret plan",
        envelope_subject: "Secret plan",
      });
      expect(untouched.subject).toBe("Re: Hello");
    },
  );
});
