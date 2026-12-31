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

const post = vi.fn();

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async () => ({ data: { items: [] } })),
    post: (...args: unknown[]) => post(...args),
    put: vi.fn(),
    patch: vi.fn(),
    delete: vi.fn(),
  },
}));

vi.mock("@/services/calendar/identity_guard", () => ({
  confirm_calendar_identity: async () => true,
  reset_calendar_identity: () => undefined,
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: () => "acct-1",
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({ identity_key: "test-identity" }),
  on_keys_ready: () => () => undefined,
  wait_for_account_key_load: async () => undefined,
}));

const { calendar_sync_engine } =
  await import("@/services/calendar/sync_engine");
const { CalendarMutationQueue, calendar_mutation_queue, generate_temp_id } =
  await import("@/services/calendar/mutation_queue");
const { MemorySyncStore, set_sync_store_adapter } =
  await import("@/services/calendar/sync_store");

function set_online(value: boolean): void {
  Object.defineProperty(navigator, "onLine", {
    configurable: true,
    get: () => value,
  });
}

async function queue_offline_create(): Promise<void> {
  set_online(false);
  await calendar_mutation_queue.submit({
    kind: "event_create",
    temp_id: generate_temp_id(),
    client_ref: "ref-1",
    calendar_id: "cal-1",
    encrypted_blob: "sealed",
    blob_nonce: "nonce",
  });
  set_online(true);
  await calendar_mutation_queue.flush();
}

beforeEach(() => {
  post.mockReset();
  post.mockResolvedValue({ error: "no", status: 400 });
  set_sync_store_adapter(new MemorySyncStore());
  calendar_sync_engine.reset();
  calendar_mutation_queue.reset();
});

describe("a refused calendar change made offline", () => {
  it("is kept, also after a reload", async () => {
    await queue_offline_create();

    expect(calendar_mutation_queue.pending_count()).toBe(0);
    expect(calendar_mutation_queue.get_rejected()).toHaveLength(1);

    calendar_mutation_queue.reset();
    await calendar_mutation_queue.ensure_loaded();

    expect(calendar_mutation_queue.get_rejected()).toHaveLength(1);
  });

  it("can be sent again", async () => {
    await queue_offline_create();
    post.mockClear();
    let answer: (value: unknown) => void = () => undefined;

    post.mockReturnValue(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );

    await calendar_mutation_queue.retry_rejected(
      calendar_mutation_queue.get_rejected()[0].id,
    );

    await vi.waitFor(() => expect(post).toHaveBeenCalledTimes(1));
    expect(post.mock.calls[0][1]).toMatchObject({ encrypted_blob: "sealed" });
    expect(calendar_mutation_queue.get_rejected()).toHaveLength(0);

    answer({ error: "no", status: 400 });
    await calendar_mutation_queue.flush();
  });

  it("goes away only when discarded", async () => {
    await queue_offline_create();

    await calendar_mutation_queue.discard_rejected(
      calendar_mutation_queue.get_rejected()[0].id,
    );
    calendar_mutation_queue.reset();
    await calendar_mutation_queue.ensure_loaded();

    expect(calendar_mutation_queue.get_rejected()).toHaveLength(0);
  });
});

describe("a refused change and what stays on this device", () => {
  it("stores no title with the refused change", async () => {
    const store = new MemorySyncStore();

    set_sync_store_adapter(store);
    const local = vi
      .spyOn(calendar_sync_engine, "get_event")
      .mockReturnValue({ title: "Dentist" } as never);

    await queue_offline_create();

    expect(calendar_mutation_queue.get_rejected()[0].title).toBe("Dentist");
    expect(JSON.stringify(await store.get_queue("acct-1"))).not.toContain(
      "Dentist",
    );

    local.mockRestore();
    const stored = vi
      .spyOn(calendar_sync_engine, "read_server_event")
      .mockResolvedValue({ title: "Dentist" } as never);

    calendar_mutation_queue.reset();
    await calendar_mutation_queue.ensure_loaded();

    expect(calendar_mutation_queue.get_rejected()[0].title).toBe("Dentist");
    stored.mockRestore();
  });

  it("does not write a change back after sign-out clears it", async () => {
    const store = new MemorySyncStore();
    const write = store.put_queue.bind(store);

    set_sync_store_adapter(store);
    store.put_queue = async (account_id, record) => {
      const payload = record.payload as Record<string, unknown>;

      if (payload.rejected || payload.rejected_title !== undefined) {
        calendar_mutation_queue.reset();
        await store.clear_all();
      }
      await write(account_id, record);
    };

    await queue_offline_create();

    expect(await store.get_queue("acct-1")).toHaveLength(0);
    expect(calendar_mutation_queue.get_rejected()).toHaveLength(0);
  });

  it("does not list a change after the account is closed", async () => {
    const remove = vi
      .spyOn(calendar_sync_engine, "remove_event_local")
      .mockImplementation(async () => calendar_mutation_queue.reset());

    await queue_offline_create();

    expect(calendar_mutation_queue.get_rejected()).toHaveLength(0);
    remove.mockRestore();
  });

  it("keeps the new calendar id on a refused event across a reload", async () => {
    const queue = new CalendarMutationQueue();
    const calendar_temp = generate_temp_id();

    set_online(false);
    await queue.submit({
      kind: "calendar_create",
      temp_id: calendar_temp,
      client_ref: "ref-cal",
      encrypted_blob: "sealed-calendar",
      blob_nonce: "nonce",
      is_default: false,
    });
    await queue.submit({
      kind: "event_create",
      temp_id: generate_temp_id(),
      client_ref: "ref-event",
      calendar_id: calendar_temp,
      encrypted_blob: "sealed",
      blob_nonce: "nonce",
    });
    set_online(true);
    await queue.flush();

    expect(queue.get_rejected()).toHaveLength(2);

    post.mockResolvedValue({
      data: { id: "cal-real", version: 1, updated_at: "2026-12-30T00:00:00Z" },
    });
    await queue.retry_rejected(queue.get_rejected()[0].id);
    await vi.waitFor(() => expect(queue.pending_count()).toBe(0));
    queue.reset();

    const reloaded = new CalendarMutationQueue();

    await reloaded.ensure_loaded();
    post.mockClear();
    post.mockResolvedValue({ error: "no", status: 400 });
    await reloaded.retry_rejected(reloaded.get_rejected()[0].id);
    await vi.waitFor(() => expect(post).toHaveBeenCalledTimes(1));

    expect(post.mock.calls[0][1]).toMatchObject({ calendar_id: "cal-real" });
    await reloaded.flush();
  });
});
