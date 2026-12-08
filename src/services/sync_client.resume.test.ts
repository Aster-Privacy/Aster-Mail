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
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

const hoisted = vi.hoisted(() => ({
  sync_recent: vi.fn(async (_notify?: boolean) => {}),
}));

vi.mock("@/services/low_network_state", () => ({
  is_low_network: () => false,
}));

vi.mock("@/hooks/email_list_cache", () => ({
  mark_view_stale: vi.fn(),
}));

vi.mock("@/services/category_index", () => ({
  sync_recent: (...a: unknown[]) => hoisted.sync_recent(...(a as [boolean])),
}));

vi.mock("./api/client", () => ({
  api_client: {
    get_access_token: () => "token",
    refresh_session: async () => {},
    is_authenticated: () => true,
  },
}));

vi.mock("./crypto/prekey_service", () => ({
  check_and_replenish_prekeys: vi.fn(),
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

class DeadLinkSocket {
  static instances: DeadLinkSocket[] = [];
  static OPEN = 1;
  static CONNECTING = 0;
  static CLOSING = 2;
  static CLOSED = 3;
  readyState = DeadLinkSocket.CONNECTING;
  sent: string[] = [];
  link_dead = false;
  onopen: (() => void) | null = null;
  onmessage: ((event: { data: string }) => void) | null = null;
  onerror: (() => void) | null = null;
  onclose: (() => void) | null = null;

  constructor(public url: string) {
    DeadLinkSocket.instances.push(this);
  }

  send(data: string): void {
    this.sent.push(data);
  }

  close(): void {
    if (this.link_dead) {
      this.readyState = DeadLinkSocket.CLOSING;

      return;
    }
    this.readyState = DeadLinkSocket.CLOSED;
    this.onclose?.();
  }

  open_and_authenticate(): void {
    this.readyState = DeadLinkSocket.OPEN;
    this.onopen?.();
    this.onmessage?.({ data: JSON.stringify({ type: "auth_success" }) });
  }
}

function set_visibility(state: DocumentVisibilityState): void {
  Object.defineProperty(document, "visibilityState", {
    configurable: true,
    get: () => state,
  });
  Object.defineProperty(document, "hidden", {
    configurable: true,
    get: () => state === "hidden",
  });
}

async function flush_microtasks(): Promise<void> {
  for (let i = 0; i < 10; i += 1) await Promise.resolve();
}

async function connect_first_time(): Promise<DeadLinkSocket> {
  const connecting = sync_client.connect();

  await Promise.resolve();
  const socket = DeadLinkSocket.instances.at(-1)!;

  socket.open_and_authenticate();
  await connecting;

  return socket;
}

async function measure_ms(
  done: () => boolean,
  limit_ms: number,
): Promise<number> {
  const started = Date.now();

  while (!done() && Date.now() - started < limit_ms) {
    await vi.advanceTimersByTimeAsync(50);
  }

  return Date.now() - started;
}

const IDLE_MS = 30 * 60 * 1000;
const INSTANT_RESUME_MS = 1_000;

describe("sync_client resume after a long idle", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(Math, "random").mockReturnValue(0.5);
    DeadLinkSocket.instances = [];
    hoisted.sync_recent.mockClear();
    vi.stubGlobal("WebSocket", DeadLinkSocket);
    set_visibility("visible");
  });

  afterEach(() => {
    sync_client.disconnect();
    set_visibility("visible");
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  async function hide_for(ms: number): Promise<void> {
    set_visibility("hidden");
    document.dispatchEvent(new Event("visibilitychange"));
    vi.setSystemTime(Date.now() + ms);
  }

  function show(): void {
    set_visibility("visible");
    document.dispatchEvent(new Event("visibilitychange"));
  }

  it("opens a new socket and catches up at once when the old link died during sleep", async () => {
    const first = await connect_first_time();

    await hide_for(IDLE_MS);
    first.link_dead = true;
    hoisted.sync_recent.mockClear();
    show();

    const started = Date.now();
    let to_new_socket = -1;

    const to_catch_up = await measure_ms(() => {
      if (to_new_socket < 0 && DeadLinkSocket.instances.length > 1) {
        to_new_socket = Date.now() - started;
      }

      return hoisted.sync_recent.mock.calls.length > 0;
    }, 120_000);

    expect(to_catch_up).toBeLessThanOrEqual(INSTANT_RESUME_MS);
    expect(to_new_socket).toBeGreaterThanOrEqual(0);
    expect(to_new_socket).toBeLessThanOrEqual(INSTANT_RESUME_MS);
  });

  it("reconnects without the mass-disconnect spread when the old link closes cleanly", async () => {
    const first = await connect_first_time();

    await hide_for(IDLE_MS);
    hoisted.sync_recent.mockClear();
    show();

    const to_new_socket = await measure_ms(
      () => DeadLinkSocket.instances.length > 1,
      120_000,
    );

    await flush_microtasks();
    DeadLinkSocket.instances.at(-1)!.open_and_authenticate();

    expect(first.readyState).not.toBe(DeadLinkSocket.OPEN);
    expect(to_new_socket).toBeLessThanOrEqual(INSTANT_RESUME_MS);
    expect(hoisted.sync_recent).toHaveBeenCalledWith(true);
  });

  it("replaces a recently active socket when the network comes back", async () => {
    const first = await connect_first_time();

    first.link_dead = true;
    vi.advanceTimersByTime(5_000);
    window.dispatchEvent(new Event("online"));

    const to_new_socket = await measure_ms(
      () => DeadLinkSocket.instances.length > 1,
      120_000,
    );

    expect(to_new_socket).toBeLessThanOrEqual(INSTANT_RESUME_MS);
  });

  it("skips the resume catch-up when one ran in the last 30 seconds", async () => {
    await connect_first_time();
    sync_client.catch_up_now();
    hoisted.sync_recent.mockClear();

    await hide_for(10_000);
    show();
    await vi.advanceTimersByTimeAsync(1_000);

    expect(hoisted.sync_recent).not.toHaveBeenCalled();
  });

  it("does not reconnect or catch up while the account stays signed out", async () => {
    await connect_first_time();
    sync_client.disconnect();
    hoisted.sync_recent.mockClear();
    const sockets_before = DeadLinkSocket.instances.length;

    await hide_for(IDLE_MS);
    show();
    await vi.advanceTimersByTimeAsync(5_000);

    expect(DeadLinkSocket.instances.length).toBe(sockets_before);
    expect(hoisted.sync_recent).not.toHaveBeenCalled();
  });
});
