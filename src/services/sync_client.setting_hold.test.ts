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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const hoisted = vi.hoisted(() => ({
  method: "direct",
  account_id: "account-a" as string | null,
  authenticated: true,
  lockdown: false,
  onion: false,
  relay_url: null as string | null,
  listeners: [] as Array<() => void>,
  fetch_connection_info: vi.fn(async () => {}),
}));

vi.mock("@/services/category_index", () => ({
  sync_recent: vi.fn(async () => {}),
}));

vi.mock("./api/client", () => ({
  api_client: {
    get_access_token: () => "token",
    refresh_session: async () => {},
    is_authenticated: () => hoisted.authenticated,
    get_expected_user_id: () => hoisted.account_id,
  },
}));

vi.mock("./crypto/prekey_service", () => ({
  check_and_replenish_prekeys: vi.fn(),
}));

vi.mock("./routing/connection_store", () => ({
  connection_store: {
    get_method: () => hoisted.method,
    get_cdn_relay_url: () => hoisted.relay_url,
    fetch_connection_info: hoisted.fetch_connection_info,
    subscribe: (listener: () => void) => {
      hoisted.listeners.push(listener);

      return () => {};
    },
  },
}));

vi.mock("./routing/tauri_proxy_transport", () => ({
  is_tauri_env: () => false,
  tauri_proxy_fetch: vi.fn(),
}));

vi.mock("./crypto/legacy_keks", () => ({
  decrypt_aes_gcm_with_fallback: vi.fn(),
}));

vi.mock("@/lib/onion_host", () => ({
  is_onion_host: () => hoisted.onion,
}));

vi.mock("@/services/lockdown_store", () => ({
  is_any_lockdown_active: () => hoisted.lockdown,
  LOCKDOWN_CHANGED_EVENT: "astermail:lockdown-changed",
}));

class FakeSocket {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSING = 2;
  static readonly CLOSED = 3;
  static opened: FakeSocket[] = [];

  readonly url: string;
  readyState = FakeSocket.CONNECTING;
  onopen: (() => void) | null = null;
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: (() => void) | null = null;
  onclose: (() => void) | null = null;
  closed = false;

  constructor(url: string) {
    this.url = url;
    FakeSocket.opened.push(this);
  }

  send(): void {}

  close(): void {
    this.closed = true;
    this.readyState = FakeSocket.CLOSED;
  }
}

vi.stubGlobal("WebSocket", FakeSocket);

import { sync_client } from "./sync_client";

import {
  release_lockdown_hold,
  start_lockdown_hold,
} from "@/services/lockdown_pending";
import { MAIL_EVENTS } from "@/hooks/mail_events";
import {
  reset_suspension_state,
  set_suspension_state,
} from "@/lib/suspension_state";

describe("sync socket while the account setting is unknown", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    FakeSocket.opened = [];
    hoisted.account_id = "account-a";
    hoisted.authenticated = true;
    hoisted.lockdown = false;
    hoisted.onion = false;
    vi.stubEnv("VITE_API_URL", "https://app.astermail.org/api");
    reset_suspension_state();
    start_lockdown_hold("account-a");
  });

  afterEach(() => {
    sync_client.disconnect();
    release_lockdown_hold();
    reset_suspension_state();
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  async function release() {
    release_lockdown_hold();
    await vi.advanceTimersByTimeAsync(100);
  }

  it("opens one socket after the setting is known, however often it was asked", async () => {
    await expect(sync_client.connect()).resolves.toBeUndefined();
    await sync_client.connect();
    await sync_client.connect();
    await vi.advanceTimersByTimeAsync(10 * 60_000);
    expect(FakeSocket.opened).toHaveLength(0);

    await release();

    expect(FakeSocket.opened).toHaveLength(1);
  });

  it.each([
    ["catches up on mail after the wait", true, 1],
    ["leaves an ordinary first connect alone", false, 0],
  ])("%s", async (_name, waits, refreshes) => {
    const on_refresh = vi.fn();

    window.addEventListener(MAIL_EVENTS.MAIL_SOFT_REFRESH, on_refresh);
    (
      sync_client as unknown as { has_authenticated_before: boolean }
    ).has_authenticated_before = false;

    if (waits) {
      await sync_client.connect();
      await release();
    } else {
      release_lockdown_hold();
      sync_client.connect().catch(() => {});
      await vi.advanceTimersByTimeAsync(0);
    }

    const [socket] = FakeSocket.opened;

    socket.readyState = FakeSocket.OPEN;
    socket.onmessage?.(
      new MessageEvent("message", {
        data: JSON.stringify({ type: "auth_success" }),
      }),
    );
    window.removeEventListener(MAIL_EVENTS.MAIL_SOFT_REFRESH, on_refresh);

    expect(on_refresh).toHaveBeenCalledTimes(refreshes);
  });

  it("waits before its own reconnects too", async () => {
    release_lockdown_hold();
    const pending = sync_client.connect().catch(() => {});

    await vi.advanceTimersByTimeAsync(0);
    expect(FakeSocket.opened).toHaveLength(1);
    const dropped = FakeSocket.opened[0];

    start_lockdown_hold("account-a");
    dropped.onerror?.();
    dropped.readyState = FakeSocket.CLOSED;
    dropped.onclose?.();
    await pending;
    await vi.advanceTimersByTimeAsync(10 * 60_000);
    expect(FakeSocket.opened).toHaveLength(1);

    await release();
    expect(FakeSocket.opened).toHaveLength(2);
  });

  it.each([
    ["the client disconnected", () => sync_client.disconnect()],
    ["the account changed", () => (hoisted.account_id = "account-b")],
    ["the session ended", () => (hoisted.authenticated = false)],
    ["the setting is on", () => (hoisted.lockdown = true)],
    ["the page is an onion site", () => (hoisted.onion = true)],
    ["the account is suspended", () => set_suspension_state("suspended")],
  ])("opens nothing after the wait when %s", async (_name, change) => {
    await sync_client.connect();
    change();
    await release();
    await vi.advanceTimersByTimeAsync(60_000);

    expect(FakeSocket.opened).toHaveLength(0);
  });
});
