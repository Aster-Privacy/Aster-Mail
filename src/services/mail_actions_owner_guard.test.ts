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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  live: "account-a" as string | null,
  queue_email: vi.fn((_email: Record<string, unknown>) => "queued-local-id"),
  queue_email_to_server: vi.fn(async (_email: Record<string, unknown>) => ({
    queue_id: "queued-server-id",
  })),
  settle_routes: vi.fn(async () => true),
  consent: vi.fn(async () => ({
    proceed: true,
    post_quantum_grant: undefined,
  })),
}));

vi.mock("./send_queue", () => ({
  queue_email: mocks.queue_email,
  queue_email_to_server: mocks.queue_email_to_server,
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
  settle_recipient_routes: mocks.settle_routes,
}));

vi.mock("./post_quantum_consent", () => ({
  ensure_post_quantum_consent: mocks.consent,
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
  extract_inline_images: vi.fn((html: string) => ({
    processed_html: html,
    images: [],
  })),
}));

vi.mock("@/lib/html_sanitizer", () => ({
  sanitize_outgoing_html: vi.fn((s: string) => s),
}));

import { send_forward, send_reply } from "./mail_actions";
import { api_client } from "./api/client";
import {
  begin_account_transition,
  register_account_count_source,
} from "./compose_owner";
import {
  apply_sending_status,
  reset_sending_state,
} from "@/services/sending_state";

import { get_translations_async } from "@/lib/i18n/translations";

const original = {
  sender_email: "friend@example.com",
  sender_name: "Friend",
  subject: "Hello",
  body: "hi",
  timestamp: new Date(0).toISOString(),
};

let end_transition: (() => void) | null = null;

function make_callbacks() {
  return { on_complete: vi.fn(), on_cancel: vi.fn(), on_error: vi.fn() };
}

function queued_owners() {
  return [
    ...mocks.queue_email.mock.calls,
    ...mocks.queue_email_to_server.mock.calls,
  ].map((call) => call[0]?.owner_account_id);
}

function nothing_queued() {
  expect(mocks.queue_email).not.toHaveBeenCalled();
  expect(mocks.queue_email_to_server).not.toHaveBeenCalled();
}

async function notice(key: "send_now_other_account" | "send_kept_as_draft") {
  return (await get_translations_async("en")).common[key];
}

beforeEach(() => {
  mocks.live = "account-a";
  mocks.queue_email.mockClear();
  mocks.queue_email_to_server.mockClear();
  mocks.settle_routes.mockReset();
  mocks.settle_routes.mockResolvedValue(true);
  mocks.consent.mockReset();
  mocks.consent.mockResolvedValue({
    proceed: true,
    post_quantum_grant: undefined,
  });
  vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
    () => mocks.live as string,
  );
  register_account_count_source(() => 2);
});

afterEach(() => {
  end_transition?.();
  end_transition = null;
  register_account_count_source(() => 0);
  vi.restoreAllMocks();
});

describe("replies stay with the account that opened them", () => {
  it("refuses a reply once another account is live", async () => {
    const text = await notice("send_now_other_account");
    const callbacks = make_callbacks();

    mocks.live = "account-b";
    const result = await send_reply(
      { original, message: "reply", owner_account_id: "account-a" },
      callbacks,
      0,
    );

    expect(result.success).toBe(false);
    expect(callbacks.on_error).toHaveBeenCalledWith(text);
    nothing_queued();
  });

  it("refuses a reply while the account is switching", async () => {
    const text = await notice("send_kept_as_draft");
    const callbacks = make_callbacks();

    end_transition = begin_account_transition();
    const result = await send_reply(
      { original, message: "reply", owner_account_id: "account-a" },
      callbacks,
      5000,
    );

    expect(result.success).toBe(false);
    expect(callbacks.on_error).toHaveBeenCalledWith(text);
    nothing_queued();
  });

  it("checks the owner again after the reply waits on recipient routes", async () => {
    const text = await notice("send_now_other_account");
    const callbacks = make_callbacks();

    mocks.settle_routes.mockImplementationOnce(async () => {
      mocks.live = "account-b";

      return true;
    });
    const result = await send_reply(
      { original, message: "reply", owner_account_id: "account-a" },
      callbacks,
      5000,
    );

    expect(result.success).toBe(false);
    expect(callbacks.on_error).toHaveBeenCalledWith(text);
    nothing_queued();
  });

  it("hands the owner to the queue when the account is still live", async () => {
    const callbacks = make_callbacks();

    const result = await send_reply(
      { original, message: "reply", owner_account_id: "account-a" },
      callbacks,
      0,
    );

    expect(result.success).toBe(true);
    expect(queued_owners()).toEqual(["account-a"]);
  });
});

describe("forwards stay with the account that opened them", () => {
  it("refuses a forward once another account is live", async () => {
    const text = await notice("send_now_other_account");
    const callbacks = make_callbacks();

    mocks.live = "account-b";
    const result = await send_forward(
      {
        original,
        recipients: ["carol@example.com"],
        message: "fyi",
        owner_account_id: "account-a",
      },
      callbacks,
      5000,
    );

    expect(result.success).toBe(false);
    expect(callbacks.on_error).toHaveBeenCalledWith(text);
    nothing_queued();
  });

  it("checks the owner again after the forward waits on consent", async () => {
    const text = await notice("send_kept_as_draft");
    const callbacks = make_callbacks();

    mocks.consent.mockImplementationOnce(async () => {
      end_transition = begin_account_transition();

      return { proceed: true, post_quantum_grant: undefined };
    });
    const result = await send_forward(
      {
        original,
        recipients: ["carol@example.com"],
        message: "fyi",
        owner_account_id: "account-a",
      },
      callbacks,
      0,
    );

    expect(result.success).toBe(false);
    expect(callbacks.on_error).toHaveBeenCalledWith(text);
    nothing_queued();
  });

  it("hands the owner to the queue when the account is still live", async () => {
    const callbacks = make_callbacks();

    const result = await send_forward(
      {
        original,
        recipients: ["carol@example.com"],
        message: "fyi",
        owner_account_id: "account-a",
      },
      callbacks,
      5000,
    );

    expect(result.success).toBe(true);
    expect(queued_owners()).toEqual(["account-a"]);
  });
});

describe("replies and forwards while sending is limited", () => {
  beforeEach(() => {
    vi.spyOn(api_client, "get").mockResolvedValue({ error: "offline" });
    apply_sending_status({ sending_limited: true });
  });

  afterEach(() => reset_sending_state());

  it("queues no reply", async () => {
    const callbacks = make_callbacks();
    const result = await send_reply(
      { original, message: "reply", owner_account_id: "account-a" },
      callbacks,
      5000,
    );

    expect(result).toEqual({ success: false, error: "Sending is limited" });
    expect(callbacks.on_error).toHaveBeenCalledTimes(1);
    nothing_queued();
  });

  it("queues no forward", async () => {
    const callbacks = make_callbacks();
    const result = await send_forward(
      {
        original,
        recipients: ["carol@example.com"],
        message: "fyi",
        owner_account_id: "account-a",
      },
      callbacks,
      0,
    );

    expect(result).toEqual({ success: false, error: "Sending is limited" });
    expect(callbacks.on_error).toHaveBeenCalledTimes(1);
    nothing_queued();
  });
});
