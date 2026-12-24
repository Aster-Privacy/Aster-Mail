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
  execute_send: vi.fn(),
}));

vi.mock("./send_queue_encryption", () => ({
  check_send_readiness_internal: () => ({ ready: true }),
  execute_send: (...args: unknown[]) => mocks.execute_send(...args),
  encrypt_for_recipients: vi.fn(),
  create_sent_envelope: vi.fn(),
  fetch_internal_public_keys: vi.fn(),
  execute_external_send: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/hooks/use_mail_stats", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  invalidate_mail_stats: vi.fn(),
}));

vi.mock("@/hooks/mail_events", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  emit_email_sent: vi.fn(),
}));

import {
  flush_pending_sends,
  pending_send_count,
  queue_email,
  queue_email_to_server,
} from "./send_queue";
import { undo_send_manager } from "./undo_send_manager";
import { api_client } from "./api/client";
import {
  begin_account_transition,
  register_account_count_source,
} from "./compose_owner";
import { get_translations_async } from "@/lib/i18n/translations";
import { seed_known_preferences } from "@/tests/known_preferences";

let end_transition: (() => void) | null = null;

function make_email(owner_account_id: string | null) {
  return {
    to: ["someone@example.com"],
    subject: "hello",
    body: "<p>hello</p>",
    owner_account_id,
    on_complete: vi.fn(),
    on_cancel: vi.fn(),
    on_error: vi.fn(),
  };
}

async function notice(key: "send_now_other_account" | "send_kept_as_draft") {
  return (await get_translations_async("en")).common[key];
}

beforeEach(() => {
  seed_known_preferences();
  mocks.live = "account-a";
  mocks.execute_send.mockReset();
  mocks.execute_send.mockResolvedValue(undefined);
  flush_pending_sends();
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

describe("the send queue only sends for the owning account", () => {
  it("refuses to queue a message owned by another account", async () => {
    const text = await notice("send_now_other_account");
    const email = make_email("account-a");

    mocks.live = "account-b";

    expect(queue_email(email, 0)).toBeNull();
    expect(email.on_error).toHaveBeenCalledWith(text);
    expect(pending_send_count()).toBe(0);
  });

  it("carries every send option through to the send", async () => {
    const options = {
      is_plain_text: true,
      priority: "high" as const,
      client_send_id: "send-1",
      expiry_password: "Correct-Horse-Battery-9",
      secure_external: true,
      recipient_keys: [],
      encryption_options: {
        auto_discover_keys: true,
        encrypt_emails: true,
        require_encryption: true,
        obscure_subject: true,
      },
    };

    queue_email({ ...make_email("account-a"), ...options }, 10_000);
    flush_pending_sends();

    await vi.waitFor(() => expect(mocks.execute_send).toHaveBeenCalledTimes(1));
    expect(mocks.execute_send.mock.calls[0][0]).toMatchObject(options);
  });

  it("refuses to queue while the account is switching", async () => {
    const text = await notice("send_kept_as_draft");
    const email = make_email("account-a");

    end_transition = begin_account_transition();

    expect(queue_email(email, 0)).toBeNull();
    expect(email.on_error).toHaveBeenCalledWith(text);
  });

  it("checks the owner again when a held message is due", async () => {
    const text = await notice("send_now_other_account");
    const email = make_email("account-a");

    expect(queue_email(email, 10_000)).not.toBeNull();
    mocks.live = "account-b";
    flush_pending_sends();

    await vi.waitFor(() => expect(email.on_error).toHaveBeenCalledWith(text));
    expect(mocks.execute_send).not.toHaveBeenCalled();
    expect(email.on_complete).not.toHaveBeenCalled();
  });

  it("sends a held message when its account is still live", async () => {
    const email = make_email("account-a");

    queue_email(email, 10_000);
    flush_pending_sends();

    await vi.waitFor(() => expect(mocks.execute_send).toHaveBeenCalledTimes(1));
    expect(email.on_complete).toHaveBeenCalled();
  });

  it("refuses a server queued message before any encryption or upload", async () => {
    const text = await notice("send_now_other_account");
    const upload = vi.spyOn(undo_send_manager, "queue_email");
    const on_error = vi.fn();

    mocks.live = "account-b";
    const result = await queue_email_to_server(
      {
        to: ["someone@example.com"],
        subject: "hello",
        body: "<p>hello</p>",
        owner_account_id: "account-a",
      },
      10,
      { on_error },
    );

    expect(result).toBeNull();
    expect(on_error).toHaveBeenCalledWith(text);
    expect(upload).not.toHaveBeenCalled();
  });
});
