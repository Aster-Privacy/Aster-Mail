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
import { act, useEffect, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";

const toast = vi.hoisted(() => ({ show: vi.fn() }));
const account = vi.hoisted(() => ({ live: "account-a" as string | null }));
const nav = vi.hoisted(() => ({ go: vi.fn() }));
const bridge = vi.hoisted(() => ({
  hold_confirm: false,
  confirm: (_key?: string, _owner?: string): boolean => true,
}));

vi.mock("@/services/send_queue", () => ({
  cancel_send: vi.fn(),
  send_now: vi.fn(),
  cancel_server_queued_email_with_reason: vi.fn(),
  send_server_queued_immediately: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => toast.show(...args),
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

vi.mock("react-router-dom", () => ({
  useLocation: () => ({ pathname: "/email/1", state: null }),
  useNavigate: () => nav.go,
}));

vi.mock("@/components/compose/compose_window", () => ({
  ComposeWindow: ({
    edit_draft,
    on_close,
  }: {
    edit_draft?: {
      message?: string;
      restore_key?: string;
      restore_owner?: string;
    } | null;
    on_close: () => void;
  }) => {
    useEffect(() => {
      if (bridge.hold_confirm) return;
      if (!bridge.confirm(edit_draft?.restore_key, edit_draft?.restore_owner)) {
        on_close();
      }
    }, []);

    return (
      <div data-body={edit_draft?.message ?? ""} data-testid="compose-window">
        <button type="button" onClick={on_close}>
          close
        </button>
      </div>
    );
  },
}));

vi.mock("@/lib/i18n/context", () => ({
  use_translation: () => ({ t: (key: string) => key }),
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => ({ preferences: { compose_window_mode: "default" } }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

vi.mock("@/services/iconic_sounds", () => ({
  play_iconic_sound: () => {},
}));

const { api_client } = await import("@/services/api/client");
const undo = await import("@/hooks/use_undo_send");
const tickets = await import("@/hooks/restored_compose_tickets");
const { ComposeManager, use_compose_manager } =
  await import("@/components/compose/compose_manager");
const { use_compose_host, use_toast_action_bridge } =
  await import("./use_toast_action_hosts");
const { reset_toast_action_router } = await import("./toast_action_router");

bridge.confirm = (key?: string, owner?: string) =>
  tickets.confirm_restored_compose(key, owner);

type Manager = ReturnType<typeof use_compose_manager>;

function SettingsPage() {
  use_toast_action_bridge({ is_mobile_app: false });

  return null;
}

const manager_ref: { current: Manager | null } = { current: null };

function DetailPage() {
  const manager = use_compose_manager();
  const latest = useRef(manager);

  latest.current = manager;
  manager_ref.current = manager;

  use_toast_action_bridge({ is_mobile_app: false });
  use_compose_host({
    restores_undone_sends: false,
    open_draft: (draft) => latest.current.open_compose(draft),
  });

  return (
    <ComposeManager
      instances={manager.instances}
      on_close={manager.close_compose}
      on_toggle_minimize={manager.toggle_minimize}
    />
  );
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let stop_listening: (() => void) | null = null;

function add_tab_send(id: string, body: string): void {
  undo.undo_send_manager.add({
    id,
    to: ["a@example.com"],
    subject: "subject",
    body,
    scheduled_time: Date.now() + 5_000,
    total_seconds: 5,
    timeout_id: window.setTimeout(() => undefined, 60_000),
    owner_account_id: account.live,
  });
  undo.store_pending_send_payload(id, {
    to: ["a@example.com"],
    subject: "subject",
    body,
  });
}

function open_bodies(): string[] {
  return Array.from(
    container?.querySelectorAll<HTMLElement>(
      '[data-testid="compose-window"]',
    ) ?? [],
  ).map((element) => element.getAttribute("data-body") ?? "");
}

function held_count(): number {
  const raw = localStorage.getItem("astermail_held_compose_account-a");

  return raw ? (JSON.parse(raw) as unknown[]).length : 0;
}

async function mount_page(page = <DetailPage />): Promise<void> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(page);
  });
}

async function open_plain_windows(count: number): Promise<void> {
  for (let index = 0; index < count; index++) {
    await act(async () => {
      manager_ref.current!.open_compose(undefined, `x${index}@example.com`);
    });
  }
  await vi.waitFor(() => expect(open_bodies()).toHaveLength(count));
}

async function close_window(body: string): Promise<void> {
  const target = Array.from(
    container!.querySelectorAll<HTMLElement>('[data-testid="compose-window"]'),
  ).find((element) => element.getAttribute("data-body") === body);

  await act(async () => {
    target!.querySelector<HTMLButtonElement>("button")!.click();
  });
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = false;
  localStorage.clear();
  toast.show.mockReset();
  nav.go.mockReset();
  bridge.hold_confirm = false;
  account.live = "account-a";
  vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
    () => account.live,
  );
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe(): void {}
      disconnect(): void {}
    },
  );
  vi.stubGlobal("requestIdleCallback", vi.fn());
  vi.stubGlobal("cancelIdleCallback", vi.fn());
  stop_listening = tickets.on_undo_send_consumer_ready(() => {
    undo.release_held_undo_sends();
    undo.restore_held_compose_for_live_account();
  });
});

afterEach(async () => {
  vi.useRealTimers();
  stop_listening?.();
  await act(async () => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  manager_ref.current = null;
  reset_toast_action_router();
  undo.undo_send_manager
    .get_all()
    .forEach((pending) => undo.undo_send_manager.remove(pending.id));
  await undo.drop_account_undo_state("account-a");
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}

describe("the message page reopens held sends through the toast bridge", () => {
  it("leaves no ticket when three windows refuse a held send, then opens it after a close", async () => {
    await mount_page();
    await open_plain_windows(3);
    add_tab_send("t1", "waits for room");
    await undo.clear_undo_send_state();
    toast.show.mockReset();

    expect(await undo.restore_held_compose_for_live_account()).toBe(0);
    expect(tickets.restored_compose_ticket_count()).toBe(0);
    expect(open_bodies()).not.toContain("waits for room");
    expect(toast.show).not.toHaveBeenCalledWith(
      "mail.max_composers_warning",
      "error",
    );
    expect(held_count()).toBe(1);

    await close_window("");

    await vi.waitFor(() => expect(open_bodies()).toContain("waits for room"));
    await vi.waitFor(() => expect(held_count()).toBe(0));
    expect(tickets.restored_compose_ticket_count()).toBe(0);
  });

  it("keeps an undone send held when three windows refuse it", async () => {
    await mount_page();
    await open_plain_windows(3);
    add_tab_send("u1", "undone body");

    expect(await undo.cancel_undo_send("u1")).toBe("cancelled");
    await vi.waitFor(() => expect(held_count()).toBe(1));
    expect(undo.held_undo_send_count()).toBe(1);
    expect(tickets.restored_compose_ticket_count()).toBe(0);

    await close_window("");

    await vi.waitFor(() => expect(open_bodies()).toContain("undone body"));
    await vi.waitFor(() => expect(undo.held_undo_send_count()).toBe(0));
  });

  it("clears the ticket after a timeout, refuses a duplicate, and resumes the queue", async () => {
    await mount_page();
    add_tab_send("t1", "slow window");
    await undo.clear_undo_send_state();
    bridge.hold_confirm = true;
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });

    const run = undo.restore_held_compose_for_live_account();

    await vi.waitFor(() => expect(open_bodies()).toEqual(["slow window"]));
    expect(tickets.restored_compose_ticket_count()).toBe(1);
    await vi.advanceTimersByTimeAsync(15_001);
    expect(await run).toBe(0);
    expect(tickets.restored_compose_ticket_count()).toBe(0);
    expect(held_count()).toBe(1);
    vi.useRealTimers();

    expect(await undo.restore_held_compose_for_live_account()).toBe(0);
    expect(open_bodies()).toEqual(["slow window"]);
    expect(tickets.restored_compose_ticket_count()).toBe(0);
    expect(held_count()).toBe(1);

    bridge.hold_confirm = false;
    await close_window("slow window");

    await vi.waitFor(() => expect(open_bodies()).toEqual(["slow window"]));
    await vi.waitFor(() => expect(held_count()).toBe(0));
    expect(tickets.restored_compose_ticket_count()).toBe(0);
  });

  it("forgets a held send when its window confirms after the timeout", async () => {
    await mount_page();
    add_tab_send("t1", "late window");
    await undo.clear_undo_send_state();
    bridge.hold_confirm = true;
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });

    const run = undo.restore_held_compose_for_live_account();

    await vi.waitFor(() => expect(open_bodies()).toEqual(["late window"]));
    await vi.advanceTimersByTimeAsync(15_001);
    expect(await run).toBe(0);
    vi.useRealTimers();
    expect(held_count()).toBe(1);

    expect(
      tickets.confirm_restored_compose("undo-restore:t1", "account-a"),
    ).toBe(true);
    await vi.waitFor(() => expect(held_count()).toBe(0));
  });

  it("gives an undone send with no id one stable key so it opens once", async () => {
    await mount_page();
    await open_plain_windows(3);

    add_tab_send("", "unnamed body");

    expect(await undo.cancel_undo_send("")).toBe("cancelled");
    await vi.waitFor(() => expect(held_count()).toBe(1));

    expect(await undo.release_held_undo_sends()).toBe(0);
    expect(await undo.restore_held_compose_for_live_account()).toBe(0);
    expect(undo.held_undo_send_count()).toBe(1);

    await close_window("");

    await vi.waitFor(() => expect(open_bodies()).toContain("unnamed body"));
    await vi.waitFor(() => expect(held_count()).toBe(0));
    expect(await undo.release_held_undo_sends()).toBe(0);
    expect(await undo.restore_held_compose_for_live_account()).toBe(0);
    expect(
      open_bodies().filter((body) => body === "unnamed body"),
    ).toHaveLength(1);
  });

  it("opens the user's undo even when an earlier held send cannot open", async () => {
    const { get_translations_async } = await import("@/lib/i18n/translations");
    const notice = (await get_translations_async("en")).common
      .undo_send_opens_in_mailbox;

    await mount_page(<SettingsPage />);
    undo.reopen_undone_send(
      "failed-1",
      {
        id: "failed-1",
        to: ["a@example.com"],
        subject: "subject",
        body: "failed body",
        scheduled_time: Date.now(),
        total_seconds: 0,
        owner_account_id: "account-a",
      },
      { to: ["a@example.com"], subject: "subject", body: "failed body" },
    );
    await undo.release_held_undo_sends();
    expect(nav.go).not.toHaveBeenCalled();

    add_tab_send("u1", "undone body");
    expect(await undo.cancel_undo_send("u1")).toBe("cancelled");

    await vi.waitFor(() => expect(nav.go.mock.calls[0]?.[0]).toBe("/"));
    await vi.waitFor(() =>
      expect(toast.show).toHaveBeenCalledWith(notice, "info"),
    );
    expect(undo.held_undo_send_count()).toBe(2);

    await act(async () => {
      root!.render(<DetailPage />);
    });

    await vi.waitFor(() =>
      expect(open_bodies().sort()).toEqual(["failed body", "undone body"]),
    );
    await vi.waitFor(() => expect(undo.held_undo_send_count()).toBe(0));
  });
});
