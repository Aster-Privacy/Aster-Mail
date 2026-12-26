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

import {
  allow_device_removal_while_locked,
  app_lock_watch,
  hold_offline_queue,
  is_app_network_locked,
  is_endpoint_allowed_while_locked,
  is_offline_queue_held,
  set_app_network_locked,
} from "./app_lock_network_gate";

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: vi.fn(),
  get_effective_base_url: (default_base_url: string) => default_base_url,
  get_effective_timeout: (default_timeout: number) => default_timeout,
  get_effective_retry_count: () => 0,
  get_effective_retry_delay: () => 1,
}));

const { routed_fetch } = await import("@/services/routing/routing_provider");
const { api_client } = await import("@/services/api/client");

const DEVICE = "/core/v1/devices/device-1";
const PUSH = "/sync/v1/web-push/subscribe";

function sent_removals(): string[] {
  return vi
    .mocked(routed_fetch)
    .mock.calls.filter(([, init]) => init?.method === "DELETE")
    .map(([url]) => new URL(String(url), "https://app.test").pathname)
    .map((path) => path.replace(/^\/api/, ""));
}

describe("requests while the app is locked", () => {
  beforeEach(() => {
    vi.mocked(routed_fetch).mockReset();
    vi.mocked(routed_fetch).mockImplementation(
      async () =>
        ({
          ok: true,
          status: 200,
          statusText: "200",
          headers: { get: () => null },
          json: async () => ({}),
          text: async () => "{}",
        }) as unknown as Response,
    );
    set_app_network_locked(true);
  });

  afterEach(() => {
    set_app_network_locked(false);
  });

  it("sends the device and push removal only while removal is open", async () => {
    await api_client.delete(DEVICE);
    await api_client.delete(PUSH, { data: { endpoint: "https://push.test" } });
    expect(sent_removals()).toEqual([]);

    const close = allow_device_removal_while_locked();

    await api_client.delete(DEVICE);
    await api_client.delete(PUSH, { data: { endpoint: "https://push.test" } });
    close();
    expect(sent_removals()).toEqual([DEVICE, PUSH]);

    await api_client.delete(DEVICE);
    expect(sent_removals()).toHaveLength(2);
  });

  it("opens nothing besides those two removals", () => {
    const close = allow_device_removal_while_locked();

    for (const [endpoint, method] of [
      [DEVICE, "GET"],
      [DEVICE, "POST"],
      [PUSH, "POST"],
      [DEVICE, undefined],
      ["/core/v1/devices", "DELETE"],
      ["/core/v1/devices/", "DELETE"],
      [`${DEVICE}/keys`, "DELETE"],
      [`${DEVICE}?all=1`, "DELETE"],
      ["/core/v1/devices/../auth/me", "DELETE"],
      [`${PUSH}/all`, "DELETE"],
      ["/mail/v1/messages/1", "DELETE"],
    ] as const) {
      expect(is_endpoint_allowed_while_locked(endpoint, method), endpoint).toBe(
        false,
      );
    }
    close();
  });

  it("stays open until every holder has closed it once", () => {
    const close_first = allow_device_removal_while_locked();
    const close_second = allow_device_removal_while_locked();

    close_first();
    close_first();
    expect(is_endpoint_allowed_while_locked(DEVICE, "DELETE")).toBe(true);
    close_second();
    expect(is_endpoint_allowed_while_locked(DEVICE, "DELETE")).toBe(false);
  });
});

describe("watching for an app lock", () => {
  beforeEach(() => {
    set_app_network_locked(false);
  });

  afterEach(() => {
    set_app_network_locked(false);
  });

  it("stays false while the app is not locked", () => {
    const was_app_locked = app_lock_watch();

    set_app_network_locked(false);

    expect(was_app_locked()).toBe(false);
  });

  it("reports a lock during the watch, also after unlock", () => {
    const was_app_locked = app_lock_watch();

    set_app_network_locked(true);
    expect(was_app_locked()).toBe(true);

    set_app_network_locked(false);
    expect(was_app_locked()).toBe(true);
  });

  it("reports a watch that started while locked, also after unlock", () => {
    set_app_network_locked(true);

    const was_app_locked = app_lock_watch();

    set_app_network_locked(false);

    expect(was_app_locked()).toBe(true);
  });

  it("ignores a lock that ended before the watch", () => {
    set_app_network_locked(true);
    set_app_network_locked(false);

    expect(app_lock_watch()()).toBe(false);
  });
});

describe("holding the offline queue", () => {
  it("holds the queue and leaves the network open", () => {
    const release = hold_offline_queue();

    expect(is_offline_queue_held()).toBe(true);
    expect(is_app_network_locked()).toBe(false);

    release();
    expect(is_offline_queue_held()).toBe(false);
  });

  it("stays held until every holder has released it once", () => {
    const release_first = hold_offline_queue();
    const release_second = hold_offline_queue();

    release_first();
    release_first();
    expect(is_offline_queue_held()).toBe(true);

    release_second();
    expect(is_offline_queue_held()).toBe(false);
  });

  it("is held while the app is locked", () => {
    set_app_network_locked(true);
    expect(is_offline_queue_held()).toBe(true);

    set_app_network_locked(false);
    expect(is_offline_queue_held()).toBe(false);
  });

  it("is reported by a watch, also after the release", () => {
    const before = app_lock_watch();
    const release = hold_offline_queue();
    const during = app_lock_watch();

    release();

    expect(before()).toBe(true);
    expect(during()).toBe(true);
    expect(app_lock_watch()()).toBe(false);
  });
});
