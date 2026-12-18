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
import type { DecryptedEnvelope } from "@/types/email";

import { describe, expect, it, vi } from "vitest";

import {
  collapse_threads,
  compare_sort_records,
  same_sort_text,
  sort_text_for,
  texts_in_sort_order,
  type SortRecord,
} from "./sort_keys";

function envelope(
  from: { name: string; email: string },
  subject = "",
): DecryptedEnvelope {
  return {
    subject,
    body_text: "",
    from,
    to: [],
    cc: [],
    bcc: [],
  } as unknown as DecryptedEnvelope;
}

function record(overrides: Partial<SortRecord>): SortRecord {
  return {
    id: "id",
    thread_token: null,
    chunk: "hot",
    text: "",
    time: 0,
    size: 0,
    pinned: false,
    unread: false,
    ...overrides,
  };
}

function order_ids(
  records: SortRecord[],
  field: "sender" | "subject" | "size" | "date",
  order: "newest_first" | "oldest_first",
  locale = "en",
): string[] {
  return [...records]
    .sort((a, b) => compare_sort_records(a, b, field, order, locale))
    .map((r) => r.id);
}

describe("sort_text_for", () => {
  it("sender uses the display name, then the address", () => {
    expect(
      sort_text_for("sender", envelope({ name: " Zoe ", email: "a@x" })),
    ).toBe("Zoe");
    expect(sort_text_for("sender", envelope({ name: "", email: "b@x" }))).toBe(
      "b@x",
    );
  });

  it("subject ignores reply and forward prefixes", () => {
    const a = sort_text_for(
      "subject",
      envelope({ name: "", email: "" }, "Re: Fwd: Invoice"),
    );
    const b = sort_text_for(
      "subject",
      envelope({ name: "", email: "" }, "RE: invoice"),
    );

    expect(a).toBe(b);
  });

  it("is empty without an envelope or for date and size", () => {
    expect(sort_text_for("sender", null)).toBe("");
    expect(sort_text_for("size", envelope({ name: "A", email: "a@x" }))).toBe(
      "",
    );
  });
});

describe("compare_sort_records", () => {
  it("A to Z puts accented names in locale order", () => {
    const records = [
      record({ id: "z", text: "Zé" }),
      record({ id: "os", text: "Óscar" }),
      record({ id: "ol", text: "Oliveira" }),
    ];

    expect(order_ids(records, "sender", "newest_first", "pt")).toEqual([
      "ol",
      "os",
      "z",
    ]);
  });

  it("Z to A reverses the field but keeps empty subjects last", () => {
    const records = [
      record({ id: "empty", text: "" }),
      record({ id: "a", text: "alpha" }),
      record({ id: "b", text: "beta" }),
    ];

    expect(order_ids(records, "subject", "oldest_first")).toEqual([
      "b",
      "a",
      "empty",
    ]);
    expect(order_ids(records, "subject", "newest_first")).toEqual([
      "a",
      "b",
      "empty",
    ]);
  });

  it("size sorts largest first for newest_first and missing size counts as 0", () => {
    const records = [
      record({ id: "small", size: 10 }),
      record({ id: "none", size: 0 }),
      record({ id: "big", size: 900 }),
    ];

    expect(order_ids(records, "size", "newest_first")).toEqual([
      "big",
      "small",
      "none",
    ]);
    expect(order_ids(records, "size", "oldest_first")).toEqual([
      "none",
      "small",
      "big",
    ]);
  });

  it("pinned stays first in every field and direction", () => {
    const records = [
      record({ id: "a", text: "a", size: 900 }),
      record({ id: "pin", text: "z", size: 1, pinned: true }),
    ];

    for (const field of ["sender", "subject", "size"] as const) {
      for (const order of ["newest_first", "oldest_first"] as const) {
        expect(order_ids(records, field, order)[0]).toBe("pin");
      }
    }
  });

  it("ties break by newest date, then id", () => {
    const records = [
      record({ id: "old", text: "same", time: 1 }),
      record({ id: "new", text: "same", time: 5 }),
      record({ id: "b", text: "same", time: 3 }),
      record({ id: "a", text: "same", time: 3 }),
    ];

    expect(order_ids(records, "sender", "newest_first")).toEqual([
      "new",
      "a",
      "b",
      "old",
    ]);
    expect(order_ids(records, "sender", "oldest_first")).toEqual([
      "new",
      "a",
      "b",
      "old",
    ]);
  });
});

describe("collapse_threads", () => {
  it("collapse_threads keeps the newest message and sums sizes", () => {
    const groups = collapse_threads([
      record({ id: "m1", thread_token: "t1", time: 1, size: 10, unread: true }),
      record({ id: "m2", thread_token: "t1", time: 2, size: 5 }),
      record({ id: "solo", thread_token: null, time: 3, size: 7 }),
    ]);

    const thread = groups.find((g) => g.record.thread_token === "t1");

    expect(groups).toHaveLength(2);
    expect(thread?.record.id).toBe("m2");
    expect(thread?.count).toBe(2);
    expect(thread?.size).toBe(15);
    expect(thread?.unread).toBe(1);
  });

  it("keeps messages without a thread token apart", () => {
    const groups = collapse_threads([
      record({ id: "a", thread_token: null }),
      record({ id: "b", thread_token: null }),
    ]);

    expect(groups).toHaveLength(2);
  });
});

describe("text comparison cost", () => {
  it("compares names with a reused collator, not per-call localeCompare", () => {
    const spy = vi.spyOn(String.prototype, "localeCompare");
    const a = {
      id: "a",
      thread_token: null,
      chunk: "hot" as const,
      text: "Ana",
      time: 1,
      size: 0,
      pinned: false,
      unread: false,
    };
    const b = { ...a, id: "b", text: "Bea" };

    expect(
      compare_sort_records(a, b, "sender", "newest_first", "en"),
    ).toBeLessThan(0);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});

describe("same_sort_text", () => {
  it("treats case and accents as the same sender", () => {
    expect(same_sort_text("João Silva", "joao silva", "pt")).toBe(true);
    expect(same_sort_text("JOAO SILVA", "João Silva", "pt")).toBe(true);
  });

  it("keeps different senders apart", () => {
    expect(same_sort_text("João Silva", "Joana Silva", "pt")).toBe(false);
    expect(same_sort_text("", "Ana", "en")).toBe(false);
  });

  it("matches two empty senders", () => {
    expect(same_sort_text("", "", "en")).toBe(true);
  });
});

describe("texts_in_sort_order", () => {
  it("accepts A to Z newest first and Z to A oldest first", () => {
    expect(texts_in_sort_order(["Ana", "ana", "Bruno"], "newest_first", "en")).toBe(true);
    expect(texts_in_sort_order(["Bruno", "Ana"], "oldest_first", "en")).toBe(true);
  });

  it("rejects a list in some other order", () => {
    expect(texts_in_sort_order(["Bruno", "Ana"], "newest_first", "en")).toBe(false);
    expect(texts_in_sort_order(["Ana", "Bruno"], "oldest_first", "en")).toBe(false);
  });

  it("wants mail without a sender at the end either way", () => {
    expect(texts_in_sort_order(["Ana", "", ""], "newest_first", "en")).toBe(true);
    expect(texts_in_sort_order(["", "Ana"], "oldest_first", "en")).toBe(false);
  });
});

