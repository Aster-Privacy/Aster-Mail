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

import { p256 } from "@noble/curves/nist.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

interface Row {
  record: string;
  sealed_private: string;
}

const USER_ID = "0f8fad5b-d9cb-469f-a165-70867728950e";
const ADDRESS = "shop@example.org";

const s = vi.hoisted(() => ({
  held: null as EncryptedVault | null,
  served: null as EncryptedVault | null,
  owner: "0f8fad5b-d9cb-469f-a165-70867728950e" as string | null,
  owner_is_current: true,
  rolled_back: false,
  rows: [] as { record: string; sealed_private: string }[],
  storage_ready: undefined as unknown,
  has_account_list: true,
  list_answer: null as unknown,
  put_error: null as unknown,
  replace_error: null as unknown,
  before_replace: null as (() => void) | null,
  requests: [] as string[],
  replaces: [] as Record<string, unknown>[],
  puts: [] as { record: string; sealed_private: string }[],
  vault_reads: 0,
  backup_saves: 0,
  backup_generation: 4,
  has_phrase: false,
  has_codes: true,
  codes_error: false,
  refuses_backup: false,
  fingerprints: [] as string[],
  cleared: [] as ((event?: { same_owner: boolean }) => void)[],
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: async (url: string) => {
      s.requests.push(url);
      if (url.includes("/lane-key/own/all?")) return list_all(url);

      const identity = decodeURIComponent(url.split("identity=")[1]);

      return {
        data: {
          keys: s.rows.filter((row) => identity_of(row) === identity),
          storage_ready: s.storage_ready,
        },
      };
    },
    put: async (_url: string, body: Row) => {
      s.puts.push(body);
      if (s.put_error) return s.put_error;
      s.rows.push(body);

      return { data: { success: true } };
    },
    post: async (_url: string, body: Record<string, unknown>) => {
      s.replaces.push(body);

      return replace(body);
    },
  },
}));

vi.mock("../api/recovery", () => ({
  get_recovery_methods: async () => ({
    data: { has_phrase: s.has_phrase, has_codes: s.has_codes },
  }),
  get_codes_status: async () =>
    s.codes_error
      ? { error: "offline" }
      : {
          data: {
            total: s.has_codes ? 6 : 0,
            backup_generation: s.backup_generation,
            backup_bound: true,
          },
        },
}));

vi.mock("./memory_key_store", async (import_original) => ({
  ...(await import_original<typeof import("./memory_key_store")>()),
  get_vault_from_memory: () => s.held,
  get_vault_owner_id: () => s.owner,
  get_vault_account_epoch: () => 1,
  on_vault_cleared: (listener: (event?: { same_owner: boolean }) => void) =>
    s.cleared.push(listener),
}));

vi.mock("./publish_owner", () => ({
  capture_publish_owner: () => s.owner,
  publish_owner_is_current: async () => s.owner_is_current,
}));

vi.mock("./vault_cas_write", () => ({
  vault_passphrase: () => "passphrase",
  read_latest_vault: async () => {
    s.vault_reads += 1;

    return s.served ? { vault: s.served } : null;
  },
}));

vi.mock("./vault_generation", () => ({
  is_rolled_back_vault: () => s.rolled_back,
}));

vi.mock("./vault_refresh", () => ({
  fetch_refreshed_vault: async () => (s.served ? { vault: s.served } : null),
}));

vi.mock("./recovery_backup_refresh", () => ({
  recovery_codes_of: () => ["code"],
  refresh_recovery_backup: async (vault: EncryptedVault) => {
    s.backup_saves += 1;
    if (s.refuses_backup) return false;
    s.backup_generation += 1;
    await record_recovery_backup_pairs(USER_ID, s.backup_generation, vault);

    return true;
  },
}));

vi.mock("./vault_key_fingerprints", () => ({
  collect_vault_key_fingerprints: async () => [...s.fingerprints],
}));

vi.mock("./lane_version_change", () => ({
  report_lane_version_change: async () => undefined,
}));

import {
  account_key_set,
  clear_address_key_set_cache,
  derive_address_key_set,
} from "./address_identity_entry";
import { array_to_base64, base64_to_array } from "./base64";
import {
  confirmed_storage_secret,
  reset_lane_storage_confirmation,
  seal_with_confirmed_secret,
} from "./lane_storage_confirmation";
import {
  check_own_rows,
  move_older_rows,
  reset_lane_storage_rows,
} from "./lane_storage_rows";
import { derive_lane_storage_seal_key } from "./lane_storage_secret";
import seal_vectors from "./lane_storage_seal_vectors.json";
import {
  LANE_KEY_LIFETIME_SECONDS,
  generate_lane_key,
  is_seal_key_sealed_private,
  open_lane_key_private,
  parse_lane_key_record,
  seal_lane_key_private,
  seal_lane_key_with_seal_key,
} from "./ratchet_lane_key";
import {
  begin_address_round,
  ensure_lane_key_current,
  note_address_rows_tried,
  own_lane_key_secret,
  readable_lane_version,
} from "./ratchet_lane_key_store";
import { generate_ratchet_keys } from "./ratchet_keys";
import {
  record_recovery_backup_pairs,
  write_recovery_backup_coverage,
} from "./recovery_backup_coverage";

function identity_of(row: Row): string {
  return parse_lane_key_record(row.record)!.key.identity_public;
}

function id_of(row: Row): number {
  return parse_lane_key_record(row.record)!.key.lane_key_id;
}

function list_all(url: string): unknown {
  if (!s.has_account_list) return { error: "not found", status: 404 };
  if (s.list_answer) return s.list_answer;

  const query = new URL(url, "https://mail.test").searchParams;
  const limit = Number(query.get("limit"));
  const wants_sealed = query.get("storage") === "3";
  const place = (row: Row) =>
    `${identity_of(row)}|${String(id_of(row)).padStart(10, "0")}`;
  const listed = s.rows
    .filter(
      (row) => is_seal_key_sealed_private(row.sealed_private) === wants_sealed,
    )
    .sort((a, b) => (place(a) < place(b) ? -1 : 1))
    .filter((row) => place(row) > (query.get("after") ?? ""));
  const keys = listed.slice(0, limit);

  return {
    data: {
      keys,
      next: listed.length > limit ? place(keys[keys.length - 1]) : null,
      storage_ready: s.storage_ready,
    },
  };
}

function replace(body: Record<string, unknown>): unknown {
  s.before_replace?.();
  if (s.replace_error) return s.replace_error;

  const row = s.rows.find(
    (stored) =>
      identity_of(stored) === body.identity &&
      id_of(stored) === body.lane_key_id,
  );

  if (!row) return { error: "not found", status: 404 };

  const id = new Uint8Array(4);

  new DataView(id.buffer).setUint32(0, body.lane_key_id as number, false);

  const message = Uint8Array.from([
    ...new TextEncoder().encode("aster.ratchet.lane-key.storage-replace.v1"),
    0,
    ...USER_ID.replace(/-/g, "")
      .match(/../g)!
      .map((byte) => parseInt(byte, 16)),
    ...base64_to_array(body.identity as string),
    ...id,
    ...sha256(base64_to_array(row.record)),
    ...base64_to_array(body.replaces_sha256 as string),
    ...sha256(base64_to_array(body.sealed_private as string)),
  ]);
  const is_signed = p256.verify(
    base64_to_array(body.signature as string),
    sha256(message),
    base64_to_array(body.identity as string),
    { prehash: false },
  );

  if (!is_signed) return { error: "invalid", status: 400 };
  if (
    is_seal_key_sealed_private(row.sealed_private) ||
    array_to_base64(sha256(base64_to_array(row.sealed_private))) !==
      body.replaces_sha256
  ) {
    return { error: "lane_storage_changed: different", status: 409 };
  }

  row.sealed_private = body.sealed_private as string;

  return { data: { success: true } };
}

async function new_vault(): Promise<EncryptedVault> {
  const keys = (await generate_ratchet_keys())!;

  return {
    ratchet_identity_key: keys.identity_jwk,
    ratchet_identity_public: keys.identity_public,
    ratchet_signed_prekey: keys.signed_prekey_jwk,
    ratchet_signed_prekey_public: keys.signed_prekey_public,
    ratchet_pq_identity_key: keys.pq_identity_secret,
    ratchet_pq_identity_public: keys.pq_identity_public,
    ratchet_pq_identity_seed: keys.pq_identity_seed,
    recovery_codes: ["code"],
  } as unknown as EncryptedVault;
}

const DAY = 24 * 60 * 60;
const now = () => Math.floor(Date.now() / 1000);

async function stored_row(
  identity_jwk: string,
  identity_public: string,
  created_at: number,
  seal_key_source?: string,
): Promise<Row> {
  const built = generate_lane_key(identity_jwk, identity_public, created_at);

  return {
    record: built.record,
    sealed_private: seal_key_source
      ? await seal_lane_key_with_seal_key(
          identity_jwk,
          built.record,
          built.secret,
          derive_lane_storage_seal_key(
            base64_to_array(seal_key_source),
            built.record,
          )!,
        )
      : await seal_lane_key_private(identity_jwk, built.record, built.secret),
  };
}

const account_row = (created_at: number, seal_key_source?: string) =>
  stored_row(
    s.held!.ratchet_identity_key!,
    s.held!.ratchet_identity_public!,
    created_at,
    seal_key_source,
  );

const ensure = () =>
  ensure_lane_key_current(
    s.held!.ratchet_identity_key!,
    s.held!.ratchet_identity_public!,
  );

const is_sealed = (row: Row) => is_seal_key_sealed_private(row.sealed_private);

async function move(addresses = [ADDRESS]): Promise<void> {
  await check_own_rows(s.held!, addresses);
  await move_older_rows(s.held!, addresses);
}

function later(ms: number): void {
  const at = Date.now() + ms;

  vi.spyOn(Date, "now").mockImplementation(() => at);
}

afterEach(() => vi.restoreAllMocks());

function restart(): void {
  s.cleared.forEach((wipe) => wipe({ same_owner: false }));
  reset_lane_storage_confirmation();
  reset_lane_storage_rows();
  clear_address_key_set_cache();
}

beforeEach(async () => {
  localStorage.clear();
  restart();
  s.held = await new_vault();
  s.served = structuredClone(s.held);
  s.owner = USER_ID;
  s.owner_is_current = true;
  s.rolled_back = false;
  s.rows = [];
  s.storage_ready = true;
  s.has_account_list = true;
  s.list_answer = null;
  s.put_error = null;
  s.replace_error = null;
  s.before_replace = null;
  s.requests = [];
  s.replaces = [];
  s.puts = [];
  s.vault_reads = 0;
  s.backup_saves = 0;
  s.backup_generation = 4;
  s.has_phrase = false;
  s.has_codes = true;
  s.codes_error = false;
  s.refuses_backup = false;
  s.fingerprints = [];
  await record_recovery_backup_pairs(USER_ID, 4, s.held);
});

describe("storage format", () => {
  it("writes the shared vectors", async () => {
    for (const seal_case of seal_vectors.cases) {
      const secret = {
        ...parse_lane_key_record(seal_case.record)!.key,
        ec_private: base64_to_array(seal_case.lane_ec_private),
        pq_secret: base64_to_array(seal_case.lane_pq_secret),
      };

      expect(
        await seal_lane_key_with_seal_key(
          seal_case.identity_jwk,
          seal_case.record,
          secret,
          base64_to_array(seal_case.seal_key),
          base64_to_array(seal_case.sealed_private).slice(1, 13),
        ),
      ).toBe(seal_case.sealed_private);
    }
  });

  it("returns nothing when the sealed copy doesn't reopen", async () => {
    const own = {
      identity_jwk: s.held!.ratchet_identity_key!,
      identity_public: s.held!.ratchet_identity_public!,
      address_form: null,
    };
    const built = generate_lane_key(
      own.identity_jwk,
      own.identity_public,
      now(),
    );
    const secret = s.held!.ratchet_pq_identity_key!;

    expect(
      await seal_with_confirmed_secret(own, built.record, built.secret, secret),
    ).not.toBeNull();

    built.secret.ec_private[5] ^= 1;
    expect(
      await seal_with_confirmed_secret(own, built.record, built.secret, secret),
    ).toBeNull();
  });
});

describe("new lane keys", () => {
  it("use the newer format once the server is ready", async () => {
    expect(await ensure()).toBe(true);
    expect(s.puts.map(is_sealed)).toEqual([true]);

    restart();

    const stored = s.puts[0];

    expect(
      await own_lane_key_secret(
        s.held!.ratchet_identity_key!,
        s.held!.ratchet_identity_public!,
        id_of(stored),
      ),
    ).not.toBeNull();
  });

  it.each([undefined, false, null, "true", 1, {}])(
    "keep the format of today when storage_ready is %s",
    async (answer) => {
      s.storage_ready = answer;

      expect(await ensure()).toBe(true);
      expect(s.puts.map(is_sealed)).toEqual([false]);
      expect(s.vault_reads).toBe(0);
      expect(s.backup_saves).toBe(0);
    },
  );

  it("replace a current key of the older format at once", async () => {
    s.rows = [await account_row(now() - DAY)];

    expect(await ensure()).toBe(true);
    expect(s.puts.map(is_sealed)).toEqual([true]);
    expect(await ensure()).toBe(false);
    expect(s.puts).toHaveLength(1);
  });

  it("leave a current key alone while the server isn't ready", async () => {
    s.storage_ready = false;
    s.rows = [await account_row(now() - DAY)];

    expect(await ensure()).toBe(false);
    expect(s.puts).toHaveLength(0);
  });

  it.each([
    ["the saved vault can't be read", () => (s.served = null)],
    ["the saved vault is an older one", () => (s.rolled_back = true)],
    [
      "the saved vault lacks the secret",
      () => {
        s.served!.ratchet_pq_identity_key = undefined;
        s.served!.ratchet_pq_identity_seed = undefined;
      },
    ],
    ["a recovery phrase exists", () => (s.has_phrase = true)],
    [
      "the recovery backup lacks the pair",
      async () => {
        await record_recovery_backup_pairs(USER_ID, 4, await new_vault());
        localStorage.setItem(
          `aster_lane_storage_backup_at:${USER_ID}`,
          String(Date.now()),
        );
      },
    ],
    ["the recovery status fails", () => (s.codes_error = true)],
    [
      "this account has no such secret",
      () => {
        s.held!.ratchet_pq_identity_key = undefined;
        s.held!.ratchet_pq_identity_seed = undefined;
      },
    ],
  ])("keep the format of today when %s", async (_name, change) => {
    await change();

    expect(await ensure()).toBe(true);
    expect(s.puts.map(is_sealed)).toEqual([false]);
  });

  it("save the recovery backup first when it isn't known to hold the pair", async () => {
    localStorage.clear();

    expect(await ensure()).toBe(true);
    expect(s.backup_saves).toBe(1);
    expect(s.puts.map(is_sealed)).toEqual([true]);
  });

  it("save that backup at most once a day", async () => {
    s.backup_generation = 9;
    await ensure();
    s.rows = [];
    s.puts = [];
    s.backup_generation = 20;
    localStorage.removeItem(`aster_lane_storage_seen:${USER_ID}`);
    restart();

    expect(await ensure()).toBe(true);
    expect(s.backup_saves).toBe(1);
    expect(s.puts.map(is_sealed)).toEqual([false]);
  });

  it("save the backup once when only this pair is missing from it", async () => {
    await record_recovery_backup_pairs(USER_ID, 4, await new_vault());

    expect(await ensure()).toBe(true);
    expect(s.backup_saves).toBe(1);
    expect(s.puts.map(is_sealed)).toEqual([true]);
  });

  it("never replace a backup that holds more keys", async () => {
    localStorage.clear();
    s.fingerprints = ["current"];
    write_recovery_backup_coverage(USER_ID, ["current", "earlier"]);

    expect(await ensure()).toBe(true);
    expect(s.backup_saves).toBe(0);
    expect(s.puts.map(is_sealed)).toEqual([false]);
  });

  it("read the saved vault again after the vault in memory was cleared", async () => {
    const own = {
      identity_jwk: s.held!.ratchet_identity_key!,
      identity_public: s.held!.ratchet_identity_public!,
      address_form: null,
    };

    await confirmed_storage_secret(own);
    await confirmed_storage_secret(own);
    expect(s.vault_reads).toBe(1);

    s.cleared.forEach((wipe) => wipe({ same_owner: true }));
    await confirmed_storage_secret(own);
    expect(s.vault_reads).toBe(2);
  });

  it("drop the saved vault and its timer when the vault is cleared", async () => {
    const own = {
      identity_jwk: s.held!.ratchet_identity_key!,
      identity_public: s.held!.ratchet_identity_public!,
      address_form: null,
    };

    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });

    try {
      await confirmed_storage_secret(own);
      expect(vi.getTimerCount()).toBe(1);
      s.cleared.forEach((wipe) => wipe({ same_owner: false }));
      expect(vi.getTimerCount()).toBe(0);

      const reading = confirmed_storage_secret(own);

      s.cleared.forEach((wipe) => wipe({ same_owner: false }));
      await reading;
      expect(vi.getTimerCount()).toBe(0);
    } finally {
      vi.useRealTimers();
    }
  });

  it("read the saved vault once a day while the backup lists no pair", async () => {
    localStorage.setItem(
      `aster_recovery_backup_pairs:${USER_ID}`,
      JSON.stringify({ generation: 4, pairs: [] }),
    );
    s.refuses_backup = true;
    s.put_error = { error: "offline" };

    await ensure();
    expect(s.backup_saves).toBe(1);
    expect(s.vault_reads).toBe(2);

    later(2 * 60 * 60 * 1000);
    await ensure();
    expect(s.vault_reads).toBe(2);
  });

  it("need no backup when the account has none", async () => {
    localStorage.clear();
    s.has_codes = false;

    await ensure();

    expect(s.backup_saves).toBe(0);
    expect(s.puts.map(is_sealed)).toEqual([true]);
  });

  it("stay in the newer format after one was seen, also when not ready", async () => {
    s.rows = [
      await account_row(now() - 10 * DAY, s.held!.ratchet_pq_identity_key),
    ];
    s.storage_ready = false;

    expect(await ensure()).toBe(true);
    expect(s.puts.map(is_sealed)).toEqual([true]);

    restart();
    s.rows = [];

    expect(await ensure()).toBe(true);
    expect(s.puts.map(is_sealed)).toEqual([true, true]);
  });

  it("wait instead of going back while a newer key is still good", async () => {
    s.rows = [
      await account_row(now() - 10 * DAY, s.held!.ratchet_pq_identity_key),
    ];
    s.served = null;

    expect(await ensure()).toBe(false);
    expect(s.puts).toHaveLength(0);
  });

  it("read the saved vault rarely while a newer key is still good", async () => {
    await record_recovery_backup_pairs(USER_ID, 4, await new_vault());
    s.refuses_backup = true;
    s.rows = [
      await account_row(now() - 12 * DAY, s.held!.ratchet_pq_identity_key),
    ];

    expect(await ensure()).toBe(false);

    const reads = s.vault_reads;

    later(2 * 60 * 60 * 1000);
    expect(await ensure()).toBe(false);
    expect(s.vault_reads).toBe(reads);

    later(23 * 60 * 60 * 1000);
    expect(await ensure()).toBe(true);
    expect(s.puts.map(is_sealed)).toEqual([true]);
  });

  it("still publish near the end when only the backup is behind", async () => {
    s.rows = [
      await account_row(now() - 13.5 * DAY, s.held!.ratchet_pq_identity_key),
    ];
    s.has_phrase = true;

    expect(await ensure()).toBe(true);
    expect(s.puts.map(is_sealed)).toEqual([true]);
  });

  it("don't send a refused key again right away", async () => {
    s.put_error = { error: "lane_storage_not_ready: later", status: 409 };

    expect(await ensure()).toBe(false);
    expect(await ensure()).toBe(false);
    expect(s.puts).toHaveLength(1);
  });
});

describe("stored rows", () => {
  it("move to the newer format and keep the same key", async () => {
    const row = await account_row(now() - 30 * DAY);
    const before = await open_lane_key_private(
      s.held!.ratchet_identity_key!,
      row.record,
      row.sealed_private,
    );

    s.rows = [row];
    await move();

    expect(is_sealed(row)).toBe(true);

    restart();

    const after = await own_lane_key_secret(
      s.held!.ratchet_identity_key!,
      s.held!.ratchet_identity_public!,
      id_of(row),
    );

    expect(after!.ec_private).toEqual(before!.ec_private);
    expect(after!.pq_secret).toEqual(before!.pq_secret);
  });

  it("move for address and earlier identities too", async () => {
    const earlier = await new_vault();
    const { recovery_codes: _codes, ...key_set } = earlier;

    s.held = {
      ...s.held!,
      ratchet_previous_keys: [key_set],
    } as EncryptedVault;
    s.served = structuredClone(s.held);
    await record_recovery_backup_pairs(USER_ID, 4, s.held);

    const sets = [s.held, earlier].map((vault) =>
      derive_address_key_set(account_key_set(vault)!, ADDRESS)!,
    );

    s.rows = await Promise.all(
      [earlier, ...sets].map((set) =>
        stored_row(
          set.ratchet_identity_key!,
          set.ratchet_identity_public!,
          now() - 30 * DAY,
        ),
      ),
    );
    await move();

    expect(s.rows.map(is_sealed)).toEqual([true, true, true]);

    restart();
    expect(
      await own_lane_key_secret(
        sets[1].ratchet_identity_key,
        sets[1].ratchet_identity_public,
        id_of(s.rows[2]),
        ADDRESS,
      ),
    ).not.toBeNull();
  });

  it.each([undefined, false, "true"])(
    "stay as they are when storage_ready is %s",
    async (answer) => {
      s.storage_ready = answer;
      s.rows = [await account_row(now() - 30 * DAY)];
      await move();

      expect(s.replaces).toHaveLength(0);
      expect(s.requests).toHaveLength(1);
      expect(s.vault_reads).toBe(0);
    },
  );

  it.each([
    ["the saved vault can't be read", () => (s.served = null)],
    ["the recovery status fails", () => (s.codes_error = true)],
    ["a recovery phrase exists", () => (s.has_phrase = true)],
    [
      "the recovery backup lacks the pair",
      async () => {
        await record_recovery_backup_pairs(USER_ID, 4, await new_vault());
        localStorage.setItem(
          `aster_lane_storage_backup_at:${USER_ID}`,
          String(Date.now()),
        );
      },
    ],
    ["the account changed", () => (s.owner_is_current = false)],
    [
      "the saved vault lacks the secret",
      () => {
        s.served!.ratchet_pq_identity_key = undefined;
        s.served!.ratchet_pq_identity_seed = undefined;
      },
    ],
  ])("stay as they are when %s", async (_name, change) => {
    s.rows = [await account_row(now() - 30 * DAY)];
    await change();
    await move();

    expect(s.replaces).toHaveLength(0);
    expect(is_sealed(s.rows[0])).toBe(false);
  });

  it("stay as they are when this device can't open them", async () => {
    const row = await account_row(now() - 30 * DAY);
    const sealed = base64_to_array(row.sealed_private);

    sealed[40] ^= 1;
    s.rows = [{ ...row, sealed_private: array_to_base64(sealed) }];
    await move();

    expect(s.replaces).toHaveLength(0);
  });

  it("keep a live key until a newer one of the new format is published", async () => {
    s.rows = [await account_row(now() - DAY)];
    await move();
    expect(s.replaces).toHaveLength(0);

    await ensure();
    localStorage.removeItem(`aster_lane_storage_progress:${USER_ID}`);
    reset_lane_storage_rows();
    await move();

    expect(s.rows.map(is_sealed)).toEqual([true, true]);
  });

  it("are read once a day while the account can't move them", async () => {
    const older = () =>
      s.requests.filter((url) => url.includes("storage=2")).length;

    s.has_phrase = true;
    s.rows = [
      await account_row(now() - 30 * DAY),
      await account_row(now() - DAY),
    ];

    for (let run = 0; run < 10; run += 1) {
      await ensure();
      await move();
      if (run % 3 === 2) restart();
      later(61 * 60 * 1000);
    }

    expect(s.vault_reads).toBe(1);
    expect(older()).toBeLessThanOrEqual(1);
    expect(s.rows.map(is_sealed)).toEqual([false, false]);
  });

  it("don't count as done after the account changed", async () => {
    s.rows = [await account_row(now() - 30 * DAY)];
    s.before_replace = () => (s.owner = "another-user");
    await move();

    expect(s.replaces).toHaveLength(1);
    expect(
      localStorage.getItem(`aster_lane_storage_progress:${USER_ID}`),
    ).toBeNull();
  });

  it("keep what another device stored in between", async () => {
    const row = await account_row(now() - 30 * DAY);
    const other = await seal_with_confirmed_secret(
      {
        identity_jwk: s.held!.ratchet_identity_key!,
        identity_public: s.held!.ratchet_identity_public!,
        address_form: null,
      },
      row.record,
      (await open_lane_key_private(
        s.held!.ratchet_identity_key!,
        row.record,
        row.sealed_private,
      ))!,
      s.held!.ratchet_pq_identity_key!,
    );

    s.rows = [row];
    s.before_replace = () => (row.sealed_private = other!);
    await move();

    expect(s.replaces).toHaveLength(1);
    expect(row.sealed_private).toBe(other);
  });

  it("stop at a refusal and start again from the same place", async () => {
    s.rows = [
      await account_row(now() - 30 * DAY),
      await account_row(now() - 31 * DAY),
    ];
    s.replace_error = { error: "lane_storage_not_ready: later", status: 409 };
    await move();
    await move_older_rows(s.held!, [ADDRESS]);

    expect(s.replaces).toHaveLength(1);

    s.replace_error = null;
    reset_lane_storage_rows();
    await move();
    expect(s.replaces).toHaveLength(1);

    later(61 * 60 * 1000);
    reset_lane_storage_rows();
    await move();

    expect(s.rows.map(is_sealed)).toEqual([true, true]);
  });

  it("ask for older rows again only after a week once all were moved", async () => {
    s.rows = [await account_row(now() - 30 * DAY)];
    await move();
    s.requests = [];
    reset_lane_storage_rows();
    await move();

    expect(s.requests.filter((url) => url.includes("storage=2"))).toEqual([]);
  });

  it("aren't read again later in the same session either", async () => {
    await move();
    s.requests = [];
    later(11 * 60 * 1000);
    await move();

    expect(s.requests).toEqual([]);
  });
});

describe("the list of all own rows", () => {
  async function report(addresses = [ADDRESS]): Promise<number> {
    const round = begin_address_round();

    if ((await check_own_rows(s.held!, addresses)) !== "failed") {
      note_address_rows_tried(round);
    }

    return readable_lane_version();
  }

  it("keeps the reported version at 2 when a row of an address doesn't open", async () => {
    const other = await new_vault();
    const set = derive_address_key_set(account_key_set(s.held!)!, ADDRESS)!;

    s.rows = [
      await stored_row(
        set.ratchet_identity_key,
        set.ratchet_identity_public,
        now(),
        other.ratchet_pq_identity_key,
      ),
    ];

    expect(await report()).toBe(2);
    expect(s.rows).toHaveLength(1);
  });

  it("reports 3 when every row opens", async () => {
    const set = derive_address_key_set(account_key_set(s.held!)!, ADDRESS)!;

    s.rows = [
      await stored_row(
        set.ratchet_identity_key,
        set.ratchet_identity_public,
        now(),
        set.ratchet_pq_identity_key,
      ),
    ];

    expect(await report()).toBe(3);
  });

  it("is read again after a restart when a row stopped opening later", async () => {
    const earlier = await new_vault();
    const other = await new_vault();
    const { recovery_codes: _codes, ...key_set } = earlier;

    s.storage_ready = false;
    s.held = {
      ...s.held!,
      ratchet_previous_keys: [key_set],
    } as EncryptedVault;
    s.served = structuredClone(s.held);
    expect(await report()).toBe(3);

    const row = await stored_row(
      earlier.ratchet_identity_key!,
      earlier.ratchet_identity_public!,
      now() - 30 * DAY,
      other.ratchet_pq_identity_key,
    );

    s.rows = [row];
    expect(
      await own_lane_key_secret(
        earlier.ratchet_identity_key!,
        earlier.ratchet_identity_public!,
        id_of(row),
      ),
    ).toBeNull();
    restart();

    expect(await report()).toBe(2);
  });

  describe("is asked for rarely", () => {
    const lists = () =>
      s.requests.filter((url) => url.includes("/own/all?")).length;

    it.each([
      ["isn't ready", () => (s.storage_ready = false)],
      ["has no list", () => (s.has_account_list = false)],
    ])("once a day while the server %s", async (_name, change) => {
      change();
      await move();
      await move();
      expect(lists()).toBe(1);

      restart();
      await move();
      expect(lists()).toBe(1);

      later(25 * 60 * 60 * 1000);
      await move();
      expect(lists()).toBe(2);
    });

    it("again once the answer for one identity says ready", async () => {
      s.storage_ready = false;
      s.rows = [
        await account_row(now() - 30 * DAY),
        await account_row(now() - DAY),
      ];
      await ensure();
      await move();
      s.storage_ready = true;
      later(61 * 60 * 1000);
      await ensure();
      await move();

      expect(s.rows.map(is_sealed)).toEqual([true, true, true]);
    });

    it("again after a restart when a row didn't open", async () => {
      const other = await new_vault();

      s.storage_ready = false;
      s.rows = [await account_row(now(), other.ratchet_pq_identity_key)];
      expect(await report()).toBe(2);
      restart();
      await report();

      expect(lists()).toBe(2);
    });
  });

  it("changes nothing on a server without the list", async () => {
    s.has_account_list = false;
    s.rows = [await account_row(now() - 30 * DAY)];

    expect(await report()).toBe(3);
    await move();
    expect(s.replaces).toHaveLength(0);
  });

  it.each([
    { error: "offline", status: 503 },
    { data: {} },
    { data: { keys: "none", next: null, storage_ready: true } },
    { data: { keys: [{ record: 1 }], next: null, storage_ready: true } },
    { data: { keys: [], next: 5, storage_ready: true } },
    { data: { keys: [], next: "again", storage_ready: true } },
  ])("moves nothing after the answer %j", async (answer) => {
    s.list_answer = answer;
    s.rows = [await account_row(now() - 30 * DAY)];

    expect(await report()).toBe(2);
    await move();
    expect(s.replaces).toHaveLength(0);
  });
});

it("the lifetime used above matches the published one", () => {
  expect(LANE_KEY_LIFETIME_SECONDS).toBe(14 * DAY);
});
