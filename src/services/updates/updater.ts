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
import { MAIL_EVENTS } from "@/hooks/mail_events";
import { ignore_error } from "@/lib/ignore_error";
import { has_tauri_runtime } from "@/lib/tauri_runtime";

export interface DesktopUpdateInfo {
  version: string;
  current_version: string;
  date?: string;
}

export type UpdatePhase = "downloading" | "installing";

export interface UpdateProgress {
  downloaded: number;
  total: number | null;
  phase?: UpdatePhase;
}

export function update_progress_percent(
  progress: UpdateProgress | null,
): number | null {
  if (!progress || !progress.total || progress.total <= 0) return null;

  return Math.max(
    0,
    Math.min(100, Math.round((progress.downloaded / progress.total) * 100)),
  );
}

const AUTO_UPDATE_KEY = "aster_desktop_auto_update";
const LAST_CHECK_KEY = "aster_desktop_last_check";
const RELEASES_URL =
  "https://github.com/Aster-Privacy/Aster-Mail/releases/tag/";
const RELEASE_VERSION_PATTERN = /^\d{1,4}\.\d{1,4}\.\d{1,6}$/;

export function release_notes_url(version: string): string | null {
  const trimmed = version.trim().replace(/^v/, "");

  if (!RELEASE_VERSION_PATTERN.test(trimmed)) return null;

  return `${RELEASES_URL}v${trimmed}`;
}

const RELEASE_API_URL =
  "https://api.github.com/repos/Aster-Privacy/Aster-Mail/releases/tags/";
const MAX_RELEASE_NOTES_LENGTH = 20000;
const release_notes_cache = new Map<string, Promise<string | null>>();

export function release_notes_api_url(version: string): string | null {
  const trimmed = version.trim().replace(/^v/, "");

  if (!RELEASE_VERSION_PATTERN.test(trimmed)) return null;

  return `${RELEASE_API_URL}v${trimmed}`;
}

async function request_release_notes(url: string): Promise<string | null> {
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/vnd.github+json" },
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });

    if (!response.ok) return null;
    const data = (await response.json()) as { body?: unknown };

    if (typeof data.body !== "string") return null;

    return data.body.slice(0, MAX_RELEASE_NOTES_LENGTH);
  } catch {
    return null;
  }
}

export function fetch_release_notes(version: string): Promise<string | null> {
  const url = release_notes_api_url(version);

  if (!url) return Promise.resolve(null);
  const cached = release_notes_cache.get(url);

  if (cached) return cached;
  const pending = request_release_notes(url).then((notes) => {
    if (notes === null) release_notes_cache.delete(url);

    return notes;
  });

  release_notes_cache.set(url, pending);

  return pending;
}

export function is_desktop_runtime(): boolean {
  if (typeof window === "undefined") return false;
  const w = window as unknown as {
    __ASTER_FLATPAK__?: unknown;
    __ASTER_UPDATES_MANAGED__?: unknown;
  };

  if (w.__ASTER_FLATPAK__) return false;
  if (w.__ASTER_UPDATES_MANAGED__) return false;

  return has_tauri_runtime();
}

export function get_auto_update_enabled(): boolean {
  try {
    const v = localStorage.getItem(AUTO_UPDATE_KEY);

    return v === null ? true : v === "true";
  } catch {
    return true;
  }
}

export function set_auto_update_enabled(enabled: boolean): void {
  try {
    localStorage.setItem(AUTO_UPDATE_KEY, enabled ? "true" : "false");
  } catch {
    // Storage unavailable, default behavior persists for session.
  }
}

export function get_last_check_iso(): string | null {
  try {
    return localStorage.getItem(LAST_CHECK_KEY);
  } catch {
    return null;
  }
}

function record_check_now(): void {
  try {
    localStorage.setItem(LAST_CHECK_KEY, new Date().toISOString());
  } catch {
    // Storage unavailable.
  }
}

interface TauriUpdate {
  version: string;
  currentVersion: string;
  date?: string;
  download: (
    on_event?: (event: {
      event: "Started" | "Progress" | "Finished";
      data?: { contentLength?: number; chunkLength?: number };
    }) => void,
    options?: { timeout?: number },
  ) => Promise<void>;
  install: () => Promise<void>;
  close?: () => Promise<void>;
}

const DOWNLOAD_TIMEOUT_MS = 30 * 60 * 1000;
const DRAFT_SETTLE_MS = 1500;
const DRAFT_SAVE_LIMIT_MS = 10_000;

function wait(duration_ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, duration_ms));
}

async function save_open_drafts(): Promise<void> {
  window.dispatchEvent(new CustomEvent(MAIL_EVENTS.FLUSH_DRAFTS));
  await Promise.race([
    Promise.all([
      wait(DRAFT_SETTLE_MS),
      import("@/services/crypto/encrypted_drafts")
        .then(({ draft_manager }) => draft_manager.await_all_pending_saves())
        .catch((caught: unknown) => {
          ignore_error("services/updates/updater:save_open_drafts", caught);
        }),
    ]),
    wait(DRAFT_SAVE_LIMIT_MS),
  ]);
}

let pending_update: TauriUpdate | null = null;

function release_update(update: TauriUpdate | null): void {
  if (!update?.close) return;
  update.close().catch((caught: unknown) => {
    ignore_error("services/updates/updater:release_update", caught);
  });
}

function remember_update(update: TauriUpdate | null): void {
  if (pending_update && pending_update !== update) {
    release_update(pending_update);
  }
  pending_update = update;
}

async function load_updater_api(): Promise<{
  check: () => Promise<TauriUpdate | null>;
}> {
  const mod = await import("@tauri-apps/plugin-updater");

  return { check: mod.check as () => Promise<TauriUpdate | null> };
}

async function load_process_api(): Promise<{ relaunch: () => Promise<void> }> {
  const mod = await import("@tauri-apps/plugin-process");

  return { relaunch: mod.relaunch as () => Promise<void> };
}

export async function check_for_update(): Promise<DesktopUpdateInfo | null> {
  if (!is_desktop_runtime()) return null;
  const { check } = await load_updater_api();

  record_check_now();
  const result = await check();

  remember_update(result);
  if (!result) return null;

  return {
    version: result.version,
    current_version: result.currentVersion,
    date: result.date,
  };
}

export async function download_and_install_update(
  on_progress?: (p: UpdateProgress) => void,
): Promise<void> {
  if (!is_desktop_runtime()) {
    throw new Error("updates_not_supported");
  }
  let update = pending_update;

  if (!update) {
    const { check } = await load_updater_api();

    update = await check();
    remember_update(update);
  }
  if (!update) {
    throw new Error("updates_no_longer_available");
  }
  let downloaded = 0;
  let total: number | null = null;

  try {
    await update.download(
      (event) => {
        if (event.event === "Started") {
          total = event.data?.contentLength ?? null;
          downloaded = 0;
          on_progress?.({ downloaded, total, phase: "downloading" });
        } else if (event.event === "Progress") {
          downloaded += event.data?.chunkLength ?? 0;
          on_progress?.({ downloaded, total, phase: "downloading" });
        } else if (event.event === "Finished") {
          on_progress?.({
            downloaded: total ?? downloaded,
            total,
            phase: "installing",
          });
        }
      },
      { timeout: DOWNLOAD_TIMEOUT_MS },
    );
    await save_open_drafts();
    await update.install();
  } catch (caught) {
    remember_update(null);
    throw caught;
  }
  const { relaunch } = await load_process_api();

  await relaunch();
}
