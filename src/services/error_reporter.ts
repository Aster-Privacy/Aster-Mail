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
import { Capacitor } from "@capacitor/core";

import { get_api_base_url } from "@/services/api/base_url";
import { is_lockdown_held } from "@/services/lockdown_pending";
import { is_any_lockdown_active } from "@/services/lockdown_store";
import { is_onion_host } from "@/lib/onion_host";
import {
  has_error_report_consent,
  on_error_reports_declined,
} from "@/services/error_report_consent";
import {
  get_effective_base_url,
  routed_fetch,
} from "@/services/routing/routing_provider";
import { has_tauri_runtime } from "@/lib/tauri_runtime";
import { char_set_predicate, trim_end_while } from "@/lib/linear_trim";

const SURFACE = "mail_app";
const MAX_REPORTS_PER_SESSION = 40;
const DEDUPE_WINDOW_MS = 60_000;
const REPORT_PAUSE_MIN_MS = 60_000;
const REPORT_PAUSE_MAX_MS = 15 * 60_000;
const BUDGET_STORAGE_KEY = "aster_error_report_budget";
const SIGNED_OUT_STATUS = 401;
const TRANSPORT_SUFFIXES: readonly string[] = ["_network", "_timeout"];
const SLUG_PATTERN = /^[a-z0-9_.-]{1,64}$/;
const ID_SEGMENT = /^[0-9]+$|^[0-9a-f]{8,}$|-/i;

const ROUTE_ROOTS: readonly string[] = [
  "inbox",
  "sent",
  "drafts",
  "starred",
  "archive",
  "spam",
  "trash",
  "folder",
  "label",
  "compose",
  "search",
  "settings",
  "contacts",
  "calendar",
  "login",
  "signin",
  "signup",
  "register",
  "recover",
  "onboarding",
  "billing",
  "plans",
  "all",
  "email",
  "view",
  "snoozed",
  "scheduled",
  "subscriptions",
  "tag",
  "alias",
  "family",
  "sign-in",
  "forgot-password",
  "reset-password",
  "link-device",
  "join",
  "invite",
];

const ERROR_KINDS: Readonly<Record<string, string>> = {
  TypeError: "type_error",
  ReferenceError: "reference_error",
  SyntaxError: "syntax_error",
  RangeError: "range_error",
  URIError: "uri_error",
  AggregateError: "aggregate_error",
  AbortError: "abort",
  TimeoutError: "timeout",
  NetworkError: "network",
  QuotaExceededError: "quota",
  NotAllowedError: "not_allowed",
  NotFoundError: "not_found",
  NotSupportedError: "not_supported",
  InvalidStateError: "invalid_state",
  InvalidAccessError: "invalid_access",
  OperationError: "operation",
  DataError: "data",
  DataCloneError: "data_clone",
  SecurityError: "security",
  UnknownError: "unknown_dom",
  ChunkLoadError: "chunk_load",
};

const FEATURE_SEGMENTS = 2;

const CHUNK_LOAD_PATTERN =
  /dynamically imported module|importing a module script failed|failed to load module script/i;
const FETCH_FAILED_PATTERN =
  /^(failed to fetch|load failed|networkerror when attempting to fetch resource\.?|the network connection was lost\.?)$/i;
const RESIZE_OBSERVER_PATTERN = /^resizeobserver loop/i;
const CROSS_ORIGIN_MESSAGE = "Script error.";
const BENIGN_KINDS: readonly string[] = [
  "abort",
  "resize_observer",
  "cross_origin",
];

export function error_kind(reason: unknown): string {
  try {
    if (reason === undefined || reason === null) {
      return "empty";
    }
    if (typeof reason !== "object") {
      return "non_error";
    }
    const name = (reason as { name?: unknown }).name;
    const message = (reason as { message?: unknown }).message;

    if (typeof message === "string") {
      if (CHUNK_LOAD_PATTERN.test(message)) {
        return "chunk_load";
      }
      if (RESIZE_OBSERVER_PATTERN.test(message)) {
        return "resize_observer";
      }
      if (name === "TypeError" && FETCH_FAILED_PATTERN.test(message.trim())) {
        return "fetch_failed";
      }
    }
    if (
      typeof name === "string" &&
      Object.prototype.hasOwnProperty.call(ERROR_KINDS, name)
    ) {
      return ERROR_KINDS[name];
    }

    return reason instanceof Error ? "error" : "non_error";
  } catch {
    return "other";
  }
}

function uncaught_kind(event: ErrorEvent): string {
  if (event.error === undefined || event.error === null) {
    if (event.message === CROSS_ORIGIN_MESSAGE) {
      return "cross_origin";
    }
    if (
      typeof event.message === "string" &&
      RESIZE_OBSERVER_PATTERN.test(event.message)
    ) {
      return "resize_observer";
    }
  }

  return error_kind(event.error);
}

function severity_of_kind(kind: string): Severity {
  return BENIGN_KINDS.includes(kind) ? "warn" : "error";
}

interface ReportBudget {
  sent: number;
  paused_until: number;
}

let budget: ReportBudget | null = null;
const last_seen = new Map<string, number>();

function read_budget(): ReportBudget {
  if (budget) {
    return budget;
  }
  let stored: ReportBudget | null = null;

  try {
    const raw = window.sessionStorage.getItem(BUDGET_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : null;

    if (parsed && typeof parsed === "object") {
      const { sent, paused_until } = parsed as Record<string, unknown>;

      if (Number.isFinite(sent) && Number.isFinite(paused_until)) {
        stored = { sent: sent as number, paused_until: paused_until as number };
      }
    }
  } catch {
    stored = null;
  }
  budget = stored ?? { sent: 0, paused_until: 0 };

  return budget;
}

function save_budget(): void {
  try {
    window.sessionStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(budget));
  } catch {
    return;
  }
}

export function report_pause_ms(retry_after: string | null): number {
  const seconds = retry_after === null ? NaN : Number(retry_after.trim());

  if (!Number.isFinite(seconds) || seconds <= 0) {
    return REPORT_PAUSE_MIN_MS;
  }

  return Math.min(
    Math.max(seconds * 1000, REPORT_PAUSE_MIN_MS),
    REPORT_PAUSE_MAX_MS,
  );
}

function pause_reports(ms: number): void {
  const current = read_budget();

  current.paused_until = Math.max(current.paused_until, Date.now() + ms);
  save_budget();
}

export function report_dedupe_key(
  error_code: string,
  feature: string,
  status: number | undefined,
): string {
  const transport = TRANSPORT_SUFFIXES.find((suffix) =>
    error_code.endsWith(suffix),
  );

  if (transport && status === undefined) {
    return `transport|${transport}`;
  }

  return `${feature}|${error_code}|${status ?? 0}`;
}

export type Severity = "warn" | "error";

export interface ClientErrorInput {
  feature: string;
  error_code: string;
  severity?: Severity;
  http_status?: number;
}

function platform(): string {
  try {
    if (has_tauri_runtime()) {
      return "desktop";
    }
    if (Capacitor.isNativePlatform()) {
      const name = Capacitor.getPlatform();

      return SLUG_PATTERN.test(name) ? name : "native";
    }
  } catch {
    return "web";
  }

  return "web";
}

function release(): string {
  try {
    const value = __APP_VERSION__;

    return typeof value === "string" && SLUG_PATTERN.test(value)
      ? value
      : "unknown";
  } catch {
    return "unknown";
  }
}

const is_slash = char_set_predicate("/");

function route_pattern(): string {
  if (typeof window === "undefined") {
    return "/unknown";
  }
  const raw = window.location.hash.startsWith("#/")
    ? window.location.hash.slice(1)
    : window.location.pathname;
  const path = trim_end_while(raw.split("?")[0], is_slash) || "/";

  if (path === "/") {
    return "/";
  }
  const first = path.split("/").filter(Boolean)[0] ?? "";
  const root = first.toLowerCase();

  return ROUTE_ROOTS.includes(root) ? `/${root}/*` : "/other";
}

export function feature_of_endpoint(endpoint: string): string {
  try {
    const path = endpoint.split("?")[0].split("#")[0];
    const segments = path
      .split("/")
      .filter(Boolean)
      .filter((segment) => !/^v[0-9]+$/i.test(segment))
      .filter((segment) => !ID_SEGMENT.test(segment))
      .map((segment) => segment.toLowerCase().replace(/[^a-z0-9_.-]/g, ""))
      .filter(Boolean);
    const slug = segments.slice(0, FEATURE_SEGMENTS).join("_").slice(0, 64);

    return SLUG_PATTERN.test(slug) ? slug : "request";
  } catch {
    return "request";
  }
}

export function http_error_code(prefix: string, status: number): string {
  const safe_prefix = SLUG_PATTERN.test(prefix) ? prefix : "request";

  return `${safe_prefix}_http_${status}`.slice(0, 64);
}

const in_flight_reports = new Set<AbortController>();

export function cancel_pending_error_reports(): void {
  for (const controller of in_flight_reports) {
    try {
      controller.abort();
    } catch {
      continue;
    }
  }
  in_flight_reports.clear();
}

on_error_reports_declined(cancel_pending_error_reports);

export function is_error_reporting_allowed(): boolean {
  if (is_onion_host()) return false;
  if (is_lockdown_held() || is_any_lockdown_active()) return false;

  try {
    return has_error_report_consent();
  } catch {
    return false;
  }
}

function should_send(key: string): boolean {
  const current = read_budget();
  const now = Date.now();

  if (now < current.paused_until) {
    return false;
  }
  if (current.sent >= MAX_REPORTS_PER_SESSION) {
    return false;
  }
  const previous = last_seen.get(key);

  if (previous !== undefined && now - previous < DEDUPE_WINDOW_MS) {
    return false;
  }
  last_seen.set(key, now);
  current.sent += 1;
  save_budget();

  return true;
}

export function report_client_error(input: ClientErrorInput): void {
  try {
    if (typeof window === "undefined" || typeof fetch !== "function") {
      return;
    }
    if (!is_error_reporting_allowed()) {
      return;
    }
    if (
      !SLUG_PATTERN.test(input.feature) ||
      !SLUG_PATTERN.test(input.error_code)
    ) {
      return;
    }

    const status =
      typeof input.http_status === "number" &&
      Number.isInteger(input.http_status) &&
      input.http_status >= 100 &&
      input.http_status <= 599
        ? input.http_status
        : undefined;

    if (status === SIGNED_OUT_STATUS) {
      return;
    }

    const key = report_dedupe_key(input.error_code, input.feature, status);

    if (!should_send(key)) {
      return;
    }

    const body = JSON.stringify({
      surface: SURFACE,
      feature: input.feature,
      error_code: input.error_code,
      severity: input.severity ?? "error",
      platform: platform(),
      release: release(),
      route: route_pattern(),
      ...(status === undefined ? {} : { http_status: status }),
    });

    const base_url = get_effective_base_url(get_api_base_url());

    const controller = new AbortController();

    in_flight_reports.add(controller);

    void routed_fetch(`${base_url}/core/v1/client-errors`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
      credentials: "omit",
      signal: controller.signal,
    })
      .then((response) => {
        if (response.status === 429 || response.status >= 500) {
          pause_reports(report_pause_ms(response.headers.get("Retry-After")));
        }
      })
      .catch(() => undefined)
      .finally(() => {
        in_flight_reports.delete(controller);
      });
  } catch {
    return;
  }
}

let handlers_installed = false;

export function install_global_error_reporting(): void {
  if (handlers_installed || typeof window === "undefined") {
    return;
  }
  handlers_installed = true;

  window.addEventListener("error", (event) => {
    const is_asset =
      event.target instanceof HTMLScriptElement ||
      event.target instanceof HTMLLinkElement;

    if (is_asset) {
      report_client_error({
        feature: "app",
        error_code: "asset_load_failed",
        severity: "error",
      });

      return;
    }

    const kind = uncaught_kind(event);

    report_client_error({
      feature: "app",
      error_code: `uncaught_exception_${kind}`,
      severity: severity_of_kind(kind),
    });
  });

  window.addEventListener("unhandledrejection", (event) => {
    const kind = error_kind(event.reason);

    report_client_error({
      feature: "app",
      error_code: `unhandled_rejection_${kind}`,
      severity: severity_of_kind(kind),
    });
  });
}
