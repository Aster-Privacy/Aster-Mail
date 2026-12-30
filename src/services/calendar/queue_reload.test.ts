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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const get = vi.fn();
const post = vi.fn();

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: (...args: unknown[]) => get(...args),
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

vi.mock("@/services/api/sessions", () => ({
  list_sessions: async () => ({ data: { current_session_id: "sess-own" } }),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  get_vault_from_memory: () => ({ identity_key: "test-identity" }),
  on_keys_ready: () => () => undefined,
  wait_for_account_key_load: async () => undefined,
}));

vi.mock("@/services/calendar/calendar_crypto", () => ({
  CALENDAR_BLOB_FORMAT_V1: 1,
  CALENDAR_BLOB_FORMAT_V2: 2,
  CALENDAR_BLOB_FORMAT_V3: 3,
  set_calendar_write_account: () => undefined,
  calendar_v3_floor: () => false,
  encrypt_calendar_payload: async (payload: unknown) => ({
    ciphertext: JSON.stringify(payload),
    nonce: "nonce",
    format: 2,
    bound: true,
  }),
  decrypt_calendar_payload: async (
    record: { ciphertext: string },
    _vault: unknown,
    binding: { event_id?: string },
  ) => {
    const payload = JSON.parse(record.ciphertext);

    if (payload.sealed_to !== binding.event_id) throw new Error("unbound");

    return { payload, format: 2, bound: true };
  },
}));

const { calendar_sync_engine } =
  await import("@/services/calendar/sync_engine");
const { calendar_mutation_queue, generate_temp_id } =
  await import("@/services/calendar/mutation_queue");
const { MemorySyncStore, set_sync_store_adapter } =
  await import("@/services/calendar/sync_store");
const { list_events } = await import("@/services/api/calendar");

const SERVER_ID = "0b6a2f1e-7c1d-4a53-9a4e-2f1f6c0d9a11";

function imported_blob(title: string) {
  return JSON.stringify({
    title,
    description: "",
    location: "",
    starts_at: "2026-10-09T09:00:00.000Z",
    ends_at: "2026-10-09T10:00:00.000Z",
    is_all_day: false,
    status: "confirmed",
    attendees: [],
    reminder_minutes: null,
    sealed_to: SERVER_ID,
  });
}

function reload() {
  calendar_mutation_queue.reset();
  calendar_sync_engine.reset();
}

async function queue_import() {
  const temp_id = generate_temp_id();

  await calendar_mutation_queue.submit({
    kind: "event_batch",
    operations: [
      {
        op: "create",
        temp_id,
        server_id: SERVER_ID,
        client_ref: "imported-1",
        calendar_id: "cal-1",
        encrypted_blob: imported_blob("Imported"),
        blob_nonce: "nonce-imported",
      },
    ],
  });
}

beforeEach(() => {
  set_sync_store_adapter(new MemorySyncStore());
  reload();
  get.mockReset();
  post.mockReset();
  get.mockImplementation(async (url: string) => ({
    data: {
      [String(url).includes("/calendars") ? "calendars" : "events"]: [],
      total: 0,
      server_time: "2026-10-09T12:00:00.000Z",
      has_more: false,
    },
    error: null,
    status: 200,
  }));
  post.mockResolvedValue({
    error: "CSRF token required",
    server_code: "CSRF_INVALID",
    status: 403,
  });
});

afterEach(() => {
  reload();
  set_sync_store_adapter(null);
});

describe("events that are still waiting to be saved", () => {
  it("stay readable and queued after a reload", async () => {
    await queue_import();
    reload();

    const listed = await list_events(
      new Date("2026-10-01T00:00:00.000Z"),
      new Date("2026-10-31T00:00:00.000Z"),
    );

    expect(listed.data.map((event) => event.title)).toEqual(["Imported"]);
    expect(calendar_sync_engine.decrypt_failure_count()).toBe(0);
    expect(calendar_mutation_queue.pending_count()).toBe(1);
  });
});
