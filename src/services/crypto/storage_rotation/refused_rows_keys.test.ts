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
import type { EncryptedVault } from "../key_manager_core";
import type { StepCounts } from "./reseal_io";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const PASSWORD = "correct horse battery staple";

const state = vi.hoisted(() => ({
  vault: null as Record<string, unknown> | null,
  escrow_entries: [] as unknown[],
  refuse: null as null | string,
  interrupt: false,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({
    user: { id: "user-1", email: "sweeper@astermail.org" },
  }),
}));

vi.mock("@/services/api/auth", () => ({
  get_user_salt: async () => ({
    data: { salt: btoa(String.fromCharCode(...new Uint8Array(16).fill(7))) },
  }),
  get_retired_login_salts: async () => [],
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async (path: string) =>
      path.startsWith("/crypto/v1/ratchet/plaintexts")
        ? { data: { entries: state.escrow_entries } }
        : { data: {} },
    post: async () => ({ data: {} }),
    put: async () => ({ data: {} }),
  },
}));

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_passphrase_from_memory: () => PASSWORD,
  get_vault_owner_id: () => "user-1",
  get_vault_from_memory: () => state.vault,
}));

vi.mock("@/services/crypto/vault_cas_write", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/vault_cas_write")
  >()),
  write_vault_merged: async ({ next }: { next: Record<string, unknown> }) => {
    state.vault = next;

    return { status: "written" };
  },
}));

vi.mock("@/services/crypto/vault_write_lock", () => ({
  with_vault_write_lock_bounded: async <T>(task: () => Promise<T>) => task(),
}));

vi.mock("@/services/crypto/storage_write_key", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/storage_write_key")
  >()),
  get_storage_write_crypto_key: async () => null,
}));

vi.mock("./vault_step", async (import_original) => ({
  ...(await import_original<typeof import("./vault_step")>()),
  server_storage_key_matches: async () => true,
}));

vi.mock("../encrypted_storage", async (import_original) => ({
  ...(await import_original<typeof import("../encrypted_storage")>()),
  rewrap_legacy_entries: async () => ({ changed: 0 }),
}));

vi.mock("./legacy_sweep", async (import_original) => {
  const original = await import_original<typeof import("./legacy_sweep")>();
  const { run_reseal_steps } = await import("./run");

  return {
    ...original,
    run_legacy_key_sweep: (
      options: Parameters<typeof original.run_legacy_key_sweep>[0],
    ) =>
      run_reseal_steps({
        ...options,
        steps: [
          {
            name: "rows",
            run: async (ctx) => {
              if (ctx.progress.steps.rows?.done) return "done";
              if (state.refuse) {
                ctx.counts[state.refuse as keyof StepCounts] += 1;
              }
              ctx.progress.steps.rows = { done: true };
              ctx.persist();

              return "done";
            },
          },
          {
            name: "later_rows",
            run: async () => (state.interrupt ? "interrupted" : "done"),
          },
        ],
        finish: async () => "done",
      }),
  };
});

import { array_to_base64 } from "../base64";
import { derive_kek_from_password } from "../legacy_keks";
import {
  legacy_kek_ids,
  mark_keks_for_retirement,
} from "../retired_storage_keks";
import { upgrade_vault_to_master_key } from "../vault_master_key_upgrade";

import { start_legacy_key_sweep } from "./background";

const OLD_KEY = array_to_base64(new Uint8Array(32).fill(2));
const NEW_KEY = array_to_base64(new Uint8Array(32).fill(1));
const A_DAY_MS = 24 * 60 * 60 * 1000;

function base_vault() {
  return {
    identity_key: "identity",
    signed_prekey: "prekey",
    signed_prekey_private: "prekey_private",
    recovery_codes: [],
  };
}

function keks(field: string): string[] {
  const entries = (state.vault?.[field] ?? []) as { k: string }[];

  return entries.map((entry) => entry.k);
}

beforeEach(() => {
  localStorage.clear();
  state.refuse = null;
  state.interrupt = false;

  const legacy_keks = [{ k: OLD_KEY, added_at: "2026-01-01T00:00:00Z" }];

  state.vault = {
    ...base_vault(),
    data_kek: NEW_KEY,
    data_kek_random: true,
    legacy_keks,
    pending_retire_kek_ids: legacy_kek_ids({ legacy_keks }),
  };
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("old storage keys after a sweep", () => {
  it.each(["rejected", "conflicts", "skipped", "unreadable"])(
    "stay when a row is counted as %s",
    async (kind) => {
      state.refuse = kind;

      await start_legacy_key_sweep(PASSWORD);

      expect(keks("legacy_keks")).toContain(OLD_KEY);
    },
  );

  it("stay when the refusal was counted before a reload", async () => {
    state.refuse = "rejected";
    state.interrupt = true;
    await start_legacy_key_sweep(PASSWORD);

    state.refuse = null;
    state.interrupt = false;
    await start_legacy_key_sweep(PASSWORD);

    expect(keks("legacy_keks")).toContain(OLD_KEY);
  });

  it("are set aside by a later run that moves every row", async () => {
    state.refuse = "rejected";
    await start_legacy_key_sweep(PASSWORD);

    state.refuse = null;
    vi.spyOn(Date, "now").mockReturnValue(
      new Date().getTime() + 2 * A_DAY_MS,
    );
    await start_legacy_key_sweep(PASSWORD);

    expect(keks("legacy_keks")).not.toContain(OLD_KEY);
    expect(keks("set_aside_storage_keks")).toContain(OLD_KEY);
  });

  it("stay after a password change while a row is refused", async () => {
    const retired = await derive_kek_from_password("previous password");
    const encoded = array_to_base64(retired);

    state.vault = {
      ...state.vault,
      legacy_keks: [{ k: encoded, added_at: "2026-01-01T00:00:00Z" }],
      pending_retire_kek_ids: mark_keks_for_retirement(
        undefined,
        [retired],
        NEW_KEY,
      ),
    };
    state.refuse = "rejected";

    await start_legacy_key_sweep(PASSWORD);

    expect(keks("legacy_keks")).toContain(encoded);
  });

  it("stay after a sign-in upgrade while a row is refused", async () => {
    const vault = base_vault() as unknown as EncryptedVault;

    await upgrade_vault_to_master_key(vault, PASSWORD);
    delete vault.storage_rekey;

    const before = (vault.legacy_keks ?? []).map((entry) => entry.k);

    expect(vault.pending_retire_kek_ids?.length).toBeGreaterThan(0);
    state.vault = vault as unknown as Record<string, unknown>;
    state.refuse = "rejected";

    await start_legacy_key_sweep(PASSWORD);

    expect(keks("legacy_keks")).toEqual(before);
  }, 60000);
});
