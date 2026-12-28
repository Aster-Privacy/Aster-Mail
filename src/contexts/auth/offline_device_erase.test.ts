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

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: vi.fn(),
  get_effective_base_url: (default_base_url: string) => default_base_url,
  get_effective_timeout: (default_timeout: number) => default_timeout,
  get_effective_retry_count: () => 0,
  get_effective_retry_delay: () => 1,
}));

const DEVICE_ID = "device-1";
const PUSH_ENDPOINT = "https://push.example.com/subscription-1";

type FinishModule = { finish_sign_out: () => Promise<void> };

const finish_modules = import.meta.glob<FinishModule>("./finish_sign_out.ts");

async function load(online: () => boolean) {
  vi.resetModules();
  const { routed_fetch } = await import("@/services/routing/routing_provider");
  const requests: string[] = [];

  vi.mocked(routed_fetch).mockImplementation(async (url, init) => {
    if (!online()) throw new TypeError("Failed to fetch");
    const path = new URL(String(url), "https://app.example.com").pathname;

    requests.push(`${init?.method ?? "GET"} ${path.replace(/^\/api/, "")}`);

    return new Response(JSON.stringify({ user_id: "user-1" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  });

  const { get_translations_async } = await import("@/lib/i18n/translations");

  await get_translations_async("en");
  const { erase_device_data } = await import("./purge_local_data");

  return { requests, erase_device_data };
}

function sent(requests: string[], request: string): number {
  return requests.filter((entry) => entry.endsWith(request)).length;
}

describe("erasing the device", { timeout: 60_000 }, () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    Reflect.deleteProperty(navigator, "serviceWorker");
  });

  it("signs out on the server while online", async () => {
    const { requests, erase_device_data } = await load(() => true);

    await erase_device_data();

    expect(sent(requests, "/core/v1/auth/logout")).toBeGreaterThan(0);
  });

  it("finishes the server sign-out once the network is back", async () => {
    let online = false;
    const { requests, erase_device_data } = await load(() => online);

    await erase_device_data();
    expect(requests).toEqual([]);

    online = true;
    for (const load_module of Object.values(finish_modules)) {
      await (await load_module()).finish_sign_out();
    }

    expect(sent(requests, "/core/v1/auth/logout")).toBe(1);
  });

  it("removes the desktop device while the app is locked", async () => {
    vi.stubGlobal("__TAURI_INTERNALS__", {
      invoke: async (command: string) =>
        command === "device_get_pubkeys" ? { device_id: DEVICE_ID } : null,
    });
    const { requests, erase_device_data } = await load(() => true);
    const { set_app_network_locked } =
      await import("@/services/app_lock_network_gate");

    set_app_network_locked(true);
    await erase_device_data();

    expect(sent(requests, `DELETE /core/v1/devices/${DEVICE_ID}`)).toBe(1);
  });

  it("removes the push subscription while the app is locked", async () => {
    const registration = {
      unregister: async () => true,
      pushManager: {
        getSubscription: async () => ({
          endpoint: PUSH_ENDPOINT,
          unsubscribe: async () => true,
        }),
      },
    };

    vi.stubGlobal("PushManager", class {});
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: Object.assign(new EventTarget(), {
        ready: Promise.resolve(registration),
        getRegistration: async () => registration,
        getRegistrations: async () => [registration],
      }),
    });
    const { requests, erase_device_data } = await load(() => true);
    const { set_app_network_locked } =
      await import("@/services/app_lock_network_gate");

    set_app_network_locked(true);
    await erase_device_data();

    expect(sent(requests, "DELETE /sync/v1/web-push/subscribe")).toBe(1);
  });
});
