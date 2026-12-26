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
import type { MemberConsentRequest } from "@/services/api/family_org";
import type { TFn } from "./helpers";

import { consent_payload_hash } from "./consent_payload_hash";
import { filter_action_labels, filter_field_labels } from "./filters";

type Values = Record<string, unknown>;
type ValueText = (value: unknown) => string;

const DELETING_LIMITS = ["trash_retention_days", "spam_retention_days"];

const NOT_ENFORCED = new Map<string, (value: unknown) => boolean>([
  ["sent_retention_days", sets_limit],
  ["all_mail_retention_days", sets_limit],
  ["allow_imap_smtp", (value) => value === false],
  ["block_external_forwarding", (value) => value === true],
]);

function sets_limit(value: unknown): value is number {
  return typeof value === "number" && value > 0;
}

function as_values(value: unknown): Values | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Values)
    : null;
}

function plain_text(value: unknown): string {
  return typeof value === "string" || typeof value === "number"
    ? String(value)
    : "";
}

function on_off(t: TFn): ValueText {
  return (value) =>
    value === true
      ? t("settings.fam_org_sec_confirm_on")
      : t("settings.fam_org_sec_confirm_off");
}

function retention_fields(t: TFn): [string, string, ValueText][] {
  const limit: ValueText = (value) =>
    typeof value === "number" && value > 0
      ? t("settings.days", { count: value })
      : t("settings.retention_never");

  return [
    ["trash_retention_days", t("settings.fam_org_ret_trash"), limit],
    ["spam_retention_days", t("settings.fam_org_ret_spam"), limit],
    ["sent_retention_days", t("settings.fam_org_ret_sent"), limit],
    ["all_mail_retention_days", t("settings.fam_org_ret_all_mail"), limit],
    ["enforce_on_members", t("settings.fam_org_ret_enforce"), on_off(t)],
  ];
}

function security_fields(t: TFn): [string, string, ValueText][] {
  return [
    ["require_2fa", t("settings.fam_org_sec_require_2fa"), on_off(t)],
    [
      "require_2fa_grace_days",
      t("settings.fam_org_sec_grace"),
      (value) =>
        t("settings.days", { count: typeof value === "number" ? value : 0 }),
    ],
    [
      "max_sessions_per_member",
      t("settings.fam_org_sec_max_sessions"),
      (value) =>
        typeof value === "number"
          ? String(value)
          : t("settings.fam_org_sec_no_limit"),
    ],
    [
      "session_timeout_hours",
      t("settings.fam_org_sec_auto_signout"),
      (value) =>
        typeof value === "number"
          ? t("settings.hours", { count: value })
          : t("settings.fam_org_sec_never"),
    ],
    ["allow_imap_smtp", t("settings.fam_consent_imap"), on_off(t)],
    [
      "block_external_forwarding",
      t("settings.fam_consent_forwarding"),
      on_off(t),
    ],
  ];
}

function setting_lines(
  t: TFn,
  fields: [string, string, ValueText][],
  before: Values | null,
  after: Values,
  is_open: boolean,
  shows_unchanged = false,
): string[] {
  const shown = fields.filter(([key]) => key in after);
  const is_changed = (key: string) =>
    !!before && (before[key] ?? null) !== (after[key] ?? null);
  const changed = shown.filter(([key]) => is_changed(key));

  const listed = shows_unchanged || changed.length === 0 ? shown : changed;
  const lines = listed.map(([key, name, text]) =>
    before && is_changed(key)
      ? t("settings.fam_consent_change", {
          name,
          old: text(before[key]),
          new: text(after[key]),
        })
      : t("settings.family_rule_line", { name, value: text(after[key]) }),
  );

  if (!is_open) return lines;

  const not_enforced = listed
    .filter(([key]) => NOT_ENFORCED.get(key)?.(after[key]))
    .map(([, name]) => t("settings.fam_consent_not_enforced", { name }));

  return [...lines, ...not_enforced];
}

function is_new_or_shorter(before: unknown, after: unknown): boolean {
  return sets_limit(after) && (!sets_limit(before) || after < before);
}

function retention_effect_lines(
  t: TFn,
  before: Values | null,
  after: Values,
): string[] {
  const deletes_mail = DELETING_LIMITS.some((key) => sets_limit(after[key]));

  if (!deletes_mail || after.enforce_on_members === false) return [];

  const starts_deleting =
    before === null ||
    before.enforce_on_members === false ||
    DELETING_LIMITS.some((key) => is_new_or_shorter(before[key], after[key]));

  return [
    starts_deleting
      ? t("settings.fam_consent_retention_warning")
      : t("settings.fam_consent_retention_binds"),
  ];
}

function filter_type_labels(t: TFn): Record<string, string> {
  return {
    ...filter_action_labels(t),
    allow: t("settings.fam_consent_filter_allow"),
  };
}

function filter_scope_labels(t: TFn): Record<string, string> {
  return {
    all: t("settings.fam_consent_filter_scope_all"),
    members: t("settings.fam_consent_filter_scope_members"),
  };
}

function filter_lines(t: TFn, filter: Values, is_open: boolean): string[] {
  const line = (name: string, value: string) =>
    t("settings.family_rule_line", { name, value });
  const field = plain_text(filter.field);
  const action = plain_text(filter.action);
  const operator = plain_text(filter.operator);
  const field_name = filter_field_labels(t)[field] ?? field;
  const type = plain_text(filter.filter_type);
  const scope = plain_text(filter.applies_to);
  const priority = plain_text(filter.priority);
  const description = plain_text(filter.description);
  const lines = [
    line(t("settings.fam_org_filters_name_label"), plain_text(filter.name)),
    ...(description ? [line(t("common.description"), description)] : []),
    line(
      operator && operator !== "contains"
        ? `${field_name} (${operator})`
        : field_name,
      plain_text(filter.value),
    ),
    line(
      t("settings.fam_org_filters_action_label"),
      filter_action_labels(t)[action] ?? action,
    ),
  ];

  if (type) {
    lines.push(
      line(
        t("settings.fam_consent_filter_type"),
        filter_type_labels(t)[type] ?? type,
      ),
    );
  }
  if (scope) {
    lines.push(
      line(
        t("settings.fam_consent_filter_scope"),
        filter_scope_labels(t)[scope] ?? scope,
      ),
    );
  }
  if (priority) lines.push(line(t("common.priority"), priority));
  if (typeof filter.is_enabled === "boolean") {
    lines.push(
      line(
        t("settings.status"),
        filter.is_enabled ? t("common.enabled") : t("common.disabled"),
      ),
    );
  }

  return is_open
    ? [...lines, t("settings.fam_consent_filter_not_enforced")]
    : lines;
}

export function consent_change_lines(
  t: TFn,
  request: MemberConsentRequest,
): string[] {
  const before = as_values(request.change?.old);
  const after = as_values(request.change?.new);
  const is_open = request.status !== "cancelled";

  if (!after) return [];

  switch (request.kind) {
    case "retention_policy": {
      const lines = setting_lines(
        t,
        retention_fields(t),
        before,
        after,
        is_open,
        true,
      );

      return is_open && lines.length > 0
        ? [...lines, ...retention_effect_lines(t, before, after)]
        : lines;
    }
    case "security_policy":
      return setting_lines(t, security_fields(t), before, after, is_open);
    case "filter_create":
    case "filter_enable":
      return plain_text(after.field) ? filter_lines(t, after, is_open) : [];
    default:
      return [];
  }
}

const FILTER_KEYS = [
  "filter_id",
  "name",
  "description",
  "filter_type",
  "field",
  "operator",
  "value",
  "action",
  "applies_to",
  "priority",
  "is_enabled",
];

function known_keys(t: TFn, kind: MemberConsentRequest["kind"]): string[] {
  switch (kind) {
    case "retention_policy":
      return retention_fields(t).map(([key]) => key);
    case "security_policy":
      return security_fields(t).map(([key]) => key);
    case "filter_create":
    case "filter_enable":
      return FILTER_KEYS;
    default:
      return [];
  }
}

const BOOLEAN_KEYS = [
  "enforce_on_members",
  "require_2fa",
  "allow_imap_smtp",
  "block_external_forwarding",
  "is_enabled",
];

function has_shown_type(
  kind: MemberConsentRequest["kind"],
  key: string,
  value: unknown,
): boolean {
  if (value === null) return true;
  if (BOOLEAN_KEYS.includes(key)) return typeof value === "boolean";
  if (kind === "retention_policy" || kind === "security_policy") {
    return typeof value === "number";
  }

  return typeof value === (key === "priority" ? "number" : "string");
}

function is_change_fully_shown(t: TFn, request: MemberConsentRequest): boolean {
  const change = as_values(request.change);

  if (!change || !as_values(change.new)) return false;
  if (Object.keys(change).some((key) => key !== "old" && key !== "new")) {
    return false;
  }

  const known = known_keys(t, request.kind);

  return [change.old, change.new].every((values) =>
    Object.entries(as_values(values) ?? {}).every(
      ([key, value]) =>
        known.includes(key) && has_shown_type(request.kind, key, value),
    ),
  );
}

export function review_consent_request(
  t: TFn,
  request: MemberConsentRequest,
): { change_lines: string[]; can_accept: boolean } {
  const { payload, change, payload_hash } = request;

  if (
    payload === undefined &&
    change === undefined &&
    payload_hash === undefined
  ) {
    return { change_lines: [], can_accept: true };
  }

  if (!payload_hash || consent_payload_hash(request) !== payload_hash) {
    return { change_lines: [], can_accept: false };
  }

  const change_lines = consent_change_lines(t, request);

  return {
    change_lines,
    can_accept: change_lines.length > 0 && is_change_fully_shown(t, request),
  };
}

export function pending_plan_changes(
  t: TFn,
  requests: MemberConsentRequest[],
): string[] {
  const accepted = new Set(
    requests
      .filter(
        (request) =>
          request.accepted === true && request.status !== "cancelled",
      )
      .map((request) => request.payload_hash),
  );
  const pending = requests.flatMap((request) => {
    const { responded, status, payload_hash } = request;

    if (responded || status === "cancelled" || !payload_hash) return [];
    if (accepted.has(payload_hash)) return [];

    return review_consent_request(t, request).can_accept ? [payload_hash] : [];
  });

  return [...new Set(pending)];
}

export function consent_kind_title(
  t: TFn,
  request: MemberConsentRequest,
): string {
  switch (request.kind) {
    case "retention_policy":
      return t("settings.fam_consent_retention_desc");
    case "security_policy":
      return t("settings.fam_consent_security_desc");
    case "filter_create":
      return t("settings.fam_consent_filter_create_desc");
    case "filter_enable":
      return t("settings.fam_consent_filter_enable_desc");
    default:
      return t("settings.fam_consent_unknown_title");
  }
}
