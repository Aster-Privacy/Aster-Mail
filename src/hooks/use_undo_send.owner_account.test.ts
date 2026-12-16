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
import { confirm_restored_compose } from "@/hooks/restored_compose_tickets";

const cancel_send = vi.fn();
const cancel_server = vi.fn();
const account = vi.hoisted(() => ({ live: "account-a" as string | null }));

vi.mock("@/services/send_queue", () => ({
  cancel_send: (...args: unknown[]) => cancel_send(...args),
  send_now: vi.fn(),
  cancel_server_queued_email_with_reason: (...args: unknown[]) =>
    cancel_server(...args),
  send_server_queued_immediately: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: async (key: string, value: unknown) => {
    localStorage.setItem(key, JSON.stringify(value));
  },
  device_retrieve: async (key: string) => {
    const raw = localStorage.getItem(key);

    return raw ? JSON.parse(raw) : null;
  },
}));

const { api_client } = await import("@/services/api/client");
const { undo_send_manager, cancel_undo_send } = await import("./use_undo_send");
const undo_module = await import("./use_undo_send");

function add_server_send(id: string): void {
  undo_send_manager.add({
    id,
    to: ["a@example.com"],
    subject: "s",
    body: "b",
    scheduled_time: Date.now() + 5_000,
    total_seconds: 5,
    is_server_queued: true,
    server_queue_id: `queue-${id}`,
  });
}

describe("undo send stays with the account that sent it", () => {
  const listener = vi.fn((event: Event) => {
    const detail = (
      event as CustomEvent<{
        restore_key?: string;
        report_open?: (result: "opened") => void;
      }>
    ).detail;

    detail.report_open?.("opened");
    confirm_restored_compose(detail.restore_key);
  });

  beforeEach(() => {
    vi.clearAllMocks();
    account.live = "account-a";
    vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
      () => account.live,
    );
    undo_send_manager.get_all().forEach((p) => undo_send_manager.remove(p.id));
    window.addEventListener("astermail:undo-send", listener);
  });

  afterEach(() => {
    window.removeEventListener("astermail:undo-send", listener);
    vi.restoreAllMocks();
  });

  it("refuses undo from another account without touching the send", async () => {
    add_server_send("s1");
    account.live = "account-b";

    const outcome = await cancel_undo_send("s1");

    expect(outcome).toBe("other_account");
    expect(cancel_server).not.toHaveBeenCalled();
    expect(listener).not.toHaveBeenCalled();
    expect(undo_send_manager.get("s1")).toBeDefined();
  });

  it("holds the restore when the account switches during the cancel", async () => {
    add_server_send("s2");
    cancel_server.mockImplementation(async () => {
      account.live = "account-b";

      return "cancelled";
    });

    const outcome = await cancel_undo_send("s2");

    expect(outcome).toBe("held_for_account");
    expect(listener).not.toHaveBeenCalled();
    expect(undo_send_manager.get("s2")).toBeUndefined();

    expect(await undo_module.release_held_undo_sends()).toBe(0);
    expect(listener).not.toHaveBeenCalled();

    account.live = "account-a";

    expect(await undo_module.release_held_undo_sends()).toBe(1);
    expect(listener).toHaveBeenCalledTimes(1);
    expect(await undo_module.release_held_undo_sends()).toBe(0);
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("restores at once when the same account undoes", async () => {
    add_server_send("s3");
    cancel_server.mockResolvedValue("cancelled");

    const outcome = await cancel_undo_send("s3");

    expect(outcome).toBe("cancelled");
    expect(cancel_server).toHaveBeenCalledTimes(1);
    await vi.waitFor(() => expect(listener).toHaveBeenCalledTimes(1));
    await vi.waitFor(() => expect(undo_module.held_undo_send_count()).toBe(0));
  });
});
