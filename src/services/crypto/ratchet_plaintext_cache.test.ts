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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const h = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  state: { uid: "acct-a" as string | null },
}));

vi.mock("./encrypted_storage", async () => ({
  ...(
    await import("@/tests/fixtures/storage_name_support")
  ).storage_name_support(h.store),
  encrypted_get: vi.fn(async (key: string) =>
    h.store.has(key) ? JSON.parse(JSON.stringify(h.store.get(key))) : null,
  ),
  encrypted_set: vi.fn(async (key: string, value: unknown) => {
    h.store.set(key, JSON.parse(JSON.stringify(value)));
  }),
  encrypted_delete: vi.fn(async (key: string) => {
    h.store.delete(key);
  }),
  encrypted_list_keys: vi.fn(async () => Array.from(h.store.keys())),
}));

vi.mock("./memory_key_store", () => ({
  get_vault_owner_id: () => h.state.uid,
  get_derived_encryption_key: vi.fn(() => new Uint8Array(32).fill(1)),
  has_vault_in_memory: vi.fn(() => true),
}));

vi.mock("@/services/account_manager", () => ({
  accounts_storage_unreadable: vi.fn(() => false),
  get_current_account_id: vi.fn(async () => h.state.uid),
}));

import {
  get_authenticated_ratchet_plaintext,
  forget_deleted_plaintext,
  get_cached_ratchet_delivery,
  get_cached_ratchet_plaintext,
  get_cached_ratchet_sender_key,
  is_cached_plaintext_foreign,
  mark_cached_downgraded,
  read_cached_opening,
  set_cached_ratchet_plaintext,
} from "./ratchet_plaintext_cache";
import {
  clear_ratchet_verification_status,
  clear_unauthenticated_plaintext,
  is_downgraded_plaintext,
  is_unauthenticated_plaintext,
  is_trusted_ratchet_plaintext,
  clear_unconfirmed_sender_plaintext,
  is_unconfirmed_sender_plaintext,
  mark_unauthenticated_plaintext,
  mark_unconfirmed_sender_plaintext,
} from "./ratchet_verification_status";
import { bind_delivery } from "./delivery_log";
import { encrypted_get, encrypted_set } from "./encrypted_storage";

import { scoped_storage_name } from "@/services/crypto/storage_key_names";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

function cache_id(message_id: string): Promise<string> {
  return scoped_storage_name("ratchet_plaintext_", h.state.uid, message_id);
}

function seen_id(message_id: string): Promise<string> {
  return cache_id(JSON.stringify(["seen", message_id]));
}

describe("ratchet plaintext cache durability", () => {
  beforeEach(() => {
    h.store.clear();
    h.state.uid = "acct-a";
    vi.spyOn(Date, "now").mockReturnValue(1_000_000_000_000);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("still returns a message decrypted well past the old 6h window", async () => {
    await set_cached_ratchet_plaintext("msg1", "hello overnight");

    const stored = Date.now();

    vi.spyOn(Date, "now").mockReturnValue(stored + 10 * HOUR);

    expect(await get_cached_ratchet_plaintext("msg1")).toBe("hello overnight");
  });

  it("slides the stored_at forward when an aged entry is read", async () => {
    const alice = {
      sender: "alice@astermail.org",
      conversation_id: "conv-a",
      owner_id: "acct-a",
    };

    await set_cached_ratchet_plaintext("msg1", "keep me", false, alice);

    const stored = Date.now();

    vi.spyOn(Date, "now").mockReturnValue(stored + 2 * DAY);
    await get_cached_ratchet_plaintext("msg1", alice);

    const refreshed = h.store.get(await cache_id("msg1")) as {
      stored_at: number;
    };

    expect(refreshed.stored_at).toBe(stored + 2 * DAY);
  });

  it("expires and removes an entry untouched beyond the retention window", async () => {
    await set_cached_ratchet_plaintext("msg1", "stale");

    const stored = Date.now();

    vi.spyOn(Date, "now").mockReturnValue(stored + 91 * DAY);

    expect(await get_cached_ratchet_plaintext("msg1")).toBeNull();
    expect(h.store.has(await cache_id("msg1"))).toBe(false);
  });

  it("restores the unauthenticated mark after a reload", async () => {
    const alice = {
      sender: "alice@astermail.org",
      conversation_id: "conv-a",
      owner_id: "acct-a",
    };

    await set_cached_ratchet_plaintext("lane", "from the lane", true, alice);
    await set_cached_ratchet_plaintext(
      "plain",
      "from the ratchet",
      false,
      alice,
    );
    clear_ratchet_verification_status();

    vi.spyOn(Date, "now").mockReturnValue(Date.now() + 2 * DAY);

    expect(await get_cached_ratchet_plaintext("lane", alice)).toBe(
      "from the lane",
    );
    expect(is_unauthenticated_plaintext("from the lane")).toBe(true);
    expect(
      (h.store.get(await cache_id("lane")) as { unauthenticated?: boolean })
        .unauthenticated,
    ).toBe(true);
    expect(await get_cached_ratchet_plaintext("plain", alice)).toBe(
      "from the ratchet",
    );
    expect(is_unauthenticated_plaintext("from the ratchet")).toBe(false);
  });
});

describe("ratchet plaintext cache sender binding", () => {
  const ALICE = {
    sender: "alice@astermail.org",
    conversation_id: "conv-a",
    owner_id: "acct-a",
  };
  const MALLORY = {
    sender: "mallory@astermail.org",
    conversation_id: "conv-m",
    owner_id: "acct-a",
  };

  beforeEach(() => {
    h.store.clear();
    h.state.uid = "acct-a";
    clear_ratchet_verification_status();
  });

  it("stores the sender and conversation with the entry", async () => {
    await set_cached_ratchet_plaintext("k1", "hi", false, {
      sender: " Alice@AsterMail.org ",
      conversation_id: "conv-a",
      owner_id: "acct-a",
    });

    expect(h.store.get(await cache_id("k1"))).toMatchObject({
      plaintext: "hi",
      sender: "alice@astermail.org",
      conversation_id: "conv-a",
    });
  });

  it("returns a bound entry only to the sender it was bound to", async () => {
    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("real body");
    expect(await get_cached_ratchet_plaintext("k1", MALLORY)).toBeNull();
    expect(await get_cached_ratchet_plaintext("k1")).toBeNull();
    expect(await is_cached_plaintext_foreign("k1", MALLORY)).toBe(true);
    expect(await is_cached_plaintext_foreign("k1", ALICE)).toBe(false);
  });

  it("never lets another sender overwrite a bound entry", async () => {
    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);
    await set_cached_ratchet_plaintext("k1", "forged", true, MALLORY);
    await set_cached_ratchet_plaintext("k1", "forged", false, MALLORY);
    await set_cached_ratchet_plaintext("k1", "unbound");

    expect(h.store.get(await cache_id("k1"))).toMatchObject({
      plaintext: "real body",
      sender: "alice@astermail.org",
    });
  });

  it("lets an authenticated decrypt replace another sender's unverified entry", async () => {
    await set_cached_ratchet_plaintext("k1", "forged first", true, MALLORY);
    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("real body");
    expect(await get_cached_ratchet_plaintext("k1", MALLORY)).toBeNull();
  });

  it("lets the genuine delivery replace unverified text from the same sender", async () => {
    await set_cached_ratchet_plaintext("k1", "forged first", true, ALICE);

    expect(
      await get_cached_ratchet_plaintext("k1", ALICE, {
        skip_unverified: true,
      }),
    ).toBeNull();

    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("real body");
  });

  it("binds an older entry without a sender to its first reader as unverified", async () => {
    await set_cached_ratchet_plaintext("k1", "legacy body");

    expect(await get_cached_ratchet_plaintext("k1", MALLORY)).toBe(
      "legacy body",
    );
    expect(is_unauthenticated_plaintext("legacy body")).toBe(true);
    expect(h.store.get(await cache_id("k1"))).toMatchObject({
      sender: "mallory@astermail.org",
      unauthenticated: true,
    });
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBeNull();
    expect(await get_authenticated_ratchet_plaintext("k1", MALLORY)).toBeNull();
  });

  it("lets an authenticated decrypt bind an older entry", async () => {
    await set_cached_ratchet_plaintext("k1", "legacy body");
    await get_cached_ratchet_plaintext("k1", MALLORY);
    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);
    clear_ratchet_verification_status();

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("real body");
    expect(is_unauthenticated_plaintext("real body")).toBe(false);
    expect(await get_cached_ratchet_plaintext("k1", MALLORY)).toBeNull();
  });

  it("keeps the unauthenticated mark on an older entry", async () => {
    await set_cached_ratchet_plaintext("k1", "lane body", true);

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("lane body");
    expect(is_unauthenticated_plaintext("lane body")).toBe(true);
    expect(
      (h.store.get(await cache_id("k1")) as { unauthenticated?: boolean })
        .unauthenticated,
    ).toBe(true);
  });

  it("refuses an entry from the same sender in another conversation", async () => {
    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);

    expect(
      await get_cached_ratchet_plaintext("k1", {
        ...ALICE,
        conversation_id: "conv-other",
      }),
    ).toBeNull();
    expect(
      await is_cached_plaintext_foreign("k1", {
        ...ALICE,
        conversation_id: "conv-other",
      }),
    ).toBe(true);
  });

  it("keeps identical text unverified while another message still marks it", () => {
    mark_unauthenticated_plaintext("same text", "forged-b");
    mark_unauthenticated_plaintext("same text", "real-a");
    clear_unauthenticated_plaintext("same text", "real-a");

    expect(is_unauthenticated_plaintext("same text")).toBe(true);

    clear_unauthenticated_plaintext("same text", "forged-b");

    expect(is_unauthenticated_plaintext("same text")).toBe(false);
  });

  it("keeps a plaintext untrusted after newer marks push it out", () => {
    clear_ratchet_verification_status();
    mark_unconfirmed_sender_plaintext("first unconfirmed", "m-first");
    mark_unauthenticated_plaintext("first lane", "m-lane");

    for (let i = 0; i < 1200; i++) {
      mark_unconfirmed_sender_plaintext(`filler ${i}`, `m-${i}`);
      mark_unauthenticated_plaintext(`lane filler ${i}`, `l-${i}`);
    }

    expect(is_unconfirmed_sender_plaintext("first unconfirmed")).toBe(false);
    expect(is_trusted_ratchet_plaintext("first unconfirmed")).toBe(false);
    expect(is_trusted_ratchet_plaintext("first lane")).toBe(false);
    expect(is_trusted_ratchet_plaintext("never marked")).toBe(true);

    clear_unconfirmed_sender_plaintext("first unconfirmed", "m-first");

    expect(is_trusted_ratchet_plaintext("first unconfirmed")).toBe(true);
    expect(is_trusted_ratchet_plaintext("first lane")).toBe(false);

    clear_ratchet_verification_status();

    expect(is_trusted_ratchet_plaintext("first lane")).toBe(true);
  });

  it("does not mark a refused entry as unauthenticated content", async () => {
    await set_cached_ratchet_plaintext("k1", "real lane body", true, ALICE);
    clear_ratchet_verification_status();

    expect(await get_cached_ratchet_plaintext("k1", MALLORY)).toBeNull();
    expect(is_unauthenticated_plaintext("real lane body")).toBe(false);
  });

  it("keeps a checked bound entry confirmed", async () => {
    await set_cached_ratchet_plaintext("k1", "checked body", false, ALICE);
    clear_ratchet_verification_status();

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe(
      "checked body",
    );
    expect(is_unconfirmed_sender_plaintext("checked body")).toBe(false);
  });

  it("keeps a bound entry without a flag confirmed", async () => {
    h.store.set(await cache_id("k1"), {
      plaintext: "older bound body",
      stored_at: Date.now(),
      sender: ALICE.sender,
      conversation_id: ALICE.conversation_id,
    });
    clear_ratchet_verification_status();

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe(
      "older bound body",
    );
    expect(is_unconfirmed_sender_plaintext("older bound body")).toBe(false);
    expect(is_unauthenticated_plaintext("older bound body")).toBe(false);
  });

  it("stores how a message was opened with the entry", async () => {
    await set_cached_ratchet_plaintext(
      "k1",
      "older start",
      false,
      ALICE,
      false,
      undefined,
      { account_unbound: true, sent_at: 2000 },
    );

    expect(await read_cached_opening("k1", ALICE)).toEqual({
      downgraded: false,
      account_unbound: true,
      sent_at: 2000,
    });
    expect(await read_cached_opening("k1", MALLORY)).toBeNull();
  });

  it("keeps a downgraded mark when the entry is written again", async () => {
    await set_cached_ratchet_plaintext(
      "k1",
      "older start",
      false,
      ALICE,
      true,
      undefined,
      { downgraded: true, account_unbound: true, sent_at: 2000 },
    );
    await set_cached_ratchet_plaintext("k1", "older start", false, ALICE);
    clear_ratchet_verification_status();

    expect(await read_cached_opening("k1", ALICE)).toEqual({
      downgraded: true,
      account_unbound: true,
      unconfirmed_sender: true,
      sent_at: 2000,
    });
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("older start");
    expect(is_downgraded_plaintext("older start")).toBe(true);
    expect(is_unconfirmed_sender_plaintext("older start")).toBe(true);
  });

  it("keeps the unconfirmed sender mark until the sender is confirmed", async () => {
    await set_cached_ratchet_plaintext("k1", "new key body", false, ALICE, true);
    await set_cached_ratchet_plaintext("k1", "new key body", false, ALICE);
    clear_ratchet_verification_status();

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe(
      "new key body",
    );
    expect(is_unconfirmed_sender_plaintext("new key body")).toBe(true);

    await set_cached_ratchet_plaintext(
      "k1",
      "new key body",
      false,
      ALICE,
      false,
      "key-a",
      { sender_confirmed: true },
    );
    clear_ratchet_verification_status();

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe(
      "new key body",
    );
    expect(is_unconfirmed_sender_plaintext("new key body")).toBe(false);
  });

  it("marks a cached entry as downgraded for its own sender only", async () => {
    await set_cached_ratchet_plaintext("k1", "older start", false, ALICE);
    await mark_cached_downgraded("k1", MALLORY);

    expect((await read_cached_opening("k1", ALICE))?.downgraded).toBe(false);

    await mark_cached_downgraded("k1", ALICE);
    clear_ratchet_verification_status();

    expect((await read_cached_opening("k1", ALICE))?.downgraded).toBe(true);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("older start");
    expect(is_downgraded_plaintext("older start")).toBe(true);
    expect(is_unconfirmed_sender_plaintext("older start")).toBe(true);
  });

  it("keeps the first opening times when the entry is written again", async () => {
    await set_cached_ratchet_plaintext(
      "k1",
      "older start",
      false,
      ALICE,
      false,
      undefined,
      { account_unbound: true, sent_at: 6000, server_sent_at: 2000 },
    );
    await set_cached_ratchet_plaintext(
      "k1",
      "older start",
      false,
      ALICE,
      false,
      undefined,
      { account_unbound: true, sent_at: 9000, server_sent_at: 8000 },
    );

    expect(await read_cached_opening("k1", ALICE)).toEqual({
      downgraded: false,
      account_unbound: true,
      sent_at: 6000,
      server_sent_at: 2000,
    });
  });

  it("drops a sent time that is not a positive number", async () => {
    await set_cached_ratchet_plaintext(
      "k1",
      "older start",
      false,
      ALICE,
      false,
      undefined,
      { account_unbound: true, sent_at: Number.NaN },
    );

    expect((await read_cached_opening("k1", ALICE))?.sent_at).toBeUndefined();
  });
});

describe("ratchet plaintext cache sealed bytes binding", () => {
  const ALICE = {
    sender: "alice@astermail.org",
    conversation_id: "conv-a",
    owner_id: "acct-a",
  };
  const SEALED = { nonce: btoa("nonce-one"), ciphertext: btoa("sealed-one") };
  const SWAPPED = { nonce: btoa("nonce-one"), ciphertext: btoa("sealed-two") };

  beforeEach(() => {
    h.store.clear();
    h.state.uid = "acct-a";
    clear_ratchet_verification_status();
  });

  it("returns kept text only for the sealed bytes it was opened from", async () => {
    const bound = await bind_delivery(ALICE, SEALED);
    const swapped = await bind_delivery(ALICE, SWAPPED);

    expect(bound.delivery).toBeTruthy();
    expect(swapped.delivery).not.toBe(bound.delivery);

    await set_cached_ratchet_plaintext("k1", "real body", false, bound);

    expect(await get_cached_ratchet_plaintext("k1", bound)).toBe("real body");
    expect(await get_cached_ratchet_plaintext("k1", swapped)).toBeNull();
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("real body");
    expect(await get_cached_ratchet_delivery("k1", ALICE)).toBe(bound.delivery);
  });

  it("keeps the sealed bytes binding when the text is written again without one", async () => {
    const bound = await bind_delivery(ALICE, SEALED);

    await set_cached_ratchet_plaintext("k1", "real body", false, bound);
    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);

    expect(await get_cached_ratchet_delivery("k1", ALICE)).toBe(bound.delivery);
  });

  it("gives an older entry no sealed bytes binding and never adds one from a later read", async () => {
    await set_cached_ratchet_plaintext("k1", "older body", false, ALICE);

    const swapped = await bind_delivery(ALICE, SWAPPED);

    expect(await get_cached_ratchet_plaintext("k1", swapped)).toBe(
      "older body",
    );
    expect(await get_cached_ratchet_delivery("k1", ALICE)).toBeNull();
  });

  it("stores no sealed bytes binding for unauthenticated text", async () => {
    const bound = await bind_delivery(ALICE, SEALED);

    await set_cached_ratchet_plaintext("k1", "legacy body", true, bound);

    expect(await get_cached_ratchet_delivery("k1", ALICE)).toBeNull();
  });

  it("keeps the stored sender key when the text is written again without one", async () => {
    const bound = await bind_delivery(ALICE, SEALED);

    await set_cached_ratchet_plaintext(
      "k1",
      "real body",
      false,
      bound,
      false,
      "sender-key",
    );
    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);

    expect(await get_cached_ratchet_sender_key("k1", ALICE)).toBe("sender-key");
    expect(await get_cached_ratchet_delivery("k1", ALICE)).toBe(bound.delivery);
  });

  it("keeps authenticated text when unverified text is written for the same item", async () => {
    const bound = await bind_delivery(ALICE, SEALED);
    const swapped = await bind_delivery(ALICE, SWAPPED);

    await set_cached_ratchet_plaintext(
      "k1",
      "real body",
      false,
      bound,
      false,
      "sender-key",
    );
    await set_cached_ratchet_plaintext("k1", "forged body", true, swapped);
    await set_cached_ratchet_plaintext("k1", "forged body", true, ALICE);

    for (const binding of [bound, ALICE]) {
      const text = await get_cached_ratchet_plaintext("k1", binding);

      expect(text).toBe("real body");
      expect(is_unauthenticated_plaintext(text, "k1")).toBe(false);
    }

    expect(await get_cached_ratchet_delivery("k1", ALICE)).toBe(bound.delivery);
    expect(await get_cached_ratchet_sender_key("k1", ALICE)).toBe("sender-key");
  });

  it("still replaces unverified text with newer unverified text", async () => {
    await set_cached_ratchet_plaintext("k1", "first body", true, ALICE);
    await set_cached_ratchet_plaintext("k1", "second body", true, ALICE);

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("second body");
  });

  it("returns kept text for other sealed bytes only when it is authenticated", async () => {
    const bound = await bind_delivery(ALICE, SEALED);
    const swapped = await bind_delivery(ALICE, SWAPPED);
    const bob = {
      sender: "bob@astermail.org",
      conversation_id: "conv-b",
      owner_id: "acct-a",
    };

    await set_cached_ratchet_plaintext("k1", "real body", false, bound);
    await set_cached_ratchet_plaintext("k2", "unverified body", true, ALICE);

    expect(await get_authenticated_ratchet_plaintext("k1", swapped)).toBe(
      "real body",
    );
    expect(await get_authenticated_ratchet_plaintext("k1", bob)).toBeNull();
    expect(await get_authenticated_ratchet_plaintext("k2", ALICE)).toBeNull();
    expect(await get_authenticated_ratchet_plaintext("k3", ALICE)).toBeNull();
  });
});

describe("ratchet plaintext cache unverified entries", () => {
  const ALICE = {
    sender: "alice@astermail.org",
    conversation_id: "conv-a",
    owner_id: "acct-a",
  };
  const START = 1_000_000_000_000;

  function at(time: number): void {
    vi.spyOn(Date, "now").mockReturnValue(time);
  }

  async function stored_at(message_id: string): Promise<number> {
    return (h.store.get(await cache_id(message_id)) as { stored_at: number })
      .stored_at;
  }

  beforeEach(() => {
    h.store.clear();
    h.state.uid = "acct-a";
    clear_ratchet_verification_status();
    at(START);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("never slides the age of unverified text forward when it is read", async () => {
    await set_cached_ratchet_plaintext("k1", "lane body", true, ALICE);

    for (let day = 2; day <= 90; day += 2) {
      at(START + day * DAY);
      expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("lane body");
      expect(await stored_at("k1")).toBe(START);
    }

    at(START + 91 * DAY);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBeNull();
    expect(h.store.has(await cache_id("k1"))).toBe(false);
  });

  it("keeps the first age when unverified text is written again", async () => {
    await set_cached_ratchet_plaintext("k1", "first body", true, ALICE);
    at(START + 40 * DAY);
    await set_cached_ratchet_plaintext("k1", "second body", true, ALICE);
    at(START + 80 * DAY);
    await set_cached_ratchet_plaintext("k1", "third body", true, ALICE);

    expect(await stored_at("k1")).toBe(START);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("third body");

    at(START + 91 * DAY);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBeNull();
  });

  it("starts a fresh age once authenticated text replaces unverified text", async () => {
    await set_cached_ratchet_plaintext("k1", "lane body", true, ALICE);
    at(START + 60 * DAY);
    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);

    expect(await stored_at("k1")).toBe(START + 60 * DAY);

    at(START + 62 * DAY);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("real body");
    expect(await stored_at("k1")).toBe(START + 62 * DAY);
  });

  it("still slides the age of authenticated text forward", async () => {
    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);
    at(START + 2 * DAY);

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("real body");
    expect(await stored_at("k1")).toBe(START + 2 * DAY);
  });

  it("treats older entries without a sender like unverified text", async () => {
    await set_cached_ratchet_plaintext("k1", "older body");

    for (let day = 2; day <= 90; day += 30) {
      at(START + day * DAY);
      expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe(
        "older body",
      );
      expect(is_unauthenticated_plaintext("older body", "k1")).toBe(true);
      expect(await stored_at("k1")).toBe(START);
    }

    at(START + 91 * DAY);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBeNull();
    expect(h.store.has(await cache_id("k1"))).toBe(false);
  });

  it("starts a fresh age once authenticated text replaces an older entry", async () => {
    await set_cached_ratchet_plaintext("k1", "older body");
    at(START + 60 * DAY);
    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);

    expect(await stored_at("k1")).toBe(START + 60 * DAY);
    expect(await get_authenticated_ratchet_plaintext("k1", ALICE)).toBe(
      "real body",
    );
  });

  it("ages unverified text from when it was first seen", async () => {
    await set_cached_ratchet_plaintext(
      "k1",
      "lane body",
      true,
      ALICE,
      false,
      undefined,
      {
        sent_at: START,
      },
    );
    const id = await cache_id("k1");

    h.store.set(id, {
      ...(h.store.get(id) as object),
      stored_at: START + 50 * DAY,
    });

    at(START + 89 * DAY);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("lane body");

    at(START + 91 * DAY);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBeNull();
  });

  it("counts a missing, broken or future age from the next read", async () => {
    const broken: [string, unknown][] = [
      ["k1", START + 1000 * DAY],
      ["k2", null],
      ["k3", "soon"],
      ["k4", undefined],
    ];

    for (const [message_id, stamp] of broken) {
      await set_cached_ratchet_plaintext(message_id, "lane body", true, ALICE);
      const id = await cache_id(message_id);
      const value = { ...(h.store.get(id) as object), stored_at: stamp };

      delete (value as { first_seen?: unknown }).first_seen;
      if (stamp === undefined)
        delete (value as { stored_at?: unknown }).stored_at;
      h.store.set(id, value);
      h.store.delete(await seen_id(message_id));
    }

    await set_cached_ratchet_plaintext("k5", "real body", false, ALICE);
    const real_id = await cache_id("k5");

    h.store.set(real_id, {
      ...(h.store.get(real_id) as object),
      stored_at: START + 1000 * DAY,
    });

    at(START + 500 * DAY);

    for (const [message_id] of broken) {
      expect(await get_cached_ratchet_plaintext(message_id, ALICE)).toBe(
        "lane body",
      );
      expect(await stored_at(message_id)).toBe(START + 500 * DAY);
    }

    expect(await get_cached_ratchet_plaintext("k5", ALICE)).toBe("real body");
    expect(await stored_at("k5")).toBe(START + 500 * DAY);

    at(START + 591 * DAY);

    for (const [message_id] of broken) {
      expect(await get_cached_ratchet_plaintext(message_id, ALICE)).toBeNull();
    }
  });

  it("keeps the first age when unverified text is written over a broken age", async () => {
    await set_cached_ratchet_plaintext("k1", "first body", true, ALICE);
    const id = await cache_id("k1");
    const broken = {
      ...(h.store.get(id) as object),
      stored_at: START + 1000 * DAY,
    };

    delete (broken as { first_seen?: unknown }).first_seen;
    h.store.set(id, broken);
    h.store.delete(await seen_id("k1"));

    at(START + 10 * DAY);
    await set_cached_ratchet_plaintext("k1", "second body", true, ALICE);

    expect(await stored_at("k1")).toBe(START + 10 * DAY);
  });

  it("lets a read skip unverified text and older entries but not authenticated text", async () => {
    await set_cached_ratchet_plaintext("k1", "lane body", true, ALICE);
    await set_cached_ratchet_plaintext("k2", "real body", false, ALICE);
    await set_cached_ratchet_plaintext("k3", "older body");

    const skip = { skip_unverified: true };

    expect(await get_cached_ratchet_plaintext("k1", ALICE, skip)).toBeNull();
    expect(await get_cached_ratchet_plaintext("k2", ALICE, skip)).toBe(
      "real body",
    );
    expect(
      await get_cached_ratchet_plaintext("k3", undefined, skip),
    ).toBeNull();
    expect(await get_cached_ratchet_plaintext("k3")).toBe("older body");
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("lane body");
  });

  it("never reports a key or delivery from an older entry without a sender", async () => {
    h.store.set(await cache_id("k1"), {
      plaintext: "older body",
      stored_at: START,
      sender_identity_key: "older-key",
      delivery: "older-delivery",
    });

    expect(await get_cached_ratchet_sender_key("k1", ALICE)).toBeNull();
    expect(await get_cached_ratchet_delivery("k1", ALICE)).toBeNull();
    expect(await get_cached_ratchet_delivery("k1")).toBeNull();
  });

  it("answers an authenticated read from the entry it checked", async () => {
    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);
    const id = await cache_id("k1");

    vi.mocked(encrypted_get).mockImplementationOnce(async (key: string) => {
      const value = h.store.get(key);

      h.store.set(id, {
        plaintext: "lane body",
        stored_at: START,
        unauthenticated: true,
        sender: ALICE.sender,
        conversation_id: ALICE.conversation_id,
      });

      return JSON.parse(JSON.stringify(value ?? null));
    });

    expect(await get_authenticated_ratchet_plaintext("k1", ALICE)).not.toBe(
      "lane body",
    );
  });

  it("keeps the first age of unverified text when an older tab refreshes it", async () => {
    await set_cached_ratchet_plaintext("k1", "lane body", true, ALICE);
    h.store.set(await cache_id("k2"), {
      plaintext: "older lane body",
      stored_at: START,
      unauthenticated: true,
      sender: ALICE.sender,
      conversation_id: ALICE.conversation_id,
    });

    at(START + DAY);
    expect(await get_cached_ratchet_plaintext("k2", ALICE)).toBe(
      "older lane body",
    );

    at(START + 89 * DAY);

    for (const message_id of ["k1", "k2"]) {
      const id = await cache_id(message_id);

      h.store.set(id, {
        ...(h.store.get(id) as object),
        stored_at: START + 89 * DAY,
      });
    }

    at(START + 150 * DAY);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBeNull();
    expect(await get_cached_ratchet_plaintext("k2", ALICE)).toBeNull();
  });

  function land_during_first_read(id: string, value: object): void {
    vi.mocked(encrypted_get).mockImplementationOnce(async (key: string) => {
      const before = h.store.get(key);

      h.store.set(id, value);

      return before === undefined ? null : JSON.parse(JSON.stringify(before));
    });
  }

  it("keeps a concurrent write when a read repairs an entry", async () => {
    const id = await cache_id("k1");
    const real = {
      plaintext: "real body",
      stored_at: START,
      sender: ALICE.sender,
      conversation_id: ALICE.conversation_id,
    };

    h.store.set(id, { plaintext: "older body", stored_at: START + 1000 * DAY });
    land_during_first_read(id, real);
    await get_cached_ratchet_plaintext("k1", ALICE);

    expect(h.store.get(id)).toEqual(real);
  });

  it("keeps a concurrent write when a read drops an expired entry", async () => {
    await set_cached_ratchet_plaintext("k1", "old body", false, ALICE);
    const id = await cache_id("k1");

    at(START + 91 * DAY);
    const real = {
      plaintext: "new body",
      stored_at: START + 91 * DAY,
      sender: ALICE.sender,
      conversation_id: ALICE.conversation_id,
    };

    land_during_first_read(id, real);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBeNull();
    expect(h.store.get(id)).toEqual(real);
  });

  it("never writes unverified text over authenticated text that lands first", async () => {
    const id = await cache_id("k1");
    const real = {
      plaintext: "real body",
      stored_at: START,
      sender: ALICE.sender,
      conversation_id: ALICE.conversation_id,
    };

    h.store.set(id, {
      plaintext: "older lane body",
      stored_at: START,
      unauthenticated: true,
      sender: ALICE.sender,
      conversation_id: ALICE.conversation_id,
    });
    land_during_first_read(id, real);
    await set_cached_ratchet_plaintext("k1", "lane body", true, ALICE);

    expect(h.store.get(id)).toEqual(real);
  });
});

describe("ratchet plaintext cache bindings and first sight", () => {
  const ALICE = {
    sender: "alice@astermail.org",
    conversation_id: "conv-a",
    owner_id: "acct-a",
  };
  const MALLORY = {
    sender: "mallory@astermail.org",
    conversation_id: "conv-m",
    owner_id: "acct-a",
  };
  const START = 1_000_000_000_000;

  function at(time: number): void {
    vi.spyOn(Date, "now").mockReturnValue(time);
  }

  function older_tab_rewrite(id: string, plaintext: string): void {
    const entry = h.store.get(id) as Record<string, unknown>;

    h.store.set(id, {
      plaintext,
      stored_at: Date.now(),
      unauthenticated: true,
      sender: entry.sender,
      conversation_id: entry.conversation_id,
    });
  }

  beforeEach(() => {
    h.store.clear();
    h.state.uid = "acct-a";
    clear_ratchet_verification_status();
    at(START);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("never carries an older entry's opening or keys into a write from the sender it was handed to", async () => {
    const id = await cache_id("k1");

    h.store.set(id, {
      plaintext: "older body",
      stored_at: START,
      sent_at: START - 30 * DAY,
      account_unbound: true,
      sender_identity_key: "older-key",
      delivery: "older-delivery",
    });

    expect(await get_cached_ratchet_plaintext("k1", MALLORY)).toBe(
      "older body",
    );
    expect(await read_cached_opening("k1", MALLORY)).toMatchObject({
      sent_at: undefined,
    });

    await set_cached_ratchet_plaintext(
      "k1",
      "mallory body",
      false,
      MALLORY,
      false,
      undefined,
      { account_unbound: true, sent_at: START },
    );

    expect(await read_cached_opening("k1", MALLORY)).toEqual({
      downgraded: false,
      account_unbound: true,
      sent_at: START,
    });
    expect(await get_cached_ratchet_sender_key("k1", MALLORY)).toBeNull();
    expect(await get_cached_ratchet_delivery("k1", MALLORY)).toBeNull();
  });

  it("keeps an entry handed to a sender unverified even without its unauthenticated mark", async () => {
    const id = await cache_id("k1");

    h.store.set(id, { plaintext: "older body", stored_at: START });
    await get_cached_ratchet_plaintext("k1", MALLORY);

    const claimed = { ...(h.store.get(id) as object) };

    delete (claimed as { unauthenticated?: boolean }).unauthenticated;
    h.store.set(id, claimed);
    clear_ratchet_verification_status();

    expect(await get_authenticated_ratchet_plaintext("k1", MALLORY)).toBeNull();
    expect(await get_cached_ratchet_plaintext("k1", MALLORY)).toBe(
      "older body",
    );
    expect(is_unauthenticated_plaintext("older body", "k1")).toBe(true);
    expect(is_trusted_ratchet_plaintext("older body", "k1")).toBe(false);
  });

  it("never inherits a sender key from an entry without a sender", async () => {
    h.store.set(await cache_id("k1"), {
      plaintext: "older body",
      stored_at: START,
      sender_identity_key: "older-key",
    });

    await set_cached_ratchet_plaintext("k1", "escrow body", false, ALICE);

    expect(await get_cached_ratchet_sender_key("k1", ALICE)).toBeNull();
    expect(h.store.get(await cache_id("k1"))).not.toHaveProperty(
      "sender_identity_key",
    );
  });

  it("expires unverified text on time even when an older tab keeps rewriting it", async () => {
    const id = await cache_id("k1");

    await set_cached_ratchet_plaintext("k1", "escrow body", true, ALICE);

    for (let day = 80; day <= 160; day += 80) {
      at(START + day * DAY);
      older_tab_rewrite(id, "escrow body");
    }

    at(START + 170 * DAY);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBeNull();
    expect(h.store.has(id)).toBe(false);
    expect(h.store.has(await seen_id("k1"))).toBe(false);
  });

  it("keeps the first sight of text an older tab wrote once a read has seen it", async () => {
    const id = await cache_id("k1");

    h.store.set(id, {
      plaintext: "escrow body",
      stored_at: START,
      unauthenticated: true,
      sender: ALICE.sender,
      conversation_id: ALICE.conversation_id,
    });

    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("escrow body");

    for (let day = 30; day <= 90; day += 30) {
      at(START + day * DAY);
      older_tab_rewrite(id, "escrow body");
      await set_cached_ratchet_plaintext("k1", "escrow body", true, ALICE);
    }

    at(START + 91 * DAY);
    expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBeNull();
  });

  it("records first sight once and drops it when authenticated text arrives", async () => {
    await set_cached_ratchet_plaintext("k1", "lane body", true, ALICE);
    const seen = await seen_id("k1");

    expect(h.store.has(seen)).toBe(true);

    const writes = vi.mocked(encrypted_set).mock.calls.length;

    for (let day = 1; day <= 10; day += 1) {
      at(START + day * DAY);
      expect(await get_cached_ratchet_plaintext("k1", ALICE)).toBe("lane body");
    }

    expect(vi.mocked(encrypted_set).mock.calls.length).toBe(writes);

    await set_cached_ratchet_plaintext("k1", "real body", false, ALICE);

    expect(h.store.has(seen)).toBe(false);
    expect(await get_authenticated_ratchet_plaintext("k1", ALICE)).toBe(
      "real body",
    );
  });

  it("keeps the downgrade mark when another write lands during the swap", async () => {
    await set_cached_ratchet_plaintext("k1", "body", false, ALICE, false, "k", {
      account_unbound: true,
      sent_at: START,
    });
    const id = await cache_id("k1");
    const concurrent = { ...(h.store.get(id) as object), stored_at: START + 1 };

    vi.mocked(encrypted_get).mockImplementationOnce(async (key: string) => {
      const before = h.store.get(key);

      h.store.set(id, concurrent);

      return before === undefined ? null : JSON.parse(JSON.stringify(before));
    });
    await mark_cached_downgraded("k1", ALICE);

    expect(h.store.get(id)).toMatchObject({
      stored_at: START + 1,
      downgraded: true,
    });
  });
});

describe("plaintext of deleted mail", () => {
  beforeEach(() => {
    h.store.clear();
    h.state.uid = "acct-a";
  });

  it("removes every stored opening of a deleted message and keeps the rest", async () => {
    await set_cached_ratchet_plaintext("mail-1:key:0", "deleted text");
    await set_cached_ratchet_plaintext("mail-2:key:0", "kept text");

    await forget_deleted_plaintext(["mail-1"]);

    expect(h.store.has(await cache_id("mail-1:key:0"))).toBe(false);
    expect(h.store.has(await cache_id("mail-2:key:0"))).toBe(true);
  });
});
