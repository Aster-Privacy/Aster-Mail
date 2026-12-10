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

const { state } = vi.hoisted(() => ({
  state: {
    needed: false,
    raw: null as string | null,
    vault: null as Record<string, unknown> | null,
    answer: "grant" as "grant" | "decline",
    calls: [] as Array<{ interactive: boolean; defer_key?: string }>,
    deferred: new Map<string, () => Promise<unknown>>(),
    bytes: [] as Uint8Array[],
    sync_saw: [] as Array<string | null>,
  },
}));

const SAMPLE_PASSPHRASE = "correct horse battery staple";

vi.mock("@/services/crypto/session_password_access", () => ({
  session_password_needed: () => state.needed && state.raw === null,
  with_session_password: async (
    run: () => Promise<unknown>,
    options: { interactive: boolean; defer_key?: string },
  ) => {
    if (!state.needed || state.raw !== null) return run();
    state.calls.push(options);
    if (!options.interactive) {
      if (options.defer_key) state.deferred.set(options.defer_key, run);

      return null;
    }
    if (state.answer === "decline") return null;

    return granted(run);
  },
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  get_raw_passphrase_from_memory: () => state.raw,
  get_passphrase_from_memory: () => state.raw,
  get_vault_from_memory: () => state.vault,
  get_vault_owner_id: () => "owner-1",
}));

vi.mock("@/services/crypto/ensure_ratchet_keys", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  sync_vault_with_server: async () => {
    state.sync_saw.push(state.raw);

    return { status: "unverified" };
  },
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({
    user: { id: "owner-1", email: "user@example.com" },
  }),
  get_current_account_id: async () => "owner-1",
}));

import { rekey_pgp_if_needed } from "@/services/pgp_rekey_service";
import { install_missing_identity_key } from "@/services/crypto/install_missing_identity_key";
import {
  ensure_pgp_key_published,
  reset_pgp_publish_attempt,
} from "@/services/crypto/ensure_pgp_key_published";
import {
  ensure_identity_key_addresses,
  republish_renewed_identity_key,
} from "@/services/pgp_uid_service";
import {
  import_identity_key_file,
  restore_inactive_key_sets,
  restore_inactive_key_sets_with_code,
} from "@/services/crypto/restore_inactive_keys";

async function granted<T>(run: () => Promise<T>): Promise<T> {
  const bytes = new TextEncoder().encode(SAMPLE_PASSPHRASE);

  state.bytes.push(bytes);
  state.raw = new TextDecoder().decode(bytes);
  try {
    return await run();
  } finally {
    state.raw = null;
    bytes.fill(0);
  }
}

async function run_deferred_with_password(): Promise<unknown[]> {
  const jobs = [...state.deferred.values()];
  const results: unknown[] = [];

  state.deferred.clear();
  for (const job of jobs) results.push(await granted(job));

  return results;
}

function all_zero(): boolean {
  return state.bytes.every((bytes) => bytes.every((value) => value === 0));
}

beforeEach(() => {
  state.needed = false;
  state.raw = null;
  state.vault = { identity_key: "identity", previous_keys: [] };
  state.answer = "grant";
  state.calls = [];
  state.deferred.clear();
  state.bytes = [];
  state.sync_saw = [];
  reset_pgp_publish_attempt();
});

describe("background key work with the session secret scoped", () => {
  it("holds the published key refresh until the next password entry", async () => {
    state.needed = true;

    expect(await rekey_pgp_if_needed("user@example.com", "User")).toBe(false);
    expect(state.calls).toEqual([
      { interactive: false, defer_key: "pgp_rekey" },
    ]);
    expect(state.sync_saw).toEqual([]);

    await run_deferred_with_password();

    expect(state.sync_saw).toEqual([SAMPLE_PASSPHRASE]);
    expect(state.raw).toBeNull();
    expect(all_zero()).toBe(true);
  });

  it("holds a missing identity key install until the next password entry", async () => {
    state.needed = true;
    state.vault = { identity_key: "", previous_keys: [] };

    expect(
      await install_missing_identity_key("user@example.com", "User"),
    ).toBe(false);
    expect(state.calls).toEqual([
      { interactive: false, defer_key: "identity_key_install" },
    ]);
    expect(state.sync_saw).toEqual([]);

    await run_deferred_with_password();

    expect(state.sync_saw).toEqual([SAMPLE_PASSPHRASE]);
    expect(all_zero()).toBe(true);
  });

  it("holds a key renewal until the next password entry", async () => {
    state.needed = true;

    expect(await republish_renewed_identity_key()).toBe(false);
    expect(state.calls).toEqual([
      { interactive: false, defer_key: "identity_key_renewal" },
    ]);

    await run_deferred_with_password();

    expect(state.sync_saw).toEqual([SAMPLE_PASSPHRASE]);
    expect(all_zero()).toBe(true);
  });

  it("holds an address update on the key until the next password entry", async () => {
    state.needed = true;

    expect(
      await ensure_identity_key_addresses([{ email: "user@example.com" }]),
    ).toBe("failed");
    expect(state.calls).toHaveLength(1);
    expect(state.calls[0].interactive).toBe(false);
    expect(state.calls[0].defer_key).toContain("identity_republish:owner-1");

    await run_deferred_with_password();

    expect(state.sync_saw).toEqual([SAMPLE_PASSPHRASE]);
    expect(all_zero()).toBe(true);
  });

  it("holds the key publish check until the next password entry", async () => {
    state.needed = true;

    expect(await ensure_pgp_key_published()).toBe("skipped");
    expect(state.calls).toEqual([
      { interactive: false, defer_key: "pgp_key_publish:owner-1" },
    ]);
    expect([...state.deferred.keys()]).toEqual(["pgp_key_publish:owner-1"]);
  });
});

describe("background key work without the session secret scoped", () => {
  it("skips the published key refresh as before when no password is held", async () => {
    expect(await rekey_pgp_if_needed("user@example.com", "User")).toBe(false);
    expect(await republish_renewed_identity_key()).toBe(false);
    expect(state.calls).toEqual([]);
    expect(state.deferred.size).toBe(0);
  });

  it("skips a missing identity key install as before when no password is held", async () => {
    state.vault = { identity_key: "", previous_keys: [] };

    expect(
      await install_missing_identity_key("user@example.com", "User"),
    ).toBe(false);
    expect(state.calls).toEqual([]);
    expect(state.sync_saw).toEqual([]);
  });

  it("runs the work at once when the password is held", async () => {
    state.raw = SAMPLE_PASSPHRASE;

    expect(await rekey_pgp_if_needed("user@example.com", "User")).toBe(false);

    expect(state.calls).toEqual([]);
    expect(state.sync_saw).toEqual([SAMPLE_PASSPHRASE]);
  });
});

describe("key restore with the session secret scoped", () => {
  it("asks for the password before restoring with an old password", async () => {
    state.needed = true;
    state.answer = "decline";

    expect(await restore_inactive_key_sets("old password")).toEqual(
      expect.objectContaining({ restored: 0, incomplete: 0 }),
    );
    expect(state.calls).toEqual([{ interactive: true }]);
  });

  it("asks for the password before restoring with a recovery code", async () => {
    state.needed = true;
    state.answer = "decline";

    expect(await restore_inactive_key_sets_with_code("CODE-1234")).toEqual({
      restored: 0,
      incomplete: 0,
    });
    expect(state.calls).toEqual([{ interactive: true }]);
  });

  it("asks for the password before importing a key file", async () => {
    state.needed = true;
    state.answer = "decline";

    expect(await import_identity_key_file("not a key", "key password")).toEqual(
      { status: "failed", unlocked: false },
    );
    expect(state.calls).toEqual([{ interactive: true }]);
  });

  it("imports a key file with the entered password and then zeroes it", async () => {
    state.needed = true;

    const result = await import_identity_key_file("not a key", "key password");

    expect(state.calls).toEqual([{ interactive: true }]);
    expect(result).toEqual({ status: "invalid", unlocked: false });
    expect(state.raw).toBeNull();
    expect(all_zero()).toBe(true);
  });
});
