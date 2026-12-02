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

const queue = vi.fn();

vi.mock("./api/undo_send", () => ({
  undo_send_api: {
    queue_email: (...args: unknown[]) => queue(...args),
    get_status: vi.fn(),
    cancel: vi.fn(),
  },
}));
vi.mock("./send_refusal", () => ({ describe_send_refusal: () => null }));
vi.mock("@/lib/i18n/translations", () => ({
  get_active_translations: () => ({ errors: { failed_queue_email: "failed" } }),
}));

const { undo_send_manager } = await import("./undo_send_manager");

const request = { to: ["a@astermail.org"], subject: "s" } as never;
const refusal = {
  error: "x",
  server_code: "SELF_COPY_REQUIRED",
  details: { self_addresses: ["a@astermail.org"] },
};
const accepted = {
  data: {
    queue_id: "q1",
    scheduled_send_time: new Date(Date.now() + 5000).toISOString(),
    can_cancel_until: new Date(Date.now() + 5000).toISOString(),
  },
};

beforeEach(() => {
  queue.mockReset();
});

describe("undo send queue with an own address the client did not know", () => {
  it("rebuilds the request and queues it once more", async () => {
    queue.mockResolvedValueOnce(refusal).mockResolvedValueOnce(accepted);
    const rebuild = vi.fn(async () => ({ to: ["a@astermail.org"] }) as never);

    const pending = await undo_send_manager.queue_email(request, {
      rebuild_after_self_copy: rebuild,
    });

    expect(rebuild).toHaveBeenCalledWith(["a@astermail.org"]);
    expect(queue).toHaveBeenCalledTimes(2);
    expect(pending?.queue_id).toBe("q1");
    await undo_send_manager.cancel_send("q1").catch(() => undefined);
  });

  it("does not queue again when nothing could be learned", async () => {
    queue.mockResolvedValue(refusal);
    const on_error = vi.fn();

    const pending = await undo_send_manager.queue_email(request, {
      rebuild_after_self_copy: async () => null,
      on_error,
    });

    expect(pending).toBeNull();
    expect(queue).toHaveBeenCalledTimes(1);
    expect(on_error).toHaveBeenCalled();
  });

  it("retries only once", async () => {
    queue.mockResolvedValue(refusal);

    const pending = await undo_send_manager.queue_email(request, {
      rebuild_after_self_copy: async () => ({ to: [] }) as never,
    });

    expect(pending).toBeNull();
    expect(queue).toHaveBeenCalledTimes(2);
  });
});
