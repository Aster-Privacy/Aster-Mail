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
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  ratchet_calls: [] as string[][],
  self_calls: [] as string[],
  account_id: "acct-1" as string | null,
  aliases: [] as string[],
  domains: [] as { id: string; domain_name: string; status: string; catch_all_enabled: boolean }[],
  domain_locals: [] as string[],
  held: [] as string[],
  held_fails: false,
  pins: {} as Record<string, unknown>,
  standing: "other",
  vault: null as Record<string, unknown> | null,
}));

vi.mock("./crypto/ratchet_identity_pin", async (original) => ({
  ...(await original<typeof import("./crypto/ratchet_identity_pin")>()),
  read_recipient_pins: vi.fn(async () => ({
    health: "settled",
    identity_fingerprint: null,
    owner_fingerprint: null,
    flagged: false,
    change: null,
    ...h.pins,
  })),
}));

vi.mock("./crypto/memory_key_store", async (original) => ({
  ...(await original<typeof import("./crypto/memory_key_store")>()),
  get_vault_from_memory: () => h.vault,
}));

vi.mock("@/services/api/aliases", () => ({
  list_all_aliases: vi.fn(async () => ({ aliases: h.aliases, error: null })),
  decrypt_aliases: vi.fn(async (list: string[]) =>
    list.map((full_address) => ({ full_address })),
  ),
}));

vi.mock("@/services/api/domains", () => ({
  list_domains: vi.fn(async () => ({ data: { domains: h.domains } })),
  list_domain_addresses: vi.fn(async () => ({
    data: { addresses: h.domain_locals },
  })),
  decrypt_domain_addresses: vi.fn(async (list: string[]) =>
    list.map((local_part) => ({ local_part })),
  ),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: vi.fn(async () => h.account_id),
  get_current_account: vi.fn(async () => ({
    user: { id: "user-1", email: "windy@astermail.org", username: "windy" },
  })),
}));

vi.mock("./crypto/own_address_lookup", () => ({
  own_address_standing: vi.fn(async () => h.standing),
  held_own_address_forms: vi.fn(async () => {
    if (h.held_fails) throw new Error("unavailable");

    return new Set(h.held);
  }),
}));

vi.mock("./send_queue_body_encryption", () => ({
  encrypt_for_recipients: vi.fn(async (_body: string, recipients: string[]) => {
    h.ratchet_calls.push(recipients);

    return {
      encrypted_body: `ratchet:${recipients.join(",")}`,
      is_encrypted: true,
    };
  }),
  seal_body_for_self: vi.fn(async (_body: string, sender: string) => {
    h.self_calls.push(sender);

    return "-----BEGIN PGP MESSAGE-----\nself\n-----END PGP MESSAGE-----";
  }),
}));

import {
  encrypt_with_private_bcc,
  own_address_forms,
  learn_own_addresses,
  own_internal_recipients,
} from "./send_private_bcc";
import {
  forget_own_addresses,
  read_self_addresses,
} from "./own_address_registry";
import { canonical_address_form } from "./crypto/address_identity_entry";
import { base64_to_array, compute_hash } from "./crypto/key_manager_core";
import {
  bury_own_addresses,
  reset_own_address_tombstones,
} from "./crypto/own_address_tombstones";

const ME = "windy@astermail.org";
const PGP_PREFIX = "-----BEGIN PGP MESSAGE-----";

describe("self-send sealing", () => {
  beforeEach(() => {
    h.ratchet_calls = [];
    h.self_calls = [];
    h.account_id = "acct-1";
    h.aliases = [];
    h.domains = [];
    h.domain_locals = [];
    h.held = [];
    h.held_fails = false;
    h.pins = {};
    h.standing = "other";
    h.vault = null;
    forget_own_addresses();
    reset_own_address_tombstones();
  });

  it("prepares separate copies for a draft with only Bcc recipients", async () => {
    const bcc = ["first@astermail.org", "second@astermail.org"];
    const result = await encrypt_with_private_bcc("hi", { to: [], bcc }, ME);

    expect(result.is_encrypted).toBe(true);
    expect(result.recipient_bodies).toEqual({
      [bcc[0]]: `ratchet:${bcc[0]}`,
      [bcc[1]]: `ratchet:${bcc[1]}`,
    });
    expect(h.ratchet_calls).toContainEqual([bcc[0]]);
    expect(h.ratchet_calls).toContainEqual([bcc[1]]);
  });

  it("seals a send to your own address without a ratchet copy", async () => {
    const result = await encrypt_with_private_bcc("hi", { to: [ME] }, ME);

    expect([...new Set(h.self_calls)]).toEqual([ME]);
    expect(result.recipient_bodies?.[ME]?.startsWith(PGP_PREFIX)).toBe(true);
    expect(h.ratchet_calls.flat()).not.toContain(ME);
  });

  it("keeps the ratchet for others and seals only the self copy", async () => {
    const other = "friend@astermail.org";
    const result = await encrypt_with_private_bcc(
      "hi",
      { to: [other, ME] },
      ME,
    );

    expect(h.ratchet_calls).toEqual([[other]]);
    expect(result.encrypted_body).toBe(`ratchet:${other}`);
    expect(Object.keys(result.recipient_bodies ?? {})).toEqual([ME]);
  });

  it("treats case, dot and plus-tag variants of your address as self", async () => {
    const variants = [
      "Windy@AsterMail.org",
      "w.indy@astermail.org",
      "windy+news@astermail.org",
    ];

    for (const variant of variants) {
      h.ratchet_calls = [];
      const result = await encrypt_with_private_bcc(
        "hi",
        { to: [variant] },
        ME,
      );

      expect(Object.keys(result.recipient_bodies ?? {})).toEqual([variant]);
      expect(h.ratchet_calls.flat()).not.toContain(variant);
    }
  });

  it("never treats look-alike or other users' addresses as self", async () => {
    const lookalikes = [
      "windy@astermail.org.evil.com",
      "windy@aster.cx",
      "windyy@astermail.org",
      "windy@astermai1.org",
      "wind@astermail.org",
    ];

    for (const lookalike of lookalikes) {
      h.ratchet_calls = [];
      h.self_calls = [];
      await encrypt_with_private_bcc("hi", { to: [lookalike] }, ME);

      expect(h.self_calls).toEqual([]);
      expect(h.ratchet_calls.flat()).toContain(lookalike);
    }
  });

  it("keeps another user's alias on the ratchet path", async () => {
    const alias = "windy.other@realiased.me";
    const forms = await own_address_forms(ME);

    expect(own_internal_recipients({ to: [alias] }, forms)).toEqual([]);

    await encrypt_with_private_bcc("hi", { to: [alias, ME] }, ME);

    expect(h.ratchet_calls.flat()).toContain(alias);
    expect(h.ratchet_calls.flat()).not.toContain(ME);
  });

  it("does not seal for self when you are not a recipient", async () => {
    const other = "friend@astermail.org";
    const result = await encrypt_with_private_bcc("hi", { to: [other] }, ME);

    expect(h.self_calls).toEqual([]);
    expect(result.recipient_bodies).toBeUndefined();
    expect(h.ratchet_calls).toEqual([[other]]);
  });

  it("does not downgrade a hidden recipient in a mixed send", async () => {
    const hidden = "secret@astermail.org";
    const result = await encrypt_with_private_bcc(
      "hi",
      { to: [ME], bcc: [hidden] },
      ME,
    );

    expect(h.ratchet_calls.flat()).toContain(hidden);
    expect(result.recipient_bodies?.[hidden]).toBe(`ratchet:${hidden}`);
    expect(result.recipient_bodies?.[ME]?.startsWith(PGP_PREFIX)).toBe(true);
  });

  it("seals a server-reported own alias as self once it is verified", async () => {
    const alias = "windy.other@realiased.me";
    h.aliases = [alias];

    await encrypt_with_private_bcc("hi", { to: [alias, ME] }, ME);
    expect(h.ratchet_calls.flat()).toContain(alias);

    h.ratchet_calls = [];
    expect(await learn_own_addresses([alias], ME)).toBe(1);
    expect(await learn_own_addresses([alias], ME)).toBe(0);

    const result = await encrypt_with_private_bcc(
      "hi",
      { to: [alias, ME] },
      ME,
    );

    expect(h.ratchet_calls.flat()).not.toContain(alias);
    expect(result.recipient_bodies?.[alias]?.startsWith(PGP_PREFIX)).toBe(true);
  });

  it("seals an alias the account already holds when the lists omit it", async () => {
    const alias = "windy.other@realiased.me";
    const other = "friend@astermail.org";

    h.held = [canonical_address_form(alias)];

    const result = await encrypt_with_private_bcc(
      "hi",
      { to: [other, alias] },
      ME,
    );

    expect(h.ratchet_calls.flat()).toEqual([other]);
    expect(result.recipient_bodies?.[alias]?.startsWith(PGP_PREFIX)).toBe(true);
  });

  it("sends to a released alias like any other address", async () => {
    const alias = "windy.other@realiased.me";
    const form = canonical_address_form(alias);

    h.held = [form];
    bury_own_addresses("acct-1", [{ form, row_key: "row", proof: "proof" }]);
    await encrypt_with_private_bcc("hi", { to: [alias] }, ME);

    expect(h.self_calls).toEqual([]);
    expect(h.ratchet_calls).toEqual([[alias]]);
  });

  it("still sends when the held addresses cannot be read", async () => {
    const other = "friend@astermail.org";

    h.held_fails = true;

    const result = await encrypt_with_private_bcc(
      "hi",
      { to: [other, ME] },
      ME,
    );

    expect(h.ratchet_calls).toEqual([[other]]);
    expect(result.recipient_bodies?.[ME]?.startsWith(PGP_PREFIX)).toBe(true);
  });

  it("does not copy held addresses into the learned list", async () => {
    const alias = "windy.other@realiased.me";

    h.held = [canonical_address_form(alias)];

    expect(await learn_own_addresses([alias], ME)).toBe(0);

    h.held = [];

    expect(await own_address_forms(ME)).not.toContain(
      canonical_address_form(alias),
    );
  });

  it("refuses to learn a contact a hostile server names as own", async () => {
    const contact = "friend@astermail.org";

    expect(await learn_own_addresses([contact], ME)).toBe(0);

    const result = await encrypt_with_private_bcc("hi", { to: [contact] }, ME);

    expect(h.self_calls).toEqual([]);
    expect(h.ratchet_calls.flat()).toContain(contact);
    expect(result.recipient_bodies?.[contact]).toBeUndefined();
  });

  describe("when the server lists a saved contact as your own", () => {
    const contact = "friend@theirs.example";

    beforeEach(() => {
      h.domains = [
        {
          id: "d1",
          domain_name: "theirs.example",
          status: "active",
          catch_all_enabled: true,
        },
      ];
    });

    it.each([
      ["a saved identity key", { identity_fingerprint: "theirs" }],
      ["a saved owner key", { owner_fingerprint: "theirs" }],
      ["only received mail", { known_from_mail: true }],
      ["unreadable records", { health: "unreadable" }],
    ])("does not learn it with %s", async (_name, pins) => {
      h.pins = pins;

      expect(await learn_own_addresses([contact], ME)).toBe(0);
      expect(await own_address_forms(ME)).not.toContain(contact);
    });

    it("does not learn a listed alias either", async () => {
      h.domains = [];
      h.aliases = [contact];
      h.pins = { identity_fingerprint: "theirs" };

      expect(await learn_own_addresses([contact], ME)).toBe(0);
    });

    it("learns it without any saved record", async () => {
      expect(await learn_own_addresses([contact], ME)).toBe(1);
    });

    it("learns it when the address is proven to be yours", async () => {
      h.pins = { identity_fingerprint: "earlier" };
      h.standing = "own";

      expect(await learn_own_addresses([contact], ME)).toBe(1);
    });

    it("learns it when the saved key is your own", async () => {
      const own = btoa("own identity key");

      h.vault = { ratchet_identity_public: own };
      h.pins = {
        identity_fingerprint: await compute_hash(base64_to_array(own)),
      };

      expect(await learn_own_addresses([contact], ME)).toBe(1);
    });

    it("learns it when the saved key is an earlier one of yours", async () => {
      const earlier = btoa("earlier identity key");

      h.vault = {
        ratchet_identity_public: btoa("own identity key"),
        ratchet_previous_keys: [{ ratchet_identity_public: earlier }],
      };
      h.pins = {
        identity_fingerprint: await compute_hash(base64_to_array(earlier)),
      };

      expect(await learn_own_addresses([contact], ME)).toBe(1);
    });
  });

  it("learns an address on an active own custom domain only", async () => {
    h.domains = [
      {
        id: "d1",
        domain_name: "mine.example",
        status: "active",
        catch_all_enabled: false,
      },
    ];
    h.domain_locals = ["me"];

    expect(await learn_own_addresses(["me@mine.example"], ME)).toBe(1);
    expect(await learn_own_addresses(["other@mine.example"], ME)).toBe(0);
    expect(await learn_own_addresses(["me@theirs.example"], ME)).toBe(0);
  });

  it("keeps learned addresses separate per account", async () => {
    const alias = "windy.other@realiased.me";
    h.aliases = [alias];

    await learn_own_addresses([alias], ME);
    await encrypt_with_private_bcc("hi", { to: [alias] }, ME);
    expect(h.self_calls.length).toBeGreaterThan(0);

    h.account_id = "acct-2";
    h.self_calls = [];
    h.ratchet_calls = [];
    await encrypt_with_private_bcc("hi", { to: [alias] }, ME);

    expect(h.self_calls).toEqual([]);
    expect(h.ratchet_calls.flat()).toContain(alias);
  });

  it("forgets learned addresses on logout or switch", async () => {
    const alias = "windy.other@realiased.me";
    h.aliases = [alias];

    await learn_own_addresses([alias], ME);
    forget_own_addresses();
    h.self_calls = [];
    await encrypt_with_private_bcc("hi", { to: [alias] }, ME);

    expect(h.self_calls).toEqual([]);
  });

  it("reads the structured address list and ignores junk", () => {
    expect(
      read_self_addresses({
        self_addresses: ["a@astermail.org", 5, "bad", "b@aster.cx <x>"],
      }),
    ).toEqual(["a@astermail.org"]);
    expect(read_self_addresses(undefined)).toEqual([]);
    expect(read_self_addresses({ self_addresses: "a@b.c" })).toEqual([]);
  });

  it("keeps an external copy when an own-form address is not internal", async () => {
    const sender = "windy@custom.example";
    const result = await encrypt_with_private_bcc(
      "hi",
      { to: [sender], bcc: ["secret@astermail.org"] },
      sender,
    );

    expect(result.is_encrypted).toBe(false);
    expect(result.internal_encrypted_body).toBeDefined();
  });
});
