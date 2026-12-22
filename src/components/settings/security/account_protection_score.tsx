// SPDX-FileCopyrightText: 2026 Aster Communications Inc.
// SPDX-License-Identifier: AGPL-3.0-or-later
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
import { useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { Island, IslandRow } from "@aster/ui";

import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalBody,
} from "@/components/ui/modal";
import { HeadingRingButton } from "@/components/settings/heading_ring_button";
import { GuardMarkIcon } from "@/components/guard/guard_visuals";
import {
  SECURITY_LOCK_COLOR,
  security_status_from_percent,
  SecurityLockIcon,
} from "@/components/settings/security/security_lock_icon";
import {
  build_security_criteria,
  security_percent,
} from "@/lib/security_criteria";
import { use_i18n } from "@/lib/i18n/context";
import { use_preferences } from "@/contexts/preferences_context";

interface AccountProtectionScoreProps {
  totp_enabled: boolean;
  passkey_registered: boolean;
  recovery_codes_saved: boolean;
  recovery_email_verified: boolean;
  login_alerts_enabled: boolean;
  block_tracking_pixels: boolean;
  block_remote_images: boolean;
  strip_exif_on_compose: boolean;
  guard_enabled?: boolean | null;
  security_loaded?: boolean;
  on_criterion_click?: Array<(() => void) | undefined>;
}

export function AccountProtectionScore({
  totp_enabled,
  passkey_registered,
  recovery_codes_saved,
  recovery_email_verified,
  login_alerts_enabled,
  block_tracking_pixels,
  block_remote_images,
  strip_exif_on_compose,
  guard_enabled = null,
  security_loaded = true,
  on_criterion_click,
}: AccountProtectionScoreProps) {
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();
  const [popover_open, set_popover_open] = useState(false);
  const [confirm_dismiss, set_confirm_dismiss] = useState(false);

  const criteria = build_security_criteria({
    totp_enabled,
    passkey_registered,
    recovery_codes_saved,
    recovery_email_verified,
    login_alerts_enabled,
    block_tracking_pixels,
    block_remote_images,
    strip_exif_on_compose,
    guard_enabled,
  });

  const bar_pct = security_percent(criteria);
  const met = criteria.filter((criterion) => criterion.met).length;
  const summary = t("settings.security_center_met_of_total", {
    met,
    total: criteria.length,
  });

  const [heading, set_heading] = useState<HTMLElement | null>(null);
  useLayoutEffect(() => {
    set_heading(document.getElementById("settings-security-score"));
  }, []);
  if (!security_loaded || preferences.account_security_banner_dismissed)
    return null;

  const status = security_status_from_percent(bar_pct);
  const indicator = (
    <HeadingRingButton
      color={SECURITY_LOCK_COLOR[status]}
      icon={<SecurityLockIcon className="size-3.5" status={status} />}
      label={t("settings.account_security_percent_title", { percent: bar_pct })}
      percent={bar_pct}
      tip={`${t("settings.account_security_percent_title", { percent: bar_pct })} | ${summary}`}
      on_click={() => set_popover_open(true)}
    >
      {bar_pct}%
    </HeadingRingButton>
  );
  return (
    <>
      {heading ? createPortal(indicator, heading) : indicator}
      <Modal
        is_open={popover_open}
        on_close={() => set_popover_open(false)}
        size="md"
      >
        <ModalHeader>
          <ModalTitle>{t("settings.protection_breakdown_title")}</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <Island
            className="protection_score_summary mb-4 text-sm text-txt-secondary"
            padding="md"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-medium text-txt-primary">
                {t("settings.security_center_protection_score")}
              </span>
              <span
                className="text-lg font-semibold tabular-nums"
                style={{
                  color:
                    SECURITY_LOCK_COLOR[security_status_from_percent(bar_pct)],
                }}
              >
                {bar_pct}%
              </span>
            </div>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--text-primary) 14%, transparent)",
              }}
            >
              <div
                className="protection_score_stripe h-full rounded-full"
                style={{
                  width: `${bar_pct}%`,
                  backgroundColor:
                    SECURITY_LOCK_COLOR[security_status_from_percent(bar_pct)],
                }}
              />
            </div>
            <div className="mt-2 text-xs">{summary}</div>
          </Island>
          <Island className="protection_score_rows" padding="none">
            {criteria.map((criterion, i) => {
              const click_handler = on_criterion_click?.[i];
              const is_clickable = !!click_handler;

              return (
                <IslandRow
                  key={criterion.id}
                  label={t(criterion.label_key)}
                  icon={
                    criterion.id === "guard_enabled" ? (
                      <span
                        style={{
                          color:
                            SECURITY_LOCK_COLOR[
                              criterion.met ? "strong" : "weak"
                            ],
                        }}
                      >
                        <GuardMarkIcon className="size-4" />
                      </span>
                    ) : (
                      <SecurityLockIcon
                        className="size-4"
                        status={criterion.met ? "strong" : "weak"}
                      />
                    )
                  }
                  value={
                    criterion.met
                      ? undefined
                      : `+${Math.round(100 / criteria.length)}%`
                  }
                  chevron={is_clickable}
                  on_press={
                    click_handler
                      ? () => {
                          set_popover_open(false);
                          click_handler();
                        }
                      : undefined
                  }
                />
              );
            })}
          </Island>
          <div className="mt-4 text-end">
            <button
              className="text-xs text-txt-muted hover:text-txt-primary hover:underline"
              type="button"
              onClick={() => {
                set_popover_open(false);
                set_confirm_dismiss(true);
              }}
            >
              {t("settings.account_security_dont_show_again")}
            </button>
          </div>
        </ModalBody>
      </Modal>
      <ConfirmationModal
        is_open={confirm_dismiss}
        title={t("settings.account_security_hide_title")}
        message={t("settings.account_security_hide_message")}
        confirm_text={t("common.dismiss")}
        on_cancel={() => set_confirm_dismiss(false)}
        on_confirm={() => {
          set_confirm_dismiss(false);
          update_preference("account_security_banner_dismissed", true, true);
        }}
      />
    </>
  );
}
