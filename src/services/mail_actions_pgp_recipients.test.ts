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

const {
  queue_email_to_server,
  accepted_routes,
  resolve_thread_token,
  read_account,
} = vi.hoisted(() => ({
  accepted_routes: new Set<string>(),
  resolve_thread_token: vi.fn(
    async (): Promise<string | undefined> => undefined,
  ),
  read_account: vi.fn(async () => ({ user: { email: "me@astermail.org" } })),
  queue_email_to_server: vi.fn(
    async (
      _email: Record<string, unknown>,
      _delay_seconds: number,
      _callbacks: unknown,
    ): Promise<{ queue_id: string } | null> => ({
      queue_id: "queued-server-id",
    }),
  ),
}));

vi.mock("./send_queue", () => ({
  queue_email: vi.fn(() => "queued-local-id"),
  queue_email_to_server,
  cancel_send: vi.fn(),
  send_now: vi.fn(),
  cancel_server_queued_email: vi.fn(),
  send_server_queued_immediately: vi.fn(),
}));

vi.mock("./recipient_classification", async (original) => ({
  ...(await original<typeof import("./recipient_classification")>()),
  is_internal_recipient: (email: string) =>
    email.endsWith("@astermail.org") ||
    email.endsWith("@custom-domain.example"),
}));

vi.mock("./reply_send_gate", () => ({
  check_reply_send: vi.fn(async () => null),
}));

vi.mock("./key_trust_consent", () => ({
  ensure_external_key_trust: vi.fn(async () => true),
  settle_recipient_routes: vi.fn(async () => true),
}));

vi.mock("@/services/crypto/hosted_contact_route", () => ({
  is_external_route_accepted: async (email: string) =>
    accepted_routes.has(email),
}));

vi.mock("./post_quantum_consent", () => ({
  ensure_post_quantum_consent: vi.fn(async () => ({
    proceed: true,
    post_quantum_grant: undefined,
  })),
}));

vi.mock("./thread_service", () => ({
  get_or_create_thread_token: resolve_thread_token,
}));

vi.mock("./account_manager", () => ({
  get_current_account: read_account,
}));

vi.mock("@/components/compose/compose_shared_core", () => ({
  get_aster_footer: vi.fn(() => ""),
  extract_inline_images: vi.fn((html: string) => ({
    processed_html: html,
    images: [],
  })),
}));

vi.mock("@/lib/html_sanitizer", () => ({
  sanitize_outgoing_html: vi.fn((s: string) => s),
}));

import { send_forward, send_reply } from "./mail_actions";
import {
  create_recipient_lock_scope,
  forget_recipient_lock_statuses,
  record_field_lock_statuses,
  type RecipientLockScope,
  type RecipientLockStatus,
} from "./recipient_lock_state";

import { get_active_translations } from "@/lib/i18n/translations";

const original = {
  sender_email: "bob@example.com",
  sender_name: "Bob",
  subject: "Hello",
  body: "hi",
  timestamp: new Date(0).toISOString(),
};

function make_callbacks() {
  return {
    on_complete: vi.fn(),
    on_cancel: vi.fn(),
    on_error: vi.fn(),
  };
}

function queued_pgp_recipients(): unknown {
  return queue_email_to_server.mock.calls[0]?.[0]?.pgp_recipients;
}

let lock_scope: RecipientLockScope;

function record_recipient_lock_status(
  email: string,
  status: RecipientLockStatus,
  internal = false,
): void {
  const field = lock_scope.fields.get("to") ?? new Map();

  record_field_lock_statuses(lock_scope, "to", [
    ...[...field.entries()].filter(([key]) => key !== email.toLowerCase()),
    [email, { status, internal }],
  ]);
}

describe("reply and forward carry the recipients shown with a lock", () => {
  beforeEach(() => {
    queue_email_to_server.mockClear();
    resolve_thread_token.mockClear();
    read_account.mockClear();
    accepted_routes.clear();
    forget_recipient_lock_statuses();
    lock_scope = create_recipient_lock_scope();
  });

  it("lists a locked outside recipient on a reply", async () => {
    record_recipient_lock_status("Bob@Example.com", "encrypted");

    await send_reply(
      { original, message: "my reply", lock_scope },
      make_callbacks(),
      5000,
    );

    expect(queued_pgp_recipients()).toEqual(["bob@example.com"]);
  });

  it("keeps the lock on a reply when an Aster address now resolves as outside", async () => {
    record_recipient_lock_status("bob@example.com", "encrypted", true);

    await send_reply(
      { original, message: "my reply", lock_scope },
      make_callbacks(),
      5000,
    );

    expect(queued_pgp_recipients()).toEqual(["bob@example.com"]);
  });

  it("keeps the lock shown at the click while a reply looks up its thread", async () => {
    let finish_lookup: () => void = () => undefined;

    resolve_thread_token.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish_lookup = () => resolve("thread-1");
        }),
    );
    record_recipient_lock_status("bob@example.com", "encrypted", true);

    const sending = send_reply(
      {
        original,
        message: "my reply",
        original_email_id: "email-1",
        lock_scope,
      },
      make_callbacks(),
      5000,
    );

    await vi.waitFor(() => expect(resolve_thread_token).toHaveBeenCalled());
    record_recipient_lock_status("bob@example.com", "unknown", false);
    finish_lookup();
    await sending;

    expect(queued_pgp_recipients()).toEqual(["bob@example.com"]);
  });

  it("keeps the lock shown at the click while a reply reads the account", async () => {
    let finish_read: () => void = () => undefined;

    read_account.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish_read = () => resolve({ user: { email: "me@astermail.org" } });
        }),
    );
    record_recipient_lock_status("bob@example.com", "encrypted", true);

    const sending = send_reply(
      { original, message: "my reply", lock_scope },
      make_callbacks(),
      5000,
    );

    await vi.waitFor(() => expect(read_account).toHaveBeenCalled());
    record_recipient_lock_status("bob@example.com", "unknown", false);
    finish_read();
    await sending;

    expect(queued_pgp_recipients()).toEqual(["bob@example.com"]);
  });

  it("uses the locks the composer saw when it hands them over", async () => {
    record_recipient_lock_status("bob@example.com", "unknown", false);

    await send_reply(
      {
        original,
        message: "my reply",
        lock_scope,
        shown_locked: ["bob@example.com"],
      },
      make_callbacks(),
      5000,
    );

    expect(queued_pgp_recipients()).toEqual(["bob@example.com"]);
  });

  it("drops the lock on a reply once the user accepted the outside route", async () => {
    accepted_routes.add("bob@example.com");
    record_recipient_lock_status("bob@example.com", "encrypted", true);

    await send_reply(
      { original, message: "my reply", lock_scope },
      make_callbacks(),
      5000,
    );

    expect(queued_pgp_recipients() ?? []).toEqual([]);
  });

  it("keeps the subject visible on a locked reply unless the user hides it", async () => {
    record_recipient_lock_status("bob@example.com", "encrypted");

    await send_reply(
      { original, message: "my reply", lock_scope },
      make_callbacks(),
      5000,
    );

    expect(
      queue_email_to_server.mock.calls[0]?.[0]?.encryption_options,
    ).toMatchObject({ obscure_subject: false });
  });

  it("queues a locked reply on the server even with no undo delay", async () => {
    record_recipient_lock_status("bob@example.com", "encrypted");

    await send_reply(
      { original, message: "my reply", lock_scope },
      make_callbacks(),
      0,
    );

    expect(queue_email_to_server).toHaveBeenCalledTimes(1);
    expect(queued_pgp_recipients()).toEqual(["bob@example.com"]);
  });

  it("leaves out recipients without a lock and Aster recipients", async () => {
    record_recipient_lock_status("carol@example.com", "available");
    record_recipient_lock_status("friend@astermail.org", "encrypted");

    await send_forward(
      {
        original,
        message: "fyi",
        recipients: ["carol@example.com", "friend@astermail.org"],
        lock_scope,
      },
      make_callbacks(),
      5000,
    );

    expect(queued_pgp_recipients()).toEqual([]);
  });

  it("lists a locked outside recipient on a forward", async () => {
    record_recipient_lock_status("dave@example.com", "encrypted");

    await send_forward(
      {
        original,
        message: "fyi",
        recipients: ["dave@example.com"],
        lock_scope,
      },
      make_callbacks(),
      5000,
    );

    expect(queued_pgp_recipients()).toEqual(["dave@example.com"]);
  });

  it("keeps the lock on a forward to a hosted recipient that moved outside", async () => {
    record_recipient_lock_status("dave@example.com", "encrypted", true);

    await send_forward(
      {
        original,
        message: "fyi",
        recipients: ["dave@example.com"],
        lock_scope,
      },
      make_callbacks(),
      5000,
    );

    expect(queued_pgp_recipients()).toEqual(["dave@example.com"]);
  });

  it("forwards without the lock once the outside route is accepted", async () => {
    accepted_routes.add("dave@example.com");
    record_recipient_lock_status("dave@example.com", "encrypted", true);

    await send_forward(
      {
        original,
        message: "fyi",
        recipients: ["dave@example.com"],
        lock_scope,
      },
      make_callbacks(),
      5000,
    );

    expect(queue_email_to_server).toHaveBeenCalledTimes(1);
    expect(queued_pgp_recipients() ?? []).toEqual([]);
  });

  it("refuses an expiring reply to a locked recipient", async () => {
    record_recipient_lock_status("bob@example.com", "encrypted");
    const callbacks = make_callbacks();

    const result = await send_reply(
      {
        original,
        message: "my reply",
        expires_at: new Date(Date.now() + 60_000).toISOString(),
        lock_scope,
      },
      callbacks,
      5000,
    );

    const message = get_active_translations().common.expiry_no_pgp;

    expect(queue_email_to_server).not.toHaveBeenCalled();
    expect(callbacks.on_error).toHaveBeenCalledWith(message);
    expect(result).toEqual({ success: false, error: message });
  });

  it("refuses an expiring outside reply under required encryption", async () => {
    const callbacks = make_callbacks();
    const message = get_active_translations().common.expiry_no_pgp;

    const result = await send_reply(
      {
        original,
        message: "my reply",
        expires_at: new Date(Date.now() + 60_000).toISOString(),
        require_encryption: true,
        lock_scope,
      },
      callbacks,
      5000,
    );

    expect(queue_email_to_server).not.toHaveBeenCalled();
    expect(callbacks.on_error).toHaveBeenCalledWith(message);
    expect(result).toEqual({ success: false, error: message });
  });

  it("refuses an expiring outside forward under required encryption", async () => {
    const callbacks = make_callbacks();

    await send_forward(
      {
        original,
        message: "fyi",
        recipients: ["dave@example.com"],
        expires_at: new Date(Date.now() + 60_000).toISOString(),
        require_encryption: true,
        lock_scope,
      },
      callbacks,
      5000,
    );

    expect(queue_email_to_server).not.toHaveBeenCalled();
    expect(callbacks.on_error).toHaveBeenCalledWith(
      get_active_translations().common.expiry_no_pgp,
    );
  });

  it("still sends an expiring outside reply without required encryption", async () => {
    await send_reply(
      {
        original,
        message: "my reply",
        expires_at: new Date(Date.now() + 60_000).toISOString(),
        require_encryption: false,
        lock_scope,
      },
      make_callbacks(),
      5000,
    );

    expect(queue_email_to_server).toHaveBeenCalledTimes(1);
  });

  it("ignores a lock another composer shows for the same recipient", async () => {
    record_recipient_lock_status("bob@example.com", "encrypted");

    await send_reply(
      {
        original,
        message: "my reply",
        lock_scope: create_recipient_lock_scope(),
      },
      make_callbacks(),
      5000,
    );

    expect(queued_pgp_recipients()).toEqual([]);

    queue_email_to_server.mockClear();

    await send_reply({ original, message: "my reply" }, make_callbacks(), 5000);

    expect(queued_pgp_recipients()).toEqual([]);
  });

  it("never lists an internal custom-domain recipient, so expiry still sends", async () => {
    record_recipient_lock_status(
      "team@custom-domain.example",
      "encrypted",
      true,
    );
    const callbacks = make_callbacks();

    const result = await send_forward(
      {
        original,
        message: "fyi",
        recipients: ["team@custom-domain.example"],
        expires_at: new Date(Date.now() + 60_000).toISOString(),
        lock_scope,
      },
      callbacks,
      5000,
    );

    expect(callbacks.on_error).not.toHaveBeenCalled();
    expect(result.success).toBe(true);
    expect(queued_pgp_recipients()).toEqual([]);
  });

  it("queues a reply with the padlock only when it is on", async () => {
    await send_reply(
      { original, message: "my reply", lock_scope, force_pgp: true },
      make_callbacks(),
      5000,
    );
    await send_reply(
      { original, message: "my reply", lock_scope },
      make_callbacks(),
      5000,
    );

    expect(queue_email_to_server.mock.calls[0][0].force_pgp).toBe(true);
    expect(queue_email_to_server.mock.calls[1][0]).not.toHaveProperty(
      "force_pgp",
    );
  });
});
