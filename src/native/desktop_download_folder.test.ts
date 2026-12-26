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

const invoke_mock = vi.fn();

vi.mock("@tauri-apps/api/core", () => ({
  invoke: (...args: unknown[]) => invoke_mock(...args),
}));

type folder_module = typeof import("@/native/desktop_download_folder");

const NATIVE_STATUS = {
  custom_path: "D:\Saved Files",
  default_path: "C:\Users\me\Downloads",
  custom_available: true,
};

function mark_desktop(): void {
  Object.defineProperty(window, "__TAURI_INTERNALS__", {
    value: {},
    configurable: true,
  });
}

async function load(): Promise<folder_module> {
  vi.resetModules();

  return import("@/native/desktop_download_folder");
}

describe("desktop download folder", () => {
  beforeEach(() => {
    invoke_mock.mockReset();
  });

  afterEach(() => {
    delete (window as unknown as Record<string, unknown>).__TAURI_INTERNALS__;
  });

  it("is unsupported and never calls native code in a browser", async () => {
    const folder = await load();

    expect((await folder.get_download_folder_status()).supported).toBe(false);
    expect(await folder.choose_download_folder()).toEqual({ kind: "failed" });
    expect(await folder.reset_download_folder()).toBeNull();
    expect(invoke_mock).not.toHaveBeenCalled();
  });

  it("sends bytes and a safe Unicode name only for an available Mac folder", async () => {
    mark_desktop();
    const platform = vi.spyOn(await import("@/lib/utils"), "detect_platform");
    const bytes = new Uint8Array([0, 255]).buffer;
    try {
      const folder = await import("@/native/desktop_download_folder");
      platform.mockReturnValue("mac");
      invoke_mock.mockResolvedValueOnce(NATIVE_STATUS).mockResolvedValueOnce(true);
      expect(await folder.save_mac_attachment(bytes, "../résumé.pdf")).toBe(true);
      expect(invoke_mock).toHaveBeenLastCalledWith("save_mac_attachment", bytes, {
        headers: {
          "x-aster-filename": btoa(
            String.fromCharCode(...new TextEncoder().encode("__résumé.pdf")),
          ),
        },
      });
      invoke_mock.mockReset().mockResolvedValue({ ...NATIVE_STATUS, custom_available: false });
      expect(await folder.save_mac_attachment(bytes, "report.pdf")).toBe(false);
      expect(invoke_mock).toHaveBeenCalledTimes(1);
      platform.mockReturnValue("windows");
      expect(await folder.save_mac_attachment(bytes, "report.pdf")).toBe(false);
      expect(invoke_mock).toHaveBeenCalledTimes(1);
    } finally {
      platform.mockRestore();
    }
  });

  it("reads the native status on desktop", async () => {
    mark_desktop();
    invoke_mock.mockResolvedValue(NATIVE_STATUS);
    const folder = await load();

    expect(await folder.get_download_folder_status()).toEqual({
      supported: true,
      ...NATIVE_STATUS,
    });
    expect(invoke_mock).toHaveBeenCalledWith("download_folder_status");
  });

  it("never sends a path to native code when choosing", async () => {
    mark_desktop();
    invoke_mock.mockResolvedValue(NATIVE_STATUS);
    const folder = await load();

    const result = await folder.choose_download_folder();

    expect(result).toEqual({
      kind: "chosen",
      status: { supported: true, ...NATIVE_STATUS },
    });
    expect(invoke_mock).toHaveBeenCalledTimes(1);
    expect(invoke_mock.mock.calls[0]).toEqual(["choose_download_folder"]);
  });

  it("reports a canceled picker", async () => {
    mark_desktop();
    invoke_mock.mockResolvedValue(null);
    const folder = await load();

    expect(await folder.choose_download_folder()).toEqual({ kind: "canceled" });
  });

  it("reports a folder that cannot be written", async () => {
    mark_desktop();
    invoke_mock.mockRejectedValue("unwritable");
    const folder = await load();

    expect(await folder.choose_download_folder()).toEqual({
      kind: "unwritable",
    });
  });

  it("reports other native failures", async () => {
    mark_desktop();
    invoke_mock.mockRejectedValue(new Error("boom"));
    const folder = await load();

    expect(await folder.choose_download_folder()).toEqual({ kind: "failed" });
    expect((await folder.get_download_folder_status()).supported).toBe(false);
    expect(await folder.reset_download_folder()).toBeNull();
  });

  it("returns the default status after a reset", async () => {
    mark_desktop();
    invoke_mock.mockResolvedValue({
      custom_path: null,
      default_path: "/home/me/Downloads",
      custom_available: false,
    });
    const folder = await load();

    expect(await folder.reset_download_folder()).toEqual({
      supported: true,
      custom_path: null,
      default_path: "/home/me/Downloads",
      custom_available: false,
    });
    expect(invoke_mock).toHaveBeenCalledWith("reset_download_folder");
  });

  it("rejects malformed native replies", () => {
    return load().then((folder) => {
      expect(folder.normalize_download_folder_status(null)).toBeNull();
      expect(folder.normalize_download_folder_status("path")).toBeNull();
      expect(
        folder.normalize_download_folder_status({
          ...NATIVE_STATUS,
          custom_path: 42,
        }),
      ).toBeNull();
      expect(
        folder.normalize_download_folder_status({
          ...NATIVE_STATUS,
          custom_available: "yes",
        }),
      ).toBeNull();
    });
  });

  it("never reports a missing custom folder as available", async () => {
    const folder = await load();

    expect(
      folder.normalize_download_folder_status({
        custom_path: "",
        default_path: null,
        custom_available: true,
      }),
    ).toEqual({
      supported: true,
      custom_path: null,
      default_path: null,
      custom_available: false,
    });
  });
});
