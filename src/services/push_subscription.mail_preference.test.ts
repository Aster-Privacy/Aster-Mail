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
import { describe, it, expect, vi, beforeEach } from "vitest";

const post = vi.fn(async () => ({ data: {} }));
const del = vi.fn(async () => ({ data: {} }));
const unsubscribe = vi.fn(async () => true);
let current: PushSubscription | null = null;

vi.mock("@/services/api/client", () => ({
  api_client: {
    post: (...args: unknown[]) => post(...(args as [])),
    delete: (...args: unknown[]) => del(...(args as [])),
    get: async () => ({ data: { public_key: "AQAB" } }),
  },
}));

vi.mock("@/lib/tauri_runtime", () => ({
  has_tauri_runtime: () => false,
}));

function fake_subscription(endpoint: string): PushSubscription {
  return {
    endpoint,
    getKey: () => new Uint8Array([1, 2, 3]).buffer,
    unsubscribe,
  } as unknown as PushSubscription;
}

const push_manager = {
  getSubscription: async () => current,
  subscribe: async () => {
    current = fake_subscription("https://push.example/new");

    return current;
  },
};

Object.defineProperty(window, "PushManager", {
  value: function PushManager() {},
  configurable: true,
});
Object.defineProperty(navigator, "serviceWorker", {
  value: { ready: Promise.resolve({ pushManager: push_manager }) },
  configurable: true,
});

const { mail_push_wanted, pause_mail_push, subscribe_to_push } =
  await import("./push_subscription");

function last_subscribe_body(): Record<string, unknown> {
  const calls = post.mock.calls as unknown as Array<
    [string, Record<string, unknown>]
  >;
  const match = calls.filter(([path]) => path === "/sync/v1/web-push/subscribe");

  return match[match.length - 1][1];
}

describe("push subscription mail preference", () => {
  beforeEach(() => {
    post.mockClear();
    del.mockClear();
    unsubscribe.mockClear();
    current = null;
    localStorage.clear();
  });

  it("turning mail push off keeps the subscription and tells the server", async () => {
    current = fake_subscription("https://push.example/kept");

    expect(await pause_mail_push()).toBe(true);

    expect(unsubscribe).not.toHaveBeenCalled();
    expect(del).not.toHaveBeenCalled();
    expect(last_subscribe_body()).toMatchObject({
      endpoint: "https://push.example/kept",
      mail_push_enabled: false,
    });
  });

  it("subscribing sends the requested mail push preference", async () => {
    expect(await subscribe_to_push(false)).toBe(true);
    expect(last_subscribe_body().mail_push_enabled).toBe(false);

    expect(await subscribe_to_push()).toBe(true);
    expect(last_subscribe_body().mail_push_enabled).toBe(true);
  });

  it("wants mail push only when desktop and push alerts are both on", () => {
    expect(
      mail_push_wanted({ desktop_notifications: true, push_notifications: true }),
    ).toBe(true);
    expect(
      mail_push_wanted({ desktop_notifications: false, push_notifications: true }),
    ).toBe(false);
    expect(
      mail_push_wanted({ desktop_notifications: true, push_notifications: false }),
    ).toBe(false);
  });
});
