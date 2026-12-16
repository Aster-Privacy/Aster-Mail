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
const toast = vi.hoisted(() => ({ show: vi.fn() }));
const account = vi.hoisted(() => ({ live: "account-a" as string | null }));
const storage = vi.hoisted(() => ({
  has_device_key: true,
  fail_writes: false,
}));

vi.mock("@/services/send_queue", () => ({
  cancel_send: vi.fn(),
  send_now: (...args: unknown[]) => send_now(...args),
  cancel_server_queued_email_with_reason: vi.fn(),
  send_server_queued_immediately: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => toast.show(...args),
}));

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: async (
    key: string,
    value: unknown,
    redact?: (value: unknown) => unknown,
  ) => {
    if (storage.fail_writes) throw new Error("quota");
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

let undo: UndoModule;
let owner: OwnerModule;
const listener = vi.fn();

async function load_fresh(): Promise<void> {
  vi.resetModules();
  const { api_client } = await import("@/services/api/client");

  vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
    () => account.live,
  );
  undo = await import("./use_undo_send");
  owner = await import("@/services/compose_owner");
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
  toast.show.mockReset();
  listener.mockReset();
  account.live = "account-a";
  storage.has_device_key = true;
  storage.fail_writes = false;
  await load_fresh();
  window.addEventListener("astermail:undo-send", listener);
});

afterEach(() => {
  window.removeEventListener("astermail:undo-send", listener);
  vi.restoreAllMocks();
});

function add_unowned_send(id: string): void {
  account.live = null;
  add_tab_send(id, "unowned body");
  account.live = "account-a";
}

function toast_tones(): string[] {
  return toast.show.mock.calls.map(([, tone]) => String(tone));
}

describe("held composes stay scoped to one account", () => {
  it("removes a signed out account's held composes from the device and memory", async () => {
    add_tab_send("t1", "belongs to a");
    await undo.clear_undo_send_state();
    expect(
      localStorage.getItem("astermail_held_compose_account-a"),
    ).not.toBeNull();

    account.live = "account-b";
    await undo.drop_account_undo_state("account-a");

    expect(localStorage.getItem("astermail_held_compose_account-a")).toBeNull();
    account.live = "account-a";
    expect(await undo.restore_held_compose_for_live_account()).toBe(0);
    expect(listener).not.toHaveBeenCalled();
  });

  it("keeps another account's held composes when one account signs out", async () => {
    add_tab_send("t1", "belongs to a");
    await undo.clear_undo_send_state();

    await undo.drop_account_undo_state("account-b");

    expect(await undo.restore_held_compose_for_live_account()).toBe(1);
    expect(restored_bodies()).toEqual(["belongs to a"]);
  });

  it("never reopens an undone send with no owner in the live account", async () => {
    owner.register_account_count_source(() => 2);
    add_unowned_send("u1");

    expect(await undo.cancel_undo_send("u1")).toBe("account_unknown");
    expect(listener).not.toHaveBeenCalled();
    expect(undo.held_undo_send_count()).toBe(0);
    expect(undo.release_held_undo_sends()).toBe(0);
    expect(listener).not.toHaveBeenCalled();
  });

  it("does not keep an unowned send for a later account", async () => {
    owner.register_account_count_source(() => 2);
    add_unowned_send("u2");

    expect(undo.undo_send_manager.begin_tab_timer_send("u2")).toBe(false);
    expect(undo.held_undo_send_count()).toBe(0);

    owner.register_account_count_source(() => 1);
    expect(undo.release_held_undo_sends()).toBe(0);
    expect(listener).not.toHaveBeenCalled();
  });

  it("tells the user when a send canceled by a switch reopens", async () => {
    add_tab_send("t1", "reopened");
    await undo.clear_undo_send_state();

    await load_fresh();
    toast.show.mockReset();
    window.addEventListener("astermail:undo-send", listener);

    expect(await undo.restore_held_compose_for_live_account()).toBe(1);
    expect(toast_tones()).toEqual(["info"]);
  });

  it("tells the user when a send canceled by a switch could not be kept", async () => {
    add_tab_send("t1", "lost in the switch");

    storage.fail_writes = true;
    await undo.clear_undo_send_state();
    storage.fail_writes = false;

    await load_fresh();
    toast.show.mockReset();
    window.addEventListener("astermail:undo-send", listener);

    expect(await undo.restore_held_compose_for_live_account()).toBe(0);
    expect(toast_tones()).toEqual(["error"]);
    expect(await undo.restore_held_compose_for_live_account()).toBe(0);
    expect(toast_tones()).toEqual(["error"]);
  });
});
