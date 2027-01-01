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
import type { HeldSenderWire, ScreenerSettings } from "@/services/api/screener";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const api = vi.hoisted(() => ({
  get_screener_settings: vi.fn(),
  save_screener_settings: vi.fn(),
  list_held_senders: vi.fn(),
  release_held_sender: vi.fn(),
  block_held_sender: vi.fn(),
  undo_screener_decision: vi.fn(),
  release_known_senders: vi.fn(),
}));

const blocked = vi.hoisted(() => ({
  block_sender: vi.fn(),
  unblock_sender_by_token: vi.fn(),
  get_default_block_mode: vi.fn(),
}));

const items = vi.hoisted(() => ({ load_held_items: vi.fn() }));
const toast = vi.hoisted(() => ({ show_toast: vi.fn() }));
const contacts = vi.hoisted(() => ({ release_contact_senders: vi.fn() }));

vi.mock("@/services/api/screener", () => api);
vi.mock("@/services/api/blocked_senders", () => blocked);
vi.mock("@/components/screener/held_items", () => items);
vi.mock("@/components/toast/simple_toast", () => toast);
vi.mock("@/components/screener/release_contacts", () => contacts);

import {
  decide_sender,
  get_screener_snapshot,
  load_screener,
  reset_screener_store,
  undo_last_decision,
  undo_sender,
  undo_settled_decision,
  update_screener_settings,
  visible_senders,
  waiting_senders,
} from "./screener_store";

const SETTINGS: ScreenerSettings = {
  enabled: true,
  screen_all_addresses: true,
  address_ids: [],
  undecided: "keep",
  notify: false,
  bypass: { contacts: true, sent_to: true, replies: true, allowlist: true },
};

function wire(id: string, address: string, first: string): HeldSenderWire {
  return {
    id,
    address,
    item_ids: [`${id}-m`],
    count: 2,
    first_held_at: first,
    latest_at: first,
    delivered_to: null,
  };
}

const NORTHWIND = wire("h1", "deals@northwind.example", "2026-12-11T09:00:00Z");
const NEWS = wire("h2", "news@northwind.example", "2026-12-14T09:00:00Z");
const JORDAN = wire("h3", "jordan.lee@gmail.com", "2026-12-12T09:00:00Z");

function ok<T>(data: T) {
  return { status: "ok" as const, data };
}

beforeEach(() => {
  reset_screener_store();
  api.get_screener_settings.mockResolvedValue(ok(SETTINGS));
  api.list_held_senders.mockResolvedValue(ok([NEWS, NORTHWIND, JORDAN]));
  api.release_held_sender.mockResolvedValue(
    ok({ decision_id: "d1", moved: 2 }),
  );
  api.block_held_sender.mockResolvedValue(ok({ decision_id: "d2", moved: 2 }));
  api.undo_screener_decision.mockResolvedValue(ok({ restored: 2 }));
  api.save_screener_settings.mockImplementation(async (s) => ok(s));
  blocked.block_sender.mockResolvedValue({
    data: { id: "b1", sender_token: "tok" },
  });
  blocked.unblock_sender_by_token.mockResolvedValue({
    data: { success: true },
  });
  blocked.get_default_block_mode.mockResolvedValue("block");
  items.load_held_items.mockResolvedValue([]);
  contacts.release_contact_senders.mockResolvedValue([]);
});

afterEach(() => {
  vi.clearAllMocks();
});

describe("settings without an address list", () => {
  const partial = { ...SETTINGS, address_ids: undefined };

  it("loads them with an empty list", async () => {
    api.get_screener_settings.mockResolvedValue(ok(partial));

    await load_screener();

    expect(get_screener_snapshot().settings?.address_ids).toEqual([]);
  });

  it("saves them with an empty list", async () => {
    await load_screener();
    api.save_screener_settings.mockResolvedValue(ok(partial));

    await update_screener_settings({ notify: true });

    expect(get_screener_snapshot().settings?.address_ids).toEqual([]);
  });
});

describe("load_screener", () => {
  it("stays unsupported on 404", async () => {
    api.get_screener_settings.mockResolvedValue({ status: "unsupported" });

    await load_screener();

    expect(get_screener_snapshot().availability).toBe("unsupported");
    expect(api.list_held_senders).not.toHaveBeenCalled();
  });

  it("records a load error without hiding the feature for good", async () => {
    api.get_screener_settings.mockResolvedValueOnce({
      status: "error",
      message: "offline",
    });

    await load_screener();

    expect(get_screener_snapshot().availability).toBe("unknown");
    expect(get_screener_snapshot().load_error).toBe(true);

    await load_screener();

    expect(get_screener_snapshot().availability).toBe("available");
    expect(get_screener_snapshot().load_error).toBe(false);
  });

  it("does not list senders while screening is off", async () => {
    api.get_screener_settings.mockResolvedValue(
      ok({ ...SETTINGS, enabled: false }),
    );

    await load_screener();

    expect(get_screener_snapshot().availability).toBe("available");
    expect(api.list_held_senders).not.toHaveBeenCalled();
    expect(get_screener_snapshot().senders).toEqual([]);
  });

  it("loads senders oldest first", async () => {
    await load_screener();

    expect(get_screener_snapshot().senders.map((s) => s.id)).toEqual([
      "h1",
      "h3",
      "h2",
    ]);
  });

  it("releases senders found in contacts", async () => {
    contacts.release_contact_senders.mockResolvedValueOnce(["h3"]);

    await load_screener();

    expect(contacts.release_contact_senders).toHaveBeenCalledWith(
      expect.any(Array),
      true,
    );
    expect(get_screener_snapshot().senders.map((s) => s.id)).toEqual([
      "h1",
      "h2",
    ]);
  });

  it("passes the contacts setting through", async () => {
    api.get_screener_settings.mockResolvedValue(
      ok({ ...SETTINGS, bypass: { ...SETTINGS.bypass, contacts: false } }),
    );

    await load_screener();

    expect(contacts.release_contact_senders).toHaveBeenCalledWith(
      expect.any(Array),
      false,
    );
  });

  it("shares one request between overlapping loads", async () => {
    await Promise.all([load_screener(), load_screener()]);

    expect(api.get_screener_settings).toHaveBeenCalledTimes(1);
  });

  it("keeps the previous queue when listing fails", async () => {
    await load_screener();
    api.list_held_senders.mockResolvedValueOnce({
      status: "error",
      message: "x",
    });

    await load_screener({ force: true });

    expect(get_screener_snapshot().senders).toHaveLength(3);
    expect(get_screener_snapshot().load_error).toBe(true);
  });
});

describe("decide_sender", () => {
  beforeEach(async () => {
    await load_screener();
  });

  it("ignores a second decision while one is sending", async () => {
    const first = decide_sender("h1", { kind: "let_in", scope: "address" });
    const second = decide_sender("h1", { kind: "let_in", scope: "address" });

    expect(await second).toBe(false);
    expect(await first).toBe(true);
    expect(api.release_held_sender).toHaveBeenCalledTimes(1);
    expect(api.release_held_sender).toHaveBeenCalledWith("h1", {
      scope: "address",
      destination: "inbox",
      address: "deals@northwind.example",
    });
  });

  it("marks a failed decision and keeps the sender waiting", async () => {
    api.release_held_sender.mockResolvedValueOnce({
      status: "error",
      message: "boom",
    });

    expect(
      await decide_sender("h1", { kind: "let_in", scope: "address" }),
    ).toBe(false);

    const snapshot = get_screener_snapshot();

    expect(snapshot.decided.h1?.state).toBe("failed");
    expect(waiting_senders(snapshot).map((s) => s.id)).toContain("h1");
    expect(toast.show_toast).toHaveBeenCalledWith(expect.any(String), "error");
  });

  it("removes a sender the server no longer holds", async () => {
    api.release_held_sender.mockResolvedValueOnce({ status: "unsupported" });

    expect(
      await decide_sender("h1", { kind: "let_in", scope: "address" }),
    ).toBe(false);

    const snapshot = get_screener_snapshot();

    expect(snapshot.senders.map((s) => s.id)).not.toContain("h1");
    expect(snapshot.decided.h1).toBeUndefined();
    expect(toast.show_toast).toHaveBeenCalledWith(expect.any(String), "info");
  });

  it("block also adds to the Blocked list with the chosen mode", async () => {
    await decide_sender("h1", {
      kind: "block",
      scope: "address",
      mode: "spam",
    });

    expect(blocked.block_sender).toHaveBeenCalledWith(
      "deals@northwind.example",
      "deals@northwind.example",
      "spam",
      false,
    );
    expect(api.block_held_sender).toHaveBeenCalledWith("h1", {
      scope: "address",
      mode: "spam",
      address: "deals@northwind.example",
    });
  });

  it("block uses the default block mode", async () => {
    blocked.get_default_block_mode.mockResolvedValueOnce("spam");

    await decide_sender("h1", { kind: "block", scope: "address" });

    expect(api.block_held_sender).toHaveBeenCalledWith("h1", {
      scope: "address",
      mode: "spam",
      address: "deals@northwind.example",
    });
  });

  it("blocks a whole domain", async () => {
    await decide_sender("h1", { kind: "block", scope: "domain" });

    expect(blocked.block_sender).toHaveBeenCalledWith(
      "northwind.example",
      "deals@northwind.example",
      "block",
      true,
    );
  });

  it("removes the Blocked entry when the held block fails", async () => {
    api.block_held_sender.mockResolvedValueOnce({
      status: "error",
      message: "x",
    });

    expect(await decide_sender("h1", { kind: "block", scope: "address" })).toBe(
      false,
    );
    expect(blocked.unblock_sender_by_token).toHaveBeenCalledWith("tok");
  });

  it("does not ask the server when the Blocked list refuses", async () => {
    blocked.block_sender.mockResolvedValueOnce({ error: "refused" });

    expect(await decide_sender("h1", { kind: "block", scope: "address" })).toBe(
      false,
    );
    expect(api.block_held_sender).not.toHaveBeenCalled();
  });

  it("a domain decision covers every sender from that domain", async () => {
    await decide_sender("h1", { kind: "let_in", scope: "domain" });

    const snapshot = get_screener_snapshot();

    expect(waiting_senders(snapshot).map((s) => s.id)).toEqual(["h3"]);
    expect(visible_senders(snapshot).map((s) => s.id)).toEqual(["h1", "h3"]);
  });

  it("refuses the domain scope for personal providers", async () => {
    expect(await decide_sender("h3", { kind: "let_in", scope: "domain" })).toBe(
      false,
    );
    expect(api.release_held_sender).not.toHaveBeenCalled();
  });

  it("refuses an unknown sender", async () => {
    expect(
      await decide_sender("nope", { kind: "let_in", scope: "address" }),
    ).toBe(false);
  });

  it("allows a retry after a failure", async () => {
    api.release_held_sender.mockResolvedValueOnce({
      status: "error",
      message: "x",
    });
    await decide_sender("h1", { kind: "let_in", scope: "address" });

    expect(
      await decide_sender("h1", { kind: "let_in", scope: "address" }),
    ).toBe(true);
  });
});

describe("undo", () => {
  beforeEach(async () => {
    await load_screener();
  });

  it("undo restores the sender", async () => {
    await decide_sender("h1", { kind: "let_in", scope: "domain" });

    expect(await undo_sender("h1")).toBe(true);

    const snapshot = get_screener_snapshot();

    expect(api.undo_screener_decision).toHaveBeenCalledWith("d1");
    expect(snapshot.decided.h1).toBeUndefined();
    expect(waiting_senders(snapshot)).toHaveLength(3);
  });

  it("undoing a block also removes the Blocked entry", async () => {
    await decide_sender("h1", { kind: "block", scope: "address" });
    await undo_sender("h1");

    expect(blocked.unblock_sender_by_token).toHaveBeenCalledWith("tok");
  });

  it("keeps the decision when undo fails", async () => {
    await decide_sender("h1", { kind: "let_in", scope: "address" });
    api.undo_screener_decision.mockResolvedValueOnce({
      status: "error",
      message: "x",
    });

    expect(await undo_sender("h1")).toBe(false);
    expect(get_screener_snapshot().decided.h1?.state).toBe("done");
    expect(toast.show_toast).toHaveBeenCalledWith(expect.any(String), "error");
  });

  it("undoes the most recent decision", async () => {
    await decide_sender("h1", { kind: "let_in", scope: "address" });
    await decide_sender("h3", { kind: "let_in", scope: "address" });

    expect(await undo_last_decision()).toBe(true);
    expect(api.undo_screener_decision).toHaveBeenCalledTimes(1);
    expect(get_screener_snapshot().decided.h3).toBeUndefined();
    expect(get_screener_snapshot().decided.h1?.state).toBe("done");
  });

  it("undoes a decision that was already cleared from the queue", async () => {
    await decide_sender("h1", { kind: "block", scope: "address" });
    const decision = get_screener_snapshot().decided.h1;

    reset_screener_store();

    expect(await undo_settled_decision(decision)).toBe(true);
    expect(api.undo_screener_decision).toHaveBeenCalledWith("d2");
    expect(blocked.unblock_sender_by_token).toHaveBeenCalledWith("tok");
  });

  it("does nothing with nothing to undo", async () => {
    expect(await undo_last_decision()).toBe(false);
  });
});

describe("update_screener_settings", () => {
  beforeEach(async () => {
    await load_screener();
  });

  it("saves the merged settings", async () => {
    expect(await update_screener_settings({ notify: true })).toBe(true);
    expect(api.save_screener_settings).toHaveBeenCalledWith({
      ...SETTINGS,
      notify: true,
    });
    expect(get_screener_snapshot().settings?.notify).toBe(true);
  });

  it("reverts when saving fails", async () => {
    api.save_screener_settings.mockResolvedValueOnce({
      status: "error",
      message: "x",
    });

    expect(await update_screener_settings({ notify: true })).toBe(false);
    expect(get_screener_snapshot().settings?.notify).toBe(false);
  });

  it("loads the queue when screening is turned on", async () => {
    api.get_screener_settings.mockResolvedValue(
      ok({ ...SETTINGS, enabled: false }),
    );
    await update_screener_settings({ enabled: false });
    api.list_held_senders.mockClear();
    api.get_screener_settings.mockResolvedValue(ok(SETTINGS));

    await update_screener_settings({ enabled: true });

    expect(api.list_held_senders).toHaveBeenCalled();
  });
});

function deferred<T>() {
  let resolve: (value: T) => void = () => {};
  const promise = new Promise<T>((done) => {
    resolve = done;
  });

  return { promise, resolve };
}

describe("refreshing the queue", () => {
  beforeEach(async () => {
    await load_screener();
  });

  it("keeps a decided sender the server no longer lists, so undo still works", async () => {
    await decide_sender("h1", { kind: "let_in", scope: "address" });
    api.list_held_senders.mockResolvedValue(ok([NEWS, JORDAN]));

    await load_screener({ force: true });

    const state = get_screener_snapshot();

    expect(state.senders.map((sender) => sender.id)).toContain("h1");
    expect(state.decided.h1?.state).toBe("done");
    expect(await undo_last_decision()).toBe(true);
    expect(api.undo_screener_decision).toHaveBeenCalledWith("d1");
  });

  it("keeps a decision that is still sending when a refresh lands", async () => {
    const release =
      deferred<ReturnType<typeof ok<{ decision_id: string; moved: number }>>>();

    api.release_held_sender.mockReturnValueOnce(release.promise);
    const deciding = decide_sender("h1", { kind: "let_in", scope: "address" });

    api.list_held_senders.mockResolvedValue(ok([NEWS, JORDAN]));
    await load_screener({ force: true });
    release.resolve(ok({ decision_id: "d1", moved: 2 }));
    await deciding;

    const state = get_screener_snapshot();

    expect(state.senders.map((sender) => sender.id)).toContain("h1");
    expect(state.decided.h1?.state).toBe("done");
  });
});

describe("settings and loads in flight", () => {
  it("a load that was already running does not undo a settings change", async () => {
    await load_screener();
    const slow = deferred<ReturnType<typeof ok<ScreenerSettings>>>();

    api.get_screener_settings.mockReturnValueOnce(slow.promise);
    const loading = load_screener({ force: true });

    await update_screener_settings({ notify: true });
    slow.resolve(ok(SETTINGS));
    await loading;

    expect(get_screener_snapshot().settings?.notify).toBe(true);
  });

  it("a forced load waits for the running one and then loads again", async () => {
    const fetched = deferred<ReturnType<typeof ok<ScreenerSettings>>>();

    api.get_screener_settings.mockReturnValueOnce(fetched.promise);
    const first = load_screener();
    const forced = load_screener({ force: true });

    fetched.resolve(ok(SETTINGS));
    await first;
    await forced;

    expect(api.get_screener_settings).toHaveBeenCalledTimes(2);
  });

  it("quick saves in a row keep every change on screen", async () => {
    await load_screener();
    const saves: Array<{
      settings: ScreenerSettings;
      done: ReturnType<
        typeof deferred<ReturnType<typeof ok<ScreenerSettings>>>
      >;
    }> = [];

    api.save_screener_settings.mockImplementation((settings) => {
      const done = deferred<ReturnType<typeof ok<ScreenerSettings>>>();

      saves.push({ settings, done });

      return done.promise;
    });

    const first = update_screener_settings({
      bypass: { ...SETTINGS.bypass, contacts: false },
    });
    const second = update_screener_settings({
      bypass: { ...SETTINGS.bypass, contacts: false, replies: false },
    });

    await vi.waitFor(() => expect(saves.length).toBeGreaterThan(0));
    saves[0].done.resolve(ok(saves[0].settings));
    await first;

    expect(get_screener_snapshot().settings?.bypass.replies).toBe(false);

    await vi.waitFor(() => expect(saves.length).toBe(2));
    saves[1].done.resolve(ok(saves[1].settings));
    await second;

    expect(get_screener_snapshot().settings?.bypass).toMatchObject({
      contacts: false,
      replies: false,
    });
  });

  it("skips loading held items until with_items is requested, then batches remaining senders", async () => {
    api.list_held_senders.mockResolvedValue(
      ok([
        wire("h1", "a@one.example", "2026-12-10T00:00:00Z"),
        wire("h2", "b@two.example", "2026-12-11T00:00:00Z"),
        wire("h3", "c@three.example", "2026-12-12T00:00:00Z"),
      ]),
    );
    contacts.release_contact_senders.mockResolvedValue(["h2"]);

    await load_screener();
    expect(items.load_held_items).not.toHaveBeenCalled();

    await load_screener({ with_items: true });
    expect(items.load_held_items).toHaveBeenCalledTimes(1);
    expect(items.load_held_items).toHaveBeenCalledWith(["h1-m", "h3-m"]);
  });

  it("does not mutate an already-published pending decision in place", async () => {
    api.list_held_senders.mockResolvedValue(
      ok([wire("h1", "a@one.example", "2026-12-10T00:00:00Z")]),
    );
    await load_screener();

    const mode_deferred = deferred<"spam">();

    blocked.get_default_block_mode.mockReturnValueOnce(mode_deferred.promise);
    const deciding = decide_sender("h1", { kind: "block", scope: "address" });
    const initial_decision = get_screener_snapshot().decided["h1"];

    expect(initial_decision?.mode).toBe("block");

    mode_deferred.resolve("spam");
    await deciding;

    expect(initial_decision?.mode).toBe("block");
    expect(initial_decision?.blocked_token).toBeNull();
    expect(get_screener_snapshot().decided["h1"]?.mode).toBe("spam");
    expect(get_screener_snapshot().decided["h1"]?.blocked_token).toBe("tok");
  });
});

describe("changing profiles", () => {
  it("discards an old queue and any queued reloads", async () => {
    const old = deferred<ReturnType<typeof ok<ScreenerSettings>>>();

    api.get_screener_settings.mockReturnValueOnce(old.promise);
    const load = load_screener();
    const retry = load_screener({ force: true });

    reset_screener_store();
    old.resolve(ok(SETTINGS));
    await Promise.all([load, retry]);

    expect(api.get_screener_settings).toHaveBeenCalledOnce();
    expect(api.list_held_senders).not.toHaveBeenCalled();
    expect(get_screener_snapshot().senders).toEqual([]);
    expect(get_screener_snapshot().settings).toBeNull();
  });

  it("stops a pending block before it reaches the next profile", async () => {
    await load_screener();
    const mode = deferred<"spam">();

    blocked.get_default_block_mode.mockReturnValueOnce(mode.promise);
    const pending = decide_sender(NEWS.id, { kind: "block", scope: "address" });

    reset_screener_store();
    mode.resolve("spam");
    expect(await pending).toBe(false);
    expect(blocked.block_sender).not.toHaveBeenCalled();
    expect(get_screener_snapshot().decided).toEqual({});
  });

  it("drops a settings save queued before sign-out", async () => {
    await load_screener();
    const saving = update_screener_settings({ enabled: false });

    reset_screener_store();
    expect(await saving).toBe(false);
    expect(api.save_screener_settings).not.toHaveBeenCalled();
    expect(get_screener_snapshot().settings).toBeNull();
  });
});
