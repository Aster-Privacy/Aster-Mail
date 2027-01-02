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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  held: [] as string[],
  failed_reads: 0,
  switches_during_read: 0,
  account_id: "acct-1",
  domains: [] as string[] | null,
  domain_reads: 0,
  list_reads: 0,
  failed_domain_reads: 0,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => {
    const account_id = h.account_id;

    h.account_id = "acct-1";

    return account_id;
  },
  accounts_storage_unreadable: () => false,
}));

vi.mock("./memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_vault_from_memory: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(3),
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  wait_for_account_key_load: async () => {},
}));

vi.mock("./encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: async (key: string) => h.store.get(key) ?? null,
  encrypted_set: async (key: string, value: unknown) => {
    h.store.set(key, value);
  },
  encrypted_delete: async (key: string) => {
    h.store.delete(key);
  },
}));

vi.mock("./own_address_lookup", () => ({
  held_own_address_forms: async () => {
    h.list_reads += 1;
    if (h.failed_reads > 0) {
      h.failed_reads -= 1;
      throw new Error("own address list unavailable");
    }
    if (h.switches_during_read > 0) {
      h.switches_during_read -= 1;
      h.account_id = "acct-2";
    }

    return new Set(h.held);
  },
}));

vi.mock("@/services/api/keys", () => ({
  is_internal_email: (email: string) => email.endsWith("@astermail.org"),
  get_recipient_public_key: async () => ({
    data: { username: "dana", public_key: "", internal: false },
  }),
}));

vi.mock("@/services/api/domains", () => ({
  list_domains: async () => {
    h.domain_reads += 1;
    if (h.failed_domain_reads > 0) {
      h.failed_domain_reads -= 1;

      return { error: "unavailable" };
    }

    return h.domains
      ? { data: { domains: h.domains.map((domain_name) => ({ domain_name })) } }
      : { error: "unavailable" };
  },
}));

import { reset_contact_entry_state } from "./contact_entries";
import {
  accept_external_route,
  is_external_route_blocked,
} from "./hosted_contact_route";
import { forget_held_own_list, held_own_forms } from "./own_address_held";
import { reset_remembered_own_addresses } from "./own_address_memory";
import {
  OWN_ADDRESSES_PREFIX,
  reset_storage_name_state,
  scoped_storage_name,
} from "./storage_key_names";

import {
  classify_recipients,
  clear_recipient_classification_cache,
  get_cached_recipient_classification,
  held_recipients,
} from "@/services/recipient_classification";
import { RecipientClassificationUnavailableError } from "@/services/send_queue_types";

const MINE = "me@own-domain.example";
const OUTSIDE = "dana@customer.example";

async function spoil_saved_list(): Promise<void> {
  h.store.set(
    await scoped_storage_name(OWN_ADDRESSES_PREFIX, "acct-1", "confirmed"),
    null,
  );
}

beforeEach(() => {
  h.store.clear();
  h.held = [];
  h.failed_reads = 0;
  h.switches_during_read = 0;
  h.account_id = "acct-1";
  h.domains = ["own-domain.example"];
  h.domain_reads = 0;
  h.failed_domain_reads = 0;
  h.list_reads = 0;
  forget_held_own_list();
  clear_recipient_classification_cache();
  reset_storage_name_state();
  reset_contact_entry_state();
  reset_remembered_own_addresses();
});

describe("a list of own addresses that can't be read", () => {
  it("asks before mail to an own address goes outside", async () => {
    h.failed_reads = Infinity;

    expect(await is_external_route_blocked(MINE)).toBe(true);
  });

  it("asks when the saved record can't be opened", async () => {
    await spoil_saved_list();

    expect(await is_external_route_blocked(MINE)).toBe(true);
  });

  it("asks for another spelling of the own domain", async () => {
    h.failed_reads = Infinity;

    expect(await is_external_route_blocked("Me+list@Own-Domain.example")).toBe(
      true,
    );
  });

  it("stops without a question when no domain list ever loaded", async () => {
    h.failed_reads = Infinity;
    h.domains = null;

    await expect(is_external_route_blocked(MINE)).rejects.toThrow();
    await expect(
      classify_recipients([OUTSIDE], { require_resolved: true }),
    ).rejects.toBeInstanceOf(RecipientClassificationUnavailableError);
    expect(held_recipients([OUTSIDE])).toEqual([]);
    expect(get_cached_recipient_classification(OUTSIDE)).toBeUndefined();
  });

  it("uses the last domain list when a later read fails", async () => {
    h.failed_reads = Infinity;
    expect(await is_external_route_blocked(OUTSIDE)).toBe(false);
    h.domains = null;

    expect(await is_external_route_blocked(OUTSIDE)).toBe(false);
    expect(await is_external_route_blocked(MINE)).toBe(true);
  });

  it("drops the last domain list when it is cleared", async () => {
    h.failed_reads = Infinity;
    expect(await is_external_route_blocked(OUTSIDE)).toBe(false);
    h.domains = null;
    forget_held_own_list();

    await expect(is_external_route_blocked(OUTSIDE)).rejects.toThrow();
  });

  it("waits for the list once and then pauses the retries", async () => {
    h.failed_reads = Infinity;
    await is_external_route_blocked(OUTSIDE);
    expect(h.list_reads).toBe(3);

    await is_external_route_blocked(OUTSIDE);
    expect(h.list_reads).toBe(4);

    const later = Date.now() + 16_000;
    const clock = vi.spyOn(Date, "now").mockImplementation(() => later);

    await is_external_route_blocked(OUTSIDE);
    clock.mockRestore();
    expect(h.list_reads).toBe(7);
  });

  it("uses the list as soon as it loads during the pause", async () => {
    h.failed_reads = Infinity;
    expect(await is_external_route_blocked(OUTSIDE)).toBe(false);
    h.failed_reads = 0;
    h.held = [MINE];
    h.domains = [];

    expect(await is_external_route_blocked(MINE)).toBe(true);
  });

  it("sends to an outside contact after one failed domain read", async () => {
    h.failed_reads = Infinity;
    h.failed_domain_reads = 1;

    expect(await is_external_route_blocked(OUTSIDE)).toBe(false);
    expect(h.domain_reads).toBe(2);
  });

  it("uses the addresses it could read to recognize an own domain", async () => {
    await spoil_saved_list();
    h.held = ["sales@own-domain.example"];
    h.domains = [];

    expect(await is_external_route_blocked(MINE)).toBe(true);
    expect(await held_own_forms()).toEqual(new Set(h.held));
  });

  it("sends to an ordinary outside contact without asking", async () => {
    h.failed_reads = Infinity;

    expect(await is_external_route_blocked(OUTSIDE)).toBe(false);
  });

  it("stops asking once the outside route was accepted", async () => {
    h.failed_reads = Infinity;
    await accept_external_route(MINE);

    expect(await is_external_route_blocked(MINE)).toBe(false);
  });
});

describe("a list of own addresses that loads late", () => {
  it("recognizes the own address after a short failure", async () => {
    h.failed_reads = 1;
    h.held = [MINE];
    h.domains = [];

    expect(await is_external_route_blocked(MINE)).toBe(true);
    expect(h.domain_reads).toBe(0);
  });

  it("sends normally when the late list doesn't hold the address", async () => {
    h.failed_reads = 1;
    h.domains = null;

    expect(await is_external_route_blocked(OUTSIDE)).toBe(false);
    expect(h.domain_reads).toBe(0);
  });

  it("reads again when the account changes during the read", async () => {
    h.switches_during_read = 1;
    h.held = [MINE];
    h.domains = [];

    expect(await is_external_route_blocked(MINE)).toBe(true);
  });
});

describe("a list of own addresses that is readable and empty", () => {
  it("sends normally without asking or reading domains", async () => {
    expect(await is_external_route_blocked(OUTSIDE)).toBe(false);
    expect(await is_external_route_blocked(MINE)).toBe(false);
    expect(h.domain_reads).toBe(0);
  });
});
