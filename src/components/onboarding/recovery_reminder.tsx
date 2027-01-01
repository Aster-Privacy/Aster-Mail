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
import { claim_unasked_window } from "@/lib/unasked_window";
import type { TranslationKey } from "@/lib/i18n/types";
import type { SettingsTarget } from "@/lib/settings_links";

import { useEffect, useState } from "react";
import { Button } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import {
  Modal,
  ModalDescription,
  ModalFooter,
  ModalHeader,
  ModalTitle,
} from "@/components/ui/modal";
import { use_preferences } from "@/contexts/preferences_context";
import {
  is_recovery_nudge_hidden,
  load_recovery_status,
  recovery_nudge,
} from "@/hooks/use_recovery_status";
import { SETTINGS_ANCHORS, open_settings_target } from "@/lib/settings_links";
import { RecoveryCodesModal } from "@/components/settings/security/recovery_codes_modal";
import {
  confirm_recovery_code_refresh_due,
  dismiss_recovery_code_refresh,
} from "@/services/crypto/recovery_code_refresh";
import {
  first_run_age_ms,
  is_recovery_snoozed,
  snooze_recovery,
} from "@/lib/first_run";

const ELIGIBLE_AFTER_MS = 24 * 60 * 60 * 1000;
const SNOOZE_MS = 3 * 24 * 60 * 60 * 1000;
const REPLACEMENT_SNOOZE_MS = 24 * 60 * 60 * 1000;
const REPLACEMENT_SNOOZE_KEY = "codes_refresh";
const PHRASE_SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;

type NudgeKind = "phrase" | "codes" | "codes_low" | "email";

interface NudgeCopy {
  title_key: TranslationKey;
  body_key: TranslationKey;
  action_key: TranslationKey;
  target: SettingsTarget;
  snooze_ms: number;
}

const CODES_TARGET: SettingsTarget = {
  section: "security",
  anchor: SETTINGS_ANCHORS.account_recovery,
};

const NUDGE_COPY: Record<NudgeKind, NudgeCopy> = {
  phrase: {
    title_key: "common.recovery_phrase_migrate_title",
    body_key: "common.recovery_phrase_migrate_body",
    action_key: "common.recovery_phrase_migrate_action",
    target: CODES_TARGET,
    snooze_ms: PHRASE_SNOOZE_MS,
  },
  codes: {
    title_key: "common.recovery_codes_reminder_title",
    body_key: "common.recovery_codes_reminder_body",
    action_key: "common.recovery_codes_reminder_action",
    target: CODES_TARGET,
    snooze_ms: SNOOZE_MS,
  },
  codes_low: {
    title_key: "common.recovery_codes_low_reminder_title",
    body_key: "common.recovery_codes_low_reminder_body",
    action_key: "common.recovery_codes_low_reminder_action",
    target: CODES_TARGET,
    snooze_ms: SNOOZE_MS,
  },
  email: {
    title_key: "common.recovery_reminder_title",
    body_key: "common.recovery_reminder_body",
    action_key: "common.recovery_reminder_action",
    target: { section: "account", anchor: SETTINGS_ANCHORS.recovery_email },
    snooze_ms: SNOOZE_MS,
  },
};

export function RecoveryReminder(): JSX.Element | null {
  const { t } = use_i18n();
  const { preferences, has_loaded_from_server, update_preference } =
    use_preferences();
  const [nudge, set_nudge] = useState<NudgeKind | null>(null);
  const [codes_remaining, set_codes_remaining] = useState(0);
  const [is_replacing, set_is_replacing] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const age = first_run_age_ms();
    const is_settled = age !== null && age >= ELIGIBLE_AFTER_MS;
    const check = async () => {
      const values = await load_recovery_status();

      if (cancelled || !values) return;

      if (values.has_codes) {
        const still_due = await confirm_recovery_code_refresh_due(
          values.has_codes,
        );

        if (cancelled) return;

        if (still_due) {
          if (is_recovery_snoozed(REPLACEMENT_SNOOZE_KEY)) return;
          claim_unasked_window("recovery");
          set_is_replacing(true);

          return;
        }
      }

      if (!is_settled) return;

      const kind = recovery_nudge(values);

      if (!kind || is_recovery_snoozed(kind)) return;
      if (!claim_unasked_window("recovery")) return;

      set_codes_remaining(values.codes_remaining);
      set_nudge(kind);
    };

    void check();

    return () => {
      cancelled = true;
    };
  }, []);

  const is_email_nudge = nudge === "email";
  const is_hidden =
    is_email_nudge &&
    (!has_loaded_from_server ||
      is_recovery_nudge_hidden(
        nudge,
        preferences.hide_recovery_email_reminder,
      ));
  const copy = nudge && !is_hidden ? NUDGE_COPY[nudge] : null;
  const is_open = nudge !== null && copy !== null;

  const dismiss = () => {
    if (nudge && copy) snooze_recovery(copy.snooze_ms, nudge);
    set_nudge(null);
  };

  const hide_permanently = () => {
    update_preference("hide_recovery_email_reminder", true, true);
    set_nudge(null);
  };

  const close_replacement = () => {
    dismiss_recovery_code_refresh();
    snooze_recovery(REPLACEMENT_SNOOZE_MS, REPLACEMENT_SNOOZE_KEY);
    set_is_replacing(false);
  };

  const handle_setup = () => {
    const target = copy ? copy.target : CODES_TARGET;

    dismiss();
    open_settings_target(target);
  };

  return (
    <>
      <RecoveryCodesModal
        has_codes
        is_required
        is_open={is_replacing}
        mode="regenerate"
        on_close={close_replacement}
        on_saved={dismiss_recovery_code_refresh}
      />
      {copy && (
        <Modal is_open={is_open} on_close={dismiss} size="md">
          <ModalHeader>
            <ModalTitle>{t(copy.title_key)}</ModalTitle>
            <ModalDescription>
              {t(copy.body_key, { count: codes_remaining })}
            </ModalDescription>
          </ModalHeader>
          <ModalFooter>
            {is_email_nudge && (
              <Button
                className="me-auto"
                variant="ghost"
                onClick={hide_permanently}
              >
                {t("common.recovery_reminder_dont_show_again")}
              </Button>
            )}
            <Button variant="outline" onClick={dismiss}>
              {t("common.recovery_reminder_later")}
            </Button>
            <Button variant="depth" onClick={handle_setup}>
              {t(copy.action_key)}
            </Button>
          </ModalFooter>
        </Modal>
      )}
    </>
  );
}
