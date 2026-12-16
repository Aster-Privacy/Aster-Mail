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

const send_now = vi.fn();
const account = vi.hoisted(() => ({ live: "account-a" as string | null }));
const storage = vi.hoisted(() => ({ has_device_key: true }));

vi.mock("@/services/send_queue", () => ({
  cancel_send: vi.fn(),
  send_now: (...args: unknown[]) => send_now(...args),
  cancel_server_queued_email_with_reason: vi.fn(),
  send_server_queued_immediately: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: async (
    key: string,
    value: unknown,
    redact?: (value: unknown) => unknown,
  ) => {
    const stored = !storage.has_device_key && redact ? redact(value) : value;

    localStorage.setItem(key, JSON.stringify(stored));
  },
  device_retrieve: async (key: string) => {
    const raw = localStorage.getItem(key);

    return raw ? JSON.parse(raw) : null;
  },
}));

type UndoModule = typeof import("./use_undo_send");
type OwnerModule = typeof import("@/services/compose_owner");
type TicketsModule = typeof import("@/hooks/restored_compose_tickets");

let undo: UndoModule;
let owner: OwnerModule;
let tickets: TicketsModule;
const listener = vi.fn((event: Event) => {
  const detail = (
    event as CustomEvent<{
      restore_key?: string;
      report_open?: (result: "opened") => void;
    }>
  ).detail;

  detail.report_open?.("opened");
  tickets.confirm_restored_compose(detail.restore_key);
});

async function load_fresh(): Promise<void> {
  vi.resetModules();
  const { api_client } = await import("@/services/api/client");

  vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
    () => account.live,
  );
  undo = await import("./use_undo_send");
  owner = await import("@/services/compose_owner");
  tickets = await import("@/hooks/restored_compose_tickets");
}

function add_tab_send(id: string, body = "tab body"): void {
  undo.undo_send_manager.add({
    id,
    to: ["a@example.com"],
    subject: "subject",
    body,
    scheduled_time: Date.now() + 5_000,
    total_seconds: 5,
    timeout_id: window.setTimeout(() => undefined, 60_000),
  });
  undo.store_pending_send_payload(id, {
    to: ["a@example.com"],
    subject: "subject",
    body,
  });
}

function restored_bodies(): string[] {
  return listener.mock.calls.map(
    ([event]) =>
      (event as CustomEvent<{ payload?: { body: string } }>).detail.payload
        ?.body ?? "",
  );
}

beforeEach(async () => {
  localStorage.clear();
  send_now.mockReset();
  listener.mockReset();
  account.live = "account-a";
  storage.has_device_key = true;
  await load_fresh();
  window.addEventListener("astermail:undo-send", listener);
});

afterEach(() => {
  window.removeEventListener("astermail:undo-send", listener);
  vi.restoreAllMocks();
});

describe("held composes follow their account", () => {
  it("refuses send now from another account", () => {
    undo.undo_send_manager.add({
      id: "q1",
      to: ["a@example.com"],
      subject: "s",
      body: "b",
      scheduled_time: Date.now() + 5_000,
      total_seconds: 5,
    });
    account.live = "account-b";

    expect(undo.send_undo_now("q1")).toBe("other_account");
    expect(send_now).not.toHaveBeenCalled();
    expect(undo.undo_send_manager.get("q1")).toBeDefined();

    account.live = "account-a";

    expect(undo.send_undo_now("q1")).toBe("sent");
    expect(send_now).toHaveBeenCalledWith("q1");
  });

  it("holds a tab timer send that fires under another account and reopens it after a reload", async () => {
    add_tab_send("t1", "written by a");
    account.live = "account-b";

    expect(undo.undo_send_manager.begin_tab_timer_send("t1")).toBe(false);
    expect(undo.undo_send_manager.get("t1")).toBeUndefined();
    expect(listener).not.toHaveBeenCalled();

    await vi.waitFor(() =>
      expect(
        localStorage.getItem("astermail_held_compose_account-a"),
      ).not.toBeNull(),
    );

    window.removeEventListener("astermail:undo-send", listener);
    await load_fresh();
    window.addEventListener("astermail:undo-send", listener);

    expect(await undo.restore_held_compose_for_live_account()).toBe(0);
    expect(listener).not.toHaveBeenCalled();

    account.live = "account-a";

    expect(await undo.restore_held_compose_for_live_account()).toBe(1);
    expect(restored_bodies()).toEqual(["written by a"]);
    expect(await undo.restore_held_compose_for_live_account()).toBe(0);
  });

  it("keeps pending tab timer sends when the account state is cleared", async () => {
    add_tab_send("t2", "pending at switch");

    await undo.clear_undo_send_state();

    expect(undo.undo_send_manager.get("t2")).toBeUndefined();

    await load_fresh();
    account.live = "account-b";
    expect(await undo.restore_held_compose_for_live_account()).toBe(0);

    account.live = "account-a";
    expect(await undo.restore_held_compose_for_live_account()).toBe(1);
    expect(restored_bodies()).toEqual(["pending at switch"]);
  });

  it("keeps a held compose in memory when the device has no key", async () => {
    storage.has_device_key = false;
    add_tab_send("t3", "no device key");

    await undo.clear_undo_send_state();

    expect(localStorage.getItem("astermail_held_compose_account-a")).toBe("[]");

    account.live = "account-b";
    expect(await undo.restore_held_compose_for_live_account()).toBe(0);

    account.live = "account-a";
    expect(await undo.restore_held_compose_for_live_account()).toBe(1);
    expect(restored_bodies()).toEqual(["no device key"]);
  });

  it("holds writes while a sign-in or switch is in flight", () => {
    expect(owner.owner_is_live("account-a")).toBe(true);

    const end = owner.begin_account_transition();

    expect(owner.owner_is_live("account-a")).toBe(false);
    expect(owner.live_account_id()).toBeNull();

    end();
    end();

    expect(owner.owner_is_live("account-a")).toBe(true);
  });

  it("fails closed on a missing owner when several accounts exist", () => {
    owner.register_account_count_source(() => 1);
    expect(owner.owner_is_live(null)).toBe(true);

    owner.register_account_count_source(() => 2);
    expect(owner.owner_is_live(null)).toBe(false);
    expect(owner.owner_is_live(undefined)).toBe(false);
  });
});
