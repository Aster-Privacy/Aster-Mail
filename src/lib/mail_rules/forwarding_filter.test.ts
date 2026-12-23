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
import { describe, expect, it } from "vitest";

import {
  scope_to_payload,
  scope_was_saved,
  stored_scope,
  type ForwardingScope,
} from "@/lib/mail_rules/forwarding_filter";

type Rule = Parameters<typeof stored_scope>[0];

function rule(overrides: Record<string, unknown>): Rule {
  return { conditions: [], ...overrides } as Rule;
}

const NOT_BOSS = { field: "from", op: "does_not_contain", value: "boss" };

describe("stored_scope", () => {
  it.each(["all", "any"])("keeps a filter that matches %s", (match_mode) => {
    const filter = {
      match_mode,
      conditions: [
        NOT_BOSS,
        { field: "subject", op: "is_not", value: "Hello" },
      ],
    };
    const scope = stored_scope(rule({ filter, conditions_readable: true }));

    expect(scope.kind).toBe("filter");
    expect(scope_to_payload(scope as ForwardingScope)).toEqual({ filter });
  });

  it("keeps a case-sensitive condition", () => {
    const filter = {
      match_mode: "all",
      conditions: [{ ...NOT_BOSS, case_sensitive: true }],
    };
    const scope = stored_scope(rule({ filter }));

    expect(scope_to_payload(scope as ForwardingScope)).toEqual({ filter });
  });

  it("reads all mail only when the server says so", () => {
    expect(stored_scope(rule({ forward_all: true })).kind).toBe("all");
    expect(stored_scope(rule({ forward_all: false })).kind).toBe("unreadable");
    expect(stored_scope(rule({ filter: null })).kind).toBe("unreadable");
  });

  it("never reads unreadable conditions as all mail", () => {
    expect(
      stored_scope(rule({ conditions_readable: false, filter: null })).kind,
    ).toBe("unreadable");
    expect(
      stored_scope(rule({ conditions_readable: false, forward_all: true }))
        .kind,
    ).toBe("unreadable");
    expect(stored_scope(rule({ conditions: undefined })).kind).toBe(
      "unreadable",
    );
  });

  it.each([
    ["operator", { ...NOT_BOSS, op: "sounds_like" }],
    ["field", { ...NOT_BOSS, field: "mood" }],
    ["property", { ...NOT_BOSS, unless: "team" }],
    ["nested operator", { field: "not", condition: { ...NOT_BOSS, op: "x" } }],
  ])("treats an unknown %s as newer", (_, condition) => {
    const filter = { match_mode: "all", conditions: [condition] };

    expect(stored_scope(rule({ filter })).kind).toBe("newer");
  });

  it("treats an unknown match mode or an empty filter as newer", () => {
    expect(
      stored_scope(
        rule({ filter: { match_mode: "none", conditions: [NOT_BOSS] } }),
      ).kind,
    ).toBe("newer");
    expect(
      stored_scope(rule({ filter: { match_mode: "all", conditions: [] } }))
        .kind,
    ).toBe("newer");
  });

  it("reads conditions from a server without filters", () => {
    expect(stored_scope(rule({})).kind).toBe("all");

    const scope = stored_scope(
      rule({
        conditions: [
          { field: "from", operator: "equals", value: "a@example.com" },
          { field: "all", operator: "contains", value: "" },
        ],
      }),
    );

    expect(scope_to_payload(scope as ForwardingScope)).toEqual({
      filter: {
        match_mode: "all",
        conditions: [{ field: "from", op: "is", value: "a@example.com" }],
      },
    });
  });
});

describe("scope_was_saved", () => {
  it("needs the scope in the reply", () => {
    expect(scope_was_saved(rule({}) as never)).toBe(false);
    expect(scope_was_saved(rule({ forward_all: true }) as never)).toBe(true);
    expect(
      scope_was_saved(
        rule({
          filter: { match_mode: "all", conditions: [NOT_BOSS] },
        }) as never,
      ),
    ).toBe(true);
  });
});
