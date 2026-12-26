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
import type { TranslationKey } from "@/lib/i18n/types";
import type { FamilyInvitation, RetentionRule } from "@/services/api/family";

import { format_bytes } from "@/lib/utils";

type Translate = (
  key: TranslationKey,
  params?: Record<string, string | number>,
) => string;

const REPLACED_PLAN_KEYS = {
  card: "settings.family_invitation_ends_card",
  app_store: "settings.family_invitation_ends_app_store",
  google_play: "settings.family_invitation_ends_google_play",
  prepaid: "settings.family_invitation_ends_prepaid",
  lifetime: "settings.family_invitation_ends_lifetime",
} as const satisfies Record<string, TranslationKey>;

export function has_known_ending(invitation: FamilyInvitation): boolean {
  const plan = invitation.replaces_plan;

  return !plan || (!!plan.name && plan.billing in REPLACED_PLAN_KEYS);
}

function shown_question(invitation: FamilyInvitation): string {
  return JSON.stringify([
    invitation.owner_name,
    invitation.plan_name,
    invitation.ending_plans_key ?? null,
    invitation.replaces_plan?.name ?? null,
    invitation.replaces_plan?.billing ?? null,
    invitation.needs_confirmation,
    invitation.shares_main_address,
    invitation.open_link,
    invitation.require_two_factor,
    invitation.retention_rule?.version ?? null,
  ]);
}

export function asks_the_same(
  shown: FamilyInvitation,
  latest: FamilyInvitation,
): boolean {
  return (
    latest.state === "ready" && shown_question(shown) === shown_question(latest)
  );
}

export function invitation_message(
  t: Translate,
  invitation: FamilyInvitation,
): string {
  return t("settings.family_invitation_message", {
    name: invitation.owner_name ?? "",
    plan: invitation.plan_name ?? "",
  });
}

export function invitation_storage(
  t: Translate,
  bytes: number | null,
): string | null {
  if (bytes === null) return null;

  return bytes > 0
    ? t("settings.family_invitation_storage", { size: format_bytes(bytes) })
    : t("settings.family_invitation_storage_shared");
}

function retention_limit_text(t: Translate, days: number | null): string {
  if (days === null) return t("settings.family_rule_not_set");

  return days > 0
    ? t("settings.days", { count: days })
    : t("settings.retention_never");
}

export function retention_rule_lines(
  t: Translate,
  rule: RetentionRule,
): string[] {
  return [
    t("settings.family_rule_line", {
      name: t("settings.fam_org_ret_trash"),
      value: retention_limit_text(t, rule.trash_days),
    }),
    t("settings.family_rule_line", {
      name: t("settings.fam_org_ret_spam"),
      value: retention_limit_text(t, rule.spam_days),
    }),
  ];
}

export function invitation_consequences(
  t: Translate,
  invitation: FamilyInvitation,
): string[] {
  const lines: string[] = [];

  if (invitation.replaces_plan) {
    lines.push(
      t(REPLACED_PLAN_KEYS[invitation.replaces_plan.billing], {
        plan: invitation.replaces_plan.name,
      }),
    );
  }

  if (invitation.shares_main_address) {
    lines.push(
      t("settings.family_invitation_shares_address", {
        name: invitation.owner_name ?? "",
        email: invitation.account_address,
      }),
    );
  }

  if (invitation.open_link) {
    lines.push(
      t("settings.family_invitation_open_link", {
        email: invitation.account_address,
      }),
    );
  }

  if (invitation.require_two_factor) {
    lines.push(t("settings.family_invitation_two_factor"));
  }

  if (invitation.retention_rule) {
    lines.push(
      t("settings.family_rule_join"),
      ...retention_rule_lines(t, invitation.retention_rule),
    );
  }

  return lines;
}

export function invitation_obstacle(
  t: Translate,
  invitation: FamilyInvitation,
): string | null {
  const name = invitation.owner_name ?? "";

  switch (invitation.state) {
    case "other_family":
      return invitation.current_owner_name
        ? t("settings.family_invitation_other_family", {
            name: invitation.current_owner_name,
          })
        : t("settings.family_invitation_own_family");
    case "full":
      return t("settings.family_invitation_full", { name });
    case "unavailable":
      return t("settings.family_invitation_unavailable", { name });
    case "not_eligible":
      return t("settings.family_invitation_not_eligible");
    case "gone":
      return t("settings.family_invitation_gone");
    default:
      return null;
  }
}

export function invite_error_message(
  t: Translate,
  response: { error?: string; server_code?: string },
): string {
  if (response.server_code === "FAMILY_INVITE_SELF") {
    return t("settings.family_invite_self");
  }

  if (response.server_code === "FAMILY_INVITE_MEMBER") {
    return t("settings.family_invite_member_exists");
  }

  return response.error?.toLowerCase().includes("pending invite")
    ? t("settings.fam_org_invite_exists")
    : t("settings.fam_org_action_failed");
}
