//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { describe, it, expect } from "vitest";

import {
  resolve_from_sender,
  from_tier_draft,
  from_tier_thread,
  from_tier_external,
  from_tier_selected_alias,
  from_tier_pinned,
  from_tier_display,
  from_tier_fallback,
} from "./resolve_from_sender";

const options = [
  { id: "primary", email: "me@astermail.org", type: "primary" },
  { id: "alias-1", email: "shopping@astermail.org", type: "alias" },
  { id: "alias-2", email: "work@astermail.org", type: "alias" },
  { id: "ext-1", email: "old@example.com", type: "external" },
  {
    id: "alias-off",
    email: "retired@astermail.org",
    type: "alias",
    is_enabled: false,
  },
];

describe("resolve_from_sender", () => {
  it("returns null when there is nothing to pick", () => {
    expect(resolve_from_sender({ options: [] })).toBeNull();
  });

  it("falls back to the first enabled option", () => {
    const resolved = resolve_from_sender({ options });

    expect(resolved?.option.id).toBe("primary");
    expect(resolved?.tier).toBe(from_tier_fallback);
  });

  it("uses the pinned sender over the fallback", () => {
    const resolved = resolve_from_sender({
      options,
      preferred_sender_id: "alias-2",
    });

    expect(resolved?.option.id).toBe("alias-2");
    expect(resolved?.tier).toBe(from_tier_pinned);
  });

  it("starts from the display address when no default sender is set", () => {
    const resolved = resolve_from_sender({
      options,
      display_sender_id: "alias-2",
    });

    expect(resolved?.option.id).toBe("alias-2");
    expect(resolved?.tier).toBe(from_tier_display);
  });

  it("keeps the default sender above the display address", () => {
    const resolved = resolve_from_sender({
      options,
      preferred_sender_id: "alias-1",
      display_sender_id: "alias-2",
    });

    expect(resolved?.option.id).toBe("alias-1");
    expect(resolved?.tier).toBe(from_tier_pinned);
  });

  it("keeps the received-on address above the display address", () => {
    const resolved = resolve_from_sender({
      options,
      thread_addresses: ["me@astermail.org"],
      display_sender_id: "alias-2",
    });

    expect(resolved?.option.id).toBe("primary");
    expect(resolved?.tier).toBe(from_tier_thread);
  });

  it("ignores a disabled display address", () => {
    const resolved = resolve_from_sender({
      options,
      display_sender_id: "alias-off",
    });

    expect(resolved?.tier).toBe(from_tier_fallback);
  });

  it("skips a display address that is blocked from sending", () => {
    const resolved = resolve_from_sender({
      options: [
        ...options,
        {
          id: "alias-blocked",
          email: "quiet@astermail.org",
          type: "alias",
          sending_disabled: true,
        },
      ],
      display_sender_id: "alias-blocked",
    });

    expect(resolved?.option.id).toBe("primary");
    expect(resolved?.tier).toBe(from_tier_fallback);
  });

  it("matches a pinned id carrying the domain prefix", () => {
    const resolved = resolve_from_sender({
      options: [{ id: "domain-abc", email: "hi@my.example" }],
      preferred_sender_id: "abc",
    });

    expect(resolved?.option.id).toBe("domain-abc");
    expect(resolved?.tier).toBe(from_tier_pinned);
  });

  it("prefers the address the thread was received on over the pinned sender", () => {
    const resolved = resolve_from_sender({
      options,
      thread_addresses: ["shopping@astermail.org"],
      preferred_sender_id: "alias-2",
    });

    expect(resolved?.option.id).toBe("alias-1");
    expect(resolved?.tier).toBe(from_tier_thread);
  });

  it("finds the received-on address in cc when it is not in to", () => {
    const resolved = resolve_from_sender({
      options,
      thread_addresses: [
        undefined,
        "someone@example.com",
        "work@astermail.org",
      ],
      preferred_sender_id: "alias-1",
    });

    expect(resolved?.option.id).toBe("alias-2");
    expect(resolved?.tier).toBe(from_tier_thread);
  });

  it("ignores dots and case when matching the received-on address", () => {
    const resolved = resolve_from_sender({
      options,
      thread_addresses: ["  Shop.Ping@AsterMail.org "],
    });

    expect(resolved?.option.id).toBe("alias-1");
    expect(resolved?.tier).toBe(from_tier_thread);
  });

  it("never picks a disabled alias", () => {
    const resolved = resolve_from_sender({
      options,
      thread_addresses: ["retired@astermail.org"],
      preferred_sender_id: "alias-off",
    });

    expect(resolved?.option.id).toBe("primary");
    expect(resolved?.tier).toBe(from_tier_fallback);
  });

  it("keeps the draft sender above every other tier", () => {
    const resolved = resolve_from_sender({
      options,
      draft_from: "work@astermail.org",
      thread_addresses: ["shopping@astermail.org"],
      preferred_sender_id: "primary",
    });

    expect(resolved?.option.id).toBe("alias-2");
    expect(resolved?.tier).toBe(from_tier_draft);
  });

  it("uses an external sender for an external thread when nothing matched", () => {
    const resolved = resolve_from_sender({
      options,
      prefer_external: true,
      preferred_sender_id: "alias-1",
    });

    expect(resolved?.option.id).toBe("ext-1");
    expect(resolved?.tier).toBe(from_tier_external);
  });

  it("still prefers the received-on address on an external thread", () => {
    const resolved = resolve_from_sender({
      options,
      thread_addresses: ["work@astermail.org"],
      prefer_external: true,
    });

    expect(resolved?.option.id).toBe("alias-2");
    expect(resolved?.tier).toBe(from_tier_thread);
  });

  it("ignores blank and missing thread addresses", () => {
    const resolved = resolve_from_sender({
      options,
      thread_addresses: [null, undefined, "", "   "],
      preferred_sender_id: "alias-1",
    });

    expect(resolved?.option.id).toBe("alias-1");
    expect(resolved?.tier).toBe(from_tier_pinned);
  });

  describe("catch-all identities", () => {
    const with_catch_all = [
      ...options,
      {
        id: "catch-all-d1-deals@my.example",
        email: "deals@my.example",
        type: "domain",
        is_catch_all: true,
      },
    ];

    it("keep a saved address on the thread ahead of them", () => {
      const resolved = resolve_from_sender({
        options: with_catch_all,
        thread_addresses: ["deals@my.example", "work@astermail.org"],
      });

      expect(resolved?.option.id).toBe("alias-2");
      expect(resolved?.tier).toBe(from_tier_thread);
    });

    it("replace the pinned and fallback senders when nothing saved matched", () => {
      const resolved = resolve_from_sender({
        options: with_catch_all,
        thread_addresses: [undefined, "list@lists.example", "deals@my.example"],
        prefer_external: true,
        preferred_sender_id: "alias-1",
      });

      expect(resolved?.option.id).toBe("catch-all-d1-deals@my.example");
      expect(resolved?.tier).toBe(from_tier_thread);
    });
  });

  describe("selected alias", () => {
    const with_more = [
      ...options,
      { id: "domain-d1", email: "hi@my.example", type: "domain" },
      { id: "ghost-g1", email: "quiet.fox@astermail.org", type: "ghost" },
      {
        id: "catch-all-d1-deals@my.example",
        email: "deals@my.example",
        type: "domain",
        is_catch_all: true,
      },
    ];

    it("ranks above the pinned sender", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        selected_alias: "shopping@astermail.org",
        preferred_sender_id: "alias-2",
      });

      expect(resolved?.option.id).toBe("alias-1");
      expect(resolved?.tier).toBe(from_tier_selected_alias);
    });

    it("ranks above the fallback", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        selected_alias: "work@astermail.org",
      });

      expect(resolved?.option.id).toBe("alias-2");
      expect(resolved?.tier).toBe(from_tier_selected_alias);
    });

    it("matches a custom-domain address", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        selected_alias: "hi@my.example",
        preferred_sender_id: "alias-1",
      });

      expect(resolved?.option.id).toBe("domain-d1");
      expect(resolved?.tier).toBe(from_tier_selected_alias);
    });

    it("matches the primary address", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        selected_alias: "me@astermail.org",
        preferred_sender_id: "alias-1",
      });

      expect(resolved?.option.id).toBe("primary");
      expect(resolved?.tier).toBe(from_tier_selected_alias);
    });

    it("ignores dots, case, and spaces", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        selected_alias: "  Shop.Ping@AsterMail.org ",
      });

      expect(resolved?.option.id).toBe("alias-1");
      expect(resolved?.tier).toBe(from_tier_selected_alias);
    });

    it("stays below the draft sender", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        draft_from: "work@astermail.org",
        selected_alias: "shopping@astermail.org",
      });

      expect(resolved?.option.id).toBe("alias-2");
      expect(resolved?.tier).toBe(from_tier_draft);
    });

    it("stays below the address the thread was received on", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        thread_addresses: ["work@astermail.org"],
        selected_alias: "shopping@astermail.org",
      });

      expect(resolved?.option.id).toBe("alias-2");
      expect(resolved?.tier).toBe(from_tier_thread);
    });

    it("stays below a catch-all match on the thread", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        thread_addresses: ["deals@my.example"],
        selected_alias: "shopping@astermail.org",
      });

      expect(resolved?.option.id).toBe("catch-all-d1-deals@my.example");
      expect(resolved?.tier).toBe(from_tier_thread);
    });

    it("stays below the external sender of an external thread", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        prefer_external: true,
        selected_alias: "shopping@astermail.org",
      });

      expect(resolved?.option.id).toBe("ext-1");
      expect(resolved?.tier).toBe(from_tier_external);
    });

    it("never picks a disabled alias", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        selected_alias: "retired@astermail.org",
        preferred_sender_id: "alias-2",
      });

      expect(resolved?.option.id).toBe("alias-2");
      expect(resolved?.tier).toBe(from_tier_pinned);
    });

    it("never picks an external account", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        selected_alias: "old@example.com",
      });

      expect(resolved?.option.id).toBe("primary");
      expect(resolved?.tier).toBe(from_tier_fallback);
    });

    it("never picks a ghost alias", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        selected_alias: "quiet.fox@astermail.org",
      });

      expect(resolved?.option.id).toBe("primary");
      expect(resolved?.tier).toBe(from_tier_fallback);
    });

    it("never picks a catch-all identity", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        selected_alias: "deals@my.example",
        preferred_sender_id: "alias-1",
      });

      expect(resolved?.option.id).toBe("alias-1");
      expect(resolved?.tier).toBe(from_tier_pinned);
    });

    it("falls back when the address is not one of this account's senders", () => {
      const resolved = resolve_from_sender({
        options: with_more,
        selected_alias: "someone-else@astermail.org",
        preferred_sender_id: "alias-2",
      });

      expect(resolved?.option.id).toBe("alias-2");
      expect(resolved?.tier).toBe(from_tier_pinned);
    });

    it("does nothing when no alias is selected", () => {
      for (const selected_alias of [null, undefined, "", "   "]) {
        const resolved = resolve_from_sender({
          options: with_more,
          selected_alias,
          preferred_sender_id: "alias-2",
        });

        expect(resolved?.option.id).toBe("alias-2");
        expect(resolved?.tier).toBe(from_tier_pinned);
      }
    });
  });
});
