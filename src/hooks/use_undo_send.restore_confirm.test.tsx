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
import type { UndoSendEvent } from "@/hooks/use_undo_send";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, useEffect, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";

const toast = vi.hoisted(() => ({ show: vi.fn() }));
const account = vi.hoisted(() => ({ live: "account-a" as string | null }));
const bridge = vi.hoisted(() => ({
  confirm: (_key?: string): void => undefined,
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
  useLocation: () => ({ pathname: "/", state: null }),
}));

vi.mock("@/components/compose/compose_window", () => ({
  ComposeWindow: ({
    edit_draft,
    initial_to,
    on_close,
  }: {
    edit_draft?: { message?: string; restore_key?: string } | null;
    initial_to?: string;
    on_close: () => void;
  }) => {
    useEffect(() => {
      bridge.confirm(edit_draft?.restore_key);
    }, []);

    return (
      <div data-body={edit_draft?.message ?? ""} data-testid="compose-window">
        <span>{initial_to}</span>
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
const undo = await import("./use_undo_send");
const { ComposeManager, use_compose_manager } =
  await import("@/components/compose/compose_manager");

bridge.confirm = (key?: string) =>
  (
    undo as { confirm_restored_compose?: (key?: string) => void }
  ).confirm_restored_compose?.(key);

type Manager = ReturnType<typeof use_compose_manager>;

const manager_ref: { current: Manager | null } = { current: null };
let host_events = 0;

function Host() {
  const manager = use_compose_manager();
  const latest = useRef(manager);

  latest.current = manager;
  manager_ref.current = manager;

  useEffect(() => {
    const handle = (event: Event) => {
      const detail = (
        event as CustomEvent<UndoSendEvent & { accept?: () => void }>
      ).detail;

      host_events++;
      detail.accept?.();

      const result = latest.current.open_compose({
        id: detail.payload?.draft_id ?? "",
        version: 0,
        draft_type: "new",
        to_recipients: detail.payload?.to ?? detail.pending.to,
        cc_recipients: [],
        bcc_recipients: [],
        subject: detail.payload?.subject ?? detail.pending.subject,
        message: detail.payload?.body ?? detail.pending.body,
        updated_at: new Date().toISOString(),
        restore_key: detail.restore_key,
      });

      if (result === "opened") detail.opening?.();
    };

    window.addEventListener("astermail:undo-send", handle);

    return () => window.removeEventListener("astermail:undo-send", handle);
  }, []);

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

function info_toasts(): number {
  return toast.show.mock.calls.filter(([, tone]) => tone === "info").length;
}

async function mount_host(): Promise<void> {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(<Host />);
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

async function close_first_window(): Promise<void> {
  await act(async () => {
    container!.querySelector<HTMLButtonElement>("button")!.click();
  });
}

beforeEach(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = false;
  localStorage.clear();
  toast.show.mockReset();
  host_events = 0;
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
});

afterEach(async () => {
  await act(async () => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  manager_ref.current = null;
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

describe("reopened sends wait for their compose window", () => {
  it("opens two held sends that have no draft id in two windows", async () => {
    add_tab_send("t1", "first body");
    add_tab_send("t2", "second body");
    await undo.clear_undo_send_state();
    await mount_host();

    const run = undo.restore_held_compose_for_live_account();

    await vi.waitFor(() =>
      expect(open_bodies().sort()).toEqual(["first body", "second body"]),
    );
    expect(await run).toBe(2);
    await vi.waitFor(() => expect(held_count()).toBe(0));
  });

  it("keeps a held send stored while three windows are open", async () => {
    add_tab_send("t1", "waits for room");
    await undo.clear_undo_send_state();
    await mount_host();
    await open_plain_windows(3);
    toast.show.mockReset();

    expect(await undo.restore_held_compose_for_live_account()).toBe(0);
    expect(host_events).toBe(1);
    expect(open_bodies()).not.toContain("waits for room");
    expect(info_toasts()).toBe(0);
    expect(held_count()).toBe(1);

    await close_first_window();

    const run = undo.restore_held_compose_for_live_account();

    await vi.waitFor(() => expect(open_bodies()).toContain("waits for room"));
    expect(await run).toBe(1);
    expect(info_toasts()).toBe(1);
    await vi.waitFor(() => expect(held_count()).toBe(0));
  });

  it("keeps an undone send until a window opens it", async () => {
    await mount_host();
    await open_plain_windows(3);
    add_tab_send("u1", "undone body");

    expect(await undo.cancel_undo_send("u1")).toBe("cancelled");
    await vi.waitFor(() => expect(host_events).toBe(1));
    expect(open_bodies()).not.toContain("undone body");
    expect(undo.held_undo_send_count()).toBe(1);
    await vi.waitFor(() => expect(held_count()).toBe(1));

    await close_first_window();

    const run = undo.release_held_undo_sends();

    await vi.waitFor(() => expect(open_bodies()).toContain("undone body"));
    expect(await run).toBe(1);
    expect(undo.held_undo_send_count()).toBe(0);
    await vi.waitFor(() => expect(held_count()).toBe(0));
  });
});
