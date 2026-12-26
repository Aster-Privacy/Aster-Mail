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
  saved: new Map<
    string,
    { fingerprint: string; late?: boolean } | "unreadable"
  >(),
  own: new Set<string>(),
  learnable: new Set<string>(),
  aliases: [] as Array<{ full_address: string; decryption_failed?: boolean }>,
  alias_total: null as number | null,
  alias_error: false,
  domains: [] as Array<Record<string, unknown>>,
  domain_error: false,
  domain_addresses: [] as Array<{ local_part: string }>,
  domain_addresses_error: false,
  without_key: new Set<string>(),
  key_error: false,
}));

vi.mock("./crypto/ratchet_identity_pin", () => ({
  identity_pin_presence: vi.fn(async () => "present"),
  lookup_owner_key_pin: vi.fn(
    async (address: string) => h.saved.get(address) ?? null,
  ),
}));

vi.mock("@/services/api/aliases", () => ({
  list_all_aliases: vi.fn(async () =>
    h.alias_error
      ? { aliases: [], max_aliases: 0, total: 0, error: undefined }
      : {
          aliases: h.aliases,
          max_aliases: 10,
          total: h.alias_total ?? h.aliases.length,
        },
  ),
  decrypt_aliases: vi.fn(async (aliases: unknown[]) => aliases),
}));

vi.mock("@/services/api/domains", () => ({
  list_domains: vi.fn(async () =>
    h.domain_error
      ? { error: "unavailable" }
      : { data: { domains: h.domains, total: h.domains.length } },
  ),
  list_domain_addresses: vi.fn(async () =>
    h.domain_addresses_error
      ? { error: "unavailable" }
      : {
          data: {
            addresses: h.domain_addresses,
            total: h.domain_addresses.length,
          },
        },
  ),
  decrypt_domain_addresses: vi.fn(async (addresses: unknown[]) => addresses),
}));

vi.mock("@/services/api/keys", () => ({
  get_recipient_public_key: vi.fn(async (_username: string, email: string) =>
    h.key_error
      ? { error: "unavailable" }
      : { data: { public_key: h.without_key.has(email) ? "" : "key" } },
  ),
}));

vi.mock("./recipient_classification", () => ({
  is_internal_recipient: (address: string) =>
    address.trim().toLowerCase().endsWith("astermail.org"),
}));

vi.mock("./send_private_bcc", () => ({
  own_address_forms: vi.fn(async () => new Set(h.own)),
  learn_own_addresses: vi.fn(async (addresses: string[]) => {
    const learned = addresses.filter((address) => h.learnable.has(address));

    learned.forEach((address) => h.own.add(address));

    return learned.length;
  }),
}));

import { lookup_owner_key_pin } from "./crypto/ratchet_identity_pin";
import {
  clear_own_address_lists,
  forget_own_address_lists,
} from "./own_address_lists";
import { learn_own_addresses } from "./send_private_bcc";
import {
  find_late_recipients,
  find_unconfirmed_recipients,
} from "./unconfirmed_recipient_keys";

import { list_all_aliases } from "@/services/api/aliases";
import { list_domains } from "@/services/api/domains";
import { get_recipient_public_key } from "@/services/api/keys";

const CONTACT = "contact@astermail.org";
const OWN = "me@astermail.org";
const ALIAS = "alias@astermail.org";
const VIEWER = "compose-one";
const LATE = { fingerprint: "late-one", late: true };
const FOUND = [{ email: CONTACT, fingerprint: "late-one" }];

describe("find_late_recipients", () => {
  beforeEach(() => {
    h.saved = new Map();
    h.own = new Set([OWN]);
    h.learnable = new Set();
    h.aliases = [];
    h.alias_total = null;
    h.alias_error = false;
    h.domains = [];
    h.domain_error = false;
    h.domain_addresses = [];
    h.domain_addresses_error = false;
    h.without_key = new Set();
    h.key_error = false;
    clear_own_address_lists();
    vi.clearAllMocks();
  });

  it("finds a contact whose key was saved late", async () => {
    h.saved.set(CONTACT, LATE);

    expect(
      await find_late_recipients([" Contact@astermail.org"], VIEWER),
    ).toEqual(FOUND);
  });

  it("finds nothing for a contact whose key was saved on time", async () => {
    h.saved.set(CONTACT, { fingerprint: "on-time" });

    expect(await find_late_recipients([CONTACT], VIEWER)).toEqual([]);
    expect(list_all_aliases).not.toHaveBeenCalled();
    expect(list_domains).not.toHaveBeenCalled();
    expect(get_recipient_public_key).not.toHaveBeenCalled();
  });

  it("finds nothing when no key is saved or the record can't be read", async () => {
    h.saved.set("other@astermail.org", "unreadable");

    expect(
      await find_late_recipients([CONTACT, "other@astermail.org"], VIEWER),
    ).toEqual([]);
    expect(await find_unconfirmed_recipients([CONTACT], OWN)).toEqual([
      CONTACT,
    ]);
    expect(learn_own_addresses).toHaveBeenCalledTimes(1);
  });

  it("leaves out the user's own addresses", async () => {
    h.domains = [
      {
        id: "one",
        domain_name: "Team.astermail.org",
        status: "active",
        catch_all_enabled: false,
      },
      {
        id: "two",
        domain_name: "all.astermail.org",
        status: "active",
        catch_all_enabled: true,
      },
    ];
    h.domain_addresses = [{ local_part: "sales" }];
    h.aliases = [{ full_address: ALIAS }];

    const addresses = [
      OWN,
      ALIAS,
      "sales@team.astermail.org",
      "anything@all.astermail.org",
      CONTACT,
    ];

    addresses.forEach((address) => h.saved.set(address, LATE));

    expect(await find_late_recipients(addresses, VIEWER)).toEqual(FOUND);
  });

  it("leaves out external recipients", async () => {
    h.saved.set("someone@example.com", LATE);

    expect(await find_late_recipients(["someone@example.com"], VIEWER)).toEqual(
      [],
    );
  });

  it("leaves out a contact with no account key to confirm", async () => {
    h.saved.set(CONTACT, LATE);
    h.without_key.add(CONTACT);

    expect(await find_late_recipients([CONTACT], VIEWER)).toEqual([]);

    h.without_key.clear();
    h.key_error = true;

    expect(await find_late_recipients([CONTACT], VIEWER)).toEqual([]);
  });

  it.each([
    ["the alias list", () => (h.alias_error = true)],
    ["a page of aliases", () => (h.alias_total = 3)],
    [
      "an alias",
      () => (h.aliases = [{ full_address: "@x", decryption_failed: true }]),
    ],
    ["the domain list", () => (h.domain_error = true)],
    [
      "the addresses of a domain",
      () => {
        h.domains = [
          {
            id: "one",
            domain_name: "team.example",
            status: "active",
            catch_all_enabled: false,
          },
        ];
        h.domain_addresses_error = true;
      },
    ],
  ])("fails when %s can't be loaded, then tries again", async (_, fail) => {
    h.saved.set(CONTACT, LATE);
    fail();

    await expect(find_late_recipients([CONTACT], VIEWER)).rejects.toThrow();

    h.alias_error = false;
    h.alias_total = null;
    h.aliases = [];
    h.domain_error = false;
    h.domains = [];

    expect(await find_late_recipients([CONTACT], VIEWER)).toEqual(FOUND);
  });

  it("loads the lists once for each compose window", async () => {
    h.saved.set(CONTACT, LATE);

    await find_late_recipients([CONTACT], VIEWER);
    await find_late_recipients([CONTACT], VIEWER);
    expect(list_all_aliases).toHaveBeenCalledTimes(1);
    expect(list_domains).toHaveBeenCalledTimes(1);

    await find_late_recipients([CONTACT], "compose-two");
    expect(list_all_aliases).toHaveBeenCalledTimes(2);

    forget_own_address_lists(VIEWER);
    await find_late_recipients([CONTACT], VIEWER);
    expect(list_all_aliases).toHaveBeenCalledTimes(3);
  });

  it.each([
    ["the compose window closes", () => forget_own_address_lists(VIEWER)],
    ["the session ends", () => clear_own_address_lists()],
  ])("keeps no lists from a search running when %s", async (_, end) => {
    h.saved.set(CONTACT, LATE);

    let release = () => {};

    vi.mocked(lookup_owner_key_pin).mockImplementationOnce(async () => {
      await new Promise<void>((resolve) => {
        release = resolve;
      });

      return LATE as Awaited<ReturnType<typeof lookup_owner_key_pin>>;
    });

    const running = find_late_recipients([CONTACT], VIEWER);

    await vi.waitFor(() =>
      expect(lookup_owner_key_pin).toHaveBeenCalledTimes(1),
    );
    end();
    release();

    expect(await running).toEqual(FOUND);
    expect(list_all_aliases).toHaveBeenCalledTimes(1);

    expect(await find_late_recipients([CONTACT], VIEWER)).toEqual(FOUND);
    expect(list_all_aliases).toHaveBeenCalledTimes(2);
  });
});
