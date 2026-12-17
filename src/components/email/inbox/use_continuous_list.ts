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
import { useCallback, useEffect, useRef, useState } from "react";

import {
  LIST_REQUEST_MORE_EVENT,
  type ListRequestMoreDetail,
  set_more_rows_available,
} from "@/components/email/inbox/use_pending_next";

export const CONTINUOUS_LOAD_TIMEOUT_MS = 20_000;

export type ContinuousStatus = "idle" | "loading" | "end" | "failed";

export interface ContinuousListOptions {
  enabled: boolean;
  reset_key: string;
  categories_enabled: boolean;
  has_more: boolean;
  is_loading_more: boolean;
  has_load_error: boolean;
  loaded_count: number;
  last_id: string | null;
  load_more: () => unknown;
  window_batches: number;
  set_window_batches: (update: (batches: number) => number) => void;
}

export interface ContinuousList {
  active: boolean;
  window_batches: number;
  status: ContinuousStatus;
  request_more: () => boolean;
  retry: () => void;
}

export function continuous_reset_key(parts: {
  view: string;
  category: string;
  sort_field: string | undefined;
  sort_order: string | undefined;
  active_filter: string;
  read_filter: string;
}): string {
  return [
    parts.view,
    parts.category,
    parts.sort_field ?? "date",
    parts.sort_order ?? "newest_first",
    parts.active_filter,
    parts.read_filter,
  ].join("|");
}

interface Pending {
  start_count: number;
  start_last_id: string | null;
  start_error: boolean;
  outcome: "loaded" | "failed" | "skipped" | null;
}

export function use_continuous_list(
  options: ContinuousListOptions,
): ContinuousList {
  const {
    enabled,
    reset_key,
    categories_enabled,
    has_more,
    is_loading_more,
    has_load_error,
    loaded_count,
    last_id,
    window_batches,
    set_window_batches,
  } = options;
  const [status, set_status] = useState<ContinuousStatus>("idle");
  const [outcome_tick, set_outcome_tick] = useState(0);
  const pending_ref = useRef<Pending | null>(null);
  const auto_retried_ref = useRef(false);
  const options_ref = useRef(options);
  const status_ref = useRef(status);
  const reset_key_ref = useRef(reset_key);

  options_ref.current = options;
  status_ref.current = status;

  if (reset_key_ref.current !== reset_key) {
    reset_key_ref.current = reset_key;
    pending_ref.current = null;
    auto_retried_ref.current = false;
    status_ref.current = "idle";
    set_status("idle");
  }

  useEffect(() => {
    set_window_batches(() => 1);
  }, [reset_key, set_window_batches]);

  const settle = useCallback((next: ContinuousStatus) => {
    pending_ref.current = null;
    status_ref.current = next;
    set_status(next);
  }, []);

  const start = useCallback(() => {
    const current = options_ref.current;

    const pending: Pending = {
      start_count: current.loaded_count,
      start_last_id: current.last_id,
      start_error: current.has_load_error,
      outcome: null,
    };

    pending_ref.current = pending;
    status_ref.current = "loading";
    set_status("loading");

    if (current.categories_enabled) {
      current.set_window_batches((batches) => batches + 1);

      return;
    }

    const record = (outcome: Pending["outcome"]) => {
      if (pending_ref.current !== pending) return;
      pending.outcome = outcome;
      set_outcome_tick((tick) => tick + 1);
    };

    Promise.resolve(current.load_more()).then(
      (loaded) =>
        record(
          loaded === true ? "loaded" : loaded === false ? "failed" : "skipped",
        ),
      () => record("failed"),
    );
  }, []);

  const request_more = useCallback((): boolean => {
    const current = options_ref.current;

    if (!current.enabled) return false;
    if (status_ref.current === "loading") return true;
    if (!current.has_more) {
      if (status_ref.current !== "end") settle("end");

      return false;
    }
    if (status_ref.current === "failed") {
      if (auto_retried_ref.current) return false;
      auto_retried_ref.current = true;
    }

    start();

    return true;
  }, [settle, start]);

  const retry = useCallback(() => {
    const current = options_ref.current;

    if (!current.enabled || !current.has_more) return;
    if (status_ref.current === "loading") return;
    auto_retried_ref.current = false;
    start();
  }, [start]);

  useEffect(() => {
    if (!enabled) return;

    const handle_request = (event: Event) => {
      if (request_more()) {
        (event as CustomEvent<ListRequestMoreDetail>).detail.accepted = true;
      }
    };

    window.addEventListener(LIST_REQUEST_MORE_EVENT, handle_request);

    return () =>
      window.removeEventListener(LIST_REQUEST_MORE_EVENT, handle_request);
  }, [enabled, request_more]);

  useEffect(() => {
    const pending = pending_ref.current;

    if (!pending || status !== "loading") return;
    if (is_loading_more) return;
    if (
      loaded_count > pending.start_count ||
      last_id !== pending.start_last_id
    ) {
      auto_retried_ref.current = false;
      settle(has_more ? "idle" : "end");

      return;
    }
    if (pending.outcome === "failed") {
      settle("failed");

      return;
    }
    if (pending.outcome === "loaded" || pending.outcome === "skipped") {
      if (pending.outcome === "loaded") auto_retried_ref.current = false;
      settle(has_more ? "idle" : "end");

      return;
    }
    if (!has_more) {
      settle("end");

      return;
    }
    if (has_load_error && !pending.start_error) settle("failed");
  }, [
    status,
    is_loading_more,
    loaded_count,
    last_id,
    has_more,
    has_load_error,
    outcome_tick,
    settle,
  ]);

  useEffect(() => {
    const exhausted = status === "failed" && auto_retried_ref.current;

    set_more_rows_available(enabled && has_more && !exhausted);

    return () => set_more_rows_available(false);
  }, [enabled, has_more, status]);

  useEffect(() => {
    if (status === "end" && has_more) settle("idle");
  }, [status, has_more, settle]);

  useEffect(() => {
    if (status !== "loading") return;

    const timer = setTimeout(() => {
      if (status_ref.current === "loading") settle("failed");
    }, CONTINUOUS_LOAD_TIMEOUT_MS);

    return () => clearTimeout(timer);
  }, [status, window_batches, settle]);

  return {
    active: enabled,
    window_batches: enabled && categories_enabled ? window_batches : 0,
    status: enabled ? status : "idle",
    request_more,
    retry,
  };
}
