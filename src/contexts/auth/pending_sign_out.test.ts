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
vi.mock("@/hooks/use_undo_send", () => ({
  drop_account_undo_state: async (id: string) => {
    calls.push(`held_sends:${id}`);
  },
}));
vi.mock("@/native/offline_queue", () => ({
  forget_sent_file_seeds: async (id: string) => {
    calls.push(`file_seeds:${id}`);
  },
}));
vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    drop_account_holds: (id: string) => calls.push(`held_drafts:${id}`),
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
import {
  note_sign_out_attempt,
  release_kept_sign_out,
} from "./pending_sign_out_marker";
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
    expect(read_pending_sign_out()).toEqual({ kind: "all" });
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

  it("drops a signed out account's held composes after its caches", async () => {
    mark_sign_out_pending({
      kind: "account",
      account_id: "acct-a",
      survivor_id: "acct-b",
    });

    expect(await finish_pending_sign_out()).toBe(true);
    expect(calls).toEqual(
      expect.arrayContaining([
        "held_drafts:acct-a",
        "held_sends:acct-a",
        "file_seeds:acct-a",
      ]),
    );
    expect(calls).not.toContain("held_sends:acct-b");
    expect(calls.indexOf("caches:acct-a")).toBeLessThan(
      calls.indexOf("held_sends:acct-a"),
    );
  });

  it("keeps contact keys for an account that only left the shared list", async () => {
    owners.proven.add("acct-a");
    mark_sign_out_pending({
      kind: "account",
      account_id: "acct-a",
      survivor_id: null,
      keep_contact_keys: true,
    });

    expect(await finish_pending_sign_out()).toBe(true);
    expect(calls).toContain("remove:acct-a");
    expect(calls).not.toContain("remove_keys:acct-a");
    expect(calls).not.toContain("erase_keys:acct-a");
  });

  it("erases only the named account's keys after it signs out", async () => {
    mark_sign_out_pending({ kind: "all", erase_account_ids: ["acct-b"] });

    expect(await finish_pending_sign_out()).toBe(true);
    expect(purge_all_local_data).toHaveBeenCalledWith({
      erase_contact_keys: true,
      erase_account_ids: ["acct-b"],
    });
  });

  it("treats an unreadable marker as a full wipe", () => {
    localStorage.setItem(PENDING_SIGN_OUT_KEY, "{not json");
    expect(read_pending_sign_out()).toEqual({ kind: "all" });

    localStorage.setItem(
      PENDING_SIGN_OUT_KEY,
      JSON.stringify({ kind: "account", account_id: "" }),
    );
    expect(read_pending_sign_out()).toEqual({ kind: "all" });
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

  it.each([
    ["was proven", true],
    ["was never proven", false],
  ])(
    "deletes saved contact keys when the user signs out and the vault %s",
    async (_label, proven) => {
      if (proven) owners.proven.add("acct-a");
      mark_sign_out_pending({
        kind: "account",
        account_id: "acct-a",
        survivor_id: null,
      });

      expect(await finish_pending_sign_out()).toBe(true);
      expect(calls).toContain("erase_keys:acct-a");
      expect(calls).toContain("remove_keys:acct-a");
    },
  );

  it("erases every account on the device when every account signs out", async () => {
    owners.proven.add("acct-a");
    mark_sign_out_pending({ kind: "all" });

    expect(read_pending_sign_out()).toEqual({ kind: "all" });
    expect(await finish_pending_sign_out()).toBe(true);
    expect(purge_all_local_data).toHaveBeenCalledWith({
      erase_contact_keys: true,
    });
  });

  it("erases every account when an older marker names only some", async () => {
    localStorage.setItem(
      PENDING_SIGN_OUT_KEY,
      JSON.stringify({ kind: "all", erase_ids: ["acct-a"] }),
    );

    expect(await finish_pending_sign_out()).toBe(true);
    expect(purge_all_local_data).toHaveBeenCalledWith({
      erase_contact_keys: true,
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

  it("remembers a kept contact choice after repeated failures", async () => {
    owners.proven.add("acct-a");
    owners.caches_cleared = false;
    mark_sign_out_pending({
      kind: "account",
      account_id: "acct-a",
      survivor_id: null,
      keep_contact_keys: true,
    });

    for (let attempt = 0; attempt < 3; attempt += 1) {
      await finish_pending_sign_out();
    }

    expect(read_pending_sign_out()).toBeNull();
    expect(read_pending_contact_cleanup()).toEqual({ "acct-a": false });
  });

  it("releases a kept marker when the same account signs in again", async () => {
    owners.caches_cleared = false;
    mark_sign_out_pending({
      kind: "account",
      account_id: "acct-a",
      survivor_id: null,
    });
    await finish_pending_sign_out();

    release_kept_sign_out("acct-b");
    expect(read_pending_sign_out()).toMatchObject({ account_id: "acct-a" });

    release_kept_sign_out("acct-a");
    expect(read_pending_sign_out()).toBeNull();

    calls.length = 0;
    expect(await finish_pending_sign_out()).toBe(false);
    expect(calls).toEqual([]);
  });

  it("releases a kept full sign-out when any account signs in", async () => {
    vi.mocked(purge_all_local_data).mockResolvedValueOnce(false);
    mark_sign_out_pending({ kind: "all" });
    await finish_pending_sign_out();
    expect(read_pending_sign_out()).toEqual({ kind: "all", attempts: 1 });

    release_kept_sign_out("acct-b");
    expect(read_pending_sign_out()).toBeNull();
  });

  it("keeps a sign-out that has not run yet", () => {
    mark_sign_out_pending({ kind: "all" });
    release_kept_sign_out("acct-a");

    expect(read_pending_sign_out()).toEqual({ kind: "all" });
  });

  it("notes a started wipe only when a sign-out is pending", () => {
    note_sign_out_attempt();
    expect(localStorage.getItem(PENDING_SIGN_OUT_KEY)).toBeNull();

    mark_sign_out_pending({ kind: "all" });
    note_sign_out_attempt();
    note_sign_out_attempt();
    expect(read_pending_sign_out()).toEqual({ kind: "all", attempts: 1 });
  });

  it("clears the marker on request", () => {
    mark_sign_out_pending({ kind: "all" });
    clear_pending_sign_out();
    expect(read_pending_sign_out()).toBeNull();
  });
});
