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

import { api_client } from "@/services/api/client";
import { undo_send_api } from "@/services/api/undo_send";
import {
  is_sending_limited,
  reset_sending_state,
  SENDING_LIMITED_EVENT,
} from "@/services/sending_state";
import { undo_send_manager } from "@/services/undo_send_manager";

vi.mock("@/services/api/undo_send", () => ({
  undo_send_api: {
    queue_email: vi.fn(),
    cancel_email: vi.fn(),
    send_now: vi.fn(),
    get_status: vi.fn(),
    get_pending: vi.fn(),
  },
}));

vi.mock("@/services/send_queue", async () => {
  const { undo_send_manager: manager } =
    await import("@/services/undo_send_manager");

  return {
    queue_email: vi.fn(),
    execute_external_send: vi.fn(),
    get_undo_send_delay_ms: () => 1_000,
    queue_email_to_server: async (
      email: object,
      delay_seconds: number,
      callbacks: object,
    ) => {
      const pending_send = await manager.queue_email(
        { ...email, delay_seconds } as never,
        callbacks as never,
      );

      return pending_send
        ? { queue_id: pending_send.queue_id, pending_send }
        : null;
    },
  };
});

vi.mock("@/hooks/use_mail_stats", () => ({
  invalidate_mail_stats: vi.fn(),
  adjust_stats_drafts: vi.fn(),
}));

import {
  execute_external_email_send,
  execute_internal_send,
} from "./compose_send_actions";

const mocked_api = vi.mocked(undo_send_api);
const email_data = {
  to: ["jordan@example.com"],
  subject: "Agenda",
  body: "<p>See you on Thursday.</p>",
};
const on_limited = vi.fn();

function make_ctx() {
  return {
    undo_send_enabled: true,
    undo_send_seconds: 1,
    undo_send_period: "1",
    message: email_data.body,
    session_storage_key: "compose_late_refusal",
    on_close: vi.fn(),
    reset_form: vi.fn(),
    set_queued_email_id: vi.fn(),
    on_send_failed: vi.fn(),
    confirm_draft_deleted: vi.fn(async () => {}),
    t: (key: string) => key,
  };
}

function answer_status(status: object) {
  mocked_api.get_status.mockResolvedValue({
    data: status,
    error: null,
  } as never);
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
  reset_sending_state();
  vi.spyOn(api_client, "get").mockResolvedValue({ error: "offline" });
  mocked_api.get_pending.mockResolvedValue({
    data: { emails: [] },
    error: null,
  } as never);
  const release_at = new Date(Date.now() + 1_000).toISOString();

  mocked_api.queue_email.mockResolvedValue({
    data: {
      queue_id: "late_1",
      scheduled_send_time: release_at,
      can_cancel_until: release_at,
      delay_seconds: 1,
    },
    error: null,
  } as never);
  window.addEventListener(SENDING_LIMITED_EVENT, on_limited);
});

afterEach(() => {
  window.removeEventListener(SENDING_LIMITED_EVENT, on_limited);
  undo_send_manager.destroy();
  reset_sending_state();
  vi.runOnlyPendingTimers();
  vi.useRealTimers();
});

describe("a message refused after the undo delay", () => {
  it.each([
    ["to an Aster address", execute_internal_send],
    ["to an outside address", execute_external_email_send],
  ])("keeps the draft and says why once, %s", async (_name, send) => {
    answer_status({ status: "failed", failure_reason: "SENDING_LIMITED" });
    const ctx = make_ctx();

    await expect(send(ctx as never, email_data as never)).resolves.toBe(true);
    expect(ctx.on_close).toHaveBeenCalledTimes(1);
    expect(on_limited).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(30_000);

    expect(ctx.on_send_failed).toHaveBeenCalledTimes(1);
    expect(ctx.on_send_failed).toHaveBeenCalledWith(
      expect.objectContaining(email_data),
    );
    expect(ctx.confirm_draft_deleted).not.toHaveBeenCalled();
    expect(on_limited).toHaveBeenCalled();
    expect(is_sending_limited()).toBe(true);
    expect(mocked_api.queue_email).toHaveBeenCalledTimes(1);
  });

  it("saves nothing back when the message goes out", async () => {
    answer_status({ status: "sent" });
    const ctx = make_ctx();

    await execute_internal_send(ctx as never, email_data as never);
    await vi.advanceTimersByTimeAsync(30_000);

    expect(ctx.on_send_failed).not.toHaveBeenCalled();
    expect(on_limited).not.toHaveBeenCalled();
  });
});
