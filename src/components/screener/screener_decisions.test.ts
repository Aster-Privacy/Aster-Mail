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

const api = vi.hoisted(() => ({
  list_screener_decisions: vi.fn(),
  change_screener_decision: vi.fn(),
}));
const blocked = vi.hoisted(() => ({
  decrypt_block_data: vi.fn(),
  list_blocked_senders: vi.fn(),
  block_sender: vi.fn(),
  unblock_sender_by_token: vi.fn(),
  set_blocked_sender_mode: vi.fn(),
}));

vi.mock("@/services/api/screener", () => api);
vi.mock("@/services/api/blocked_senders", () => blocked);

import {
  change_decision,
  decision_status,
  filter_decisions,
  load_decisions,
  type DecisionView,
} from "./screener_decisions";

function wire(id: string, kind: "let_in" | "block", mode: string | null) {
  return {
    id,
    kind,
    mode,
    is_domain: false,
    encrypted_sender: `enc-${id}`,
    sender_nonce: "n",
    integrity_hash: `ih-${id}`,
    decided_at: "2026-12-16T09:00:00Z",
  };
}

function view(overrides: Partial<DecisionView> = {}): DecisionView {
  return {
    id: "d1",
    email: "deals@northwind.example",
    kind: "let_in",
    mode: null,
    is_domain: false,
    decided_at: "2026-12-16T09:00:00Z",
    ...overrides,
  };
}

beforeEach(() => {
  api.change_screener_decision.mockResolvedValue({
    status: "ok",
    data: wire("d1", "block", "block"),
  });
  blocked.block_sender.mockResolvedValue({
    data: { id: "b1", sender_token: "tok" },
  });
  blocked.list_blocked_senders.mockResolvedValue({
    data: [
      {
        id: "b1",
        sender_token: "tok",
        email: "deals@northwind.example",
        is_domain: false,
        mode: "block",
      },
    ],
  });
  blocked.unblock_sender_by_token.mockResolvedValue({
    data: { success: true },
  });
  blocked.set_blocked_sender_mode.mockResolvedValue({ data: "spam" });
});

afterEach(() => {
  vi.clearAllMocks();
});

describe("load_decisions", () => {
  it("decrypts each sender on the device", async () => {
    api.list_screener_decisions.mockResolvedValue({
      status: "ok",
      data: {
        decisions: [wire("d1", "let_in", null), wire("d2", "block", "spam")],
        next_cursor: "c2",
      },
    });
    blocked.decrypt_block_data.mockImplementation(async (enc: string) => ({
      email: enc === "enc-d1" ? "deals@northwind.example" : "x@other.example",
      is_domain: false,
    }));

    const page = await load_decisions();

    expect(page.status).toBe("ok");
    if (page.status !== "ok") return;
    expect(page.items.map((item) => item.email)).toEqual([
      "deals@northwind.example",
      "x@other.example",
    ]);
    expect(page.next_cursor).toBe("c2");
  });

  it("checks each record's integrity hash", async () => {
    api.list_screener_decisions.mockResolvedValue({
      status: "ok",
      data: {
        decisions: [
          wire("d1", "let_in", null),
          { ...wire("d2", "block", "spam"), integrity_hash: "" },
        ],
        next_cursor: null,
      },
    });
    blocked.decrypt_block_data.mockResolvedValue({
      email: "deals@northwind.example",
      is_domain: false,
    });

    const page = await load_decisions();

    expect(blocked.decrypt_block_data).toHaveBeenCalledWith(
      "enc-d1",
      "n",
      "ih-d1",
    );
    expect(blocked.decrypt_block_data).toHaveBeenCalledTimes(1);
    expect(page.status === "ok" && page.items.map((item) => item.id)).toEqual([
      "d1",
    ]);
  });

  it("skips entries it cannot decrypt", async () => {
    api.list_screener_decisions.mockResolvedValue({
      status: "ok",
      data: { decisions: [wire("d1", "let_in", null)], next_cursor: null },
    });
    blocked.decrypt_block_data.mockRejectedValue(new Error("bad"));

    const page = await load_decisions();

    expect(page.status === "ok" && page.items).toEqual([]);
  });

  it("passes the cursor and reports failures", async () => {
    api.list_screener_decisions.mockResolvedValue({
      status: "error",
      message: "x",
    });

    expect((await load_decisions("c2")).status).toBe("error");
    expect(api.list_screener_decisions).toHaveBeenCalledWith("c2");
  });
});

describe("decision helpers", () => {
  it("names the status", () => {
    expect(decision_status(view())).toBe("let_in");
    expect(decision_status(view({ kind: "block", mode: "block" }))).toBe(
      "block",
    );
    expect(decision_status(view({ kind: "block", mode: "spam" }))).toBe("spam");
  });

  it("filters by address, case-insensitively", () => {
    const items = [view(), view({ id: "d2", email: "news@other.example" })];

    expect(filter_decisions(items, " NORTHWIND ").map((i) => i.id)).toEqual([
      "d1",
    ]);
    expect(filter_decisions(items, "")).toHaveLength(2);
  });
});

describe("change_decision", () => {
  it("blocking a let-in sender adds them to the Blocked list", async () => {
    const next = await change_decision(view(), "block");

    expect(api.change_screener_decision).toHaveBeenCalledWith("d1", {
      kind: "block",
      mode: "block",
    });
    expect(blocked.block_sender).toHaveBeenCalledWith(
      "deals@northwind.example",
      undefined,
      "block",
      false,
    );
    expect(next?.kind).toBe("block");
  });

  it("letting in a blocked sender removes the Blocked entry", async () => {
    api.change_screener_decision.mockResolvedValue({
      status: "ok",
      data: wire("d1", "let_in", null),
    });

    await change_decision(view({ kind: "block", mode: "block" }), "let_in");

    expect(blocked.unblock_sender_by_token).toHaveBeenCalledWith("tok");
  });

  it("switching block to spam updates the Blocked entry mode", async () => {
    await change_decision(view({ kind: "block", mode: "block" }), "spam");

    expect(blocked.set_blocked_sender_mode).toHaveBeenCalledWith("tok", "spam");
    expect(blocked.block_sender).not.toHaveBeenCalled();
  });

  it("re-blocks when the Blocked entry is missing", async () => {
    blocked.list_blocked_senders.mockResolvedValue({ data: [] });

    await change_decision(view({ kind: "block", mode: "block" }), "spam");

    expect(blocked.block_sender).toHaveBeenCalledWith(
      "deals@northwind.example",
      undefined,
      "spam",
      false,
    );
  });

  it("does nothing for the same status", async () => {
    expect(await change_decision(view(), "let_in")).toBeNull();
    expect(api.change_screener_decision).not.toHaveBeenCalled();
  });

  it("reverts the server when the Blocked list fails", async () => {
    blocked.block_sender.mockResolvedValue({ error: "x" });

    expect(await change_decision(view(), "block")).toBeNull();
    expect(api.change_screener_decision).toHaveBeenLastCalledWith("d1", {
      kind: "let_in",
    });
  });

  it("leaves the Blocked list alone when the server refuses", async () => {
    api.change_screener_decision.mockResolvedValue({
      status: "error",
      message: "x",
    });

    expect(await change_decision(view(), "block")).toBeNull();
    expect(blocked.block_sender).not.toHaveBeenCalled();
  });
});
