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
import type { ComponentType, ReactNode } from "react";
import type {
  SecurityCriterion,
  SecurityCriterionId,
} from "@/lib/security_criteria";
import type { SettingsTarget } from "@/lib/settings_links";
import type { TranslationKey } from "@/lib/i18n/types";

import { useCallback, useMemo, useRef, useSyncExternalStore } from "react";
import {
  CheckCircleIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  AtSymbolIcon,
  BellAlertIcon,
  ClipboardDocumentCheckIcon,
  ComputerDesktopIcon,
  DevicePhoneMobileIcon,
  DocumentMinusIcon,
  EnvelopeIcon,
  EyeSlashIcon,
  FingerPrintIcon,
  KeyIcon,
  PhotoIcon,
  ShieldCheckIcon,
  ShieldExclamationIcon,
} from "@heroicons/react/24/solid";
import { ChevronRightIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { Button, Tooltip } from "@aster/ui";

import {
  SECURITY_LOCK_COLOR,
  security_status_from_percent,
} from "@/components/settings/security/security_lock_icon";
import {
  build_security_criteria,
  guard_criterion_met,
  security_percent,
} from "@/lib/security_criteria";
import { request_guard_setup } from "@/services/guard/guard_setup_request";
import { resolve_remote_content_preferences } from "@/lib/remote_content_policy";
import { AsterSecurityMark } from "@/components/icons/aster_security_mark";
import { GuardMarkIcon } from "@/components/guard/guard_visuals";
import {
  format_key_fingerprint,
  use_security_overview,
} from "@/hooks/use_security_overview";
import { use_recovery_status } from "@/hooks/use_recovery_status";
import {
  get_cached_aliases,
  subscribe_aliases,
} from "@/hooks/use_sidebar_aliases";
import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { use_preferences } from "@/contexts/preferences_context";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import {
  open_settings_target,
  SECURITY_CENTER_TARGETS,
} from "@/lib/settings_links";
import { QuickPanelSkeleton } from "@/components/layout/quick_panel_skeleton";
import { use_panel_inset } from "@/hooks/use_panel_inset";

interface QuickSecurityPanelProps {
  is_open: boolean;
  on_close: () => void;
}

type PanelIcon = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

const ALIAS_PREVIEW_LIMIT = 4;
const ROW_CLASS =
  "quick_settings_row flex w-full items-center gap-3 py-2 text-start";
const ROW_ICON_CLASS = "size-5 flex-shrink-0 text-txt-secondary";
const TRACK_COLOR = "color-mix(in srgb, var(--text-muted) 26%, transparent)";
const CRITERION_ICONS: Record<SecurityCriterionId, PanelIcon> = {
  two_factor: ShieldCheckIcon,
  passkey: KeyIcon,
  recovery_codes: ClipboardDocumentCheckIcon,
  recovery_email: EnvelopeIcon,
  login_alerts: BellAlertIcon,
  tracking_pixels: EyeSlashIcon,
  remote_images: PhotoIcon,
  strip_exif: DocumentMinusIcon,
  guard_enabled: GuardMarkIcon,
};

function UsageBar({ count, max }: { count: number; max: number }) {
  const ratio = Math.min(1, max > 0 ? count / max : 0);

  return (
    <div
      aria-hidden="true"
      className="h-1 w-full overflow-hidden rounded-full"
      style={{ backgroundColor: TRACK_COLOR }}
    >
      <div
        className="h-full rounded-full bg-[var(--accent-color)] transition-[width] duration-500 motion-reduce:transition-none"
        style={{ width: `${Math.round(ratio * 100)}%` }}
      />
    </div>
  );
}

const ONE_TAP_PREFERENCES: Partial<
  Record<SecurityCriterionId, "block_tracking_pixels" | "strip_exif_on_compose">
> = {
  tracking_pixels: "block_tracking_pixels",
  strip_exif: "strip_exif_on_compose",
};

interface PendingCopy {
  label: TranslationKey;
  reason?: TranslationKey;
  action: TranslationKey;
}

const PENDING_COPY: Record<SecurityCriterionId, PendingCopy> = {
  two_factor: {
    label: "settings.two_factor_auth",
    reason: "settings.two_factor_auth_description",
    action: "auth.turn_on",
  },
  passkey: {
    label: "settings_search.passkeys",
    reason: "settings.security_keys_description",
    action: "common.add",
  },
  recovery_codes: {
    label: "settings.recovery_codes_row",
    reason: "settings.recovery_codes_row_desc",
    action: "settings.recovery_codes_generate",
  },
  recovery_email: {
    label: "common.recovery_email_label",
    reason: "common.recovery_email_description",
    action: "common.add",
  },
  login_alerts: {
    label: "settings.login_alerts",
    reason: "settings.login_alerts_description",
    action: "auth.turn_on",
  },
  tracking_pixels: {
    label: "settings.block_spy_pixels",
    reason: "settings.block_spy_pixels_description",
    action: "auth.turn_on",
  },
  remote_images: {
    label: "settings.block_remote_images_label",
    reason: "settings.block_remote_images_description",
    action: "auth.turn_on",
  },
  strip_exif: {
    label: "settings.strip_exif_on_compose_label",
    reason: "settings.strip_exif_on_compose_description",
    action: "auth.turn_on",
  },
  guard_enabled: {
    label: "guard.criterion_guard",
    action: "auth.turn_on",
  },
};

function PanelSection({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <section className="settings_quick_group">
      <header className="mb-1 flex min-h-[24px] items-center px-1">
        <h3 className="flex-1 [overflow-wrap:anywhere] font-medium">{label}</h3>
      </header>
      {children}
    </section>
  );
}

function PanelRow({
  icon: Icon,
  label,
  reason,
  action,
  value,
  hidden_value,
  trailing,
  on_click,
}: {
  icon: PanelIcon;
  label: string;
  reason?: string;
  action?: string;
  value?: ReactNode;
  hidden_value?: string;
  trailing?: ReactNode;
  on_click: () => void;
}) {
  return (
    <button className={ROW_CLASS} type="button" onClick={on_click}>
      <Icon aria-hidden="true" className={ROW_ICON_CLASS} />
      <span className="min-w-0 flex-1 [overflow-wrap:anywhere] text-[14px] leading-snug text-txt-primary">
        {label}
        {reason && (
          <span className="mt-0.5 block text-[12.5px] leading-snug text-txt-secondary">
            {reason}
          </span>
        )}
      </span>
      {hidden_value && <span className="sr-only">{hidden_value}</span>}
      {value !== undefined && (
        <span className="flex-shrink-0 text-[13px] text-txt-secondary tabular-nums">
          {value}
        </span>
      )}
      {trailing}
      {action ? (
        <span className="flex-shrink-0 text-[13px] font-medium text-[var(--accent-text)]">
          {action}
        </span>
      ) : (
        <ChevronRightIcon
          aria-hidden="true"
          className="h-4 w-4 flex-shrink-0 text-[var(--icon-muted)] rtl:rotate-180"
        />
      )}
    </button>
  );
}

export function QuickSecurityPanel({
  is_open,
  on_close,
}: QuickSecurityPanelProps) {
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();
  const overview = use_security_overview(is_open);
  const recovery = use_recovery_status(is_open);
  const panel_ref = useRef<HTMLElement | null>(null);
  const cached_aliases = useSyncExternalStore(
    subscribe_aliases,
    get_cached_aliases,
  );

  const go_to_settings = useCallback(
    (target: SettingsTarget) => {
      open_settings_target(target);
      on_close();
    },
    [on_close],
  );
  const go_to_criterion = useCallback(
    (criterion: SecurityCriterion) => {
      go_to_settings(criterion.target);
      if (criterion.id === "guard_enabled" && !criterion.met) {
        request_guard_setup();
      }
    },
    [go_to_settings],
  );

  const turn_on = (criterion: SecurityCriterion) => {
    const preference = ONE_TAP_PREFERENCES[criterion.id];

    if (!preference) {
      go_to_criterion(criterion);

      return;
    }
    update_preference(preference, true, true);
    show_toast(
      t("settings.protection_turned_on", {
        name: t(PENDING_COPY[criterion.id].label),
      }),
      "success",
    );
  };

  use_escape_layer(is_open, on_close, "quick_security_panel", false);
  use_panel_inset(is_open, panel_ref);

  const remote_content = resolve_remote_content_preferences(preferences);
  const criteria = useMemo(
    () =>
      build_security_criteria({
        totp_enabled: overview.totp_enabled,
        passkey_registered: overview.passkey_registered,
        recovery_codes_saved: recovery.has_codes,
        recovery_email_verified: overview.recovery_email_verified,
        login_alerts_enabled: overview.login_alerts_enabled,
        block_tracking_pixels: remote_content.block_tracking_pixels,
        block_remote_images: remote_content.block_remote_images,
        strip_exif_on_compose: preferences.strip_exif_on_compose,
        guard_enabled: guard_criterion_met(overview.guard_state),
      }),
    [
      overview.totp_enabled,
      overview.passkey_registered,
      recovery.has_codes,
      overview.recovery_email_verified,
      overview.login_alerts_enabled,
      remote_content.block_tracking_pixels,
      remote_content.block_remote_images,
      preferences.strip_exif_on_compose,
      overview.guard_state,
    ],
  );

  const alias_preview = useMemo(
    () =>
      [...cached_aliases]
        .sort((a, b) => {
          if (a.is_enabled !== b.is_enabled) return a.is_enabled ? -1 : 1;

          return a.full_address.localeCompare(b.full_address);
        })
        .slice(0, ALIAS_PREVIEW_LIMIT),
    [cached_aliases],
  );
  const alias_overflow = cached_aliases.length - alias_preview.length;

  const percent = security_percent(criteria);
  const status = security_status_from_percent(percent);
  const status_color = SECURITY_LOCK_COLOR[status];
  const pending = criteria.filter((item) => !item.met);
  const done = criteria.filter((item) => item.met);
  const state_label = (value: boolean) =>
    value ? t("common.enabled") : t("common.disabled");
  const criterion_state = (item: SecurityCriterion) => {
    if (item.id === "recovery_email") {
      return item.met ? t("common.verified") : t("common.not_verified");
    }
    if (item.id === "guard_enabled" && overview.guard_state === "held_off") {
      return t("guard.criterion_guard_turning_off");
    }

    return state_label(item.met);
  };

  const alias_value =
    overview.alias_max > 0
      ? `${overview.alias_count}/${overview.alias_max}`
      : String(overview.alias_count);

  const open_security = useCallback(() => {
    go_to_settings(SECURITY_CENTER_TARGETS.overview);
  }, [go_to_settings]);

  return (
    <aside
      ref={panel_ref}
      aria-label={t("common.security_center")}
      className={`quick_security_panel absolute inset-y-0 start-0 end-1.5 flex-col overflow-hidden rounded-lg bg-surf-primary md:end-2.5 md:rounded-xl ${
        is_open ? "flex" : "hidden"
      } z-10`}
    >
      <div className="flex min-h-[56px] flex-shrink-0 items-center gap-3 px-4">
        <h2 className="flex-1 truncate text-[16px] font-medium text-txt-primary">
          {t("common.security_center")}
        </h2>
        <Tooltip position="left" tip={t("common.close")}>
          <Button
            aria-label={t("common.close")}
            className="aster_popup_close"
            size="icon"
            variant="ghost"
            onClick={on_close}
          >
            <XMarkIcon className="h-4 w-4" />
          </Button>
        </Tooltip>
      </div>
      {!overview.is_loaded ? (
        is_open ? (
          <QuickPanelSkeleton />
        ) : null
      ) : (
        <div className="aster_scrollbar_thin flex-1 overflow-y-auto overflow-x-hidden overscroll-contain">
          <div className="px-4 pb-3.5">
            <Button
              className="w-full !bg-[var(--settings-surface)] hover:!bg-[var(--settings-hover)]"
              size="lg"
              variant="outline"
              onClick={open_security}
            >
              {t("settings.account_security_review_cta")}
            </Button>
          </div>
          {overview.has_failed && (
            <div className="settings_quick_group">
              <div className="settings_quick_controls">
                <button
                  className={ROW_CLASS}
                  type="button"
                  onClick={overview.reload}
                >
                  <ExclamationTriangleIcon
                    aria-hidden="true"
                    className="size-5 flex-shrink-0 text-[var(--color-warning)]"
                  />
                  <span className="min-w-0 flex-1 text-[14px] leading-snug text-txt-primary">
                    {t("settings.failed_load_security_status")}
                  </span>
                  <ArrowPathIcon
                    aria-hidden="true"
                    className="h-4 w-4 flex-shrink-0 text-[var(--icon-muted)]"
                  />
                </button>
              </div>
            </div>
          )}
          <PanelSection label={t("settings.security_center_protection_score")}>
            <div className="settings_quick_controls">
              <div className="quick_security_score">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="min-w-0 text-[14px] text-txt-primary">
                    {t(`settings.account_protection_${status}`)}
                  </span>
                  <span className="text-[16px] font-semibold tabular-nums text-txt-primary">
                    {percent}%
                  </span>
                </div>
                <div
                  aria-label={t("settings.security_center_protection_score")}
                  aria-valuemax={100}
                  aria-valuemin={0}
                  aria-valuenow={percent}
                  className="my-2 flex gap-1"
                  role="progressbar"
                >
                  {criteria.map((item, index) => (
                    <span
                      key={item.id}
                      className="h-1.5 flex-1 rounded-full"
                      style={{
                        backgroundColor:
                          index < done.length ? status_color : TRACK_COLOR,
                      }}
                    />
                  ))}
                </div>
                <p className="text-[13px] text-txt-secondary">
                  {t("settings.security_center_met_of_total", {
                    met: done.length,
                    total: criteria.length,
                  })}
                </p>
              </div>
            </div>
          </PanelSection>
          {pending.length > 0 ? (
            <PanelSection label={t("settings.security_center_recommended")}>
              <ul className="settings_quick_controls">
                {pending.map((item) => (
                  <li key={item.id}>
                    <PanelRow
                      hidden_value={criterion_state(item)}
                      icon={CRITERION_ICONS[item.id]}
                      action={t(PENDING_COPY[item.id].action)}
                      label={t(PENDING_COPY[item.id].label)}
                      reason={
                        PENDING_COPY[item.id].reason &&
                        t(PENDING_COPY[item.id].reason as TranslationKey)
                      }
                      on_click={() => turn_on(item)}
                    />
                  </li>
                ))}
              </ul>
            </PanelSection>
          ) : (
            <div className="settings_quick_group">
              <div className="settings_quick_controls">
                <div className="flex min-h-[46px] items-center gap-3 px-3 py-2">
                  <CheckCircleIcon
                    aria-hidden="true"
                    className="size-5 flex-shrink-0 text-[var(--color-success)]"
                  />
                  <p className="text-[14px] leading-snug text-txt-primary">
                    {t("settings.security_center_all_clear")}
                  </p>
                </div>
              </div>
            </div>
          )}
          <PanelSection label={t("settings.security_center_account")}>
            <div className="settings_quick_controls">
              <PanelRow
                icon={ComputerDesktopIcon}
                label={t("settings_search.active_sessions")}
                value={overview.session_count}
                on_click={() =>
                  go_to_settings(SECURITY_CENTER_TARGETS.sessions)
                }
              />
              <PanelRow
                icon={DevicePhoneMobileIcon}
                label={t("settings.trusted_devices")}
                value={overview.trusted_device_count || undefined}
                on_click={() =>
                  go_to_settings(SECURITY_CENTER_TARGETS.trusted_devices)
                }
              />
              <div className="quick_security_stack">
                <PanelRow
                  icon={AtSymbolIcon}
                  label={t("common.aliases")}
                  value={alias_value}
                  on_click={() =>
                    go_to_settings(SECURITY_CENTER_TARGETS.aliases)
                  }
                />
                {(overview.alias_max > 0 || alias_preview.length > 0) && (
                  <div className="ps-11 pe-3 pb-3">
                    {overview.alias_max > 0 && (
                      <UsageBar
                        count={overview.alias_count}
                        max={overview.alias_max}
                      />
                    )}
                    {alias_preview.length > 0 && (
                      <ul className={overview.alias_max > 0 ? "mt-2" : ""}>
                        {alias_preview.map((alias) => (
                          <li
                            key={alias.id}
                            className={`truncate text-[12px] leading-[18px] ${
                              alias.is_enabled
                                ? "text-txt-secondary"
                                : "text-txt-muted"
                            }`}
                          >
                            {alias.full_address}
                          </li>
                        ))}
                      </ul>
                    )}
                    {alias_overflow > 0 && (
                      <p className="text-[12px] leading-[18px] text-txt-muted">
                        {t("common.n_more", { count: alias_overflow })}
                      </p>
                    )}
                  </div>
                )}
              </div>
              <PanelRow
                icon={ShieldExclamationIcon}
                label={t("settings.lockdown_title")}
                value={state_label(overview.lockdown_enabled)}
                on_click={() =>
                  go_to_settings(SECURITY_CENTER_TARGETS.lockdown)
                }
              />
              <PanelRow
                icon={AsterSecurityMark}
                label={t("settings.vanguard_title")}
                value={state_label(overview.vanguard_enabled)}
                on_click={() =>
                  go_to_settings(SECURITY_CENTER_TARGETS.vanguard)
                }
              />
            </div>
          </PanelSection>
          {overview.key_fingerprint && (
            <PanelSection
              label={t("settings.security_center_encryption_title")}
            >
              <div className="settings_quick_controls">
                <PanelRow
                  icon={FingerPrintIcon}
                  label={t("settings.security_center_identity_key")}
                  value={
                    <span className="font-mono text-[12px] tracking-wider">
                      {format_key_fingerprint(overview.key_fingerprint)}
                    </span>
                  }
                  on_click={() =>
                    go_to_settings(SECURITY_CENTER_TARGETS.encryption)
                  }
                />
              </div>
            </PanelSection>
          )}
          {done.length > 0 && (
            <PanelSection label={t("settings.security_center_protected")}>
              <ul className="settings_quick_controls">
                {done.map((item) => {
                  const is_ending =
                    item.id === "guard_enabled" &&
                    overview.guard_state === "held_off";

                  return (
                    <li key={item.id}>
                      <PanelRow
                        hidden_value={
                          is_ending ? undefined : criterion_state(item)
                        }
                        icon={CRITERION_ICONS[item.id]}
                        label={t(item.label_key)}
                        trailing={
                          is_ending ? undefined : (
                            <CheckCircleIcon
                              aria-hidden="true"
                              className="h-[18px] w-[18px] flex-shrink-0 text-[var(--color-success)]"
                            />
                          )
                        }
                        value={is_ending ? criterion_state(item) : undefined}
                        on_click={() => go_to_criterion(item)}
                      />
                    </li>
                  );
                })}
              </ul>
            </PanelSection>
          )}
        </div>
      )}
    </aside>
  );
}
