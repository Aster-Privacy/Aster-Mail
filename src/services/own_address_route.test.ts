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
  internal: false,
  own_key: "OWN_PUBLIC_KEY" as string | null,
  fetched: [] as string[],
  file_keys: [] as unknown[],
}));

vi.mock("@/services/api/keys", () => ({
  is_internal_email: (email: string) => email.endsWith("@astermail.org"),
  get_recipient_public_key: async () => ({
    data: { username: "me", public_key: "SERVED", internal: h.internal },
  }),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "acct-1",
  get_current_account: async () => ({
    user: { id: "user-1", email: "me@astermail.org", username: "me" },
  }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_owner_id: () => "acct-1",
  get_vault_from_memory: () => null,
  get_derived_encryption_key: () => new Uint8Array(32).fill(3),
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  wait_for_account_key_load: async () => {},
}));

vi.mock("@/services/crypto/encrypted_storage", async () => ({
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

vi.mock("@/services/crypto/own_address_lookup", () => ({
  held_own_address_forms: async () => new Set(h.held),
}));

vi.mock("@/utils/email_crypto", () => ({
  derive_own_public_key: async () => h.own_key,
}));

vi.mock("./send_queue_body_encryption", () => ({
  encrypt_for_recipients: async (body: string, recipients: string[]) =>
    recipients.some((address) => address.endsWith("@astermail.org"))
      ? { encrypted_body: "shared", is_encrypted: true }
      : { encrypted_body: body, is_encrypted: false },
  has_session_with: async () => false,
  seal_body_for_self: async () => "sealed to own key",
}));

vi.mock("./send_queue_recipients", () => ({
  fetch_internal_public_keys: async (addresses: string[]) => {
    h.fetched.push(...addresses);

    return addresses.map(() => "SERVED");
  },
}));

vi.mock("./crypto/attachment_crypto", () => ({
  encrypt_attachments_for_send: async (_files: unknown, keys: unknown) => {
    h.file_keys.push(keys);

    return [];
  },
}));

import {
  encrypt_attachments_with_private_bcc,
  encrypt_with_private_bcc,
} from "./send_private_bcc";
import {
  classify_recipient,
  clear_recipient_classification_cache,
  held_recipients,
} from "./recipient_classification";
import { forget_own_addresses } from "./own_address_registry";
import { accept_external_route } from "./crypto/hosted_contact_route";
import { reset_contact_entry_state } from "./crypto/contact_entries";
import {
  bury_own_addresses,
  reset_own_address_tombstones,
} from "./crypto/own_address_tombstones";

const ME = "me@astermail.org";
const MINE = "me@own-domain.example";
const FAMILY = "sam@own-domain.example";
const FILE = [{ id: "a1" }] as never;

beforeEach(() => {
  h.store.clear();
  h.held = [MINE];
  h.internal = false;
  h.own_key = "OWN_PUBLIC_KEY";
  h.fetched = [];
  h.file_keys = [];
  clear_recipient_classification_cache();
  forget_own_addresses();
  reset_own_address_tombstones();
  reset_contact_entry_state();
});

describe("an own address that the server reports as outside", () => {
  it("stays internal and asks before it takes the outside route", async () => {
    expect(await classify_recipient(MINE)).toBe("internal");
    expect(held_recipients([MINE])).toEqual([MINE]);
  });

  it("covers another spelling of the address", async () => {
    expect(await classify_recipient("Me+list@Own-Domain.example")).toBe(
      "internal",
    );
  });

  it("gets a copy sealed to the own key", async () => {
    await classify_recipient(MINE);

    const sent = await encrypt_with_private_bcc("hello", { to: [MINE] }, ME);

    expect(sent.is_encrypted).toBe(true);
    expect(sent.encrypted_body).toBe("sealed to own key");
    expect(sent.recipient_bodies).toEqual({ [MINE]: "sealed to own key" });
  });

  it("gets files sealed to the own key and never to a served one", async () => {
    await classify_recipient(MINE);
    await encrypt_attachments_with_private_bcc(
      FILE,
      { to: [MINE] },
      true,
      false,
      null,
      ME,
    );

    expect(h.fetched).toEqual([]);
    expect(h.file_keys).toEqual([["OWN_PUBLIC_KEY"]]);
  });

  it("stops the send when the own key can't be loaded", async () => {
    h.own_key = null;
    await classify_recipient(MINE);

    await expect(
      encrypt_attachments_with_private_bcc(
        FILE,
        { to: [MINE] },
        true,
        false,
        null,
        ME,
      ),
    ).rejects.toMatchObject({ type: "encryption_failed" });
    expect(h.fetched).toEqual([]);
    expect(h.file_keys).toEqual([]);
  });
});

describe("addresses that keep the server's answer", () => {
  it("sends outside once the user accepted the outside route", async () => {
    await accept_external_route(MINE);

    expect(await classify_recipient(MINE)).toBe("external");
    expect(held_recipients([MINE])).toEqual([]);
  });

  it("sends outside to an address that was given up", async () => {
    bury_own_addresses("acct-1", [
      { form: MINE, row_key: "domain:1:1", proof: "proof" },
    ]);

    expect(await classify_recipient(MINE)).toBe("external");
  });

  it("sends outside to another person on the same domain", async () => {
    expect(await classify_recipient(FAMILY)).toBe("external");
  });

  it("keeps an own address internal when the server agrees", async () => {
    h.internal = true;

    expect(await classify_recipient(MINE)).toBe("internal");
    expect(held_recipients([MINE])).toEqual([]);
  });
});
