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
import type { EncryptedVault } from "../key_manager_core";

import { beforeEach, describe, expect, it, vi } from "vitest";

const PASSWORD = "correct horse battery staple";
const USER_ID = "user-1";
const CONVERSATION_ID = "conversation-1";
const REKEY_PATH = "/core/v1/auth/me/storage-rekey";
const STATE_PATH = "/crypto/v1/ratchet/state";
const STATES_PATH = "/crypto/v1/ratchet/states";
const HEADER_LENGTH = 20;

interface ServerRow {
  id: string;
  conversation_id: string;
  encrypted_state: string;
  state_nonce: string;
  state_version: number;
  updated_at: string;
}

interface SealedCopy {
  encrypted_state: string;
  state_nonce: string;
}

const state = vi.hoisted(() => ({
  vault: null as Record<string, unknown> | null,
  rows: [] as unknown[],
  uploads: [] as unknown[],
  rekeys: 0,
  before_rekey: null as (() => void) | null,
  refuse_rekey: false,
  before_list: null as (() => void) | null,
  stop_after_states: false,
  refuse_write: false,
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

vi.mock("@/services/api/client", () => {
  const rows = () => state.rows as ServerRow[];

  function apply_rekey(body: Record<string, unknown>) {
    const items = (body.ratchet_states ?? []) as Record<string, unknown>[];
    const skipped: string[] = [];
    const ratchet_conflicts: { id: string; state_version: number }[] = [];

    for (const item of items) {
      const row = rows().find((entry) => entry.id === item.id);

      if (!row || row.state_version !== item.expected_version) {
        skipped.push(String(item.id));
        if (row) {
          ratchet_conflicts.push({
            id: row.id,
            state_version: row.state_version,
          });
        }
        continue;
      }
      row.encrypted_state = String(item.encrypted_state);
      row.state_nonce = String(item.state_nonce);
      row.state_version += 1;
    }

    return {
      data: {
        success: true,
        updated: { ratchet_states: items.length - skipped.length },
        skipped: { ratchet_states: skipped },
        skipped_total: skipped.length,
        ratchet_conflicts,
      },
    };
  }

  return {
    api_client: {
      get: async (path: string) => {
        if (path === STATES_PATH) {
          state.before_list?.();
          state.before_list = null;

          return { data: rows().map((row) => ({ ...row })) };
        }
        if (path.startsWith(`${STATE_PATH}/`)) {
          const wanted = decodeURIComponent(path.slice(STATE_PATH.length + 1));
          const row = rows().find((entry) => entry.conversation_id === wanted);

          return row
            ? { data: { ...row } }
            : { error: "not found", code: "NOT_FOUND" };
        }

        return { data: {} };
      },
      post: async (path: string, body: Record<string, unknown>) => {
        if (path === STATE_PATH) {
          state.uploads.push(body);

          return { data: { ...body, id: "upload", state_version: 1 } };
        }
        if (path === REKEY_PATH && body.ratchet_states) {
          state.rekeys += 1;
          state.before_rekey?.();
          state.before_rekey = null;

          if (state.refuse_rekey) {
            return { error: "invalid", status: 400 };
          }

          return apply_rekey(body);
        }

        return { data: {} };
      },
      put: async () => ({ data: {} }),
    },
  };
});

vi.mock("@/services/crypto/memory_key_store", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/memory_key_store")
  >()),
  get_passphrase_from_memory: () => PASSWORD,
  get_vault_from_memory: () => state.vault,
}));

vi.mock("@/services/crypto/vault_cas_write", async (import_original) => ({
  ...(await import_original<
    typeof import("@/services/crypto/vault_cas_write")
  >()),
  write_vault_merged: async ({ next }: { next: Record<string, unknown> }) => {
    if (state.refuse_write) return { status: "conflict" };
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
  derive_password_storage_keys: async () => [],
}));

vi.mock("../ratchet_sync_counter", async (import_original) => ({
  ...(await import_original<typeof import("../ratchet_sync_counter")>()),
  read_sync_counter: async () => 6,
  read_known_sync_counter: async () => 6,
  raise_sync_counter: async () => undefined,
}));

vi.mock("../ratchet_sync_floor", async (import_original) => ({
  ...(await import_original<typeof import("../ratchet_sync_floor")>()),
  note_sync_floor_origin: <T>(key: T) => key,
  read_sync_floor: async () => 0,
  raise_sync_floor: async () => undefined,
}));

vi.mock("./vault_step", async (import_original) => ({
  ...(await import_original<typeof import("./vault_step")>()),
  server_storage_key_matches: async () => true,
}));

vi.mock("./legacy_sweep", async (import_original) => {
  const original = await import_original<typeof import("./legacy_sweep")>();
  const { run_reseal_steps } = await import("./run");
  const { ratchet_states_step } = await import("./steps_categories");

  return {
    ...original,
    run_legacy_key_sweep: (
      options: Parameters<typeof original.run_legacy_key_sweep>[0],
    ) =>
      run_reseal_steps({
        ...options,
        steps: [
          ratchet_states_step,
          {
            name: "later_step",
            run: async () => (state.stop_after_states ? "interrupted" : "done"),
          },
        ],
        finish: async () => "done",
      }),
  };
});

import { array_to_base64, base64_to_array } from "../base64";
import {
  encode_ratchet_state_container,
  encode_ratchet_state_header,
  ratchet_state_sync_aad,
} from "../ratchet_state_container";
import {
  derive_ratchet_sync_key,
  load_ratchet_for_merge,
  reset_ratchet_sync_memory,
  sync_ratchet_to_server,
} from "../ratchet_sync";
import { mark_keks_for_retirement } from "../retired_storage_keks";
import {
  clear_server_known_keys,
  note_server_known_raws,
} from "../server_known_keys";

import { start_legacy_key_sweep } from "./background";
import {
  legacy_sweep_done,
  legacy_sweep_marker,
  mark_legacy_sweep_done,
} from "./legacy_sweep";
import { STORAGE_KEY_PENDING_EVENT } from "./pending_event";

const new_raw = () => new Uint8Array(32).fill(1);
const old_raw = () => new Uint8Array(32).fill(2);
const other_raw = () => new Uint8Array(32).fill(3);

function serialized_state(epoch: number, root_key: string) {
  return {
    state: {
      root_key,
      epoch,
      send_message_number: 5,
      recv_message_number: 9,
      updated_at: 10,
    },
    conversation_id: CONVERSATION_ID,
  };
}

async function sealed_copy(
  raw: Uint8Array,
  epoch: number,
  root_key: string,
): Promise<SealedCopy> {
  const ratchet = {
    serialize: async () => serialized_state(epoch, root_key),
    get_conversation_id: () => CONVERSATION_ID,
  };

  await sync_ratchet_to_server(
    ratchet as unknown as Parameters<typeof sync_ratchet_to_server>[0],
    await derive_ratchet_sync_key(raw, USER_ID),
  );
  reset_ratchet_sync_memory();

  return state.uploads.pop() as SealedCopy;
}

async function copy_with_other_header(raw: Uint8Array): Promise<SealedCopy> {
  const { state_key } = await derive_ratchet_sync_key(raw, USER_ID);
  const header = encode_ratchet_state_header({ epoch: 8, sync_version: 7 });
  const nonce = new Uint8Array(12).fill(4);
  const container = encode_ratchet_state_container(
    serialized_state(3, "root") as unknown as Parameters<
      typeof encode_ratchet_state_container
    >[0],
    7,
  );
  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt(
      {
        name: "AES-GCM",
        iv: nonce,
        additionalData: ratchet_state_sync_aad(
          USER_ID,
          CONVERSATION_ID,
          header,
        ),
      },
      state_key,
      new TextEncoder().encode(container),
    ),
  );
  const payload = new Uint8Array(header.length + ciphertext.length);

  payload.set(header, 0);
  payload.set(ciphertext, header.length);

  return {
    encrypted_state: array_to_base64(payload),
    state_nonce: array_to_base64(nonce),
  };
}

function store_row(copy: SealedCopy, state_version = 4): ServerRow {
  const row: ServerRow = {
    id: "row-1",
    conversation_id: array_to_base64(new TextEncoder().encode(CONVERSATION_ID)),
    encrypted_state: copy.encrypted_state,
    state_nonce: copy.state_nonce,
    state_version,
    updated_at: "now",
  };

  state.rows = [row];

  return row;
}

async function load_under(raw: Uint8Array) {
  reset_ratchet_sync_memory();

  return load_ratchet_for_merge(
    CONVERSATION_ID,
    await derive_ratchet_sync_key(raw, USER_ID),
  );
}

function header_of(encrypted_state: string): number[] {
  return Array.from(base64_to_array(encrypted_state).slice(0, HEADER_LENGTH));
}

function kept_keys(): string[] {
  const entries = (state.vault?.legacy_keks ?? []) as { k: string }[];

  return entries.map((entry) => entry.k);
}

const DAY = 24 * 60 * 60 * 1000;
const START = 1_800_000_000_000;

function current_marker(): Promise<string> {
  return legacy_sweep_marker(state.vault as unknown as EncryptedVault);
}

function set_aside_keys(): string[] {
  const entries = (state.vault?.set_aside_storage_keks ?? []) as { k: string }[];

  return entries.map((entry) => entry.k);
}

function collect_notices() {
  const seen: unknown[] = [];
  const listen = (event: Event) => seen.push((event as CustomEvent).detail);

  window.addEventListener(STORAGE_KEY_PENDING_EVENT, listen);

  return {
    seen,
    stop: () => window.removeEventListener(STORAGE_KEY_PENDING_EVENT, listen),
  };
}

async function earlier_marker(): Promise<string> {
  const input = new TextEncoder().encode(
    [
      "astermail_legacy_key_sweep_v2",
      array_to_base64(new_raw()),
      array_to_base64(old_raw()),
    ].join("\n"),
  );
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", input));

  return Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

describe("synced conversation states in the storage key sweep", () => {
  beforeEach(() => {
    localStorage.clear();
    clear_server_known_keys();
    reset_ratchet_sync_memory();
    state.rows = [];
    state.uploads = [];
    state.rekeys = 0;
    state.before_rekey = null;
    state.before_list = null;
    state.refuse_rekey = false;
    state.stop_after_states = false;
    state.refuse_write = false;
    state.vault = {
      identity_key: "identity",
      signed_prekey: "prekey",
      signed_prekey_private: "prekey_private",
      recovery_codes: [],
      data_kek: array_to_base64(new_raw()),
      data_kek_random: true,
      ratchet_state_v2: true,
      legacy_keks: [{ k: array_to_base64(old_raw()), added_at: 1 }],
      pending_retire_kek_ids: mark_keks_for_retirement(undefined, [old_raw()]),
    };
  });

  it("opens a state under the new key after the earlier key is swept", async () => {
    const row = store_row(await sealed_copy(old_raw(), 3, "root"));
    const header = header_of(row.encrypted_state);

    const result = await start_legacy_key_sweep(PASSWORD);

    expect(result?.status).toBe("done");
    expect(kept_keys()).toEqual([]);
    expect(row.state_version).toBe(5);
    expect(header_of(row.encrypted_state)).toEqual(header);

    const read = await load_under(new_raw());

    expect(read?.versioned).toBe(true);
    expect(read?.state.state).toMatchObject({
      root_key: "root",
      epoch: 3,
      send_message_number: 5,
      recv_message_number: 9,
    });
  }, 60000);

  it("keeps the earlier key while a state does not open", async () => {
    const row = store_row(await sealed_copy(other_raw(), 3, "root"));
    const before = { ...row };

    const result = await start_legacy_key_sweep(PASSWORD);

    expect(result?.counts.unreadable).toBe(1);
    expect(kept_keys()).toEqual([array_to_base64(old_raw())]);
    expect(state.rows).toEqual([before]);
    expect(state.rekeys).toBe(0);
  }, 60000);

  it("leaves a state under a key the service has known unread", async () => {
    const row = store_row(await sealed_copy(other_raw(), 3, "root"));
    const before = { ...row };

    note_server_known_raws([other_raw()]);

    const result = await start_legacy_key_sweep(PASSWORD);

    expect(result?.counts.unreadable).toBe(1);
    expect(result?.counts.resealed).toBe(0);
    expect(state.rows).toEqual([before]);
    expect(state.rekeys).toBe(0);
    expect(kept_keys()).toEqual([array_to_base64(old_raw())]);
  }, 60000);

  it("keeps the earlier key when a state and its header differ", async () => {
    const row = store_row(await copy_with_other_header(old_raw()));
    const before = { ...row };

    const result = await start_legacy_key_sweep(PASSWORD);

    expect(result?.counts.unreadable).toBe(1);
    expect(kept_keys()).toEqual([array_to_base64(old_raw())]);
    expect(state.rows).toEqual([before]);
  }, 60000);

  it("counts a state under the current key as current", async () => {
    const row = store_row(await sealed_copy(new_raw(), 3, "root"));
    const before = { ...row };

    const result = await start_legacy_key_sweep(PASSWORD);

    expect(result?.counts.current).toBe(1);
    expect(result?.counts.unreadable).toBe(0);
    expect(state.rows).toEqual([before]);
    expect(state.rekeys).toBe(0);
    expect(kept_keys()).toEqual([]);
  }, 60000);

  it("keeps a newer state written while the sweep runs", async () => {
    const newer = await sealed_copy(new_raw(), 4, "newer-root");
    const row = store_row(await sealed_copy(old_raw(), 3, "root"));

    state.before_rekey = () => {
      Object.assign(row, newer, { state_version: 5 });
    };

    const result = await start_legacy_key_sweep(PASSWORD);

    expect(result?.counts.current).toBe(1);
    expect(state.rekeys).toBe(1);
    expect(row.encrypted_state).toBe(newer.encrypted_state);
    expect(row.state_version).toBe(5);
    expect(kept_keys()).toEqual([]);

    const read = await load_under(new_raw());

    expect(read?.state.state.epoch).toBe(4);
  }, 60000);

  it("keeps the earlier key when a state keeps changing and settles on the next run", async () => {
    const newer = await sealed_copy(new_raw(), 4, "newer-root");
    const row = store_row(await sealed_copy(old_raw(), 3, "root"));

    state.before_rekey = () => {
      row.state_version = 5;
      state.before_list = () => {
        Object.assign(row, newer, { state_version: 6 });
      };
    };

    const first = await start_legacy_key_sweep(PASSWORD);

    expect(first?.counts.conflicts).toBe(1);
    expect(row.encrypted_state).toBe(newer.encrypted_state);
    expect(row.state_version).toBe(6);
    expect(kept_keys()).toEqual([array_to_base64(old_raw())]);

    const second = await start_legacy_key_sweep(PASSWORD);

    expect(second?.counts.current).toBe(1);
    expect(row.state_version).toBe(6);
    expect(kept_keys()).toEqual([]);
  }, 60000);

  it("runs again for an account an earlier version marked as swept", async () => {
    store_row(await sealed_copy(old_raw(), 3, "root"));
    mark_legacy_sweep_done(USER_ID, await earlier_marker());

    const result = await start_legacy_key_sweep(PASSWORD);

    expect(result?.status).toBe("done");
    expect(result?.counts.resealed).toBe(1);
  }, 60000);

  it("does not record a sweep as finished while a state keeps a key in use", async () => {
    store_row(await sealed_copy(other_raw(), 3, "root"));
    const marker = await current_marker();
    const notices = collect_notices();

    await start_legacy_key_sweep(PASSWORD);

    expect(legacy_sweep_done(USER_ID, marker)).toBe(false);
    expect(notices.seen).toEqual([{ pending: true, reason: "saved_chats" }]);
    expect(await start_legacy_key_sweep(PASSWORD)).toBeNull();
    expect(kept_keys()).toEqual([array_to_base64(old_raw())]);
    notices.stop();
  }, 60000);

  it("sets the earlier key aside after the waiting period", async () => {
    const row = store_row(await sealed_copy(other_raw(), 3, "root"));
    const before = { ...row };
    const clock = vi.spyOn(Date, "now").mockReturnValue(START);

    await start_legacy_key_sweep(PASSWORD);
    clock.mockReturnValue(START + 6 * DAY);
    await start_legacy_key_sweep(PASSWORD);

    expect(kept_keys()).toEqual([array_to_base64(old_raw())]);
    expect(set_aside_keys()).toEqual([]);

    clock.mockReturnValue(START + 7 * DAY);
    await start_legacy_key_sweep(PASSWORD);

    expect(kept_keys()).toEqual([]);
    expect(set_aside_keys()).toEqual([array_to_base64(old_raw())]);
    expect(state.rows).toEqual([before]);
    expect(state.rekeys).toBe(0);

    await start_legacy_key_sweep(PASSWORD);

    expect(legacy_sweep_done(USER_ID, await current_marker())).toBe(true);
    clock.mockRestore();
  }, 60000);

  it("keeps the earlier key while it still opens a refused state", async () => {
    const row = store_row(await sealed_copy(old_raw(), 3, "root"));
    const before = { ...row };
    const clock = vi.spyOn(Date, "now").mockReturnValue(START);

    state.refuse_rekey = true;
    await start_legacy_key_sweep(PASSWORD);
    clock.mockReturnValue(START + 30 * DAY);
    await start_legacy_key_sweep(PASSWORD);

    expect(kept_keys()).toEqual([array_to_base64(old_raw())]);
    expect(set_aside_keys()).toEqual([]);
    expect(state.rows).toEqual([before]);
    expect(legacy_sweep_done(USER_ID, await current_marker())).toBe(false);

    state.refuse_rekey = false;
    clock.mockReturnValue(START + 31 * DAY);
    await start_legacy_key_sweep(PASSWORD);

    expect(kept_keys()).toEqual([]);
    expect(set_aside_keys()).toEqual([]);
    expect(row.state_version).toBe(5);
    clock.mockRestore();
  }, 60000);

  it("does not restart the waiting period for keys the service reports", async () => {
    store_row(await sealed_copy(other_raw(), 3, "root"));
    const clock = vi.spyOn(Date, "now").mockReturnValue(START);

    await start_legacy_key_sweep(PASSWORD);
    note_server_known_raws([new Uint8Array(32).fill(9)]);
    clock.mockReturnValue(START + 7 * DAY);
    await start_legacy_key_sweep(PASSWORD);

    expect(kept_keys()).toEqual([]);
    clock.mockRestore();
  }, 60000);

  it("retires the earlier key without setting it aside once a state opens", async () => {
    const readable = await sealed_copy(old_raw(), 3, "root");
    const row = store_row(await sealed_copy(other_raw(), 3, "root"));
    const clock = vi.spyOn(Date, "now").mockReturnValue(START);

    await start_legacy_key_sweep(PASSWORD);
    Object.assign(row, readable);
    clock.mockReturnValue(START + DAY);
    await start_legacy_key_sweep(PASSWORD);

    expect(kept_keys()).toEqual([]);
    expect(set_aside_keys()).toEqual([]);
    clock.mockRestore();
  }, 60000);

  it("reads states again when a sweep resumes after stopping", async () => {
    store_row(await sealed_copy(other_raw(), 3, "root"));
    const clock = vi.spyOn(Date, "now").mockReturnValue(START);

    await start_legacy_key_sweep(PASSWORD);
    state.stop_after_states = true;
    clock.mockReturnValue(START + DAY);
    await start_legacy_key_sweep(PASSWORD);

    state.rows = [];
    const row = store_row(await sealed_copy(old_raw(), 3, "root"));

    state.stop_after_states = false;
    clock.mockReturnValue(START + 7 * DAY);
    const result = await start_legacy_key_sweep(PASSWORD);

    expect(result?.counts.resealed).toBe(1);
    expect(row.state_version).toBe(5);
    expect(set_aside_keys()).toEqual([]);
    clock.mockRestore();
  }, 60000);

  it("tells the user when the earlier key could not be set aside", async () => {
    store_row(await sealed_copy(other_raw(), 3, "root"));
    const clock = vi.spyOn(Date, "now").mockReturnValue(START);

    await start_legacy_key_sweep(PASSWORD);
    const notices = collect_notices();

    state.refuse_write = true;
    clock.mockReturnValue(START + 7 * DAY);
    await start_legacy_key_sweep(PASSWORD);

    expect(kept_keys()).toEqual([array_to_base64(old_raw())]);
    expect(notices.seen).toEqual([{ pending: true, reason: "saved_chats" }]);
    notices.stop();
    clock.mockRestore();
  }, 60000);

  it("restarts the waiting period while a state still opens", async () => {
    store_row(await sealed_copy(old_raw(), 3, "root"));
    const clock = vi.spyOn(Date, "now").mockReturnValue(START);

    state.refuse_rekey = true;
    await start_legacy_key_sweep(PASSWORD);
    clock.mockReturnValue(START + 30 * DAY);
    await start_legacy_key_sweep(PASSWORD);

    state.rows = [];
    store_row(await sealed_copy(other_raw(), 3, "root"));
    clock.mockReturnValue(START + 31 * DAY);
    await start_legacy_key_sweep(PASSWORD);

    expect(kept_keys()).toEqual([array_to_base64(old_raw())]);
    expect(set_aside_keys()).toEqual([]);

    clock.mockReturnValue(START + 37 * DAY);
    await start_legacy_key_sweep(PASSWORD);

    expect(kept_keys()).toEqual([]);
    expect(set_aside_keys()).toEqual([array_to_base64(old_raw())]);
    clock.mockRestore();
  }, 60000);
});
