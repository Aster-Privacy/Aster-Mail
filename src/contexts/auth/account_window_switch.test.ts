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
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { disconnect, stop_session_timeout, hard_redirect, tauri_runtime } =
  vi.hoisted(() => ({
    disconnect: vi.fn(),
    stop_session_timeout: vi.fn(),
    hard_redirect: vi.fn(),
    tauri_runtime: { value: false },
  }));

vi.mock("@/services/sync_client", () => ({ sync_client: { disconnect } }));
vi.mock("@/services/session_timeout_service", () => ({
  stop_session_timeout,
}));
vi.mock("@/lib/hard_redirect", () => ({ hard_redirect }));
vi.mock("@/lib/tauri_runtime", () => ({
  has_tauri_runtime: () => tauri_runtime.value,
}));

import {
  open_account_by_index,
  runs_as_installed_app,
} from "./account_window_switch";

import {
  bind_tab_account,
  get_tab_account_id,
  read_tab_account_binding,
  reset_tab_account_for_tests,
} from "@/lib/tab_account";

function use_display_mode(mode: string | null): void {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((query: string) => ({
      matches: mode !== null && query === `(display-mode: ${mode})`,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
}

const here = dirname(fileURLToPath(import.meta.url));

function switch_body(): string {
  const source = readFileSync(
    resolve(here, "use_auth_provider_state.ts"),
    "utf8",
  ).replace(/\r\n/g, "\n");
  const from = source.indexOf("const switch_to_account = useCallback(");
  const to = source.indexOf("if (switch_in_flight.current) return;", from);

  expect(from).toBeGreaterThanOrEqual(0);
  expect(to).toBeGreaterThan(from);

  return source.slice(from, to);
}

describe("account switch in an installed app window", () => {
  let open_spy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    open_spy = vi.fn();
    vi.stubGlobal("open", open_spy);
    sessionStorage.clear();
    reset_tab_account_for_tests();
    tauri_runtime.value = false;
    Object.defineProperty(window.navigator, "standalone", {
      configurable: true,
      value: undefined,
    });
    disconnect.mockClear();
    stop_session_timeout.mockClear();
    hard_redirect.mockClear();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each(["standalone", "window-controls-overlay", "minimal-ui"])(
    "stays in the same window in %s display mode",
    (mode) => {
      use_display_mode(mode);
      bind_tab_account("account-a", 0);

      open_account_by_index(1);

      expect(open_spy).not.toHaveBeenCalled();
      expect(hard_redirect).toHaveBeenCalledWith("/u/1/");
      expect(disconnect).toHaveBeenCalledTimes(1);
      expect(stop_session_timeout).toHaveBeenCalledTimes(1);
      expect(get_tab_account_id()).toBeNull();
      expect(read_tab_account_binding()).toBeNull();
    },
  );

  it("stays in the same window for a home screen app on iOS", () => {
    use_display_mode(null);
    Object.defineProperty(window.navigator, "standalone", {
      configurable: true,
      value: true,
    });

    expect(runs_as_installed_app()).toBe(true);
    open_account_by_index(2);

    expect(open_spy).not.toHaveBeenCalled();
    expect(hard_redirect).toHaveBeenCalledWith("/u/2/");
  });

  it("stays in the same window in the desktop app", () => {
    use_display_mode(null);
    tauri_runtime.value = true;

    open_account_by_index(1);

    expect(open_spy).not.toHaveBeenCalled();
    expect(hard_redirect).toHaveBeenCalledWith("/u/1/");
  });

  it("disconnects before the tab binding is released and the page leaves", () => {
    use_display_mode("standalone");
    bind_tab_account("account-a", 0);
    const order: string[] = [];

    disconnect.mockImplementationOnce(() => order.push("disconnect"));
    hard_redirect.mockImplementationOnce(() =>
      order.push(`redirect:${String(get_tab_account_id())}`),
    );

    open_account_by_index(1);

    expect(order).toEqual(["disconnect", "redirect:null"]);
  });

  it("drops an unfinished domain purchase only when this window switches", () => {
    const keys = [
      "alias_domains_purchase_cart",
      "alias_domains_purchase_checkout",
      "alias_domains_purchase_query",
    ];

    for (const key of keys) sessionStorage.setItem(key, "x");

    use_display_mode(null);
    open_account_by_index(1);
    for (const key of keys) expect(sessionStorage.getItem(key)).toBe("x");

    use_display_mode("standalone");
    open_account_by_index(1);
    for (const key of keys) expect(sessionStorage.getItem(key)).toBeNull();
  });

  it("keeps opening a new tab in a normal browser window", () => {
    use_display_mode(null);
    bind_tab_account("account-a", 0);

    expect(runs_as_installed_app()).toBe(false);
    open_account_by_index(1);

    expect(open_spy).toHaveBeenCalledWith("/u/1/", "_blank", "noopener");
    expect(hard_redirect).not.toHaveBeenCalled();
    expect(disconnect).not.toHaveBeenCalled();
    expect(get_tab_account_id()).toBe("account-a");
  });

  it("routes account switching through the display mode aware helper", () => {
    const body = switch_body();

    expect(body).toContain("open_account_by_index(index");
    expect(body).not.toContain("window.open(");
  });

  it("hands the saved return path to the account switch", () => {
    expect(switch_body()).toContain(
      "open_account_by_index(index, take_post_switch_path())",
    );
  });

  it("returns to the given path in the same tab in a normal browser window", () => {
    use_display_mode(null);
    bind_tab_account("account-a", 0);

    open_account_by_index(1, "/link-device?x=1#v=9B16AF790A6AE2F255D3");

    expect(open_spy).not.toHaveBeenCalled();
    expect(hard_redirect).toHaveBeenCalledWith(
      "/u/1/link-device?x=1#v=9B16AF790A6AE2F255D3",
    );
    expect(disconnect).toHaveBeenCalledTimes(1);
    expect(get_tab_account_id()).toBeNull();
    expect(read_tab_account_binding()).toBeNull();
  });

  it("drops a stale account prefix from the return path", () => {
    use_display_mode(null);

    open_account_by_index(2, "/u/0/link-device");

    expect(hard_redirect).toHaveBeenCalledWith("/u/2/link-device");
  });

  it("opens the account home in a new tab when there is no return path", () => {
    use_display_mode(null);

    open_account_by_index(1, null);

    expect(open_spy).toHaveBeenCalledWith("/u/1/", "_blank", "noopener");
    expect(hard_redirect).not.toHaveBeenCalled();
  });
});
