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

import { check_for_update, download_and_install_update } from "./updater";

import { MAIL_EVENTS } from "@/hooks/mail_events";

const h = vi.hoisted(() => ({
  steps: [] as string[],
  pending_save: Promise.resolve() as Promise<void>,
}));

vi.mock("@tauri-apps/plugin-updater", () => ({
  check: async () => ({
    version: "1.5.0",
    currentVersion: "1.4.63",
    download: async () => {
      h.steps.push("download");
    },
    install: async () => {
      h.steps.push("install");
    },
    downloadAndInstall: async () => {
      h.steps.push("download_and_install");
    },
  }),
}));

vi.mock("@tauri-apps/plugin-process", () => ({
  relaunch: async () => {
    h.steps.push("relaunch");
  },
}));

vi.mock("@/services/crypto/encrypted_drafts", () => ({
  draft_manager: {
    await_all_pending_saves: () => h.pending_save,
  },
}));

const runtime = window as unknown as { __TAURI_INTERNALS__?: unknown };

function note_flush(): void {
  h.steps.push("flush");
}

describe("installing an update while a message is open", () => {
  beforeEach(async () => {
    h.steps = [];
    h.pending_save = Promise.resolve();
    localStorage.clear();
    runtime.__TAURI_INTERNALS__ = {};
    window.addEventListener(MAIL_EVENTS.FLUSH_DRAFTS, note_flush);
    await import("@/services/crypto/encrypted_drafts");
    await check_for_update();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    window.removeEventListener(MAIL_EVENTS.FLUSH_DRAFTS, note_flush);
    delete runtime.__TAURI_INTERNALS__;
  });

  it("saves drafts after the download and before the install", async () => {
    const done = download_and_install_update();

    await vi.waitFor(() => expect(h.steps).toEqual(["download", "flush"]));
    await vi.advanceTimersByTimeAsync(10_000);
    await done;

    expect(h.steps).toEqual(["download", "flush", "install", "relaunch"]);
  });

  it("waits for a slow save, but not forever", async () => {
    h.pending_save = new Promise(() => {});
    const done = download_and_install_update();

    await vi.advanceTimersByTimeAsync(9000);
    expect(h.steps).toEqual(["download", "flush"]);

    await vi.advanceTimersByTimeAsync(1500);
    await done;

    expect(h.steps).toEqual(["download", "flush", "install", "relaunch"]);
  });
});
