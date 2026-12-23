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
import type { ForwardingRuleDraft } from "@/components/settings/forwarding_rule_builder";
import type { TranslationKey } from "@/lib/i18n/types";
import type { ApiResponse } from "@/services/api/client";

import { useCallback } from "react";

import { removed_forwarding_destinations } from "@/components/settings/forwarding_destination_confirm";
import { use_i18n } from "@/lib/i18n/context";
import {
  scope_to_payload,
  scope_was_saved,
} from "@/lib/mail_rules/forwarding_filter";
import { classify_rule_save_error } from "@/lib/mail_rules/rule_save_error";
import {
  create_forwarding_rule,
  update_forwarding_rule,
  type ForwardingRuleResponse,
} from "@/services/api/auto_forward";
import { held_of } from "@/services/guard/held_outcome";

export type ForwardingSaveOutcome =
  | { kind: "held" }
  | { kind: "saved"; rule: ForwardingRuleResponse }
  | { kind: "failed"; message: string; rule?: ForwardingRuleResponse };

const MESSAGE_KEY_BY_CODE: Record<string, TranslationKey> = {
  FORWARDING_DESTINATIONS_CHANGED: "settings.forwarding_addresses_changed",
  FORWARDING_FILTER_NEWER: "settings.forwarding_conditions_newer",
  FORWARDING_CONDITIONS_UNREADABLE: "settings.forwarding_conditions_unreadable",
};

export function use_forwarding_rule_save() {
  const { t } = use_i18n();

  const failure_message = useCallback(
    (response: ApiResponse<ForwardingRuleResponse>): string => {
      const code = response.server_code ?? "";

      if (code === "FORWARDING_ENCRYPTION_KEY_MISSING") {
        return t("settings.forwarding_failed_encryption", {
          address: String(response.details?.address ?? ""),
        });
      }
      if (Object.prototype.hasOwnProperty.call(MESSAGE_KEY_BY_CODE, code)) {
        return t(MESSAGE_KEY_BY_CODE[code]);
      }
      const server_message = response.body?.error;
      const rejected = classify_rule_save_error(
        typeof server_message === "string" ? server_message : null,
        "",
      );

      if (rejected?.kind === "regex") {
        if (rejected.reason === "too_complex") {
          return t("mail_rules.regex_too_complex");
        }

        return rejected.detail
          ? t("mail_rules.regex_invalid_reason", { reason: rejected.detail })
          : t("mail_rules.regex_invalid");
      }

      return response.error || t("common.something_went_wrong_try_again");
    },
    [t],
  );

  return useCallback(
    async (
      editing: ForwardingRuleResponse | null,
      draft: ForwardingRuleDraft,
    ): Promise<ForwardingSaveOutcome> => {
      const { name, forward_to, keep_copy, scope } = draft;

      if (!editing && !scope) {
        return {
          kind: "failed",
          message: t("common.something_went_wrong_try_again"),
        };
      }

      const response = editing
        ? await update_forwarding_rule(editing.id, {
            name,
            forward_to,
            keep_copy,
            scope: scope && scope_to_payload(scope),
            removed_destinations: removed_forwarding_destinations(
              editing.forward_to,
              forward_to,
            ),
          })
        : await create_forwarding_rule({
            name,
            forward_to,
            keep_copy,
            scope: scope_to_payload(scope!),
          });

      if (held_of(response)) return { kind: "held" };
      if (!response.data) {
        return { kind: "failed", message: failure_message(response) };
      }
      if (scope && !scope_was_saved(response.data)) {
        return {
          kind: "failed",
          message: t("common.something_went_wrong_try_again"),
          rule: response.data,
        };
      }

      return { kind: "saved", rule: response.data };
    },
    [failure_message, t],
  );
}
