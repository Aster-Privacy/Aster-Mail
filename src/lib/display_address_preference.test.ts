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

import {
  clear_display_address_local,
  get_display_address_state,
  get_display_sender_id,
  load_display_address_from_server,
  set_display_sender_id,
  subscribe_display_address,
} from "./display_address_preference";

const get = vi.hoisted(() => vi.fn());
const put = vi.hoisted(() => vi.fn());
const toast = vi.hoisted(() => vi.fn());
const tab = vi.hoisted(() => ({ id: null as string | null }));

vi.mock("@/lib/tab_account", () => ({
  tab_scoped_storage_key: (base: string) =>
    tab.id ? `${base}:${tab.id}` : base,
  subscribe_tab_account: () => () => {},
}));

vi.mock("@/services/api/client", () => ({
  api_client: { get, put },
}));

vi.mock("@/components/toast/simple_toast", () => ({ show_toast: toast }));

vi.mock("@/lib/i18n/translations", () => ({
  get_active_translations: () => ({
    common: { failed_to_save: "Failed to save" },
  }),
}));

describe("display address store", () => {
  beforeEach(() => {
    tab.id = null;
    localStorage.clear();
    get.mockReset();
    put.mockReset();
    toast.mockReset();
  });

  it("hides the saved id when the account is not entitled", async () => {
    get.mockResolvedValue({
      data: { display_sender_id: null, entitled: false },
    });
    localStorage.setItem("aster_display_sender_id", "domain-abc");
    localStorage.setItem("aster_display_address_entitled", "1");
    await load_display_address_from_server();

    expect(get_display_sender_id()).toBeNull();
    expect(get_display_address_state()).toEqual({
      display_sender_id: null,
      entitled: false,
    });
  });

  it("returns the id only while entitled", () => {
    localStorage.setItem("aster_display_sender_id", "domain-abc");
    expect(get_display_sender_id()).toBeNull();
    localStorage.setItem("aster_display_address_entitled", "1");
    expect(get_display_sender_id()).toBe("domain-abc");
  });

  it("uses the server answer after a save", async () => {
    localStorage.setItem("aster_display_address_entitled", "1");
    put.mockResolvedValue({
      data: { display_sender_id: null, entitled: true },
    });

    const ok = await set_display_sender_id("alias-1");

    expect(ok).toBe(true);
    expect(put).toHaveBeenCalledWith(
      "/settings/v1/preferences/display-address",
      { display_sender_id: "alias-1" },
    );
    expect(get_display_sender_id()).toBeNull();
  });

  it("reverts and warns when the save fails", async () => {
    localStorage.setItem("aster_display_address_entitled", "1");
    localStorage.setItem("aster_display_sender_id", "domain-old");
    put.mockResolvedValue({ error: "forbidden" });

    const ok = await set_display_sender_id("alias-new");

    expect(ok).toBe(false);
    expect(get_display_sender_id()).toBe("domain-old");
    expect(toast).toHaveBeenCalledWith("Failed to save", "error");
  });

  it("reverts when the request throws", async () => {
    localStorage.setItem("aster_display_address_entitled", "1");
    put.mockRejectedValue(new Error("offline"));

    const ok = await set_display_sender_id("alias-new");

    expect(ok).toBe(false);
    expect(get_display_sender_id()).toBeNull();
  });

  it("keeps the newest choice when an older save answers last", async () => {
    localStorage.setItem("aster_display_address_entitled", "1");
    let finish_first: (value: unknown) => void = () => {};

    put
      .mockReturnValueOnce(
        new Promise((resolve) => {
          finish_first = resolve;
        }),
      )
      .mockResolvedValueOnce({
        data: { display_sender_id: "alias-2", entitled: true },
      });
    const first = set_display_sender_id("alias-1");

    await set_display_sender_id("alias-2");
    finish_first({ data: { display_sender_id: "alias-1", entitled: true } });
    await first;

    expect(get_display_sender_id()).toBe("alias-2");
  });

  it("does not revert a newer choice when an older save fails", async () => {
    localStorage.setItem("aster_display_address_entitled", "1");
    let fail_first: (value: unknown) => void = () => {};

    put
      .mockReturnValueOnce(
        new Promise((resolve) => {
          fail_first = resolve;
        }),
      )
      .mockResolvedValueOnce({
        data: { display_sender_id: "alias-2", entitled: true },
      });
    const first = set_display_sender_id("alias-1");

    await set_display_sender_id("alias-2");
    fail_first({ error: "network" });
    await first;

    expect(get_display_sender_id()).toBe("alias-2");
  });

  it("ignores a load that started before a save", async () => {
    localStorage.setItem("aster_display_address_entitled", "1");
    let finish_load: (value: unknown) => void = () => {};

    get.mockReturnValueOnce(
      new Promise((resolve) => {
        finish_load = resolve;
      }),
    );
    put.mockResolvedValueOnce({
      data: { display_sender_id: "alias-2", entitled: true },
    });
    const load = load_display_address_from_server();

    await set_display_sender_id("alias-2");
    finish_load({ data: { display_sender_id: null, entitled: true } });
    await load;

    expect(get_display_sender_id()).toBe("alias-2");
  });

  it("reports whether the load reached the server", async () => {
    get.mockResolvedValueOnce({ error: "offline" });
    expect(await load_display_address_from_server()).toBe(false);
    get.mockRejectedValueOnce(new Error("offline"));
    expect(await load_display_address_from_server()).toBe(false);
    get.mockResolvedValueOnce({
      data: { display_sender_id: null, entitled: false },
    });
    expect(await load_display_address_from_server()).toBe(true);
  });

  it("keeps the cached state when the load fails", async () => {
    localStorage.setItem("aster_display_address_entitled", "1");
    localStorage.setItem("aster_display_sender_id", "domain-abc");
    get.mockRejectedValue(new Error("offline"));
    await load_display_address_from_server();

    expect(get_display_sender_id()).toBe("domain-abc");
  });

  it("clears everything on sign out and notifies listeners", () => {
    localStorage.setItem("aster_display_address_entitled", "1");
    localStorage.setItem("aster_display_sender_id", "domain-abc");
    const listener = vi.fn();
    const unsubscribe = subscribe_display_address(listener);

    clear_display_address_local();
    unsubscribe();

    expect(localStorage.getItem("aster_display_sender_id")).toBeNull();
    expect(localStorage.getItem("aster_display_address_entitled")).toBeNull();
    expect(listener).toHaveBeenCalledWith({
      display_sender_id: null,
      entitled: false,
    });
  });

  it("keeps each account's display address separate", async () => {
    tab.id = "account-a";
    get.mockResolvedValue({
      data: { display_sender_id: "domain-a", entitled: true },
    });
    await load_display_address_from_server();
    expect(get_display_sender_id()).toBe("domain-a");

    tab.id = "account-b";
    expect(get_display_sender_id()).toBeNull();
    expect(get_display_address_state().entitled).toBe(false);

    get.mockResolvedValue({
      data: { display_sender_id: null, entitled: false },
    });
    await load_display_address_from_server();
    tab.id = "account-a";
    expect(get_display_sender_id()).toBe("domain-a");
  });

  it("drops a server answer that arrives after the account changed", async () => {
    tab.id = "account-a";
    let resolve_get: (value: unknown) => void = () => {};

    get.mockReturnValue(
      new Promise((resolve) => {
        resolve_get = resolve;
      }),
    );
    const pending = load_display_address_from_server();

    tab.id = "account-b";
    resolve_get({ data: { display_sender_id: "domain-a", entitled: true } });
    await pending;
    expect(get_display_sender_id()).toBeNull();
    tab.id = "account-a";
    expect(get_display_sender_id()).toBeNull();
  });

  it("updates listeners when another tab saves a new address", () => {
    const seen: (string | null)[] = [];
    const unsubscribe = subscribe_display_address((state) =>
      seen.push(state.display_sender_id),
    );

    localStorage.setItem("aster_display_sender_id", "alias-2");
    localStorage.setItem("aster_display_address_entitled", "1");
    window.dispatchEvent(
      new StorageEvent("storage", {
        key: "aster_display_sender_id",
        newValue: "alias-2",
      }),
    );
    window.dispatchEvent(
      new StorageEvent("storage", { key: "unrelated_key", newValue: "x" }),
    );
    unsubscribe();

    expect(seen).toEqual(["alias-2"]);
  });
});
