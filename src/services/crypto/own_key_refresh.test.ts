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
import type { EncryptedVault } from "./key_manager";
import type { RatchetKeySet } from "./key_manager_core";

import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import * as openpgp from "openpgp";

const state = vi.hoisted(() => ({
  server_vault: null as EncryptedVault | null,
  sealed: "sealed-1",
  opens: true,
  memory: null as EncryptedVault | null,
  passphrase: "pass" as string | null,
  stored: [] as EncryptedVault[],
  requests: 0,
  epoch: 0,
  owner: "user-own-refresh" as string | null,
  gate: null as Promise<void> | null,
  fails: false,
  on_keys_read: null as (() => void) | null,
  on_store: null as (() => void) | null,
}));

vi.mock("../api/client", () => ({
  api_client: {
    get: vi.fn(async () => {
      state.requests++;

      const sealed = state.sealed;

      if (state.gate) await state.gate;
      if (state.fails) return { error: "network" };

      return { data: { encrypted_vault: sealed, vault_nonce: "nonce" } };
    }),
  },
}));

vi.mock("../account_manager", () => ({
  get_current_account: async () => ({ user: { id: "user-own-refresh" } }),
}));

vi.mock("./key_manager", () => ({
  decrypt_vault: vi.fn(async () => {
    if (!state.opens) throw new Error("wrong secret");

    return state.server_vault;
  }),
}));

vi.mock("./memory_key_store", () => ({
  get_passphrase_from_memory: () => state.passphrase,
  get_vault_from_memory: () => state.memory,
  get_vault_account_epoch: () => state.epoch,
  is_vault_owned_by: (user_id: string) =>
    state.owner === null || state.owner === user_id,
  store_vault_in_memory: vi.fn(async (vault: EncryptedVault) => {
    state.stored.push(vault);
    state.memory = vault;
    state.on_store?.();
  }),
}));

vi.mock("./own_identity_keys", async (import_original) => {
  const actual = await import_original<typeof import("./own_identity_keys")>();

  return {
    ...actual,
    read_own_identity_keys: async (
      ...args: Parameters<typeof actual.read_own_identity_keys>
    ) => {
      const own = await actual.read_own_identity_keys(...args);

      state.on_keys_read?.();

      return own;
    },
  };
});

import { read_own_identity_keys } from "./own_identity_keys";
import {
  refresh_own_keys_once,
  reset_own_key_refresh_state,
} from "./own_key_refresh";
import { pin_vault_generation } from "./vault_generation";
import {
  adopt_own_key_vault,
  adopt_refreshed_vault,
  fetch_refreshed_vault,
  fetch_vault_for_own_keys,
  reset_vault_refresh_state,
} from "./vault_refresh";
import { with_vault_write_lock } from "./vault_write_lock";

interface TestKey {
  privateKey: string;
  publicKey: string;
}

let first_key: TestKey;
let renewed_key: TestKey;
let other_key: TestKey;
let renewed_fingerprint = "";
let sealed_counter = 1;

async function make_key(date: Date): Promise<TestKey> {
  return openpgp.generateKey({
    type: "ecc",
    curve: "curve25519Legacy",
    userIDs: [{ email: "owner@astermail.org" }],
    format: "armored",
    date,
  });
}

function vault_at(generation: number, identity: string): EncryptedVault {
  return {
    identity_key: "id",
    vault_generation: generation,
    ratchet_identity_public: identity,
  } as unknown as EncryptedVault;
}

function ratchet_set(name: string): RatchetKeySet {
  return {
    ratchet_identity_key: `${name}-secret`,
    ratchet_identity_public: `${name}-public`,
    ratchet_signed_prekey: `${name}-prekey-secret`,
    ratchet_signed_prekey_public: `${name}-prekey-public`,
  } as RatchetKeySet;
}

function own_vault(
  identity: TestKey,
  previous: TestKey[],
  extra: Partial<EncryptedVault> = {},
): EncryptedVault {
  return {
    identity_key: identity.privateKey,
    previous_keys: previous.map((key) => key.privateKey),
    vault_generation: 5,
    ...ratchet_set("live"),
    ...extra,
  } as unknown as EncryptedVault;
}

function hold(vault: EncryptedVault): void {
  state.memory = vault;
  pin_vault_generation("user-own-refresh", vault);
}

function serve(vault: EncryptedVault): void {
  sealed_counter++;
  state.sealed = `sealed-${sealed_counter}`;
  state.server_vault = vault;
}

function gate(): () => void {
  let open: () => void = () => {};

  state.gate = new Promise<void>((resolve) => {
    open = resolve;
  });

  return open;
}

beforeAll(async () => {
  first_key = await make_key(new Date("2024-01-01T00:00:00.000Z"));
  renewed_key = await make_key(new Date("2025-01-01T00:00:00.000Z"));
  other_key = await make_key(new Date("2025-06-01T00:00:00.000Z"));
  renewed_fingerprint = (
    await openpgp.readKey({ armoredKey: renewed_key.publicKey })
  )
    .getFingerprint()
    .toLowerCase();
}, 30000);

beforeEach(() => {
  reset_vault_refresh_state();
  reset_own_key_refresh_state();
  sealed_counter++;
  state.sealed = `sealed-${sealed_counter}`;
  state.stored = [];
  state.requests = 0;
  state.opens = true;
  state.passphrase = "pass";
  state.epoch = 0;
  state.owner = "user-own-refresh";
  state.gate = null;
  state.fails = false;
  state.on_keys_read = null;
  state.on_store = null;
  state.memory = vault_at(5, "current-identity");
  pin_vault_generation("user-own-refresh", state.memory);
});

afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
});

describe("refresh_own_keys_once", () => {
  it("adopts a newer vault", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key], ratchet_set("renewed")));

    expect(await refresh_own_keys_once("served-a")).toBe(true);
    expect(state.stored).toHaveLength(1);
    expect(state.stored[0].ratchet_identity_public).toBe("renewed-public");
    expect(state.stored[0].previous_keys).toEqual([renewed_key.privateKey]);
  });

  it("shares one request between concurrent callers", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    expect(
      await Promise.all([
        refresh_own_keys_once("served-a"),
        refresh_own_keys_once("served-a"),
        refresh_own_keys_once("served-a"),
      ]),
    ).toEqual([true, true, true]);
    expect(state.requests).toBe(1);
    expect(state.stored).toHaveLength(1);
  });

  it("refuses an older copy of the vault and does not ask again", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    state.server_vault = vault_at(2, "old-identity");

    expect(await refresh_own_keys_once("served-a")).toBe(false);

    vi.setSystemTime(Date.now() + 60 * 60 * 1000);
    state.server_vault = vault_at(6, "new-identity");

    expect(await refresh_own_keys_once("served-a")).toBe(false);
    expect(state.requests).toBe(1);
    expect(state.stored).toHaveLength(0);
  });

  it("refuses a vault that the user's secret does not open", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    state.server_vault = vault_at(6, "new-identity");
    state.opens = false;

    expect(await refresh_own_keys_once("served-a")).toBe(false);

    vi.setSystemTime(Date.now() + 60 * 60 * 1000);

    expect(await refresh_own_keys_once("served-a")).toBe(false);
    expect(state.requests).toBe(1);
    expect(state.stored).toHaveLength(0);
  });

  it("stops asking once many different keys were served", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    state.server_vault = vault_at(2, "old-identity");

    for (let index = 0; index < 40; index++) {
      vi.setSystemTime(Date.now() + 60 * 60 * 1000);

      expect(await refresh_own_keys_once(`served-${index}`)).toBe(false);
    }

    expect(state.requests).toBe(16);
    expect(state.stored).toHaveLength(0);
  });
});

describe("own keys renewed elsewhere", () => {
  it("stores a copy that adds a newer own key", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(true);
    expect(state.stored).toHaveLength(1);
    expect(state.stored[0].previous_keys).toEqual([renewed_key.privateKey]);
    expect((await read_own_identity_keys(state.memory)).current).toBe(
      renewed_fingerprint,
    );
  });

  it("stores a copy whose newer own key took the place of the first", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(renewed_key, [first_key]));

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(true);
    expect(state.stored).toHaveLength(1);
    expect(state.stored[0].identity_key).toBe(renewed_key.privateKey);
    expect((await read_own_identity_keys(state.memory)).current).toBe(
      renewed_fingerprint,
    );
  });

  it("keeps ratchet keys that only the copy in memory holds", async () => {
    hold(
      own_vault(first_key, [], {
        ...ratchet_set("live"),
        ratchet_signed_prekey: "newer-prekey-secret",
        ratchet_signed_prekey_public: "newer-prekey-public",
        ratchet_previous_keys: [ratchet_set("old-1"), ratchet_set("old-2")],
      }),
    );
    serve(
      own_vault(first_key, [renewed_key], {
        ratchet_previous_keys: [ratchet_set("old-1")],
      }),
    );

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(true);
    expect(state.stored).toHaveLength(1);

    const kept = state.stored[0].ratchet_previous_keys ?? [];

    expect(kept.map((set) => set.ratchet_signed_prekey).sort()).toEqual([
      "newer-prekey-secret",
      "old-1-prekey-secret",
      "old-2-prekey-secret",
    ]);
    expect(state.stored[0].previous_keys).toEqual([renewed_key.privateKey]);
  });

  it("keeps the copy in memory when it holds more own keys", async () => {
    hold(own_vault(first_key, [renewed_key]));
    serve(own_vault(first_key, []));

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(false);
    expect(state.stored).toHaveLength(0);
    expect(state.memory?.previous_keys).toEqual([renewed_key.privateKey]);
  });

  it("does not store a copy with other ratchet keys that holds other own keys", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(other_key, [], ratchet_set("renewed")));

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(false);
    expect(state.stored).toHaveLength(0);
  });

  it("does not store a copy with other ratchet keys that dropped an own key", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(renewed_key, [], ratchet_set("renewed")));

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(false);
    expect(state.stored).toHaveLength(0);
  });

  it("does not store a copy with other ratchet keys that adds no own key", async () => {
    hold(own_vault(renewed_key, [first_key]));
    serve(own_vault(first_key, [], ratchet_set("renewed")));

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(false);
    expect(state.stored).toHaveLength(0);
  });

  it("does not store a copy that holds other own keys", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(other_key, []));

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(false);
    expect(state.stored).toHaveLength(0);
  });

  it("does not store an older copy that adds an own key", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key], { vault_generation: 2 }));

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(false);
    expect(state.stored).toHaveLength(0);
  });

  it("does not store a copy while the session is locked", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));
    state.passphrase = null;

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(false);
    expect(state.stored).toHaveLength(0);
  });
});

describe("a vault fetched while unreadable mail is retried", () => {
  it("is not reused for the own keys", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, []));
    await fetch_refreshed_vault();
    serve(own_vault(first_key, [renewed_key]));

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(true);
    expect(state.requests).toBe(2);
    expect(state.stored).toHaveLength(1);
  });

  it("is left alone when it carries the ratchet keys in memory", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    expect(await adopt_refreshed_vault((await fetch_refreshed_vault())!)).toBe(
      true,
    );
    expect(state.stored).toHaveLength(0);
  });
});

describe("requests that bring no vault", () => {
  it("asks again after a failed request without repeating it at once", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));
    state.fails = true;

    for (let index = 0; index < 5; index++) {
      expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(false);
    }

    expect(state.requests).toBe(1);

    state.fails = false;
    vi.setSystemTime(Date.now() + 10 * 60 * 1000);

    expect(await refresh_own_keys_once(renewed_fingerprint)).toBe(true);
    expect(state.requests).toBe(2);
    expect(state.stored).toHaveLength(1);
  });
});

describe("session changes while a copy is taken over", () => {
  const saved_copy = "astermail_encrypted_vault_user-own-refresh";

  it("stores nothing when the session ends while own keys are compared", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    const { refreshed } = await fetch_vault_for_own_keys();

    state.on_keys_read = () => {
      state.epoch++;
    };

    expect(await adopt_own_key_vault(refreshed!)).toBe(false);
    expect(state.stored).toHaveLength(0);
    expect(localStorage.getItem(saved_copy)).toBeNull();
  });

  it("stores nothing when the session locks while own keys are compared", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    const { refreshed } = await fetch_vault_for_own_keys();

    state.on_keys_read = () => {
      state.passphrase = null;
    };

    expect(await adopt_own_key_vault(refreshed!)).toBe(false);
    expect(state.stored).toHaveLength(0);
    expect(localStorage.getItem(saved_copy)).toBeNull();
  });

  it("saves no copy when the session ends while the vault is stored", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    const { refreshed } = await fetch_vault_for_own_keys();

    state.on_store = () => {
      state.epoch++;
    };

    expect(await adopt_own_key_vault(refreshed!)).toBe(false);
    expect(localStorage.getItem(saved_copy)).toBeNull();
  });

  it("stores nothing when the session ends while another vault write runs", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    const { refreshed } = await fetch_vault_for_own_keys();
    let finish_write = () => {};
    let mark_started = () => {};
    const write_started = new Promise<void>((resolve) => {
      mark_started = resolve;
    });
    const other_write = with_vault_write_lock(
      () =>
        new Promise<void>((resolve) => {
          finish_write = resolve;
          mark_started();
        }),
    );
    const adopted = adopt_own_key_vault(refreshed!);

    await write_started;
    state.epoch++;
    finish_write();
    await other_write;

    expect(await adopted).toBe(false);
    expect(state.stored).toHaveLength(0);
    expect(localStorage.getItem(saved_copy)).toBeNull();
  });

  it("saves the copy when the session stays the same", async () => {
    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    const { refreshed } = await fetch_vault_for_own_keys();

    expect(await adopt_own_key_vault(refreshed!)).toBe(true);
    expect(localStorage.getItem(saved_copy)).not.toBeNull();
  });
});

describe("account changes", () => {
  it("stores nothing when the account changes during the request", async () => {
    const open = gate();

    hold(own_vault(first_key, []));
    serve(own_vault(first_key, [renewed_key]));

    const pending = refresh_own_keys_once(renewed_fingerprint);

    await vi.waitFor(() => expect(state.requests).toBe(1));
    state.epoch++;
    state.owner = "user-next";
    state.memory = own_vault(other_key, [], ratchet_set("next"));
    open();

    expect(await pending).toBe(false);
    expect(state.stored).toHaveLength(0);
    expect(state.memory?.identity_key).toBe(other_key.privateKey);
  });

  it("lets the next account ask after the saved attempts are cleared", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    hold(own_vault(first_key, []));
    serve(vault_at(2, "old-identity"));

    expect(await refresh_own_keys_once("served-a")).toBe(false);

    reset_own_key_refresh_state();
    vi.setSystemTime(Date.now() + 60 * 60 * 1000);
    serve(own_vault(first_key, [renewed_key]));

    expect(await refresh_own_keys_once("served-a")).toBe(true);
    expect(state.requests).toBe(2);
  });
});
