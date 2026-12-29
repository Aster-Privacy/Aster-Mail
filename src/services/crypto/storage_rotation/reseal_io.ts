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
import type { ApiResponse } from "@/services/api/client";
import type { ResealKeys } from "./reseal_keys";

import { ignore_error } from "@/lib/ignore_error";

export const MAX_REQUEST_ATTEMPTS = 5;
export const BASE_BACKOFF_MS = 1000;
export const MAX_BACKOFF_MS = 30_000;
export const BATCH_PAUSE_MS = 150;

export interface ResealApi {
  get<T>(path: string): Promise<ApiResponse<T>>;
  post<T>(path: string, body: unknown): Promise<ApiResponse<T>>;
  put<T>(path: string, body: unknown): Promise<ApiResponse<T>>;
}

export interface HashMove {
  from_hash: string;
  to_hash: string;
  cursor?: string | null;
}

export interface StepProgress {
  done?: boolean;
  cursor?: string | number | null;
  unsettled_rows?: number;
  retry_rows?: number;
  openable_rows?: number;
}

export interface ResealProgress {
  key_id: string;
  steps: Record<string, StepProgress>;
  hash_moves: HashMove[];
  held_rows?: number;
  unresolved_writes?: number;
  incomplete?: boolean;
}

export interface ProgressStore {
  load(): ResealProgress | null;
  save(progress: ResealProgress): void;
  clear(): void;
}

export interface StepCounts {
  resealed: number;
  current: number;
  unreadable: number;
  quarantined: number;
  conflicts: number;
  rejected: number;
  skipped: number;
}

export interface ResealStepContext {
  owner_id?: string;
  keys: ResealKeys;
  api: ResealApi;
  progress: ResealProgress;
  persist(): void;
  sleep(ms: number): Promise<void>;
  is_cancelled(): boolean;
  still_current?: () => Promise<boolean>;
  counts: StepCounts;
  incomplete?: string[];
}

export type StepResult = "done" | "interrupted" | "incomplete";

export interface ResealStep {
  name: string;
  run(ctx: ResealStepContext): Promise<StepResult>;
}

export class ResealInterrupted extends Error {
  constructor(reason: string) {
    super(`storage reseal interrupted: ${reason}`);
    this.name = "ResealInterrupted";
  }
}

export function empty_counts(): StepCounts {
  return {
    resealed: 0,
    current: 0,
    unreadable: 0,
    quarantined: 0,
    conflicts: 0,
    rejected: 0,
    skipped: 0,
  };
}

export function mark_incomplete(ctx: ResealStepContext, what: string): void {
  if (!ctx.incomplete) ctx.incomplete = [];
  ctx.incomplete.push(what);
}

export function incomplete_count(ctx: ResealStepContext): number {
  return ctx.incomplete?.length ?? 0;
}

export function default_sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function is_transient(response: ApiResponse<unknown>): boolean {
  if (!response.error) return false;
  if (response.status === undefined) return true;

  return response.status === 429 || response.status >= 500;
}

function backoff_delay(
  response: ApiResponse<unknown>,
  attempt: number,
): number {
  if (response.retry_after_secs && response.retry_after_secs > 0) {
    return Math.min(response.retry_after_secs * 1000, MAX_BACKOFF_MS * 4);
  }

  return Math.min(BASE_BACKOFF_MS * 2 ** attempt, MAX_BACKOFF_MS);
}

export async function request_with_backoff<T>(
  ctx: Pick<ResealStepContext, "sleep" | "is_cancelled">,
  send: () => Promise<ApiResponse<T>>,
): Promise<ApiResponse<T>> {
  if (ctx.is_cancelled()) throw new ResealInterrupted("cancelled");
  let response = await send();

  for (let attempt = 1; attempt < MAX_REQUEST_ATTEMPTS; attempt++) {
    if (!is_transient(response)) return response;
    if (ctx.is_cancelled()) return response;
    await ctx.sleep(backoff_delay(response, attempt - 1));
    if (ctx.is_cancelled()) throw new ResealInterrupted("cancelled");
    response = await send();
  }

  return response;
}

export function require_ok<T>(response: ApiResponse<T>, what: string): T {
  if (response.error || response.data === undefined) {
    throw new ResealInterrupted(`${what}:${response.status ?? "network"}`);
  }

  return response.data;
}

export function is_conflict_response(response: ApiResponse<unknown>): boolean {
  return response.status === 409 || response.code === "CONFLICT";
}

export function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];

  for (let i = 0; i < items.length; i += size) {
    out.push(items.slice(i, i + size));
  }

  return out;
}

export function step_progress(
  ctx: ResealStepContext,
  name: string,
): StepProgress {
  let entry = ctx.progress.steps[name];

  if (!entry) {
    entry = {};
    ctx.progress.steps[name] = entry;
  }

  return entry;
}

export function read_reseal_progress(
  saved: Partial<ResealProgress> | null | undefined,
): ResealProgress | null {
  if (typeof saved?.key_id !== "string") return null;

  const valid_count = (count: number | undefined) =>
    count === undefined || (Number.isSafeInteger(count) && count >= 0);
  const incomplete =
    saved.incomplete === true ||
    !valid_count(saved.held_rows) ||
    !valid_count(saved.unresolved_writes);

  return {
    key_id: saved.key_id,
    steps: saved.steps && typeof saved.steps === "object" ? saved.steps : {},
    hash_moves: Array.isArray(saved.hash_moves) ? saved.hash_moves : [],
    held_rows: valid_count(saved.held_rows) ? (saved.held_rows ?? 0) : 0,
    unresolved_writes: saved.unresolved_writes ?? 0,
    incomplete,
  };
}

export function local_progress_store(user_id: string): ProgressStore {
  const storage_key = `astermail_storage_reseal_${user_id}`;

  return {
    load(): ResealProgress | null {
      try {
        const raw = localStorage.getItem(storage_key);

        if (!raw) return null;

        return read_reseal_progress(JSON.parse(raw));
      } catch (caught) {
        ignore_error("services/crypto/storage_rotation:progress_load", caught);

        return null;
      }
    },
    save(progress: ResealProgress): void {
      try {
        localStorage.setItem(storage_key, JSON.stringify(progress));
      } catch (caught) {
        ignore_error("services/crypto/storage_rotation:progress_save", caught);
      }
    },
    clear(): void {
      try {
        localStorage.removeItem(storage_key);
      } catch (caught) {
        ignore_error("services/crypto/storage_rotation:progress_clear", caught);
      }
    },
  };
}

export function memory_progress_store(
  initial: ResealProgress | null = null,
): ProgressStore & { snapshot(): ResealProgress | null } {
  let stored: string | null = initial ? JSON.stringify(initial) : null;

  return {
    load: () => (stored ? (JSON.parse(stored) as ResealProgress) : null),
    save: (progress) => {
      stored = JSON.stringify(progress);
    },
    clear: () => {
      stored = null;
    },
    snapshot: () => (stored ? (JSON.parse(stored) as ResealProgress) : null),
  };
}
