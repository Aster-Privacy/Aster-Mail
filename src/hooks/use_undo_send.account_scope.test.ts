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
    expect(await undo.release_held_undo_sends()).toBe(0);
    expect(listener).not.toHaveBeenCalled();
  });

  it("does not keep an unowned send for a later account", async () => {
    owner.register_account_count_source(() => 2);
    add_unowned_send("u2");

    expect(undo.undo_send_manager.begin_tab_timer_send("u2")).toBe(false);
    expect(undo.held_undo_send_count()).toBe(0);

    owner.register_account_count_source(() => 1);
    expect(await undo.release_held_undo_sends()).toBe(0);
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

describe("held composes wait for a compose host", () => {
  const ignoring = vi.fn();

  beforeEach(() => {
    window.removeEventListener("astermail:undo-send", listener);
    window.addEventListener("astermail:undo-send", ignoring);
  });

  afterEach(() => {
    window.removeEventListener("astermail:undo-send", ignoring);
    ignoring.mockReset();
  });

  it("keeps the stored copy when no compose host takes a restored send", async () => {
    add_tab_send("t1", "waits for a host");
    await undo.clear_undo_send_state();
    await load_fresh();
    toast.show.mockReset();

    expect(await undo.restore_held_compose_for_live_account()).toBe(0);
    expect(ignoring).toHaveBeenCalledTimes(1);
    expect(toast.show).not.toHaveBeenCalled();
    expect(
      localStorage.getItem("astermail_held_compose_account-a"),
    ).not.toBeNull();

    window.addEventListener("astermail:undo-send", listener);

    expect(await undo.restore_held_compose_for_live_account()).toBe(1);
    expect(restored_bodies()).toEqual(["waits for a host"]);
    expect(toast_tones()).toEqual(["info"]);
    expect(localStorage.getItem("astermail_held_compose_account-a")).toBeNull();
  });

  it("keeps a held undo until a compose host takes it", async () => {
    add_tab_send("t1", "held for a");
    account.live = "account-b";

    expect(undo.undo_send_manager.begin_tab_timer_send("t1")).toBe(false);
    await vi.waitFor(() =>
      expect(
        localStorage.getItem("astermail_held_compose_account-a"),
      ).not.toBeNull(),
    );

    account.live = "account-a";

    expect(await undo.release_held_undo_sends()).toBe(0);
    expect(undo.held_undo_send_count()).toBe(1);

    window.addEventListener("astermail:undo-send", listener);

    expect(await undo.release_held_undo_sends()).toBe(1);
    expect(restored_bodies()).toEqual(["held for a"]);
    await vi.waitFor(() =>
      expect(
        localStorage.getItem("astermail_held_compose_account-a"),
      ).toBeNull(),
    );
  });

  it("tells waiting hosts when a compose host mounts", () => {
    const ready = vi.fn();
    const stop = undo.on_undo_send_consumer_ready(ready);

    undo.announce_undo_send_consumer();
    stop();
    undo.announce_undo_send_consumer();

    expect(ready).toHaveBeenCalledTimes(1);
  });
});

describe("signing out one account leaves the others running", () => {
  it("keeps the remaining account's undo countdown when another account signs out", async () => {
    account.live = "account-b";
    add_tab_send("b1", "belongs to b");
    account.live = "account-a";
    add_tab_send("a1", "belongs to a");

    await undo.clear_undo_send_state("account-a");

    expect(undo.undo_send_manager.get("b1")).toBeDefined();
    expect(undo.undo_send_manager.get("a1")).toBeUndefined();
    expect(localStorage.getItem("astermail_held_compose_account-b")).toBeNull();
    expect(localStorage.getItem("astermail_held_compose_account-a")).toBeNull();
  });
});

describe("one signed in account can undo a send with no recorded owner", () => {
  beforeEach(() => {
    owner.register_account_count_source(() => 1);
  });

  it("reopens the undone send instead of dropping it", async () => {
    add_unowned_send("s1");

    expect(await undo.cancel_undo_send("s1")).toBe("cancelled");
    await undo.release_held_undo_sends();

    expect(restored_bodies()).toEqual(["unowned body"]);
    expect(undo.held_undo_send_count()).toBe(0);
  });

  it("keeps the send pending when no account is live yet", async () => {
    add_unowned_send("s2");
    account.live = null;

    expect(await undo.cancel_undo_send("s2")).toBe("failed");
    expect(undo.undo_send_manager.get("s2")).toBeDefined();
    expect(listener).not.toHaveBeenCalled();
  });

  it("reopens a returned send with no recorded owner", async () => {
    undo.reopen_undone_send(
      "s3",
      {
        id: "s3",
        to: ["a@example.com"],
        subject: "subject",
        body: "returned body",
        scheduled_time: Date.now(),
        total_seconds: 5,
      },
      { to: ["a@example.com"], subject: "subject", body: "returned body" },
    );
    await undo.release_held_undo_sends();

    expect(restored_bodies()).toEqual(["returned body"]);
    expect(toast.show).not.toHaveBeenCalled();
  });
});

describe("restoring saved sends skips one that cannot open", () => {
  it("opens the later saved send when an earlier one is kept", async () => {
    add_tab_send("k1", "first");
    add_tab_send("k2", "second");
    await undo.clear_undo_send_state();
    listener.mockImplementation((event: Event) => {
      const detail = (
        event as CustomEvent<{
          restore_key?: string;
          payload?: { body: string };
          report_open?: (result: "opened") => void;
        }>
      ).detail;

      if (detail.payload?.body === "first") return;
      detail.report_open?.("opened");
      tickets.confirm_restored_compose(detail.restore_key);
    });

    expect(await undo.restore_held_compose_for_live_account()).toBe(1);
    expect(restored_bodies()).toEqual(["first", "second"]);
    expect(localStorage.getItem("astermail_held_compose_account-a")).toContain(
      "first",
    );
  });
});
