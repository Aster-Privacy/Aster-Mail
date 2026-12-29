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
import type { Rule, SealedRuleItem } from "@/services/api/mail_rules";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const api = vi.hoisted(() => ({
  get_sealed_items: vi.fn(),
  apply_rule_to_items: vi.fn(),
}));
const store = vi.hoisted(() => ({
  find_rule: vi.fn(),
  set_rule_applied_count: vi.fn(),
}));
const events = vi.hoisted(() => ({ emit_refresh_requested: vi.fn() }));

vi.mock("@/services/api/mail_rules", () => api);
vi.mock("@/stores/mail_rules_store", () => store);
vi.mock("@/hooks/mail_events", async (original) => ({
  ...(await original<object>()),
  ...events,
}));
vi.mock("@/lib/scheduling", async (original) => ({
  ...(await original<object>()),
  yield_to_browser: () => Promise.resolve(),
}));
vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: vi.fn(async (encrypted: string) =>
    encrypted === "unreadable" ? null : JSON.parse(encrypted),
  ),
}));

import {
  cancel_local_apply,
  get_local_apply,
  resume_local_applies,
  start_local_apply,
  stop_local_applies,
} from "@/services/mail_rules_local_apply";

const ACCOUNT = "account-1";

function make_rule(overrides: Partial<Rule> = {}): Rule {
  return {
    id: "rule-1",
    name: "Billing",
    enabled: true,
    match_mode: "all",
    conditions: [{ type: "subject", operator: "contains", value: "invoice" }],
    actions: [{ type: "move_to", folder_token: "folder" }],
    applied_count: 0,
    ...overrides,
  } as Rule;
}

function sealed(id: string, subject: string): SealedRuleItem {
  return {
    id,
    encrypted_envelope: JSON.stringify({ from: "a@example.org", subject }),
    envelope_nonce: "nonce",
    message_ts: "2026-12-01T00:00:00Z",
    has_attachments: false,
    size_bytes: 100,
    spam_score: null,
    spf_result: null,
    dkim_result: null,
    dmarc_result: null,
    source_id: null,
    attachment_sizes: [],
  } as SealedRuleItem;
}

function page_of(
  items: SealedRuleItem[],
  next_cursor: string | null,
  total?: number,
) {
  return { data: { items, next_cursor, total } };
}

async function settle(rule_id = "rule-1") {
  await vi.waitFor(() => {
    expect(get_local_apply(rule_id)?.status).not.toBe("running");
  });
}

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
  api.apply_rule_to_items.mockImplementation(
    async (_id: string, ids: string[]) => ({
      data: { applied: ids.length, applied_count: ids.length + 10 },
    }),
  );
});

afterEach(() => {
  stop_local_applies();
});

describe("local apply runner", () => {
  it("walks every page past 5,000 messages and applies each page", async () => {
    await resume_local_applies(ACCOUNT);
    const pages = 60;

    api.get_sealed_items.mockImplementation(async (cursor: string | null) => {
      const index = cursor === null ? 0 : Number(cursor);
      const items = Array.from({ length: 100 }, (_, n) =>
        sealed(`m${index}-${n}`, n === 0 ? "Invoice due" : "Hello"),
      );

      return page_of(
        items,
        index + 1 < pages ? String(index + 1) : null,
        index === 0 ? pages * 100 : undefined,
      );
    });

    start_local_apply(make_rule());
    await settle();

    const state = get_local_apply("rule-1");

    expect(state).toMatchObject({
      status: "completed",
      total: 6000,
      checked: 6000,
      matched: 60,
      applied: 60,
      unreadable: 0,
    });
    expect(api.get_sealed_items).toHaveBeenCalledTimes(60);
    expect(api.apply_rule_to_items).toHaveBeenCalledTimes(60);
    expect(api.apply_rule_to_items).toHaveBeenNthCalledWith(1, "rule-1", [
      "m0-0",
    ]);
    expect(store.set_rule_applied_count).toHaveBeenCalledWith("rule-1", 11);
    expect(events.emit_refresh_requested).toHaveBeenCalled();
  });

  it("applies the first page before reading the next one", async () => {
    await resume_local_applies(ACCOUNT);
    const order: string[] = [];

    api.get_sealed_items.mockImplementation(async (cursor: string | null) => {
      order.push(`page:${cursor}`);

      return cursor === null
        ? page_of([sealed("a", "invoice")], "next", 2)
        : page_of([sealed("b", "invoice")], null);
    });
    api.apply_rule_to_items.mockImplementation(
      async (_id: string, ids: string[]) => {
        order.push(`apply:${ids.join(",")}`);

        return { data: { applied: ids.length } };
      },
    );

    start_local_apply(make_rule());
    await settle();

    expect(order).toEqual(["page:null", "apply:a", "page:next", "apply:b"]);
  });

  it("counts unreadable messages without failing the run", async () => {
    await resume_local_applies(ACCOUNT);
    api.get_sealed_items.mockResolvedValue(
      page_of(
        [
          sealed("a", "invoice"),
          { ...sealed("b", "x"), encrypted_envelope: "unreadable" },
        ],
        null,
        2,
      ),
    );

    start_local_apply(make_rule());
    await settle();

    expect(get_local_apply("rule-1")).toMatchObject({
      status: "completed",
      checked: 2,
      unreadable: 1,
      applied: 1,
    });
  });

  it("returns the running pass when started twice", async () => {
    await resume_local_applies(ACCOUNT);
    let release: () => void = () => {};

    api.get_sealed_items.mockImplementation(
      () =>
        new Promise((resolve) => {
          release = () => resolve(page_of([sealed("a", "invoice")], null, 1));
        }),
    );

    const first = start_local_apply(make_rule());
    const second = start_local_apply(make_rule());

    expect(second.status).toBe("running");
    expect(second.updated_at).toBeGreaterThanOrEqual(first.updated_at);
    expect(api.get_sealed_items).toHaveBeenCalledTimes(1);
    release();
    await settle();
    expect(get_local_apply("rule-1")?.status).toBe("completed");
  });

  it("saves progress and resumes from the saved cursor", async () => {
    await resume_local_applies(ACCOUNT);
    api.get_sealed_items.mockImplementation(async (cursor: string | null) => {
      if (cursor === null) return page_of([sealed("a", "invoice")], "c1", 2);

      return new Promise(() => {});
    });

    start_local_apply(make_rule());
    await vi.waitFor(() => {
      expect(get_local_apply("rule-1")?.cursor).toBe("c1");
    });

    const saved = JSON.parse(
      localStorage.getItem(`aster_rule_local_apply_v1_${ACCOUNT}`) ?? "{}",
    );

    expect(saved["rule-1"]).toMatchObject({
      status: "running",
      cursor: "c1",
      applied: 1,
    });

    stop_local_applies();
    expect(get_local_apply("rule-1")).toBeNull();

    api.get_sealed_items.mockReset();
    api.get_sealed_items.mockResolvedValue(
      page_of([sealed("b", "invoice")], null),
    );
    store.find_rule.mockResolvedValue(make_rule());

    await resume_local_applies(ACCOUNT);
    await settle();

    expect(api.get_sealed_items).toHaveBeenCalledWith("c1");
    expect(get_local_apply("rule-1")).toMatchObject({
      status: "completed",
      checked: 2,
      applied: 2,
      total: 2,
    });
  });

  it("replays an interrupted page without counting live progress twice", async () => {
    await resume_local_applies(ACCOUNT);
    const items = [
      { ...sealed("b", "x"), encrypted_envelope: "unreadable" },
      ...Array.from({ length: 10 }, (_, i) => sealed(String(i), "invoice")),
    ];

    api.get_sealed_items
      .mockResolvedValueOnce(page_of([sealed("a", "hello")], "c1", 12))
      .mockResolvedValue(page_of(items, null));
    api.apply_rule_to_items.mockImplementationOnce(() => new Promise(() => {}));
    start_local_apply(make_rule());
    await vi.waitFor(() => {
      expect(get_local_apply("rule-1")).toMatchObject({
        cursor: "c1",
        checked: 10,
        unreadable: 1,
      });
    });
    start_local_apply(make_rule({ id: "rule-2" }));
    cancel_local_apply("rule-2");
    stop_local_applies();

    store.find_rule.mockResolvedValue(make_rule());
    await resume_local_applies(ACCOUNT);
    await settle();

    expect(api.get_sealed_items).toHaveBeenLastCalledWith("c1");
    expect(get_local_apply("rule-1")).toMatchObject({
      status: "completed",
      checked: 12,
      unreadable: 1,
      matched: 10,
      applied: 10,
    });
  });

  it("does not resume a pass for a rule that was turned off", async () => {
    localStorage.setItem(
      `aster_rule_local_apply_v1_${ACCOUNT}`,
      JSON.stringify({
        "rule-1": {
          rule_id: "rule-1",
          status: "running",
          cursor: "c1",
          total: 10,
          checked: 5,
          matched: 1,
          applied: 1,
          unreadable: 0,
          updated_at: 1,
        },
      }),
    );
    store.find_rule.mockResolvedValue(make_rule({ enabled: false }));

    await resume_local_applies(ACCOUNT);

    expect(api.get_sealed_items).not.toHaveBeenCalled();
    expect(get_local_apply("rule-1")?.status).toBe("canceled");
  });

  it("stops when canceled", async () => {
    await resume_local_applies(ACCOUNT);
    api.get_sealed_items.mockImplementation(() => new Promise(() => {}));

    start_local_apply(make_rule());
    cancel_local_apply("rule-1");

    expect(get_local_apply("rule-1")?.status).toBe("canceled");
    expect(api.apply_rule_to_items).not.toHaveBeenCalled();
  });

  it("marks rules it cannot check on the device", async () => {
    await resume_local_applies(ACCOUNT);
    const state = start_local_apply(
      make_rule({
        conditions: [
          { type: "subject", operator: "matches_regex", value: "(?x) a" },
        ],
      } as Partial<Rule>),
    );

    expect(state.status).toBe("unsupported");
    expect(api.get_sealed_items).not.toHaveBeenCalled();
  });
});
