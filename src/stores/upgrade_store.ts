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
import { useEffect, useSyncExternalStore } from "react";

import { show_toast } from "@/components/toast/simple_toast";
import { CLIENT_UPGRADE_REQUIRED_EVENT } from "@/services/api/client/helpers";
import {
  app_route_pathname,
  strip_account_prefix,
} from "@/lib/account_index_url";

export type UpgradeReason =
  "plan_limit" | "storage_full" | "checkout_cancelled" | "offer" | "manual";

export type UpgradeInterval = "month" | "year" | "biennial";

export type UpgradeLimitKey =
  | "max_email_aliases"
  | "max_custom_domains"
  | "max_email_templates"
  | "max_html_signatures"
  | "max_custom_filters"
  | "max_custom_categories"
  | "max_linked_accounts"
  | "max_external_accounts"
  | "max_send_only_accounts"
  | "max_labels"
  | "max_ghost_aliases_monthly"
  | "generic";

export interface UpgradeState {
  is_open: boolean;
  reason: UpgradeReason;
  limit_key: UpgradeLimitKey;
  feature_key: string | null;
  resource_label: string | null;
  server_message: string | null;
  preselect_plan_code: string | null;
  preselect_interval: UpgradeInterval | null;
  open_seq: number;
}

const initial_state: UpgradeState = {
  is_open: false,
  reason: "plan_limit",
  limit_key: "generic",
  feature_key: null,
  resource_label: null,
  server_message: null,
  preselect_plan_code: null,
  preselect_interval: null,
  open_seq: 0,
};

let current: UpgradeState = initial_state;
let open_seq = 0;
const listeners = new Set<() => void>();

function next_open_seq(): number {
  open_seq += 1;

  return open_seq;
}

function notify() {
  for (const l of listeners) l();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function get_upgrade_snapshot(): UpgradeState {
  return current;
}

const RESOURCE_TO_LIMIT_KEY: Record<string, UpgradeLimitKey> = {
  aliases: "max_email_aliases",
  alias: "max_email_aliases",
  "email aliases": "max_email_aliases",
  domains: "max_custom_domains",
  "custom domains": "max_custom_domains",
  templates: "max_email_templates",
  "email templates": "max_email_templates",
  signatures: "max_html_signatures",
  "html signatures": "max_html_signatures",
  filters: "max_custom_filters",
  "custom filters": "max_custom_filters",
  categories: "max_custom_categories",
  "custom categories": "max_custom_categories",
  accounts: "max_linked_accounts",
  "linked accounts": "max_linked_accounts",
  "signed-in accounts": "max_linked_accounts",
  "external accounts": "max_external_accounts",
  "external account": "max_external_accounts",
  "connected accounts": "max_external_accounts",
  "send-only accounts": "max_send_only_accounts",
  "send-only account": "max_send_only_accounts",
  labels: "max_labels",
  "ghost aliases": "max_ghost_aliases_monthly",
  "ghost alias": "max_ghost_aliases_monthly",
  folders: "max_labels",
};

function resolve_limit_key(resource: string | null): UpgradeLimitKey {
  if (!resource) return "generic";
  const key = resource.trim().toLowerCase();

  return RESOURCE_TO_LIMIT_KEY[key] ?? "generic";
}

const AUTH_ROUTES = [
  "/sign-in",
  "/register",
  "/signup",
  "/invite",
  "/forgot-password",
  "/guard/veto",
  "/cancel",
  "/reset-password",
  "/verify-recovery-email",
  "/link-device",
];

export function is_on_auth_route(pathname?: string): boolean {
  if (!pathname && typeof window === "undefined") return false;
  const path = pathname ? strip_account_prefix(pathname) : app_route_pathname();

  return AUTH_ROUTES.some(
    (route) => path === route || path.startsWith(`${route}/`),
  );
}

export function show_plan_limit_upgrade(opts: {
  resource?: string | null;
  message?: string | null;
  feature?: string | null;
  plan_code?: string | null;
  interval?: UpgradeInterval | null;
}) {
  if (is_on_auth_route()) return;
  current = {
    is_open: true,
    reason: "plan_limit",
    limit_key: resolve_limit_key(opts.resource ?? null),
    feature_key: opts.feature ?? null,
    resource_label: opts.resource ?? null,
    server_message: opts.message ?? null,
    preselect_plan_code: opts.plan_code ?? null,
    preselect_interval: opts.interval ?? null,
    open_seq: next_open_seq(),
  };
  notify();
}

export function show_storage_full_upgrade(opts?: { message?: string | null }) {
  if (is_on_auth_route()) return;
  current = {
    is_open: true,
    reason: "storage_full",
    limit_key: "generic",
    feature_key: null,
    resource_label: null,
    server_message: opts?.message ?? null,
    preselect_plan_code: null,
    preselect_interval: null,
    open_seq: next_open_seq(),
  };
  notify();
}

export function show_checkout_cancelled_upgrade(opts: {
  plan_code: string;
  interval: UpgradeInterval;
}): boolean {
  if (is_on_auth_route()) return false;
  current = {
    is_open: true,
    reason: "checkout_cancelled",
    limit_key: "generic",
    feature_key: null,
    resource_label: null,
    server_message: null,
    preselect_plan_code: opts.plan_code,
    preselect_interval: opts.interval,
    open_seq: next_open_seq(),
  };
  notify();

  return true;
}

export function show_offer_upgrade(opts: {
  plan_code?: string | null;
  interval?: UpgradeInterval | null;
}) {
  if (is_on_auth_route()) return;
  current = {
    is_open: true,
    reason: "offer",
    limit_key: "generic",
    feature_key: null,
    resource_label: null,
    server_message: null,
    preselect_plan_code: opts.plan_code ?? null,
    preselect_interval: opts.interval ?? "year",
    open_seq: next_open_seq(),
  };
  notify();
}

export function show_upgrade_plans(opts?: {
  plan_code?: string | null;
  interval?: UpgradeInterval | null;
}) {
  if (is_on_auth_route()) return;
  current = {
    is_open: true,
    reason: "manual",
    limit_key: "generic",
    feature_key: null,
    resource_label: null,
    server_message: null,
    preselect_plan_code: opts?.plan_code ?? null,
    preselect_interval: opts?.interval ?? null,
    open_seq: next_open_seq(),
  };
  notify();
}

export function close_upgrade_modal() {
  if (!current.is_open) return;
  current = { ...current, is_open: false };
  notify();
}

export function use_upgrade_state(): UpgradeState {
  return useSyncExternalStore(
    subscribe,
    get_upgrade_snapshot,
    get_upgrade_snapshot,
  );
}

export function use_upgrade_prompt_events(): void {
  useEffect(() => {
    function handle_plan_limit(e: Event) {
      const detail =
        (
          e as CustomEvent<{
            resource?: string | null;
            message?: string | null;
          }>
        ).detail || {};

      show_plan_limit_upgrade({
        resource: detail.resource ?? null,
        message: detail.message ?? null,
      });
    }

    function handle_storage_full(e: Event) {
      const detail =
        (e as CustomEvent<{ message?: string | null }>).detail || {};

      show_storage_full_upgrade({ message: detail.message ?? null });
    }

    let client_upgrade_shown = false;

    function handle_client_upgrade(e: Event) {
      const detail =
        (e as CustomEvent<{ message?: string | null }>).detail || {};

      if (client_upgrade_shown || !detail.message) return;
      client_upgrade_shown = true;
      show_toast(detail.message, "error");
    }

    window.addEventListener("aster:plan-limit-hit", handle_plan_limit);
    window.addEventListener("aster:storage-full", handle_storage_full);
    window.addEventListener(
      CLIENT_UPGRADE_REQUIRED_EVENT,
      handle_client_upgrade,
    );

    return () => {
      window.removeEventListener("aster:plan-limit-hit", handle_plan_limit);
      window.removeEventListener("aster:storage-full", handle_storage_full);
      window.removeEventListener(
        CLIENT_UPGRADE_REQUIRED_EVENT,
        handle_client_upgrade,
      );
    };
  }, []);
}

if (import.meta.env.DEV && typeof window !== "undefined") {
  (window as unknown as Record<string, unknown>).__trigger_upgrade = (
    resource?: string,
  ) => show_plan_limit_upgrade({ resource: resource ?? "aliases" });
  (window as unknown as Record<string, unknown>).__trigger_storage_full = () =>
    show_storage_full_upgrade({});
}
