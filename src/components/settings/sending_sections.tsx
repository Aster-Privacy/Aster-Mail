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
import { useEffect, useState } from "react";
import { IslandSection } from "@aster/ui";
import { ClockIcon, PaperAirplaneIcon } from "@heroicons/react/20/solid";

import {
  ToggleSetting,
  UNDO_DEFAULT_SECONDS,
  UNDO_MAX_SECONDS,
  UNDO_MIN_SECONDS,
  UNDO_PRESET_SECONDS,
  clamp_undo_seconds,
  undo_send_is_active,
} from "@/components/settings/behavior_section/shared";
import { show_toast } from "@/components/toast/simple_toast";
import { Input } from "@/components/ui/input";
import { use_auth } from "@/contexts/auth_context";
import { use_preferences } from "@/contexts/preferences_context";
import { commit_on_enter } from "@/lib/commit_on_enter";
import { use_i18n } from "@/lib/i18n/context";
import {
  load_saves_sent_copies,
  set_saves_sent_copies,
  use_saves_sent_copies,
} from "@/services/api/sent_copies";

export function UndoSendSection() {
  const { t } = use_i18n();
  const { preferences, update_preferences } = use_preferences();
  const [undo_input_value, set_undo_input_value] = useState<string | null>(
    null,
  );
  const undo_send_active = undo_send_is_active(
    preferences.undo_send_enabled,
    preferences.undo_send_seconds,
  );

  return (
    <IslandSection icon={<ClockIcon />} title={t("settings.undo_send")}>
      <ToggleSetting
        description={t("settings.undo_send_delay_description")}
        enabled={undo_send_active}
        on_toggle={() => {
          const undo_enabled = undo_send_active;

          if (undo_enabled) {
            update_preferences({ undo_send_enabled: false }, true);
          } else {
            const seconds = clamp_undo_seconds(
              preferences.undo_send_seconds ?? UNDO_DEFAULT_SECONDS,
            );

            update_preferences(
              {
                undo_send_enabled: true,
                undo_send_seconds: seconds,
                undo_send_period: `${seconds} seconds`,
              },
              true,
            );
          }
        }}
        title={t("settings.enable_undo_send")}
      />

      {undo_send_active && (
        <div className="settings_preset_row">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0 flex-[1_1_240px] [overflow-wrap:anywhere]">
              <p className="text-sm font-medium text-txt-primary">
                {t("settings.cancellation_period")}
              </p>
              <p className="text-sm mt-0.5 text-txt-muted">
                {t("settings.cancellation_period_description")
                  .replace("{{min}}", String(UNDO_MIN_SECONDS))
                  .replace("{{max}}", String(UNDO_MAX_SECONDS))}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Input
                aria-label={t("settings.cancellation_period")}
                className="w-20 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                max={UNDO_MAX_SECONDS}
                min={UNDO_MIN_SECONDS}
                size="md"
                type="number"
                value={
                  undo_input_value ??
                  clamp_undo_seconds(
                    preferences.undo_send_seconds ?? UNDO_DEFAULT_SECONDS,
                  )
                }
                onBlur={(e) => {
                  const parsed = parseInt(e.target.value, 10);
                  const clamped = clamp_undo_seconds(
                    Number.isFinite(parsed) ? parsed : UNDO_DEFAULT_SECONDS,
                  );

                  update_preferences(
                    {
                      undo_send_seconds: clamped,
                      undo_send_period: `${clamped} seconds`,
                    },
                    true,
                  );
                  set_undo_input_value(null);
                }}
                onChange={(e) => {
                  set_undo_input_value(e.target.value);
                }}
                onFocus={(e) => set_undo_input_value(e.target.value)}
                onKeyDown={commit_on_enter}
              />
              <span className="text-sm text-txt-secondary">
                {t("common.seconds")}
              </span>
            </div>
          </div>

          <div className="settings_delay_presets">
            {UNDO_PRESET_SECONDS.map((seconds) => {
              const current = clamp_undo_seconds(
                preferences.undo_send_seconds ?? UNDO_DEFAULT_SECONDS,
              );

              return (
                <button
                  key={seconds}
                  aria-pressed={current === seconds}
                  className="settings_preset"
                  type="button"
                  onClick={() => {
                    set_undo_input_value(null);
                    update_preferences(
                      {
                        undo_send_seconds: seconds,
                        undo_send_period: `${seconds} seconds`,
                      },
                      true,
                    );
                  }}
                >
                  {seconds}s
                </button>
              );
            })}
          </div>
        </div>
      )}
    </IslandSection>
  );
}

export function SentMailSection() {
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();
  const { current_account_id } = use_auth();
  const saves_sent_copies = use_saves_sent_copies();
  const [sent_copies_busy, set_sent_copies_busy] = useState(false);

  useEffect(() => {
    void load_saves_sent_copies();
  }, [current_account_id]);

  const handle_sent_copies_toggle = async () => {
    if (sent_copies_busy || saves_sent_copies === null) return;

    set_sent_copies_busy(true);

    try {
      await set_saves_sent_copies(!saves_sent_copies);
    } catch {
      show_toast(t("settings.save_sent_copies_failed"), "error");
    } finally {
      set_sent_copies_busy(false);
    }
  };

  return (
    <IslandSection icon={<PaperAirplaneIcon />} title={t("settings.sent_mail")}>
      <ToggleSetting
        description={t("settings.auto_save_recipients_to_contacts_description")}
        enabled={preferences.auto_save_recent_recipients}
        on_toggle={() => {
          update_preference(
            "auto_save_recent_recipients",
            !preferences.auto_save_recent_recipients,
            true,
          );
        }}
        title={t("settings.auto_save_recipients_to_contacts")}
      />

      {saves_sent_copies !== null && (
        <ToggleSetting
          description={t("settings.save_sent_copies_description")}
          enabled={saves_sent_copies}
          on_toggle={handle_sent_copies_toggle}
          title={t("settings.save_sent_copies")}
        />
      )}
    </IslandSection>
  );
}
