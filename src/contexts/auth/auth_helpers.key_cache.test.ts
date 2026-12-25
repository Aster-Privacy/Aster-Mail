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
import { describe, it, expect, vi, beforeEach } from "vitest";

const hoisted = vi.hoisted(() => ({
  key_cache_clears: 0,
  lookup_miss_clears: 0,
}));

vi.mock("@/services/api/keys", () => ({
  clear_external_key_cache: () => {
    hoisted.key_cache_clears++;
  },
}));

vi.mock("@/services/crypto/ratchet_prekey_bundle", () => ({
  clear_ratchet_lookup_misses: () => {
    hoisted.lookup_miss_clears++;
  },
}));

vi.mock("@/hooks/use_search", () => ({
  clear_search_index: async () => undefined,
}));

vi.mock("@/hooks/use_email_list", () => ({
  clear_mail_cache: async () => undefined,
}));

vi.mock("@/services/crypto/ratchet_state_store", () => ({
  clear_all_ratchet_states: async () => undefined,
}));

import { clear_account_scoped_caches } from "./auth_helpers";

import {
  find_draft_replacement,
  note_draft_replaced,
} from "@/services/draft_replacements";

describe("clear_account_scoped_caches and recipient key lookups", () => {
  beforeEach(() => {
    hoisted.key_cache_clears = 0;
    hoisted.lookup_miss_clears = 0;
  });

  it("drops cached recipient keys when the account changes", async () => {
    await clear_account_scoped_caches();

    expect(hoisted.key_cache_clears).toBe(1);
  });

  it("forgets missed recipient key lookups when the account changes", async () => {
    await clear_account_scoped_caches();

    expect(hoisted.lookup_miss_clears).toBe(1);
  });
});

describe("clear_account_scoped_caches and replaced drafts", () => {
  it("forgets replaced drafts when the account changes", async () => {
    note_draft_replaced("draft_1", "draft_2");

    await clear_account_scoped_caches();

    expect(find_draft_replacement("draft_1")).toBeUndefined();
  });
});

describe("clear_account_scoped_caches and a domain purchase in progress", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("drops the unfinished purchase and keeps a payment return", async () => {
    const dropped = [
      "alias_domains_purchase_cart",
      "alias_domains_purchase_checkout",
      "alias_domains_purchase_query",
    ];
    const kept = ["aster_pending_domain_order", "alias_domains_purchase_open"];

    for (const key of [...dropped, ...kept]) sessionStorage.setItem(key, "x");

    await clear_account_scoped_caches();

    for (const key of dropped) expect(sessionStorage.getItem(key)).toBeNull();
    for (const key of kept) expect(sessionStorage.getItem(key)).toBe("x");
  });
});
