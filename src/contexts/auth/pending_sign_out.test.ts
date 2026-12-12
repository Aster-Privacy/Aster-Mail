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

const calls = vi.hoisted(() => [] as string[]);
const owners = vi.hoisted(() => ({
  proven: new Set<string>(),
  caches_cleared: true,
}));

vi.mock("@/services/crypto/vault_generation", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/vault_generation")
  >()),
  vault_owner_proven: (id: string) => owners.proven.has(id),
  proven_vault_owners: () => [...owners.proven],
}));

vi.mock("./purge_local_data", () => ({
  purge_all_local_data: vi.fn(async () => {
    calls.push("purge_all");

    return true;
  }),
}));
vi.mock("./signed_out_account_caches", () => ({
  clear_signed_out_account_caches: vi.fn(
    async (id: string, options: { erase_contact_keys?: boolean } = {}) => {
      calls.push(`caches:${id}`);
      if (options.erase_contact_keys) calls.push(`erase_keys:${id}`);

      return owners.caches_cleared;
    },
  ),
}));
vi.mock("./session_passphrase", () => ({
  clear_stored_encrypted_vault: (id: string) => calls.push(`vault:${id}`),
  clear_session_passphrase: async (id: string) => {
    calls.push(`passphrase:${id}`);
  },
}));
vi.mock("@/services/api/client", () => ({
  api_client: {
    clear_dev_token: () => calls.push("dev_token"),
    clear_session_cookies: async () => {
      calls.push("cookies");

      return true;
    },
    clear_in_memory_token: () => calls.push("memory_token"),
  },
}));
vi.mock("@/services/crypto/memory_key_store", () => ({
  clear_vault_from_memory: () => calls.push("memory_vault"),
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
}));
vi.mock("@/services/crypto/device_recovery_store", () => ({
  delete_user_device_snapshots: async (id: string) => {
    calls.push(`snapshots:${id}`);
  },
}));
vi.mock("@/services/category_index", () => ({
  delete_category_index_for_account: async (id: string) => {
    calls.push(`category_index:${id}`);
  },
}));
vi.mock("@/services/app_lock_store", () => ({
  clear_app_lock_config: (id: string) => calls.push(`app_lock:${id}`),
  clear_session_unlock: (id: string) => calls.push(`unlock:${id}`),
}));
vi.mock("@/services/session_timeout_service", () => ({
  stop_session_timeout: () => calls.push("stop_timeout"),
  clear_session_timeout_data: (id: string) => calls.push(`timeout:${id}`),
}));
vi.mock("@/services/account_manager", () => ({
  remove_account: async (
    id: string,
    options: {
      keep_vault_open_floor?: boolean;
      erase_contact_keys?: boolean;
    } = {},
  ) => {
    calls.push(`remove:${id}`);
    if (options.erase_contact_keys) calls.push(`remove_keys:${id}`);
    if (options.keep_vault_open_floor) calls.push(`keep_floor:${id}`);

    return { removed: true, switched_to: null };
  },
  switch_account: async (id: string) => {
    calls.push(`switch:${id}`);

    return null;
  },
}));

import {
  PENDING_SIGN_OUT_KEY,
  clear_pending_sign_out,
  finish_pending_sign_out,
  mark_sign_out_pending,
  read_pending_sign_out,
  run_pending_sign_out,
} from "./pending_sign_out";
import { purge_all_local_data } from "./purge_local_data";

import { read_pending_contact_cleanup } from "@/services/crypto/pending_contact_cleanup";

describe("pending sign-out", () => {
  beforeEach(() => {
    calls.length = 0;
    owners.proven.clear();
    owners.caches_cleared = true;
    localStorage.clear();
    vi.mocked(purge_all_local_data).mockClear();
  });

  it("writes the marker synchronously", () => {
    mark_sign_out_pending({ kind: "all" });

    expect(localStorage.getItem(PENDING_SIGN_OUT_KEY)).not.toBeNull();
    expect(read_pending_sign_out()).toEqual({ kind: "all", erase_ids: [] });
  });

  it("round-trips a single account marker", () => {
    mark_sign_out_pending({
      kind: "account",
      account_id: "acct-a",
      survivor_id: "acct-b",
    });

    expect(read_pending_sign_out()).toEqual({
      kind: "account",
      account_id: "acct-a",
      survivor_id: "acct-b",
      erase_contact_keys: false,
    });
  });

  it("signs out one account without a survivor and keeps the rest", async () => {
    mark_sign_out_pending({
      kind: "account",
      account_id: "acct-a",
      survivor_id: null,
    });

    expect(await finish_pending_sign_out()).toBe(true);
    expect(purge_all_local_data).not.toHaveBeenCalled();
    expect(calls).toContain("remove:acct-a");
    expect(calls).toContain("keep_floor:acct-a");
    expect(calls.some((call) => call.startsWith("switch:"))).toBe(false);
    expect(localStorage.getItem(PENDING_SIGN_OUT_KEY)).toBeNull();
  });

  it("treats an unreadable marker as a full wipe", () => {
    localStorage.setItem(PENDING_SIGN_OUT_KEY, "{not json");
    expect(read_pending_sign_out()).toEqual({ kind: "all", erase_ids: [] });

    localStorage.setItem(
      PENDING_SIGN_OUT_KEY,
      JSON.stringify({ kind: "account", account_id: "" }),
    );
    expect(read_pending_sign_out()).toEqual({ kind: "all", erase_ids: [] });
  });

  it("does nothing at startup without a marker", async () => {
    expect(await finish_pending_sign_out()).toBe(false);
    expect(purge_all_local_data).not.toHaveBeenCalled();
    expect(calls).toEqual([]);
  });

  it("finishes an interrupted full sign-out at startup", async () => {
    mark_sign_out_pending({ kind: "all" });

    expect(await finish_pending_sign_out()).toBe(true);
    expect(calls).toEqual(["purge_all"]);
    expect(purge_all_local_data).toHaveBeenCalledWith({
      erase_contact_keys: true,
      erase_account_ids: [],
    });
    expect(localStorage.getItem(PENDING_SIGN_OUT_KEY)).toBeNull();
  });

  it("finishes an interrupted single account sign-out at startup", async () => {
    mark_sign_out_pending({
      kind: "account",
      account_id: "acct-a",
      survivor_id: "acct-b",
    });

    expect(await finish_pending_sign_out()).toBe(true);
    expect(purge_all_local_data).not.toHaveBeenCalled();
    expect(calls).toEqual(
      expect.arrayContaining([
        "caches:acct-a",
        "snapshots:acct-a",
        "category_index:acct-a",
        "vault:acct-a",
        "passphrase:acct-a",
        "timeout:acct-a",
        "app_lock:acct-a",
        "unlock:acct-a",
        "cookies",
        "remove:acct-a",
        "switch:acct-b",
      ]),
    );
    expect(calls.indexOf("remove:acct-a")).toBeLessThan(
      calls.indexOf("switch:acct-b"),
    );
    expect(localStorage.getItem(PENDING_SIGN_OUT_KEY)).toBeNull();
  });

  it("keeps the marker until the wipe has finished", async () => {
    let release: () => void = () => undefined;

    vi.mocked(purge_all_local_data).mockImplementationOnce(
      () =>
        new Promise<boolean>((resolve) => {
          release = () => resolve(true);
        }),
    );
    mark_sign_out_pending({ kind: "all" });

    const running = run_pending_sign_out({ kind: "all" });

    await Promise.resolve();
    expect(localStorage.getItem(PENDING_SIGN_OUT_KEY)).not.toBeNull();

    release();
    await running;
    expect(localStorage.getItem(PENDING_SIGN_OUT_KEY)).toBeNull();
  });

  it("deletes saved contact keys only for an account whose vault is proven", async () => {
    owners.proven.add("acct-a");
    mark_sign_out_pending({
      kind: "account",
      account_id: "acct-a",
      survivor_id: "acct-b",
    });
    owners.proven.clear();

    expect(await finish_pending_sign_out()).toBe(true);
    expect(calls).toContain("erase_keys:acct-a");
    expect(calls).toContain("remove_keys:acct-a");
  });

  it("keeps saved contact keys when the vault was never proven", async () => {
    mark_sign_out_pending({
      kind: "account",
      account_id: "acct-a",
      survivor_id: null,
    });

    expect(await finish_pending_sign_out()).toBe(true);
    expect(calls).toContain("caches:acct-a");
    expect(calls).toContain("vault:acct-a");
    expect(calls).toContain("passphrase:acct-a");
    expect(calls).toContain("remove:acct-a");
    expect(calls).not.toContain("erase_keys:acct-a");
    expect(calls).not.toContain("remove_keys:acct-a");
  });

  it("names only proven accounts when every account signs out", async () => {
    owners.proven.add("acct-a");
    mark_sign_out_pending({ kind: "all" });

    expect(read_pending_sign_out()).toEqual({
      kind: "all",
      erase_ids: ["acct-a"],
    });
    expect(await finish_pending_sign_out()).toBe(true);
    expect(purge_all_local_data).toHaveBeenCalledWith({
      erase_contact_keys: true,
      erase_account_ids: ["acct-a"],
    });
  });

  it("keeps the marker while deleting stored data fails", async () => {
    owners.proven.add("acct-a");
    owners.caches_cleared = false;
    mark_sign_out_pending({
      kind: "account",
      account_id: "acct-a",
      survivor_id: null,
    });

    await finish_pending_sign_out();
    expect(read_pending_sign_out()).toMatchObject({
      kind: "account",
      account_id: "acct-a",
      erase_contact_keys: true,
      attempts: 1,
    });
  });

  it("hands a repeated failure to the contact cleanup", async () => {
    owners.proven.add("acct-a");
    owners.caches_cleared = false;
    mark_sign_out_pending({
      kind: "account",
      account_id: "acct-a",
      survivor_id: null,
    });

    for (let attempt = 0; attempt < 3; attempt += 1) {
      await finish_pending_sign_out();
    }

    expect(read_pending_sign_out()).toBeNull();
    expect(read_pending_contact_cleanup()).toEqual({ "acct-a": true });
  });

  it("clears the marker on request", () => {
    mark_sign_out_pending({ kind: "all" });
    clear_pending_sign_out();
    expect(read_pending_sign_out()).toBeNull();
  });
});
