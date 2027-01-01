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
import { SectionSpinner } from "@/components/ui/section_spinner";
import {
  FaWindows,
  FaApple,
  FaAndroid,
  FaLinux,
  FaUbuntu,
} from "react-icons/fa";
import type { LoginEventEntry } from "@/services/api/auth";
import type { IslandRowToggle } from "@aster/ui";
import type { TranslationKey } from "@/lib/i18n/types";

import { useId, useState } from "react";
import {
  ArrowPathIcon,
  ArrowPathRoundedSquareIcon,
  ArrowTopRightOnSquareIcon,
  BellAlertIcon,
  ClockIcon,
  ComputerDesktopIcon,
} from "@heroicons/react/24/solid";
import {
  Button,
  IslandRow,
  IslandSection,
  PillButton,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import {
  second_factor_method,
  type SecondFactorMethod,
} from "@/lib/security_criteria";
import {
  SESSION_TIMEOUT_OPTIONS,
  KEY_ROTATION_OPTIONS,
  KEY_HISTORY_OPTIONS,
} from "@/components/settings/hooks/use_security";
import { InfoPopover } from "@/components/ui/info_popover";
import { device_display_name } from "@/lib/device_display_name";
import { label_toggle_children } from "@/lib/labeled_control";
import { TotpInlineSetup } from "@/components/settings/security/totp_inline_setup";
import { ActionRecommendedBadge } from "@/components/settings/security/recommendation_box";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { format_relative_time_short } from "@/utils/date_utils";

interface SecuritySettingProps {
  title: React.ReactNode;
  description: string;
  action?: React.ReactNode;
  toggle?: IslandRowToggle;
  info?: { title: string; description: string };
}

function SecuritySetting({
  title,
  description,
  action,
  toggle,
  info,
}: SecuritySettingProps) {
  const label_id = useId();

  return (
    <IslandRow
      description={description}
      label={
        <span
          className="inline-flex flex-wrap items-center gap-1.5"
          id={label_id}
        >
          {title}
          {info && (
            <InfoPopover description={info.description} title={info.title} />
          )}
        </span>
      }
      layout={toggle ? "inline" : "stacked"}
      toggle={toggle}
      trailing={action ? label_toggle_children(action, label_id) : undefined}
    />
  );
}

const TWO_STEP_DESCRIPTION_KEYS: Record<SecondFactorMethod, TranslationKey> = {
  none: "settings.two_step_verification_description",
  authenticator: "settings.two_step_verification_enabled_description",
  security_key: "settings.two_step_verification_security_key_description",
  both: "settings.two_step_verification_both_description",
};

interface TwoStepVerificationGroupProps {
  totp_enabled: boolean;
  passkey_registered?: boolean;
  totp_status_failed?: boolean;
  on_totp_status_retry?: () => void;
  totp_backup_codes_remaining: number | undefined;
  on_two_factor_toggle: () => void;
  on_regenerate_backup_codes?: () => void;
  show_inline_setup: boolean;
  on_inline_setup_success: () => void;
}

export function TwoStepVerificationGroup({
  totp_enabled,
  passkey_registered,
  totp_status_failed = false,
  on_totp_status_retry,
  totp_backup_codes_remaining,
  on_two_factor_toggle,
  on_regenerate_backup_codes,
  show_inline_setup,
  on_inline_setup_success,
}: TwoStepVerificationGroupProps) {
  const { t } = use_i18n();
  const keys_loaded = passkey_registered !== undefined;
  const method = second_factor_method({
    totp_enabled,
    passkey_registered: passkey_registered ?? false,
  });
  const show_recommendation =
    method === "none" && keys_loaded && !totp_status_failed;

  return (
    <>
      <IslandRow
        description={
          totp_status_failed ? undefined : t(TWO_STEP_DESCRIPTION_KEYS[method])
        }
        label={
          <span className="inline-flex flex-wrap items-center gap-1.5">
            {t("settings.two_step_verification")}
            {show_recommendation && (
              <ActionRecommendedBadge
                tip={t("settings.two_step_verification_recommendation")}
              />
            )}
          </span>
        }
      />

      {totp_status_failed ? (
        <div className="px-4 pb-4">
          <LoadFailedNotice on_retry={() => on_totp_status_retry?.()} />
        </div>
      ) : totp_enabled ? (
        <IslandRow
          label={t("settings.authenticator_app")}
          toggle={{
            checked: totp_enabled,
            on_change: () => on_two_factor_toggle(),
            size: "lg",
            aria_label: t("settings.authenticator_app"),
          }}
        />
      ) : (
        <IslandRow
          label={t("settings.authenticator_app")}
          layout="stacked"
          trailing={
            <Button variant="outline" onClick={on_two_factor_toggle}>
              {show_inline_setup ? t("common.cancel") : t("settings.setup_2fa")}
            </Button>
          }
        />
      )}

      {show_inline_setup && !totp_status_failed && (
        <div className="px-5 py-4">
          <TotpInlineSetup
            on_success={on_inline_setup_success}
            on_cancel={on_two_factor_toggle}
          />
        </div>
      )}

      {totp_enabled && on_regenerate_backup_codes && (
        <SecuritySetting
          action={
            <Button variant="outline" onClick={on_regenerate_backup_codes}>
              {t("settings.regenerate_backup_codes")}
            </Button>
          }
          description={t("settings.regenerate_backup_codes_description", {
            count: totp_backup_codes_remaining ?? 0,
          })}
          title={t("settings.backup_codes")}
        />
      )}
    </>
  );
}

const SIGN_IN_PREVIEW_COUNT = 10;

interface LoginAlertsSessionsGroupProps {
  session_timeout_enabled: boolean;
  session_timeout_minutes: number;
  on_timeout_toggle: () => void;
  on_timeout_change: (minutes: number) => void;
  timeout_description: string;
  login_alerts_enabled: boolean;
  login_alerts_loaded: boolean;
  login_alerts_failed: boolean;
  on_login_alerts_toggle: () => void;
  on_reload_login_alerts: () => void;
  login_events: LoginEventEntry[];
  login_events_loading: boolean;
  login_events_failed: boolean;
  on_reload_login_events: () => void;
}

export function LoginAlertsSessionsGroup({
  session_timeout_enabled,
  session_timeout_minutes,
  on_timeout_toggle,
  on_timeout_change,
  timeout_description,
  login_alerts_enabled,
  login_alerts_loaded,
  login_alerts_failed,
  on_login_alerts_toggle,
  on_reload_login_alerts,
  login_events,
  login_events_loading,
  login_events_failed,
  on_reload_login_events,
}: LoginAlertsSessionsGroupProps) {
  const { t } = use_i18n();
  const [show_all_sign_ins, set_show_all_sign_ins] = useState(false);
  const visible_login_events = show_all_sign_ins
    ? login_events
    : login_events.slice(0, SIGN_IN_PREVIEW_COUNT);

  return (
    <>
      <IslandSection
        icon={<BellAlertIcon />}
        title={t("settings.login_alerts_sessions_title")}
      >
        <SecuritySetting
          description={timeout_description}
          title={t("settings.session_timeout")}
          toggle={{
            checked: session_timeout_enabled,
            on_change: () => on_timeout_toggle(),
            size: "lg",
          }}
        />
        {session_timeout_enabled && (
          <IslandRow
            label={t("settings.timeout_duration")}
            description={t("settings.timeout_logout_description")}
            trailing={
              <Select
                value={String(session_timeout_minutes)}
                onValueChange={(value) => on_timeout_change(Number(value))}
              >
                <SelectTrigger aria-label={t("settings.timeout_duration")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SESSION_TIMEOUT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={String(option.value)}>
                      {t(option.label_key)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            }
          />
        )}
        <SecuritySetting
          action={
            login_alerts_failed && !login_alerts_loaded ? (
              <button
                className="text-xs font-medium text-brand hover:underline"
                type="button"
                onClick={on_reload_login_alerts}
              >
                {t("common.retry")}
              </button>
            ) : undefined
          }
          description={
            login_alerts_failed && !login_alerts_loaded
              ? t("common.something_went_wrong_try_again")
              : t("settings.login_alerts_description")
          }
          title={
            <>
              {t("settings.login_alerts")}
              {login_alerts_loaded && !login_alerts_enabled && (
                <ActionRecommendedBadge
                  tip={t("settings.login_alerts_off_recommendation")}
                />
              )}
            </>
          }
          toggle={
            login_alerts_failed && !login_alerts_loaded
              ? undefined
              : {
                  checked: login_alerts_enabled,
                  on_change: () => on_login_alerts_toggle(),
                  disabled: !login_alerts_loaded,
                  size: "lg",
                }
          }
        />
      </IslandSection>

      <IslandSection
        bare={login_events_loading}
        footer={
          !login_events_loading &&
          login_events.length > SIGN_IN_PREVIEW_COUNT ? (
            <button
              className="text-xs font-medium text-brand hover:underline"
              type="button"
              onClick={() => set_show_all_sign_ins((prev) => !prev)}
            >
              {show_all_sign_ins
                ? t("common.show_less")
                : t("common.show_more")}
            </button>
          ) : undefined
        }
        icon={<ClockIcon />}
        title={t("settings.recent_sign_ins")}
      >
        {login_events_loading ? (
          <SectionSpinner />
        ) : login_events_failed && login_events.length === 0 ? (
          <div className="px-4 py-6 text-center">
            <p className="text-xs text-txt-muted">
              {t("common.something_went_wrong_try_again")}
            </p>
            <button
              className="mt-2 text-xs font-medium text-brand hover:underline"
              type="button"
              onClick={on_reload_login_events}
            >
              {t("common.retry")}
            </button>
          </div>
        ) : login_events.length === 0 ? (
          <div className="px-4 py-6 text-center">
            <ComputerDesktopIcon className="w-6 h-6 text-txt-muted mx-auto mb-2" />
            <p className="text-xs text-txt-muted">
              {t("settings.no_sign_in_history")}
            </p>
          </div>
        ) : (
          visible_login_events.map((event) => (
            <IslandRow
              key={event.id}
              description={event.location || undefined}
              icon={<DeviceLogo device={event.device_type} />}
              label={
                <span className="block truncate">
                  {device_display_name(event.device_type, t)} - {event.browser}
                </span>
              }
              trailing={
                <span className="aster_island_row_value shrink-0 max-w-none">
                  {format_relative_time_short(event.created_at, t)}
                </span>
              }
            />
          ))
        )}
      </IslandSection>
    </>
  );
}

interface ExternalLinkWarningsGroupProps {
  external_link_warning_dismissed: boolean;
  on_external_link_toggle: () => void;
  unsubscribe_confirm_dismissed: boolean;
  on_unsubscribe_confirm_toggle: () => void;
}

export function ExternalLinkWarningsGroup({
  external_link_warning_dismissed,
  on_external_link_toggle,
  unsubscribe_confirm_dismissed,
  on_unsubscribe_confirm_toggle,
}: ExternalLinkWarningsGroupProps) {
  const { t } = use_i18n();

  return (
    <IslandSection
      icon={<ArrowTopRightOnSquareIcon />}
      title={t("settings_search.links")}
    >
      <SecuritySetting
        description={
          external_link_warning_dismissed
            ? t("settings.external_link_warning_disabled")
            : t("settings.external_link_warning_enabled")
        }
        info={{
          title: t("settings.info_external_link_warnings_title"),
          description: t("settings.info_external_link_warnings_description"),
        }}
        title={t("settings.external_link_warnings")}
        toggle={{
          checked: !external_link_warning_dismissed,
          on_change: () => on_external_link_toggle(),
          size: "lg",
        }}
      />
      <SecuritySetting
        description={
          unsubscribe_confirm_dismissed
            ? t("settings.unsubscribe_confirm_disabled")
            : t("settings.unsubscribe_confirm_enabled")
        }
        title={t("settings.unsubscribe_confirm")}
        toggle={{
          checked: !unsubscribe_confirm_dismissed,
          on_change: on_unsubscribe_confirm_toggle,
          size: "lg",
        }}
      />
    </IslandSection>
  );
}

interface ForwardSecrecyGroupProps {
  forward_secrecy_enabled: boolean;
  forward_secrecy_working?: boolean;
  on_forward_secrecy_toggle: () => void;
  key_rotation_hours: number;
  on_key_rotation_change: (hours: number) => void;
  key_history_limit: number;
  on_key_history_change: (limit: number) => void;
  key_age_hours: number | null;
  key_fingerprint: string | null;
  on_rotate_keys_now: () => void;
}

export function ForwardSecrecyGroup({
  forward_secrecy_enabled,
  forward_secrecy_working = false,
  on_forward_secrecy_toggle,
  key_rotation_hours,
  on_key_rotation_change,
  key_history_limit,
  on_key_history_change,
  key_age_hours,
  key_fingerprint,
  on_rotate_keys_now,
}: ForwardSecrecyGroupProps) {
  const { t } = use_i18n();

  return (
    <IslandSection
      icon={<ArrowPathRoundedSquareIcon />}
      title={t("settings.forward_secrecy")}
    >
      <SecuritySetting
        description={
          forward_secrecy_enabled
            ? t("settings.forward_secrecy_enabled_description").replace(
                "{{frequency}}",
                t(
                  KEY_ROTATION_OPTIONS.find(
                    (o) => o.value === key_rotation_hours,
                  )?.label_key || "settings.weekly",
                ).toLowerCase(),
              )
            : t("settings.forward_secrecy_disabled_description")
        }
        info={{
          title: t("settings.info_forward_secrecy_title"),
          description: t("settings.info_forward_secrecy_description"),
        }}
        title={t("settings.forward_secrecy")}
        toggle={{
          checked: forward_secrecy_enabled,
          on_change: () => on_forward_secrecy_toggle(),
          disabled: forward_secrecy_working,
          size: "lg",
        }}
      />
      {forward_secrecy_enabled && (
        <>
          <IslandRow
            label={t("settings.age")}
            value={
              key_age_hours !== null
                ? key_age_hours < 24
                  ? t("settings.hours", { count: key_age_hours })
                  : t("settings.days", {
                      count: Math.floor(key_age_hours / 24),
                    })
                : "-"
            }
          />
          <IslandRow
            label={t("settings.fingerprint")}
            trailing={
              <span
                className="font-mono text-[13px] tracking-wide text-txt-primary tabular-nums select-all"
                dir="ltr"
              >
                {key_fingerprint
                  ? (key_fingerprint.match(/.{1,4}/g) ?? []).join(" ")
                  : "-"}
              </span>
            }
          />
          <IslandRow
            description={t("settings.info_key_rotation_interval_description")}
            label={t("settings.key_rotation_interval")}
            trailing={
              <Select
                value={String(key_rotation_hours)}
                onValueChange={(next) => on_key_rotation_change(Number(next))}
              >
                <SelectTrigger aria-label={t("settings.key_rotation_interval")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {KEY_ROTATION_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={String(option.value)}>
                      {t(option.label_key)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            }
          />
          <IslandRow
            description={t("settings.key_history_description")}
            label={t("settings.key_history_limit")}
            trailing={
              <Select
                value={String(key_history_limit)}
                onValueChange={(next) => on_key_history_change(Number(next))}
              >
                <SelectTrigger aria-label={t("settings.key_history_limit")}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {KEY_HISTORY_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={String(option.value)}>
                      {t(option.label_key)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            }
          />
          <IslandRow
            description={t("settings.rotate_keys_description")}
            label={t("settings.rotate_keys_now")}
            trailing={
              <PillButton
                size="sm"
                variant="tonal"
                onClick={on_rotate_keys_now}
              >
                <ArrowPathIcon className="h-4 w-4" />
                {t("settings.rotate_keys_button")}
              </PillButton>
            }
          />
        </>
      )}
    </IslandSection>
  );
}

function DeviceLogo({ device }: { device?: string | null }) {
  const label = device ?? "";
  const size = "h-5 w-5";

  if (/\bwindows\b/i.test(label))
    return <FaWindows aria-hidden className={size} color="#209cee" />;
  if (/\bandroid\b/i.test(label))
    return <FaAndroid aria-hidden className={size} color="#32b978" />;
  if (/\b(iphone|ipad|ios|ipados|mac|macos|macintosh|os x)\b/i.test(label))
    return <FaApple aria-hidden className={size} />;
  if (/\bubuntu\b/i.test(label))
    return <FaUbuntu aria-hidden className={size} color="#e95420" />;
  if (/\blinux\b/i.test(label)) return <FaLinux aria-hidden className={size} />;

  return <ComputerDesktopIcon aria-hidden className={size} />;
}
