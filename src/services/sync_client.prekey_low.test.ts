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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const replenish_mock = vi.hoisted(() => vi.fn());

vi.mock("@/services/low_network_state", () => ({
  is_low_network: () => false,
}));

vi.mock("@/hooks/email_list_cache", () => ({
  mark_view_stale: vi.fn(),
}));

vi.mock("@/services/category_index", () => ({
  sync_recent: vi.fn(async () => {}),
}));

vi.mock("./api/client", () => ({
  api_client: {
    get_access_token: () => "token",
    refresh_session: async () => {},
    is_authenticated: () => true,
  },
}));

vi.mock("./crypto/prekey_service", () => ({
  check_and_replenish_prekeys: replenish_mock,
}));

vi.mock("./routing/connection_store", () => ({
  connection_store: { get_method: () => "direct", subscribe: () => () => {} },
}));

vi.mock("./crypto/legacy_keks", () => ({
  decrypt_aes_gcm_with_fallback: vi.fn(),
}));

vi.mock("@/lib/onion_host", () => ({
  is_onion_host: () => false,
}));

vi.mock("@/services/lockdown_store", () => ({
  is_any_lockdown_active: () => false,
  LOCKDOWN_CHANGED_EVENT: "astermail:lockdown-changed",
}));

import { sync_client } from "./sync_client";

class FakeSocket {
  static instances: FakeSocket[] = [];
  static OPEN = 1;
  static CONNECTING = 0;
  static CLOSING = 2;
  static CLOSED = 3;
  readyState = FakeSocket.CONNECTING;
  sent: string[] = [];
  onopen: (() => void) | null = null;
  onmessage: ((event: { data: string }) => void) | null = null;
  onerror: (() => void) | null = null;
  onclose: (() => void) | null = null;

  constructor(public url: string) {
    FakeSocket.instances.push(this);
  }

  send(data: string): void {
    this.sent.push(data);
  }

  close(): void {
    this.readyState = FakeSocket.CLOSED;
    this.onclose?.();
  }

  open_and_authenticate(): void {
    this.readyState = FakeSocket.OPEN;
    this.onopen?.();
    this.onmessage?.({ data: JSON.stringify({ type: "auth_success" }) });
  }
}

describe("sync_client low prekey pool signal", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    FakeSocket.instances = [];
    replenish_mock.mockReset();
    vi.stubGlobal("WebSocket", FakeSocket);
  });

  afterEach(() => {
    sync_client.disconnect();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  async function connect(): Promise<FakeSocket> {
    const connecting = sync_client.connect();

    await Promise.resolve();
    const socket = FakeSocket.instances.at(-1)!;

    socket.open_and_authenticate();
    await connecting;

    return socket;
  }

  it("passes the reported post quantum pool size to the refill", async () => {
    const socket = await connect();

    replenish_mock.mockClear();
    socket.onmessage?.({
      data: JSON.stringify({
        type: "prekey_low",
        one_time_prekeys_remaining: -1,
        pq_prekeys_remaining: 6,
      }),
    });

    expect(replenish_mock).toHaveBeenCalledTimes(1);
    expect(replenish_mock).toHaveBeenCalledWith(6);
  });

  it("still refills when only the one time pool is reported low", async () => {
    const socket = await connect();

    replenish_mock.mockClear();
    socket.onmessage?.({
      data: JSON.stringify({
        type: "prekey_low",
        one_time_prekeys_remaining: 3,
        pq_prekeys_remaining: -1,
      }),
    });

    expect(replenish_mock).toHaveBeenCalledTimes(1);
    expect(replenish_mock).toHaveBeenCalledWith(-1);
  });
});
