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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  store: new Map<string, unknown>(),
  live: "account-a" as string | null,
  is_storage_failing: false,
  is_unreadable: false,
  can_replace: false,
  is_vault_current: true,
  write_gate: null as Promise<void> | null,
}));

vi.mock("@/services/crypto/encrypted_storage", () => ({
  encrypted_get: async (key: string) => {
    if (mocks.is_storage_failing) throw new Error("storage");
    if (mocks.is_unreadable) return null;

    return mocks.store.get(key) ?? null;
  },
  encrypted_has: async (key: string) => {
    if (mocks.is_storage_failing) throw new Error("storage");

    return mocks.store.has(key);
  },
  encrypted_update: async (
    key: string,
    build: (current: unknown) => unknown,
  ) => {
    if (mocks.is_storage_failing) throw new Error("storage");
    if (mocks.write_gate) await mocks.write_gate;

    mocks.store.set(key, build(mocks.store.get(key) ?? null));
  },
  encrypted_replace_unopenable: async (
    key: string,
    value: unknown,
    still_allowed: () => boolean,
  ) => {
    if (!mocks.can_replace || !still_allowed()) return false;

    mocks.store.set(key, value);
    mocks.is_unreadable = false;

    return true;
  },
}));
vi.mock("@/services/crypto/session_opening_replacement", () => ({
  loaded_vault_guard: () => () => mocks.is_vault_current,
}));
vi.mock("./compose_owner", () => ({ live_account_id: () => mocks.live }));

import {
  clear_draft_options,
  clear_remembered_draft_options,
  find_missing_draft_options,
  forget_draft_options,
  note_draft_options_saved,
  open_draft_options,
  recall_draft_options,
  settle_saved_draft_options,
} from "./draft_options_record";

const message_expires_at = "2027-03-01T10:00:00.000Z";
const message_password = "swordfish-4821";
const saved = { message_expires_at, message_password };
const NONE = { expiry: false, password: false };
const BOTH = { expiry: true, password: true };
const DAY_MS = 24 * 60 * 60 * 1000;
const KEY = "draft_options_index_account-a";

interface StoredEntry {
  draft_id: string;
  at: number;
}

function entries(key = KEY): StoredEntry[] {
  return (
    (mocks.store.get(key) as { entries: StoredEntry[] } | undefined)?.entries ??
    []
  );
}

beforeEach(() => {
  mocks.store.clear();
  mocks.live = "account-a";
  mocks.is_storage_failing = false;
  mocks.is_unreadable = false;
  mocks.can_replace = false;
  mocks.is_vault_current = true;
  mocks.write_gate = null;
  clear_remembered_draft_options();
});

afterEach(() => {
  vi.useRealTimers();
});

describe("the record of drafts saved with an expiry or a password", () => {
  it("reports a draft that no longer has either, every time", async () => {
    await note_draft_options_saved("d1", saved);

    expect(await find_missing_draft_options("d1", {})).toEqual(BOTH);
    expect(await find_missing_draft_options("d1", {})).toEqual(BOTH);
    expect(entries()).toHaveLength(1);
  });

  it.each([
    [
      "password",
      { expires_at: message_expires_at },
      { expiry: false, password: true },
    ],
    [
      "expiry",
      { expiry_password: message_password },
      { expiry: true, password: false },
    ],
  ])(
    "reports a draft that lost only its %s",
    async (_label, present, missing) => {
      await note_draft_options_saved("d1", saved);

      expect(await find_missing_draft_options("d1", present)).toEqual(missing);
      expect(await find_missing_draft_options("d1", present)).toEqual(missing);
    },
  );

  it("stays quiet when the draft still has both", async () => {
    await note_draft_options_saved("d1", saved);

    expect(
      await find_missing_draft_options("d1", {
        expires_at: message_expires_at,
        expiry_password: message_password,
      }),
    ).toEqual(NONE);
    expect(entries()).toHaveLength(1);
  });

  it("keeps nothing for a draft without them", async () => {
    await note_draft_options_saved("d1", {});

    expect(mocks.store.size).toBe(0);
    expect(await find_missing_draft_options("d1", {})).toEqual(NONE);
  });

  it("survives a save from a tab that never had them", async () => {
    await note_draft_options_saved("d1", saved);
    await note_draft_options_saved("d1", {});
    await settle_saved_draft_options({
      draft_id: "d1",
      previous_id: "d1",
      known: NONE,
      saved: NONE,
    });

    expect(await find_missing_draft_options("d1", {})).toEqual(BOTH);
  });

  it("keeps the password when a later save adds only an expiry", async () => {
    await note_draft_options_saved("d1", { message_password });
    await note_draft_options_saved("d1", { message_expires_at });

    expect(await find_missing_draft_options("d1", {})).toEqual(BOTH);
  });

  it("stays quiet after the person removes them", async () => {
    await note_draft_options_saved("d1", saved);
    await settle_saved_draft_options({
      draft_id: "d1",
      known: BOTH,
      saved: NONE,
    });

    expect(await find_missing_draft_options("d1", {})).toEqual(NONE);
    expect(entries()).toEqual([]);
  });

  it("keeps the other option when the person removes one", async () => {
    await note_draft_options_saved("d1", saved);
    await clear_draft_options("d1", { expiry: true, password: false });

    expect(await find_missing_draft_options("d1", {})).toEqual({
      expiry: false,
      password: true,
    });
  });

  it("follows a draft that is saved again under a new id", async () => {
    await note_draft_options_saved("d1", saved);
    await settle_saved_draft_options({
      draft_id: "d2",
      previous_id: "d1",
      known: NONE,
      saved: NONE,
    });

    expect(await find_missing_draft_options("d2", {})).toEqual(BOTH);
  });

  it("keeps a draft that is still being saved past 180 days", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-10-01T12:00:00Z"));
    await note_draft_options_saved("d1", saved);
    await note_draft_options_saved("d2", saved);
    vi.setSystemTime(Date.now() + 100 * DAY_MS);
    await note_draft_options_saved("d1", saved);
    vi.setSystemTime(Date.now() + 100 * DAY_MS);

    expect(await find_missing_draft_options("d1", {})).toEqual(BOTH);
    expect(await find_missing_draft_options("d2", {})).toEqual(NONE);
  });

  it("says it does not know, and does not throw, when storage fails", async () => {
    await note_draft_options_saved("d1", saved);
    mocks.is_storage_failing = true;

    await expect(find_missing_draft_options("d1", {})).resolves.toBeNull();
    await expect(
      note_draft_options_saved("d2", saved),
    ).resolves.toBeUndefined();
    await expect(forget_draft_options("d1")).resolves.toBeUndefined();

    mocks.is_storage_failing = false;
    expect(await find_missing_draft_options("d1", {})).toEqual(BOTH);
  });

  it("forgets a draft that is sent or deleted", async () => {
    await note_draft_options_saved("d1", saved);
    await forget_draft_options("d1");

    expect(entries()).toEqual([]);
  });

  it("stores the draft id and which options were set, not their values", async () => {
    await note_draft_options_saved("d1", saved);

    const stored = JSON.stringify([...mocks.store]);

    expect(stored).not.toContain(message_password);
    expect(stored).not.toContain(message_expires_at);
    expect(entries()).toEqual([
      { draft_id: "d1", expiry: true, password: true, at: expect.any(Number) },
    ]);
  });

  it("keeps each account's drafts apart", async () => {
    await note_draft_options_saved("d1", saved, "account-a");
    mocks.live = "account-b";

    expect(await find_missing_draft_options("d1", {})).toEqual(NONE);
    expect(entries()).toHaveLength(1);
  });

  it.each([[null], ["account-b"]])(
    "does nothing for account-a while the open account is %j",
    async (live) => {
      mocks.live = live;
      await note_draft_options_saved("d1", saved, "account-a");

      expect(mocks.store.size).toBe(0);
    },
  );

  it("keeps the newest 200 drafts", async () => {
    for (let i = 0; i < 205; i++) {
      await note_draft_options_saved(`d${i}`, saved);
    }

    expect(entries()).toHaveLength(200);
    expect(entries()[0].draft_id).toBe("d5");
    expect(entries().at(-1)?.draft_id).toBe("d204");
  });

  it.each([[12], ["text"], [{ entries: "x" }], [{ entries: [null, 3, {}] }]])(
    "reads the malformed value %j as empty",
    async (value) => {
      mocks.store.set(KEY, value);

      expect(await find_missing_draft_options("d1", {})).toEqual(NONE);
      await note_draft_options_saved("d1", saved);
      expect(entries()).toHaveLength(1);
    },
  );
});

describe("looking a draft up for an account that is not open", () => {
  it.each([[null], ["account-b"]])(
    "says it does not know while the open account is %j",
    async (live) => {
      mocks.live = live;

      expect(await find_missing_draft_options("d1", {}, "account-a")).toBeNull();
    },
  );
});

describe("opening a draft", () => {
  const present = {
    expires_at: message_expires_at,
    expiry_password: message_password,
  };

  it("starts a record for options that were set on another device", async () => {
    expect(await open_draft_options("open-1", present)).toEqual(NONE);

    expect(await find_missing_draft_options("open-1", {})).toEqual(BOTH);
  });

  it("keeps nothing for an ordinary draft", async () => {
    expect(await open_draft_options("open-2", {})).toEqual(NONE);
    await find_missing_draft_options("open-2", {});

    expect(mocks.store.size).toBe(0);
    expect(recall_draft_options("open-2", {}).missing).toEqual(NONE);
  });

  it("keeps a recorded password that the opened draft no longer has", async () => {
    const password_only = { expiry: false, password: true };

    await note_draft_options_saved("open-3", { message_password });

    expect(
      await open_draft_options("open-3", { expires_at: message_expires_at }),
    ).toEqual(password_only);
    expect(await find_missing_draft_options("open-3", {})).toEqual(BOTH);
    expect(
      await open_draft_options("open-3", { expires_at: message_expires_at }),
    ).toEqual(password_only);
  });

  it("remembers what was missing when storage stops answering", async () => {
    await note_draft_options_saved("open-4", saved);
    await open_draft_options("open-4", {});
    mocks.is_storage_failing = true;

    expect(await open_draft_options("open-4", {})).toEqual(NONE);
    expect(recall_draft_options("open-4", {}).missing).toEqual(BOTH);
    expect(recall_draft_options("open-4", present).missing).toEqual(NONE);
  });

  it("answers before its own write finishes", async () => {
    let release: () => void = () => undefined;

    await note_draft_options_saved("open-5", { message_password });
    mocks.write_gate = new Promise<void>((resolve) => {
      release = resolve;
    });

    try {
      expect(
        await open_draft_options("open-5", { expires_at: message_expires_at }),
      ).toEqual({ expiry: false, password: true });
    } finally {
      release();
    }
  });

  it("keeps what was missing for each account", async () => {
    await note_draft_options_saved("open-6", saved, "account-a");
    await open_draft_options("open-6", {}, "account-a");

    expect(recall_draft_options("open-6", {}, "account-a").missing).toEqual(
      BOTH,
    );
    expect(recall_draft_options("open-6", {}, "account-b").missing).toEqual(
      NONE,
    );
  });

  it("follows the draft to a new id", async () => {
    await note_draft_options_saved("open-7", saved);
    await open_draft_options("open-7", {});
    await settle_saved_draft_options({
      draft_id: "open-8",
      previous_id: "open-7",
      known: NONE,
      saved: NONE,
    });

    expect(recall_draft_options("open-8", {}).missing).toEqual(BOTH);
  });

  it("drops what the person agreed to send without", async () => {
    await note_draft_options_saved("open-9", saved);
    await open_draft_options("open-9", {});
    await clear_draft_options("open-9", { expiry: true, password: false });

    expect(recall_draft_options("open-9", {}).missing).toEqual({
      expiry: false,
      password: true,
    });
  });
});

describe("a record that cannot be read", () => {
  async function lose_record() {
    await note_draft_options_saved("d1", saved);
    clear_remembered_draft_options();
    mocks.is_unreadable = true;
    mocks.can_replace = true;
  }

  it("starts an empty record and still says it does not know", async () => {
    await lose_record();

    expect(await find_missing_draft_options("d1", {})).toBeNull();
    expect(entries()).toEqual([]);
    expect(mocks.is_unreadable).toBe(false);
    expect(await find_missing_draft_options("d1", {})).toBeNull();
    expect(await find_missing_draft_options("d9", {})).toBeNull();
    expect(recall_draft_options("d1", {}).is_complete).toBe(false);
  });

  it("no longer trusts what it knew about drafts opened before", async () => {
    await note_draft_options_saved("d1", saved);
    await open_draft_options("d1", {});
    await open_draft_options("d2", {});
    expect(recall_draft_options("d1", {})).toEqual({
      missing: BOTH,
      is_complete: true,
    });

    mocks.is_unreadable = true;
    mocks.can_replace = true;
    await open_draft_options("d3", {});

    expect(recall_draft_options("d1", {})).toEqual({
      missing: BOTH,
      is_complete: false,
    });
    expect(recall_draft_options("d2", {})).toEqual({
      missing: NONE,
      is_complete: false,
    });
  });

  it("records options again after it starts over", async () => {
    await lose_record();
    await note_draft_options_saved("d2", saved);
    clear_remembered_draft_options();

    expect(entries().map((entry) => entry.draft_id)).toEqual(["d2"]);
    expect(await find_missing_draft_options("d2", {})).toEqual(BOTH);
    expect(await find_missing_draft_options("d1", {})).toBeNull();
  });

  it("trusts the new record once every older draft aged out", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(new Date("2026-10-01T12:00:00Z"));
    await lose_record();
    expect(await find_missing_draft_options("d1", {})).toBeNull();

    vi.setSystemTime(new Date("2030-10-01T12:00:00Z"));
    expect(await find_missing_draft_options("d1", {})).toEqual(NONE);
  });

  it("leaves the record alone when the keys belong to someone else", async () => {
    await lose_record();
    mocks.is_vault_current = false;

    expect(await find_missing_draft_options("d1", {})).toBeNull();
    expect(entries().map((entry) => entry.draft_id)).toEqual(["d1"]);
  });

  it("leaves the record alone when storage fails", async () => {
    await lose_record();
    mocks.is_storage_failing = true;

    expect(await find_missing_draft_options("d1", {})).toBeNull();
    expect(entries().map((entry) => entry.draft_id)).toEqual(["d1"]);
  });

  it("leaves a record alone that storage does not let it replace", async () => {
    await note_draft_options_saved("d1", saved);
    clear_remembered_draft_options();
    mocks.is_unreadable = true;

    expect(await find_missing_draft_options("d1", {})).toBeNull();
    expect(recall_draft_options("d1", {})).toEqual({
      missing: NONE,
      is_complete: false,
    });

    await note_draft_options_saved("d2", saved);
    await clear_draft_options("d1", BOTH);
    expect(entries().map((entry) => entry.draft_id)).toEqual(["d1"]);
  });

  it("treats an absent record as nothing missing", async () => {
    mocks.is_unreadable = true;

    expect(await find_missing_draft_options("d1", {})).toEqual(NONE);
    expect(recall_draft_options("d1", {}).is_complete).toBe(true);
  });
});

describe("what this session remembers", () => {
  it("answers for an ordinary draft once it was opened", async () => {
    expect(recall_draft_options("d1", {}).is_complete).toBe(false);
    await open_draft_options("d1", {});

    expect(recall_draft_options("d1", {})).toEqual({
      missing: NONE,
      is_complete: true,
    });
  });

  it("answers for an ordinary draft once it was saved", async () => {
    await note_draft_options_saved("d1", {});

    expect(recall_draft_options("d1", {})).toEqual({
      missing: NONE,
      is_complete: true,
    });
  });

  it.each([["is_storage_failing"], ["is_unreadable"]] as const)(
    "keeps the options of a save that was not recorded: %s",
    async (flag) => {
      mocks.store.set(KEY, { version: 1, entries: [] });
      mocks[flag] = true;
      await note_draft_options_saved("d1", saved);

      expect(await find_missing_draft_options("d1", {})).toBeNull();
      expect(recall_draft_options("d1", {})).toEqual({
        missing: BOTH,
        is_complete: false,
      });
    },
  );

  it("is cleared on sign-out", async () => {
    await note_draft_options_saved("d1", saved);
    clear_remembered_draft_options();

    expect(recall_draft_options("d1", {})).toEqual({
      missing: NONE,
      is_complete: false,
    });
  });

  it("is cleared when another account opens", async () => {
    await note_draft_options_saved("d1", saved, "account-a");
    mocks.live = "account-b";
    recall_draft_options("d1", {});
    mocks.live = "account-a";

    expect(recall_draft_options("d1", {})).toEqual({
      missing: NONE,
      is_complete: false,
    });
  });

  it("holds which options were set, not their values", async () => {
    mocks.is_storage_failing = true;
    await note_draft_options_saved("d1", saved);
    const recalled = JSON.stringify(recall_draft_options("d1", {}));

    expect(recalled).not.toContain(message_password);
    expect(recalled).not.toContain(message_expires_at);
  });
});
