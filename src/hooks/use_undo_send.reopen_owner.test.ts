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

const account = vi.hoisted(() => ({ live: "account-a" as string | null }));
const toast = vi.hoisted(() => ({ show: vi.fn() }));

vi.mock("@/services/send_queue", () => ({
  cancel_send: vi.fn(async () => true),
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

type UndoModule = typeof import("./use_undo_send");
type OwnerModule = typeof import("@/services/compose_owner");
type TicketsModule = typeof import("@/hooks/restored_compose_tickets");

interface Detail {
  restore_key?: string;
  restore_owner?: string;
  interactive?: boolean;
  report_open?: (result: "opened") => void;
}

let undo: UndoModule;
let owner: OwnerModule;
let tickets: TicketsModule;
const listener = vi.fn((event: Event) => {
  const detail = (event as CustomEvent<Detail>).detail;

  detail.report_open?.("opened");
  tickets.confirm_restored_compose(detail.restore_key);
});

function details(): Detail[] {
  return listener.mock.calls.map(
    ([event]) => (event as CustomEvent<Detail>).detail,
  );
}

function pending(id: string, owner_account_id?: string) {
  return {
    id,
    to: ["a@example.com"],
    subject: "subject",
    body: "body",
    scheduled_time: Date.now() + 5_000,
    total_seconds: 5,
    owner_account_id,
  };
}

beforeEach(async () => {
  localStorage.clear();
  listener.mockClear();
  toast.show.mockReset();
  account.live = "account-a";
  vi.resetModules();
  const { api_client } = await import("@/services/api/client");

  vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
    () => account.live,
  );
  undo = await import("./use_undo_send");
  owner = await import("@/services/compose_owner");
  tickets = await import("@/hooks/restored_compose_tickets");
  window.addEventListener("astermail:undo-send", listener);
});

afterEach(() => {
  window.removeEventListener("astermail:undo-send", listener);
  vi.restoreAllMocks();
});

async function common_text(key: "undo_send_account_unknown") {
  const { get_translations_async } = await import("@/lib/i18n/translations");

  return (await get_translations_async("en")).common[key];
}

describe("reopened sends keep an owner", () => {
  it("never holds a reopen without an owner in memory", async () => {
    const notice = await common_text("undo_send_account_unknown");

    owner.register_account_count_source(() => 2);
    const end = owner.begin_account_transition();

    undo.reopen_undone_send("u1", pending("u1"), {
      to: ["a@example.com"],
      subject: "subject",
      body: "body",
    });
    end();
    await undo.release_held_undo_sends();

    expect(listener).not.toHaveBeenCalled();
    expect(undo.held_undo_send_count()).toBe(0);
    expect(toast.show).toHaveBeenCalledWith(notice, "error");
  });

  it("never claims a send without an owner for the live account later", async () => {
    owner.register_account_count_source(() => 2);

    undo.reopen_undone_send("u2", pending("u2"));
    owner.register_account_count_source(() => 1);
    await undo.release_held_undo_sends();

    expect(listener).not.toHaveBeenCalled();
    expect(undo.held_undo_send_count()).toBe(0);
  });

  it("keeps a held send when a different account signs out", async () => {
    owner.register_account_count_source(() => 2);
    account.live = "account-b";

    undo.reopen_undone_send("u3", pending("u3", "account-a"), {
      to: ["a@example.com"],
      subject: "subject",
      body: "body",
    });
    await undo.release_held_undo_sends();
    await undo.drop_account_undo_state("account-b");

    expect(undo.held_undo_send_count()).toBe(1);
    await vi.waitFor(() =>
      expect(
        localStorage.getItem("astermail_held_compose_account-a"),
      ).toContain("u3"),
    );

    account.live = "account-a";

    expect(await undo.release_held_undo_sends()).toBe(1);
    expect(details().map((detail) => detail.restore_owner)).toEqual([
      "account-a",
    ]);
  });
});

describe("only the user's undo may navigate", () => {
  it("marks the restore from an undo click as interactive", async () => {
    undo.undo_send_manager.add({
      ...pending("t1", "account-a"),
      timeout_id: window.setTimeout(() => undefined, 60_000),
    });
    undo.store_pending_send_payload("t1", {
      to: ["a@example.com"],
      subject: "subject",
      body: "body",
    });

    await undo.cancel_undo_send("t1");
    await vi.waitFor(() => expect(listener).toHaveBeenCalledTimes(1));

    expect(details()[0]?.interactive).toBe(true);
  });

  it("keeps the interactive mark until the send opens", async () => {
    owner.register_account_count_source(() => 2);
    account.live = "account-b";

    undo.reopen_undone_send("t2", pending("t2", "account-a"), undefined, true);
    await undo.release_held_undo_sends();

    expect(listener).not.toHaveBeenCalled();

    account.live = "account-a";

    expect(await undo.release_held_undo_sends()).toBe(1);
    expect(details()[0]?.interactive).toBe(true);
  });
});

describe("held sends that lost their attachments", () => {
  it("tells the user to add the attachments again on restore", async () => {
    const { get_translations_async } = await import("@/lib/i18n/translations");
    const notice = (await get_translations_async("en")).common
      .held_send_attachments_missing;

    expect(notice).toContain("attachments");

    undo.reopen_undone_send("m1", pending("m1", "account-a"), {
      to: ["a@example.com"],
      subject: "subject",
      body: "body",
      attachments_missing: true,
    });
    await vi.waitFor(() => expect(listener).toHaveBeenCalledTimes(1));
    await vi.waitFor(() =>
      expect(toast.show).toHaveBeenCalledWith(notice, "info"),
    );
  });

  it("shows no notice when the attachments were kept", async () => {
    undo.reopen_undone_send("m2", pending("m2", "account-a"), {
      to: ["a@example.com"],
      subject: "subject",
      body: "body",
    });
    await vi.waitFor(() => expect(listener).toHaveBeenCalledTimes(1));
    await undo.release_held_undo_sends();

    expect(toast.show).not.toHaveBeenCalled();
  });
});
