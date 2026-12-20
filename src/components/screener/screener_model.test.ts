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
import type { HeldSenderWire } from "@/services/api/screener";

import { describe, expect, it } from "vitest";

import {
  build_held_sender_view,
  decision_result_copy,
  oldest_waited_days,
  senders_in_scope,
  sort_held_senders,
  type HeldItemData,
  type ScreenerTranslate,
} from "./screener_model";

const COPY: Record<string, string> = {
  "mail.screener_everyone_at": "everyone at @{{domain}}",
  "mail.screener_result_let_in_one":
    "Let in {{who}}. {{count}} email moved to {{place}}.",
  "mail.screener_result_let_in":
    "Let in {{who}}. {{count}} emails moved to {{place}}.",
  "mail.screener_result_blocked_one":
    "Blocked {{who}}. {{count}} email moved to Trash.",
  "mail.screener_result_blocked":
    "Blocked {{who}}. {{count}} emails moved to Trash.",
  "mail.screener_result_spam_one":
    "Sent {{who}} to Spam. {{count}} email moved to Spam.",
  "mail.screener_result_spam":
    "Sent {{who}} to Spam. {{count}} emails moved to Spam.",
};

const t: ScreenerTranslate = (key, params) => {
  const count = params?.count;
  const plural =
    typeof count === "number" ? `${key}_${count === 1 ? "one" : "other"}` : key;
  const text = COPY[plural] ?? COPY[key] ?? key;

  return text.replace(/\{\{(\w+)\}\}/g, (_, name: string) =>
    String(params?.[name] ?? ""),
  );
};

function wire(overrides: Partial<HeldSenderWire> = {}): HeldSenderWire {
  return {
    id: "h1",
    address: "deals@northwind.example",
    item_ids: ["m1", "m2"],
    count: 2,
    first_held_at: "2026-12-11T09:00:00Z",
    latest_at: "2026-12-16T09:00:00Z",
    delivered_to: null,
    ...overrides,
  };
}

function item(overrides: Partial<HeldItemData> = {}): HeldItemData {
  return {
    id: "m1",
    subject: "Your trip",
    preview: "Flights to Lisbon",
    body: "Flights to Lisbon from 49 euros",
    sent_at: "2026-12-16T09:00:00Z",
    from_name: "Northwind Travel",
    from_email: "deals@northwind.example",
    ...overrides,
  };
}

const NOW = new Date("2026-12-17T10:00:00Z");

describe("build_held_sender_view", () => {
  it("hides the domain option for personal providers", () => {
    const view = build_held_sender_view(
      wire({ address: "jordan.lee@gmail.com" }),
      [],
      NOW,
    );

    expect(view.can_scope_domain).toBe(false);
    expect(build_held_sender_view(wire(), [], NOW).can_scope_domain).toBe(true);
  });

  it("handles an address without a domain", () => {
    const view = build_held_sender_view(wire({ address: "broken" }), [], NOW);

    expect(view.domain).toBe("");
    expect(view.can_scope_domain).toBe(false);
    expect(view.name).toBe("broken");
  });

  it("counts waited days from first_held_at", () => {
    expect(build_held_sender_view(wire(), [], NOW).waited_days).toBe(6);
  });

  it("treats a future or unreadable hold time as today", () => {
    expect(
      build_held_sender_view(
        wire({ first_held_at: "2026-12-18T00:00:00Z" }),
        [],
        NOW,
      ).waited_days,
    ).toBe(0);
    expect(
      build_held_sender_view(wire({ first_held_at: "nope" }), [], NOW)
        .waited_days,
    ).toBe(0);
  });

  it("uses the newest sender name and orders previews newest first", () => {
    const view = build_held_sender_view(
      wire(),
      [
        item({ id: "m1", sent_at: "2026-12-12T09:00:00Z", from_name: "Old" }),
        item({ id: "m2", sent_at: "2026-12-16T09:00:00Z" }),
      ],
      NOW,
    );

    expect(view.name).toBe("Northwind Travel");
    expect(view.latest?.id).toBe("m2");
    expect(view.previews.map((p) => p.id)).toEqual(["m2", "m1"]);
  });

  it("falls back to the address when no name was sent", () => {
    const view = build_held_sender_view(
      wire(),
      [item({ from_name: "  " })],
      NOW,
    );

    expect(view.name).toBe("deals@northwind.example");
  });

  it("keeps the server count when fewer items could be read", () => {
    const view = build_held_sender_view(wire({ count: 4 }), [item()], NOW);

    expect(view.count).toBe(4);
  });

  it("keeps previews and trust results with their own sender", () => {
    const view = build_held_sender_view(
      wire(),
      [item({ from_email: "wrong@example.org", sender_verified: true })],
      NOW,
    );

    expect(view.previews).toEqual([]);
    expect(view.name).toBe(view.address);
    expect(view.trust_input.sender_verified).toBeNull();
  });

  it("passes authentication results to the trust check", () => {
    const view = build_held_sender_view(
      wire(),
      [item({ dkim_result: "pass", sender_verified: true })],
      NOW,
    );

    expect(view.trust_input.email).toBe("deals@northwind.example");
    expect(view.trust_input.dkim_result).toBe("pass");
    expect(view.trust_input.sender_verified).toBe(true);
  });
});

describe("queue helpers", () => {
  it("sorts oldest first", () => {
    const views = sort_held_senders([
      build_held_sender_view(
        wire({ id: "new", first_held_at: "2026-12-16T09:00:00Z" }),
        [],
        NOW,
      ),
      build_held_sender_view(wire({ id: "old" }), [], NOW),
    ]);

    expect(views.map((v) => v.id)).toEqual(["old", "new"]);
  });

  it("finds the oldest wait", () => {
    expect(
      oldest_waited_days([
        build_held_sender_view(wire(), [], NOW),
        build_held_sender_view(
          wire({ id: "h2", first_held_at: "2026-12-16T09:00:00Z" }),
          [],
          NOW,
        ),
      ]),
    ).toBe(6);
    expect(oldest_waited_days([])).toBe(0);
  });

  it("finds every sender a domain decision covers", () => {
    const views = [
      build_held_sender_view(wire(), [], NOW),
      build_held_sender_view(
        wire({ id: "h2", address: "news@mail.northwind.example" }),
        [],
        NOW,
      ),
      build_held_sender_view(
        wire({ id: "h3", address: "a@other.example" }),
        [],
        NOW,
      ),
    ];

    expect(senders_in_scope(views, views[0], "domain")).toEqual(["h1", "h2"]);
    expect(senders_in_scope(views, views[0], "address")).toEqual(["h1"]);
  });
});

describe("decision_result_copy", () => {
  const base = {
    scope: "address" as const,
    name: "Northwind Travel",
    domain: "northwind.example",
    place: "Inbox",
  };

  it("writes the block copy", () => {
    expect(
      decision_result_copy(t, {
        ...base,
        kind: "block",
        mode: "block",
        count: 4,
      }),
    ).toBe("Blocked Northwind Travel. 4 emails moved to Trash.");
  });

  it("writes the spam copy", () => {
    expect(
      decision_result_copy(t, {
        ...base,
        kind: "block",
        mode: "spam",
        count: 4,
      }),
    ).toBe("Sent Northwind Travel to Spam. 4 emails moved to Spam.");
  });

  it("names the domain for a domain decision", () => {
    expect(
      decision_result_copy(t, {
        ...base,
        kind: "let_in",
        mode: "block",
        scope: "domain",
        count: 4,
      }),
    ).toBe("Let in everyone at @northwind.example. 4 emails moved to Inbox.");
  });

  it("uses the singular for one email", () => {
    expect(
      decision_result_copy(t, {
        ...base,
        kind: "let_in",
        mode: "block",
        count: 1,
      }),
    ).toBe("Let in Northwind Travel. 1 email moved to Inbox.");
  });
});
