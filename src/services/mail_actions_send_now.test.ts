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

const { send_now, send_server_queued_immediately } = vi.hoisted(() => ({
  send_now: vi.fn<(id: string) => Promise<boolean>>(),
  send_server_queued_immediately: vi.fn<(id: string) => Promise<boolean>>(
    async () => true,
  ),
}));

vi.mock("./send_queue", () => ({
  queue_email: vi.fn(),
  queue_email_to_server: vi.fn(),
  cancel_send: vi.fn(),
  send_now,
  cancel_server_queued_email_with_reason: vi.fn(),
  send_server_queued_immediately,
}));

vi.mock("./reply_send_gate", () => ({ check_reply_send: vi.fn() }));
vi.mock("./key_trust_consent", () => ({
  ensure_external_key_trust: vi.fn(),
  settle_recipient_routes: vi.fn(async () => true),
}));
vi.mock("./post_quantum_consent", () => ({
  ensure_post_quantum_consent: vi.fn(),
  describe_consent_block: vi.fn(),
}));
vi.mock("./thread_service", () => ({ get_or_create_thread_token: vi.fn() }));

import { send_mail_now } from "./mail_actions";

describe("send_mail_now", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    send_server_queued_immediately.mockResolvedValue(true);
  });

  it("releases a server queued send when the local queue does not hold it", async () => {
    send_now.mockResolvedValue(false);

    await send_mail_now("server-id");

    expect(send_server_queued_immediately).toHaveBeenCalledWith("server-id");
  });

  it("does not touch the server when the local queue sent it", async () => {
    send_now.mockResolvedValue(true);

    await send_mail_now("local-id");

    expect(send_server_queued_immediately).not.toHaveBeenCalled();
  });

  it("falls back to the server when the local send throws", async () => {
    send_now.mockRejectedValue(new Error("boom"));

    await send_mail_now("server-id");

    expect(send_server_queued_immediately).toHaveBeenCalledWith("server-id");
  });

  it("does not throw when the server release fails", async () => {
    send_now.mockResolvedValue(false);
    send_server_queued_immediately.mockRejectedValue(new Error("offline"));

    await expect(send_mail_now("server-id")).resolves.toBeUndefined();
  });

  it("releases two queued sends independently", async () => {
    send_now.mockResolvedValue(false);

    await send_mail_now("a");
    await send_mail_now("b");

    expect(send_server_queued_immediately.mock.calls).toEqual([["a"], ["b"]]);
  });
});
