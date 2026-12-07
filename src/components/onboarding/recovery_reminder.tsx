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
import type { SettingsTarget } from "@/lib/settings_links";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import { use_should_reduce_motion } from "@/provider";
import { use_preferences } from "@/contexts/preferences_context";
import {
  is_recovery_nudge_hidden,
  load_recovery_status,
  recovery_nudge,
} from "@/hooks/use_recovery_status";
import { SETTINGS_ANCHORS, open_settings_target } from "@/lib/settings_links";
import { RecoveryCodesModal } from "@/components/settings/security/recovery_codes_modal";
import { get_vault_from_memory } from "@/services/crypto/memory_key_store";
import {
  confirm_recovery_code_refresh_due,
  dismiss_recovery_code_refresh,
  is_recovery_code_refresh_due,
} from "@/services/crypto/recovery_code_refresh";
import {
  first_run_age_ms,
  is_recovery_snoozed,
  snooze_recovery,
} from "@/lib/first_run";

const ELIGIBLE_AFTER_MS = 24 * 60 * 60 * 1000;
const SNOOZE_MS = 3 * 24 * 60 * 60 * 1000;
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
  const reduce_motion = use_should_reduce_motion();
  const { preferences, has_loaded_from_server, update_preference } =
    use_preferences();
  const [nudge, set_nudge] = useState<NudgeKind | null>(null);
  const [codes_remaining, set_codes_remaining] = useState(0);
  const [is_replacing, set_is_replacing] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const age = first_run_age_ms();
    const is_settled = age !== null && age >= ELIGIBLE_AFTER_MS;
    const is_refresh_due = is_recovery_code_refresh_due(
      get_vault_from_memory()?.recovery_codes,
    );

    if (!is_settled && !is_refresh_due) return;

    const check = async () => {
      const values = await load_recovery_status();

      if (cancelled || !values) return;

      if (is_refresh_due && values.has_codes) {
        const still_due = await confirm_recovery_code_refresh_due();

        if (cancelled) return;

        if (still_due) {
          set_is_replacing(true);

          return;
        }
      }

      if (!is_settled) return;

      const kind = recovery_nudge(values);

      if (!kind || is_recovery_snoozed(kind)) return;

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
    set_is_replacing(false);
  };

  const handle_setup = () => {
    const target = copy ? copy.target : CODES_TARGET;

    dismiss();
    open_settings_target(target);
  };

  const duration = reduce_motion ? 0 : 0.25;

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
      <AnimatePresence>
        {is_open && copy && (
          <motion.div
            animate={{ opacity: 1 }}
            aria-modal="true"
            className="fixed inset-0 z-[65] flex items-center justify-center p-5"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            role="dialog"
            style={{ backgroundColor: "var(--modal-overlay)" }}
            transition={{ duration }}
          >
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-[400px] rounded-[var(--aster-radius-floating)] bg-[var(--aster-floating-bg,var(--modal-bg))] shadow-[var(--aster-floating-shadow)] p-6"
              exit={{ opacity: 0, y: reduce_motion ? 0 : 8 }}
              initial={{ opacity: 0, y: reduce_motion ? 0 : 12 }}
              transition={{ duration, ease: "easeOut" }}
            >
              <h2 className="text-base font-semibold text-txt-primary">
                {t(copy.title_key)}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-txt-secondary">
                {t(copy.body_key, { count: codes_remaining })}
              </p>

              <div className="mt-5 flex items-center justify-end gap-2">
                <Button variant="ghost" onClick={dismiss}>
                  {t("common.recovery_reminder_later")}
                </Button>
                <Button onClick={handle_setup}>{t(copy.action_key)}</Button>
              </div>

              {is_email_nudge && (
                <div className="mt-3 flex justify-end">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={hide_permanently}
                  >
                    {t("common.recovery_reminder_dont_show_again")}
                  </Button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
