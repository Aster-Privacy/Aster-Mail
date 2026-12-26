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
import type { EditDraftData } from "@/components/compose/compose_shared";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, useCallback, useEffect, useRef, useState } from "react";
import { createRoot, type Root } from "react-dom/client";

const toast = vi.hoisted(() => ({ show: vi.fn() }));
const cancel_server = vi.hoisted(() => vi.fn());
const account = vi.hoisted(() => ({ live: "account-a" as string | null }));

vi.mock("@/services/send_queue", () => ({
  cancel_send: vi.fn(),
  send_now: vi.fn(),
  cancel_server_queued_email_with_reason: (...args: unknown[]) =>
    cancel_server(...args),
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

const { api_client } = await import("@/services/api/client");
const undo = await import("./use_undo_send");
const tickets = await import("./restored_compose_tickets");
const { use_mobile_undo_restore } = await import("./use_mobile_undo_restore");
const {
  clear_mobile_compose_stash,
  read_mobile_compose_stash,
  write_mobile_compose_stash,
} = await import("@/components/toast/undone_send_draft");

const opened: string[] = [];
const opened_drafts: EditDraftData[] = [];
const close_ref: { current: (() => void) | null } = { current: null };

function MobileCompose({ draft }: { draft: EditDraftData | null }) {
  useEffect(() => {
    tickets.confirm_restored_compose(draft?.restore_key);
  }, []);

  return <div data-body={draft?.message ?? ""} />;
}

function MobileHost() {
  const [is_compose_open, set_is_compose_open] = useState(false);
  const compose_open_ref = useRef(false);
  const draft_ref = useRef<EditDraftData | null>(null);

  compose_open_ref.current = compose_open_ref.current || is_compose_open;

  const open_restored = useCallback((draft: EditDraftData) => {
    opened.push(draft.message);
    opened_drafts.push(draft);
    draft_ref.current = draft;
    set_is_compose_open(true);
  }, []);

  close_ref.current = () => {
    tickets.abandon_restored_compose(draft_ref.current?.restore_key);
    compose_open_ref.current = false;
    draft_ref.current = null;
    set_is_compose_open(false);
  };

  use_mobile_undo_restore({ is_compose_open, compose_open_ref, open_restored });

  return is_compose_open ? <MobileCompose draft={draft_ref.current} /> : null;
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

function held_count(): number {
  const raw = localStorage.getItem("astermail_held_compose_account-a");

  return raw ? (JSON.parse(raw) as unknown[]).length : 0;
}

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}

beforeEach(async () => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = false;
  localStorage.clear();
  sessionStorage.clear();
  clear_mobile_compose_stash();
  toast.show.mockReset();
  opened.length = 0;
  opened_drafts.length = 0;
  account.live = "account-a";
  vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
    () => account.live,
  );
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(<MobileHost />);
  });
});

afterEach(async () => {
  await act(async () => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
  undo.undo_send_manager
    .get_all()
    .forEach((pending) => undo.undo_send_manager.remove(pending.id));
  await undo.drop_account_undo_state("account-a");
  vi.restoreAllMocks();
});

describe("mobile reopens held sends one at a time", () => {
  it("keeps the second held send until the first compose closes", async () => {
    add_tab_send("m1", "first body");
    add_tab_send("m2", "second body");
    await undo.clear_undo_send_state();

    expect(await undo.restore_held_compose_for_live_account()).toBe(1);
    expect(opened).toEqual(["first body"]);
    expect(held_count()).toBe(1);

    await act(async () => {
      close_ref.current!();
    });

    expect(await undo.restore_held_compose_for_live_account()).toBe(1);
    expect(opened).toEqual(["first body", "second body"]);
    await vi.waitFor(() => expect(held_count()).toBe(0));
  });

  it("drops an undone send with nothing to restore after one notice", async () => {
    cancel_server.mockResolvedValue("cancelled");
    undo.undo_send_manager.add({
      id: "empty",
      to: [],
      subject: "",
      body: "",
      scheduled_time: Date.now() + 5_000,
      total_seconds: 5,
      is_server_queued: true,
      server_queue_id: "queue-empty",
      is_restored: true,
      owner_account_id: account.live,
    });

    expect(await undo.cancel_undo_send("empty")).toBe("cancelled");
    await vi.waitFor(() => expect(toast.show).toHaveBeenCalledTimes(1));
    expect(await undo.release_held_undo_sends()).toBe(0);
    expect(await undo.release_held_undo_sends()).toBe(0);

    expect(opened).toEqual([]);
    expect(toast.show).toHaveBeenCalledTimes(1);
    expect(undo.held_undo_send_count()).toBe(0);
  });
});

const STASH_KEY = "astermail_mobile_compose";

function write_stash(
  owner: string,
  body: string,
  carried: Partial<Parameters<typeof write_mobile_compose_stash>[0]> = {},
): void {
  write_mobile_compose_stash(
    {
      to_recipients: ["b@example.com"],
      cc_recipients: [],
      bcc_recipients: ["hidden@example.com"],
      subject: "stash subject",
      message: body,
      ...carried,
    },
    owner,
  );
}

function add_restored_send(id: string): void {
  undo.undo_send_manager.add({
    id,
    to: [],
    subject: "",
    body: "",
    scheduled_time: Date.now() + 5_000,
    total_seconds: 5,
    is_server_queued: true,
    server_queue_id: `queue-${id}`,
    is_restored: true,
    owner_account_id: account.live,
  });
}

async function remount(): Promise<void> {
  await act(async () => {
    root?.unmount();
  });
  root = createRoot(container!);
  await act(async () => {
    root!.render(<MobileHost />);
  });
}

describe("the mobile compose stash belongs to one account", () => {
  it("reopens with the password, expiry and padlock it was sent with", async () => {
    const carried = {
      expires_at: "2099-01-02T03:04:05.000Z",
      expiry_password: "swordfish",
      draft_options: { force_pgp: true as const },
      unknown_fields: { other_field: "kept" },
    };

    cancel_server.mockResolvedValue("cancelled");
    write_stash("account-a", "kept body", carried);
    add_restored_send("r0");

    expect(await undo.cancel_undo_send("r0")).toBe("cancelled");
    await vi.waitFor(() => expect(opened).toEqual(["kept body"]));

    expect(opened_drafts[0]).toMatchObject(carried);
    await act(async () => {
      close_ref.current!();
    });
  });

  it("never opens another account's stash", async () => {
    cancel_server.mockResolvedValue("cancelled");
    write_stash("account-b", "account b body");
    add_restored_send("r1");

    expect(await undo.cancel_undo_send("r1")).toBe("cancelled");
    await vi.waitFor(() => expect(toast.show).toHaveBeenCalledTimes(1));
    await undo.release_held_undo_sends();

    expect(opened).not.toContain("account b body");
  });

  it("opens the stash of the account that wrote it", async () => {
    cancel_server.mockResolvedValue("cancelled");
    write_stash("account-a", "account a body");
    add_restored_send("r2");

    expect(await undo.cancel_undo_send("r2")).toBe("cancelled");
    await vi.waitFor(() => expect(opened).toEqual(["account a body"]));
    expect(read_mobile_compose_stash()).toBeNull();
  });

  it("clears another account's stash when the mobile app mounts", async () => {
    write_stash("account-b", "account b body");
    await remount();

    expect(read_mobile_compose_stash()).toBeNull();
  });

  it("clears the stash when its account signs out", async () => {
    write_stash("account-a", "account a body");
    await undo.drop_account_undo_state("account-a");

    expect(read_mobile_compose_stash()).toBeNull();
  });

  it("keeps the message out of browser storage", () => {
    write_stash("account-a", "account a body");

    const stored = JSON.stringify([
      Object.values({ ...sessionStorage }),
      Object.values({ ...localStorage }),
    ]);

    expect(stored).not.toContain("account a body");
    expect(stored).not.toContain("stash subject");
    expect(stored).not.toContain("hidden@example.com");
    expect(read_mobile_compose_stash()).toContain("account a body");
  });

  it("removes a copy stored by an earlier version when the mobile app mounts", async () => {
    sessionStorage.setItem(
      STASH_KEY,
      JSON.stringify({ owner_account_id: "account-a", message: "old body" }),
    );
    await remount();

    expect(sessionStorage.getItem(STASH_KEY)).toBeNull();
    expect(read_mobile_compose_stash()).toBeNull();
  });
});
