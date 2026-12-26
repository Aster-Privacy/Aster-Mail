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
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("./ratchet_sync_format", () => ({
  ratchet_sync_writes_bound: vi.fn(async () => true),
  vault_requires_bound_state: vi.fn(() => false),
}));

vi.mock("./ratchet_sync_counter", () => ({
  read_sync_counter: vi.fn(async () => 0),
  read_known_sync_counter: vi.fn(async () => 0),
  raise_sync_counter: vi.fn(async () => undefined),
}));

vi.mock("@/services/api/client", () => ({
  api_client: {
    post: vi.fn(),
    put: vi.fn(),
    get: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock("./double_ratchet", () => ({
  DoubleRatchet: { deserialize: vi.fn() },
}));

vi.mock("./ratchet_state_store", () => ({
  load_archived_ratchet_states: vi.fn(async () => []),
  save_ratchet_state: vi.fn(),
  load_ratchet_state: vi.fn(),
  list_ratchet_conversations: vi.fn(),
  archive_ratchet_state: vi.fn(),
}));

vi.mock("./ratchet_sync_floor", () => ({
  note_sync_floor_origin: <T>(key: T) => key,
  read_known_sync_floor: vi.fn(async () => 0),
  read_sync_floor: vi.fn(async () => 0),
  raise_sync_floor: vi.fn(async () => undefined),
}));

import {
  RatchetStateUnconfirmedError,
  confirm_server_state_for_send,
  derive_ratchet_encryption_key,
  derive_ratchet_sync_key,
  load_ratchet_from_server,
  sync_all_ratchet_states,
  sync_ratchet_to_server,
  type RatchetSyncKey,
} from "./ratchet_sync";
import { DoubleRatchet } from "./double_ratchet";
import {
  list_ratchet_conversations,
  load_ratchet_state,
  save_ratchet_state,
} from "./ratchet_state_store";
import { read_known_sync_floor, read_sync_floor } from "./ratchet_sync_floor";
import { array_to_base64 } from "./base64";
import { clear_vault_from_memory } from "./memory_key_store";
import { run_serialized_for_conversation } from "./ratchet_conversation_queue";
import { with_cross_tab_lock } from "./ratchet_cross_tab_lock";

import {
  append_legacy_key_raw_bytes,
  clear_legacy_keks_from_memory,
} from "@/services/crypto/legacy_keks";
import { api_client } from "@/services/api/client";

const mock_get = api_client.get as unknown as ReturnType<typeof vi.fn>;
const mock_put = api_client.put as unknown as ReturnType<typeof vi.fn>;
const mock_post = api_client.post as unknown as ReturnType<typeof vi.fn>;
const mock_deserialize = DoubleRatchet.deserialize as unknown as ReturnType<
  typeof vi.fn
>;
const mock_save = save_ratchet_state as unknown as ReturnType<typeof vi.fn>;
const mock_list_local = list_ratchet_conversations as unknown as ReturnType<
  typeof vi.fn
>;
const mock_load_local = load_ratchet_state as unknown as ReturnType<
  typeof vi.fn
>;

const USER_ID = "user-1";
const PLANTED_EPOCH = 1_000_000_000;
const PLANTED_VERSION = 9_000_000_000_000;

function raw_key(seed: number): Uint8Array {
  return new Uint8Array(32).map((_, index) => (index + seed) & 0xff);
}

async function device_key(): Promise<RatchetSyncKey> {
  return derive_ratchet_sync_key(raw_key(1), USER_ID);
}

async function raw_aes_key(raw: Uint8Array): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", raw, { name: "AES-GCM" }, false, [
    "encrypt",
    "decrypt",
  ]);
}

async function seal_with(
  key: CryptoKey,
  fields: Record<string, unknown>,
): Promise<{ encrypted_state: string; state_nonce: string }> {
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce },
    key,
    new TextEncoder().encode(JSON.stringify(fields)),
  );

  return {
    encrypted_state: array_to_base64(new Uint8Array(sealed)),
    state_nonce: array_to_base64(nonce),
  };
}

function state_record(
  conversation_id: string,
  body: { encrypted_state: string; state_nonce: string },
  version = 3,
) {
  return {
    id: "1",
    conversation_id: array_to_base64(new TextEncoder().encode(conversation_id)),
    encrypted_state: body.encrypted_state,
    state_nonce: body.state_nonce,
    state_version: version,
    updated_at: "now",
  };
}

function planted_state(conversation_id: string) {
  return {
    state: {
      dh_keypair: { public_key: "server-pub", secret_key: "server-sec" },
      dh_remote_public: "server-remote",
      root_key: "planted",
      chain_key_send: "planted-send",
      chain_key_recv: "planted-recv",
      send_message_number: 0,
      recv_message_number: 0,
      previous_chain_length: 0,
      epoch: PLANTED_EPOCH,
      skipped_message_keys: [],
      version: 1,
      dirty_since_sync: false,
      created_at: 1,
      updated_at: PLANTED_VERSION,
      conversation_id,
    },
    conversation_id,
    sync_version: PLANTED_VERSION,
  };
}

async function retired_seals(conversation_id: string) {
  const retired = raw_key(42);

  await append_legacy_key_raw_bytes(retired);

  return {
    derived: await seal_with(
      await derive_ratchet_encryption_key(retired),
      planted_state(conversation_id),
    ),
    raw: await seal_with(
      await raw_aes_key(retired),
      planted_state(conversation_id),
    ),
  };
}

function set_confirmed_version(version: number): void {
  vi.mocked(read_sync_floor).mockImplementation(async () => version);
  vi.mocked(read_known_sync_floor).mockImplementation(async () => version);
}

function confirm(
  ratchet: ReturnType<typeof local_ratchet>,
  key: RatchetSyncKey,
) {
  return confirm_server_state_for_send(
    ratchet.get_conversation_id(),
    key,
    ratchet as unknown as Parameters<typeof confirm_server_state_for_send>[2],
  );
}

async function hold_send(
  ratchet: ReturnType<typeof local_ratchet>,
  key: RatchetSyncKey,
  before_repair: () => unknown = () => undefined,
): Promise<void> {
  await run_serialized_for_conversation(
    ratchet.get_conversation_id(),
    async () => {
      await expect(confirm(ratchet, key)).rejects.toBeInstanceOf(
        RatchetStateUnconfirmedError,
      );
      await before_repair();
    },
  );
}

async function repair_settled(conversation_id: string): Promise<void> {
  await run_serialized_for_conversation(conversation_id, async () => undefined);
  await new Promise((resolve) => setTimeout(resolve, 0));
}

function local_ratchet(conversation_id: string) {
  let current = {
    state: {
      dh_keypair: { public_key: "local-pub", secret_key: "local-sec" },
      dh_remote_public: "local-remote",
      root_key: "local",
      epoch: 2,
      updated_at: 10,
    } as Record<string, unknown>,
    conversation_id,
  };

  return {
    serialize: vi.fn(async () => current),
    adopt_state: vi.fn((next: typeof current) => {
      current = next;
    }),
    get_conversation_id: () => conversation_id,
    mark_synced: vi.fn(),
    is_dirty_since_sync: () => false,
    get_state_version: () => 1,
  };
}

async function change_account(): Promise<void> {
  clear_vault_from_memory();
  await append_legacy_key_raw_bytes(raw_key(42));
}

function serial_locks(): { requests: string[] } {
  const held = new Map<string, Promise<unknown>>();
  const requests: string[] = [];

  Object.defineProperty(navigator, "locks", {
    configurable: true,
    value: {
      request: (
        name: string,
        _options: unknown,
        callback: () => Promise<unknown>,
      ) => {
        requests.push(name);

        const run = (held.get(name) ?? Promise.resolve()).then(callback);

        held.set(
          name,
          run.catch(() => undefined),
        );

        return run;
      },
    },
  });

  return { requests };
}

async function newer_copy(
  conversation_id: string,
  root_key: string,
): Promise<SealedBody> {
  const planted = planted_state(conversation_id);

  return seal_with(await derive_ratchet_encryption_key(raw_key(1)), {
    ...planted,
    state: { ...planted.state, root_key },
    sync_version: PLANTED_VERSION + 2,
  });
}

type SealedBody = { encrypted_state: string; state_nonce: string };

function serve_row(
  conversation_id: string,
  body: SealedBody,
  first_conflict?: ReturnType<typeof state_record>,
) {
  const server = {
    row: state_record(conversation_id, body),
    expected: [] as number[],
  };
  let conflict = first_conflict;

  mock_get.mockImplementation(async (endpoint: string) => ({
    data: endpoint.endsWith("/states") ? [server.row] : server.row,
  }));
  mock_put.mockImplementation(
    async (
      _endpoint: string,
      sent: SealedBody & { expected_version: number },
    ) => {
      server.expected.push(sent.expected_version);

      if (conflict) {
        server.row = conflict;
        conflict = undefined;
      }

      if (sent.expected_version !== server.row.state_version) {
        return { error: "conflict" };
      }

      server.row = state_record(
        conversation_id,
        sent,
        server.row.state_version + 1,
      );

      return { data: server.row };
    },
  );

  return server;
}

describe("synced ratchet state sealed under a retired key", () => {
  beforeEach(() => {
    mock_get.mockReset();
    mock_put.mockReset();
    mock_post.mockReset();
    mock_deserialize.mockReset();
    mock_save.mockReset();
    mock_list_local.mockReset();
    mock_load_local.mockReset();
    set_confirmed_version(0);
    mock_save.mockResolvedValue(undefined);
    mock_load_local.mockResolvedValue(null);
    mock_deserialize.mockImplementation(() => ({ mark_synced: vi.fn() }));
  });

  afterEach(() => {
    Reflect.deleteProperty(navigator, "locks");
    clear_legacy_keks_from_memory();
  });

  it("never restores it on a device without the conversation", async () => {
    const key = await device_key();
    const seals = await retired_seals("conv-fresh");

    for (const body of [seals.derived, seals.raw]) {
      mock_get.mockResolvedValueOnce({
        data: state_record("conv-fresh", body),
      });

      await load_ratchet_from_server("conv-fresh", key).catch(() => null);
    }

    expect(mock_deserialize).not.toHaveBeenCalled();
    expect(mock_save).not.toHaveBeenCalled();
  });

  it("never lists it into a new device", async () => {
    const key = await device_key();
    const seals = await retired_seals("conv-listed");

    mock_list_local.mockResolvedValue([]);
    mock_get.mockResolvedValueOnce({
      data: [state_record("conv-listed", seals.derived)],
    });

    const result = await sync_all_ratchet_states(key);

    expect(result.synced).toEqual([]);
    expect(mock_deserialize).not.toHaveBeenCalled();
    expect(mock_save).not.toHaveBeenCalled();
  });

  it("keeps the local session and replaces the state on the server", async () => {
    const key = await device_key();
    const seals = await retired_seals("conv-local");

    for (const body of [seals.raw, seals.derived]) {
      const ratchet = local_ratchet("conv-local");

      mock_put.mockReset();
      mock_get.mockResolvedValueOnce({
        data: state_record("conv-local", body),
      });
      mock_put.mockResolvedValueOnce({
        data: state_record("conv-local", body, 4),
      });

      await sync_ratchet_to_server(
        ratchet as unknown as Parameters<typeof sync_ratchet_to_server>[0],
        key,
      ).catch(() => null);

      expect(ratchet.adopt_state).not.toHaveBeenCalled();
      expect(mock_put).toHaveBeenCalledTimes(1);
      expect(mock_put.mock.calls[0][1].encrypted_state).not.toBe(
        body.encrypted_state,
      );
    }
  });

  it("holds a send when the retired copy is older than the confirmed one", async () => {
    const key = await device_key();
    const seals = await retired_seals("conv-older");

    set_confirmed_version(PLANTED_VERSION + 1);

    for (const body of [seals.raw, seals.derived]) {
      mock_get.mockResolvedValue({ data: state_record("conv-older", body) });

      await expect(
        confirm(local_ratchet("conv-older"), key),
      ).rejects.toBeInstanceOf(RatchetStateUnconfirmedError);
      await repair_settled("conv-older");
    }

    expect(mock_put).not.toHaveBeenCalled();
    expect(mock_post).not.toHaveBeenCalled();
  });

  it("sends again once a background sync replaced the older copy", async () => {
    const key = await device_key();
    const ratchet = local_ratchet("conv-replaced");
    let row = state_record(
      "conv-replaced",
      (await retired_seals("conv-replaced")).derived,
    );

    set_confirmed_version(PLANTED_VERSION + 1);
    mock_get.mockImplementation(async () => ({ data: row }));
    mock_put.mockImplementation(
      async (
        _endpoint: string,
        body: { encrypted_state: string; state_nonce: string },
      ) => {
        row = state_record("conv-replaced", body, row.state_version + 1);

        return { data: row };
      },
    );

    await expect(confirm(ratchet, key)).rejects.toBeInstanceOf(
      RatchetStateUnconfirmedError,
    );
    await repair_settled("conv-replaced");

    await sync_ratchet_to_server(
      ratchet as unknown as Parameters<typeof sync_ratchet_to_server>[0],
      key,
    );

    expect(mock_put).toHaveBeenCalledTimes(1);
    expect((await confirm(ratchet, key))?.state.state.root_key).toBe("local");
  });

  it.each([1, 99])(
    "replaces the older copy from an unchanged local state at version %i",
    async (local_version) => {
      const id = `conv-clean-${local_version}`;
      const key = await device_key();
      const ratchet = {
        ...local_ratchet(id),
        get_state_version: () => local_version,
      };
      const server = serve_row(id, (await retired_seals(id)).derived);

      set_confirmed_version(PLANTED_VERSION + 1);
      mock_list_local.mockResolvedValue([id]);
      mock_load_local.mockResolvedValue(ratchet);

      const result = await sync_all_ratchet_states(key);

      expect(ratchet.is_dirty_since_sync()).toBe(false);
      expect(result.synced).toEqual([id]);
      expect(server.expected).toEqual([3]);
      expect((await confirm(ratchet, key))?.state.state.root_key).toBe("local");

      await sync_all_ratchet_states(key);

      expect(server.expected).toEqual([3]);
    },
  );

  it("sends again in the same session after the older copy was replaced", async () => {
    const id = "conv-same-session";
    const key = await device_key();
    const ratchet = local_ratchet(id);
    const server = serve_row(id, (await retired_seals(id)).derived);
    const store_row = mock_put.getMockImplementation() as
      | ((...args: unknown[]) => unknown)
      | undefined;
    let release: () => void = () => undefined;
    const upload_allowed = new Promise<void>((resolve) => {
      release = resolve;
    });

    set_confirmed_version(PLANTED_VERSION + 1);
    mock_load_local.mockResolvedValue(ratchet);
    mock_put.mockImplementation(async (...args: unknown[]) => {
      await upload_allowed;

      return store_row?.(...args);
    });

    await hold_send(ratchet, key);
    await vi.waitFor(() => expect(mock_put).toHaveBeenCalledTimes(1));
    await expect(confirm(ratchet, key)).rejects.toBeInstanceOf(
      RatchetStateUnconfirmedError,
    );

    release();
    await repair_settled(id);

    expect(server.expected).toEqual([3]);
    expect(mock_load_local).toHaveBeenCalledTimes(1);
    expect(mock_save).toHaveBeenCalledWith(ratchet, null, USER_ID);
    expect((await confirm(ratchet, key))?.state.state.root_key).toBe("local");
  });

  it.each(["before", "after"])(
    "writes nothing when the account changes %s the repair starts",
    async (moment) => {
      const id = `conv-switched-${moment}`;
      const key = await device_key();
      const ratchet = local_ratchet(id);
      const server = serve_row(id, (await retired_seals(id)).derived);

      set_confirmed_version(PLANTED_VERSION + 1);
      mock_load_local.mockImplementation(async () => {
        if (moment === "after") await change_account();

        return ratchet;
      });

      await hold_send(
        ratchet,
        key,
        moment === "before" ? change_account : undefined,
      );
      await repair_settled(id);

      expect(mock_load_local).toHaveBeenCalledTimes(moment === "after" ? 1 : 0);
      expect(server.expected).toEqual([]);
      expect(mock_post).not.toHaveBeenCalled();
      expect(mock_save).not.toHaveBeenCalled();
    },
  );

  describe.each([
    ["the row did not change", "same", [1, 0], [2, 0]],
    ["another device moved the row", "moved", [1, 0], [2, 0]],
    ["the row is gone", "gone", [1, 0], [1, 1]],
    ["the first upload was a new row", "new", [0, 1], [0, 2]],
  ] as const)(
    "after a failed first upload when %s",
    (_name, row_after, writes_when_switched, writes_when_same) => {
      it.each([
        ["stops when the account changed", true],
        ["tries again for the same account", false],
      ])("%s", async (_outcome, switches) => {
        const id = `conv-retry-${row_after}-${switches}`;
        const key = await device_key();
        const ratchet = local_ratchet(id);
        const stored = state_record(id, (await retired_seals(id)).derived);
        const moved = state_record(id, await newer_copy(id, "other-device"), 9);
        const missing = { code: "NOT_FOUND", error: "not found" };
        let answer: unknown = row_after === "new" ? missing : { data: stored };
        const upload = async () => {
          if (mock_put.mock.calls.length + mock_post.mock.calls.length > 1) {
            return { data: { ...stored, state_version: 10 } };
          }

          if (row_after === "moved") answer = { data: moved };
          if (row_after === "gone") answer = missing;
          if (switches) await change_account();

          return { error: "conflict" };
        };

        mock_get.mockImplementation(async () => answer);
        mock_put.mockImplementation(upload);
        mock_post.mockImplementation(upload);

        const sync = sync_ratchet_to_server(
          ratchet as unknown as Parameters<typeof sync_ratchet_to_server>[0],
          key,
        );

        if (switches) {
          await expect(sync).rejects.toThrow();
        } else {
          await expect(sync).resolves.toBe(10);
        }

        const [puts, posts] = switches
          ? writes_when_switched
          : writes_when_same;

        expect(mock_put).toHaveBeenCalledTimes(puts);
        expect(mock_post).toHaveBeenCalledTimes(posts);
        expect(mock_save).toHaveBeenCalledTimes(
          row_after === "moved" && !switches ? 1 : 0,
        );
      });
    },
  );

  it.each(["listed", "unlisted"])(
    "ends a background sync quietly when the account changes during the upload of a %s conversation",
    async (kind) => {
      const id = `conv-background-${kind}`;
      const key = await device_key();
      const listed = kind === "listed";
      const row = state_record(id, (await retired_seals(id)).derived);
      const fail_upload = async () => {
        await change_account();

        return { error: "conflict" };
      };

      mock_list_local.mockResolvedValue([id]);
      mock_load_local.mockResolvedValue({
        ...local_ratchet(id),
        is_dirty_since_sync: () => true,
      });
      mock_get.mockImplementation(async (endpoint: string) => {
        if (endpoint.endsWith("/states")) return { data: listed ? [row] : [] };

        return listed
          ? { data: row }
          : { code: "NOT_FOUND", error: "not found" };
      });
      mock_put.mockImplementation(fail_upload);
      mock_post.mockImplementation(fail_upload);

      const result = await sync_all_ratchet_states(key);

      expect(result).toEqual({ synced: [], conflicts: [], errors: [] });
      expect(mock_put).toHaveBeenCalledTimes(listed ? 1 : 0);
      expect(mock_post).toHaveBeenCalledTimes(listed ? 0 : 1);
      expect(mock_save).not.toHaveBeenCalled();
    },
  );

  it("uses the copy that another tab wrote while the repair waited", async () => {
    const id = "conv-second-tab";
    const key = await device_key();
    const ratchet = local_ratchet(id);
    const server = serve_row(id, (await retired_seals(id)).derived);
    const written = state_record(id, await newer_copy(id, "other-tab"), 4);
    const { requests } = serial_locks();
    let finish_other_tab: () => void = () => undefined;
    const other_tab_done = new Promise<void>((resolve) => {
      finish_other_tab = resolve;
    });
    let other_tab: Promise<void> = Promise.resolve();

    set_confirmed_version(PLANTED_VERSION + 1);
    mock_load_local.mockResolvedValue(ratchet);

    await hold_send(ratchet, key, () => {
      other_tab = with_cross_tab_lock(id, async () => {
        await other_tab_done;
        server.row = written;
      });
    });
    await vi.waitFor(() => expect(requests).toHaveLength(3));

    expect(mock_load_local).not.toHaveBeenCalled();

    finish_other_tab();
    await other_tab;
    await repair_settled(id);

    expect(mock_load_local).toHaveBeenCalledTimes(1);
    expect(server.expected).toEqual([]);
    expect((await ratchet.serialize()).state.root_key).toBe("other-tab");
    expect((await confirm(ratchet, key))?.state.state.root_key).toBe(
      "other-tab",
    );
  });

  it("waits before it tries a failed repair again", async () => {
    const id = "conv-repair-fails";
    const key = await device_key();
    const ratchet = local_ratchet(id);

    serve_row(id, (await retired_seals(id)).derived);
    set_confirmed_version(PLANTED_VERSION + 1);
    mock_load_local.mockResolvedValue(ratchet);
    mock_put.mockImplementation(async () => ({ error: "unavailable" }));

    await hold_send(ratchet, key);
    await repair_settled(id);

    const uploads = mock_put.mock.calls.length;

    expect(uploads).toBeGreaterThan(0);

    for (let attempt = 0; attempt < 3; attempt++) {
      await hold_send(ratchet, key);
      await repair_settled(id);
    }

    expect(mock_put).toHaveBeenCalledTimes(uploads);
    expect(mock_save).not.toHaveBeenCalled();

    const later = Date.now() + 61_000;
    const clock = vi.spyOn(Date, "now").mockImplementation(() => later);

    try {
      await hold_send(ratchet, key);
      await repair_settled(id);
    } finally {
      clock.mockRestore();
    }

    expect(mock_put.mock.calls.length).toBeGreaterThan(uploads);
  });

  it.each([
    ["another device wrote a newer copy", 1, "other-device"],
    ["no key opens the new copy", 77, "local"],
  ])("does not overwrite the row when %s", async (_name, seed, root_key) => {
    const id = `conv-moved-${seed}`;
    const key = await device_key();
    const ratchet = local_ratchet(id);
    const server = serve_row(id, (await retired_seals(id)).derived);
    const planted = planted_state(id);
    const moved = await seal_with(
      await derive_ratchet_encryption_key(raw_key(seed)),
      {
        ...planted,
        state: { ...planted.state, root_key: "other-device" },
        sync_version: PLANTED_VERSION + 2,
      },
    );

    set_confirmed_version(PLANTED_VERSION + 1);
    mock_load_local.mockResolvedValue(ratchet);

    await hold_send(ratchet, key, () => {
      server.row = state_record(id, moved, 9);
    });
    await repair_settled(id);

    expect(mock_load_local).toHaveBeenCalledTimes(1);
    expect(server.expected).toEqual([]);
    expect((await ratchet.serialize()).state.root_key).toBe(root_key);
  });

  it("takes in a newer copy from another device before replacing the older one", async () => {
    const id = "conv-raced";
    const key = await device_key();
    const ratchet = local_ratchet(id);
    const planted = planted_state(id);
    const newer = await seal_with(
      await derive_ratchet_encryption_key(raw_key(1)),
      {
        ...planted,
        state: { ...planted.state, root_key: "other-device" },
        sync_version: PLANTED_VERSION + 2,
      },
    );
    const server = serve_row(
      id,
      (await retired_seals(id)).derived,
      state_record(id, newer, 9),
    );

    set_confirmed_version(PLANTED_VERSION + 1);
    mock_list_local.mockResolvedValue([id]);
    mock_load_local.mockResolvedValue(ratchet);

    const result = await sync_all_ratchet_states(key);

    expect(result.synced).toEqual([id]);
    expect(server.expected).toEqual([3, 9]);
    expect(ratchet.adopt_state).toHaveBeenCalledTimes(1);
    expect((await ratchet.serialize()).state.root_key).toBe("other-device");
  });

  it("leaves a retired copy that is not older alone when nothing changed locally", async () => {
    const id = "conv-current";
    const key = await device_key();
    const server = serve_row(id, (await retired_seals(id)).derived);

    set_confirmed_version(PLANTED_VERSION);
    mock_list_local.mockResolvedValue([id]);
    mock_load_local.mockResolvedValue({
      ...local_ratchet(id),
      get_state_version: () => 99,
    });

    await sync_all_ratchet_states(key);

    expect(server.expected).toEqual([]);
    expect(mock_save).not.toHaveBeenCalled();
  });

  it("tries a copy that no key opens again only when the keys change", async () => {
    const id = "conv-unreadable";
    const key = await device_key();
    const sealed = await seal_with(
      await derive_ratchet_encryption_key(raw_key(77)),
      planted_state(id),
    );
    const server = serve_row(id, sealed);

    mock_list_local.mockResolvedValue([id]);
    mock_load_local.mockResolvedValue({
      ...local_ratchet(id),
      get_state_version: () => 99,
    });

    const decrypt = vi.spyOn(crypto.subtle, "decrypt");

    try {
      await sync_all_ratchet_states(key);
      expect(decrypt).toHaveBeenCalled();
      decrypt.mockClear();
      await sync_all_ratchet_states(key);
      expect(decrypt).not.toHaveBeenCalled();
    } finally {
      decrypt.mockRestore();
    }

    expect(server.expected).toEqual([]);
    expect(mock_save).not.toHaveBeenCalled();

    set_confirmed_version(PLANTED_VERSION + 1);
    await append_legacy_key_raw_bytes(raw_key(77));

    const result = await sync_all_ratchet_states(key);

    expect(result.synced).toEqual([id]);
    expect(server.expected).toEqual([3]);
  });

  it("still replaces a retired copy without a version before a send", async () => {
    const key = await device_key();
    const retired = raw_key(42);
    const { state, conversation_id } = planted_state("conv-unversioned");

    await append_legacy_key_raw_bytes(retired);

    const body = await seal_with(
      await derive_ratchet_encryption_key(retired),
      { state, conversation_id },
    );

    set_confirmed_version(1);
    mock_get.mockResolvedValue({
      data: state_record("conv-unversioned", body),
    });
    mock_put.mockResolvedValue({
      data: state_record("conv-unversioned", body, 4),
    });

    const read = await confirm(local_ratchet("conv-unversioned"), key);

    expect(read?.state.state.root_key).toBe("local");
    expect(mock_put).toHaveBeenCalledTimes(1);
  });

  it("still reads a state that current clients seal under the current key", async () => {
    const key = await device_key();
    const current = await seal_with(
      await derive_ratchet_encryption_key(raw_key(1)),
      {
        state: { root_key: "from-phone", epoch: 4 },
        conversation_id: "conv-today",
        sync_version: 7,
      },
    );

    mock_get.mockResolvedValueOnce({
      data: state_record("conv-today", current),
    });

    await load_ratchet_from_server("conv-today", key);

    expect(mock_deserialize).toHaveBeenCalledTimes(1);
    expect(mock_deserialize.mock.calls[0][0].state.root_key).toBe("from-phone");
  });
});
