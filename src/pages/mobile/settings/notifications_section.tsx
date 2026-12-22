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
import { MoonIcon } from "@heroicons/react/24/solid";
import { OptionSelect } from "@/components/ui/option_select";
import { useEffect, useState } from "react";
import { InformationCircleIcon } from "@heroicons/react/24/solid";
import { Switch } from "@aster/ui";

import { SettingsGroup, SettingsHeader, SettingsRow } from "./shared";

import { use_preferences } from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";
import { sanitize_notification_content } from "@/services/api/preferences";
import { Input } from "@/components/ui/input";
import { UpgradeGate } from "@/components/common/upgrade_gate";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import {
  is_push_supported,
  subscribe_to_push,
  pause_mail_push,
} from "@/services/push_subscription";
import {
  get_product_updates_subscription,
  set_product_updates_subscription,
} from "@/services/api/product_updates";
import { show_toast } from "@/components/toast/simple_toast";
import { use_offer_preferences } from "@/hooks/use_offer_preferences";
import { use_source_notify } from "@/hooks/use_source_notify";
import { peek_product_updates_subscription } from "@/services/api/product_updates";
import { Spinner } from "@/components/ui/spinner";
import {
  is_plan_pending,
  notifications_section_ready,
  wants_product_updates_unsubscribe,
} from "@/components/settings/notifications_ready";

type PermissionState = "granted" | "denied" | "default" | "unsupported";

function get_permission_state(): PermissionState {
  if (!("Notification" in window)) {
    return "unsupported";
  }

  return Notification.permission;
}

export function NotificationsSection({
  on_back,
  on_close,
}: {
  on_back: () => void;
  on_close: () => void;
}) {
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();
  const {
    limits: plan_limits,
    is_loading: plan_is_loading,
    load_failed: plan_load_failed,
    is_feature_locked,
  } = use_plan_limits();
  const [permission_state, set_permission_state] =
    useState<PermissionState>(get_permission_state);
  const [product_updates, set_product_updates] = useState<boolean | null>(
    () => peek_product_updates_subscription()?.value ?? null,
  );
  const [product_updates_settled, set_product_updates_settled] = useState(
    () =>
      peek_product_updates_subscription() !== null &&
      !wants_product_updates_unsubscribe(window.location.search),
  );
  const [product_updates_busy, set_product_updates_busy] = useState(false);
  const [product_updates_info_open, set_product_updates_info_open] =
    useState(false);
  const offer_preferences = use_offer_preferences();
  const source_notify = use_source_notify();

  useEffect(() => {
    let cancelled = false;

    const sync_product_updates = async () => {
      const params = new URLSearchParams(window.location.search);
      const wants_unsubscribe = params.get("unsubscribe") === "product_updates";

      if (wants_unsubscribe) {
        try {
          await set_product_updates_subscription(false);
        } catch {
          if (cancelled) return;
          show_toast(t("settings.product_updates_save_failed"), "error");
          set_product_updates(await get_product_updates_subscription());

          return;
        }

        params.delete("unsubscribe");
        const query = params.toString();

        window.history.replaceState(
          window.history.state,
          "",
          query
            ? `${window.location.pathname}?${query}`
            : window.location.pathname,
        );

        if (cancelled) return;
        set_product_updates(false);
        show_toast(t("settings.product_updates_turned_off"), "success");

        return;
      }
      try {
        const subscribed = await get_product_updates_subscription();

        if (!cancelled) set_product_updates(subscribed);
      } catch {
        if (!cancelled) set_product_updates(null);
      }
    };

    sync_product_updates()
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) set_product_updates_settled(true);
      });

    return () => {
      cancelled = true;
    };
  }, [t]);

  const handle_product_updates_toggle = async (next: boolean) => {
    if (product_updates_busy || product_updates === null) return;
    const previous = product_updates;

    set_product_updates(next);
    set_product_updates_busy(true);
    try {
      await set_product_updates_subscription(next);
    } catch {
      set_product_updates(previous);
      show_toast(t("settings.product_updates_save_failed"), "error");
    } finally {
      set_product_updates_busy(false);
    }
  };

  const quiet_start = preferences.quiet_hours_start || "22:00";
  const quiet_end = preferences.quiet_hours_end || "07:00";

  const desktop_enabled =
    preferences.desktop_notifications && permission_state === "granted";

  const subscribe_to_push_with_warning = async (): Promise<void> => {
    const subscribed = await subscribe_to_push();

    if (!subscribed && is_push_supported()) {
      show_toast(t("settings.push_subscribe_failed"), "warning");
    }
  };

  const handle_desktop_toggle = async () => {
    const new_value = !desktop_enabled;

    if (new_value) {
      if (!("Notification" in window)) {
        set_permission_state("unsupported");

        return;
      }
      const current = Notification.permission;

      if (current === "denied") {
        set_permission_state("denied");

        return;
      }
      if (current === "default") {
        const result = await Notification.requestPermission();

        set_permission_state(
          result === "granted"
            ? "granted"
            : result === "denied"
              ? "denied"
              : "default",
        );
        if (result !== "granted") return;
      }
      update_preference("desktop_notifications", true, true);
      set_permission_state("granted");
      await subscribe_to_push_with_warning();

      return;
    }
    update_preference("desktop_notifications", false, true);
    void pause_mail_push();
  };

  const handle_push_toggle = (v: boolean) => {
    update_preference("push_notifications", v, true);
    if (v) {
      void subscribe_to_push_with_warning();
    } else {
      void pause_mail_push();
    }
  };

  const is_ready = notifications_section_ready({
    product_updates_settled,
    offers_loaded: offer_preferences.loaded,
    source_notify_loaded: source_notify.loaded,
    permission_settled: true,
    plan_pending: is_plan_pending(
      plan_limits,
      plan_is_loading,
      plan_load_failed,
    ),
  });

  const desktop_blocked =
    permission_state === "denied"
      ? t("settings.blocked_by_browser")
      : permission_state === "unsupported"
        ? t("settings.notifications_not_supported")
        : null;

  return (
    <div className="flex h-full flex-col">
      <SettingsHeader
        on_back={on_back}
        on_close={on_close}
        title={t("settings.notifications")}
      />
      {!is_ready ? (
        <div className="flex flex-1 items-center justify-center py-12">
          <Spinner size="md" />
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto pb-8">
          <SettingsGroup title={t("settings.channels")}>
            <SettingsRow
              label={t("settings.desktop_notifications")}
              trailing={
                <Switch
                  checked={desktop_enabled}
                  onCheckedChange={handle_desktop_toggle}
                />
              }
            />
            {desktop_blocked && (
              <div className="px-4 pb-2">
                <p className="text-[12px] text-[var(--text-muted)]">
                  {desktop_blocked}
                </p>
              </div>
            )}
            <SettingsRow
              label={t("settings.sound_new_notifications")}
              trailing={
                <Switch
                  checked={preferences.sound}
                  onCheckedChange={(v) => update_preference("sound", v, true)}
                />
              }
            />
            <SettingsRow
              label={t("settings.notification_content")}
              trailing={
                <OptionSelect
                  aria-label={t("settings.notification_content")}
                  className="!h-9 !w-auto"
                  data-testid="mobile_notification_content"
                  options={[
                    {
                      value: "full",
                      label: t("settings.notification_content_full"),
                    },
                    {
                      value: "sender_only",
                      label: t("settings.notification_content_sender"),
                    },
                    {
                      value: "hidden",
                      label: t("settings.notification_content_hidden"),
                    },
                  ]}
                  value={sanitize_notification_content(
                    preferences.notification_content,
                  )}
                  on_value_change={(next) =>
                    update_preference(
                      "notification_content",
                      sanitize_notification_content(next),
                      true,
                    )
                  }
                />
              }
            />
            <SettingsRow
              label={t("common.push_notifications")}
              trailing={
                <Switch
                  checked={preferences.push_notifications}
                  onCheckedChange={handle_push_toggle}
                />
              }
            />
          </SettingsGroup>

          <SettingsGroup title={t("settings.events")}>
            <SettingsRow
              label={t("settings.new_emails")}
              trailing={
                <Switch
                  checked={preferences.notify_new_email}
                  onCheckedChange={(v) =>
                    update_preference("notify_new_email", v, true)
                  }
                />
              }
            />
            <SettingsRow
              label={t("settings.replies")}
              trailing={
                <Switch
                  checked={preferences.notify_replies}
                  onCheckedChange={(v) =>
                    update_preference("notify_replies", v, true)
                  }
                />
              }
            />
            {product_updates !== null && (
              <>
                <SettingsRow
                  label={t("settings.product_updates")}
                  trailing={
                    <Switch
                      checked={product_updates}
                      disabled={product_updates_busy}
                      onCheckedChange={handle_product_updates_toggle}
                    />
                  }
                />
                <div className="px-4 pb-2">
                  <div className="flex items-start gap-1.5">
                    <p className="text-[12px] text-[var(--text-muted)]">
                      {t("settings.product_updates_description")}
                    </p>
                    <button
                      aria-expanded={product_updates_info_open}
                      aria-label={t("settings.product_updates_info")}
                      className="flex-shrink-0 text-[var(--text-muted)]"
                      type="button"
                      onClick={() =>
                        set_product_updates_info_open(
                          !product_updates_info_open,
                        )
                      }
                    >
                      <InformationCircleIcon className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  {product_updates_info_open && (
                    <p className="mt-1 text-[12px] text-[var(--text-muted)]">
                      {t("settings.product_updates_info")}
                    </p>
                  )}
                </div>
              </>
            )}
            {offer_preferences.enabled !== null && (
              <SettingsRow
                description={t("settings.special_offers_description")}
                label={t("settings.special_offers")}
                trailing={
                  <Switch
                    checked={offer_preferences.enabled}
                    disabled={offer_preferences.busy}
                    onCheckedChange={(next) =>
                      void offer_preferences.toggle(next)
                    }
                  />
                }
              />
            )}
          </SettingsGroup>

          {source_notify.rows.length > 0 && (
            <SettingsGroup title={t("settings.ext_v2_notify_sources_title")}>
              {source_notify.rows.map((row) => (
                <SettingsRow
                  key={row.value}
                  description={
                    source_notify.choice_for(row.value) === "none"
                      ? t("settings.ext_v2_notify_source_none")
                      : t("settings.ext_v2_notify_source_all")
                  }
                  label={row.label}
                  trailing={
                    <Switch
                      aria-label={row.label}
                      checked={source_notify.choice_for(row.value) === "all"}
                      disabled={source_notify.is_saving}
                      onCheckedChange={(next) =>
                        void source_notify.set_choice(
                          row.value,
                          next ? "all" : "none",
                        )
                      }
                    />
                  }
                />
              ))}
            </SettingsGroup>
          )}

          <UpgradeGate
            description={t("settings.quiet_hours_locked")}
            feature_name={t("settings.quiet_hours")}
            icon={MoonIcon}
            is_locked={is_feature_locked("has_quiet_hours")}
            min_plan="Star"
          >
            <SettingsGroup title={t("settings.quiet_hours")}>
              <SettingsRow
                label={t("settings.quiet_hours")}
                trailing={
                  <Switch
                    checked={preferences.quiet_hours_enabled}
                    onCheckedChange={(v) =>
                      update_preference("quiet_hours_enabled", v, true)
                    }
                  />
                }
              />
              {preferences.quiet_hours_enabled && (
                <>
                  <div className="flex items-center gap-3 px-4 py-3">
                    <span className="text-[15px] text-[var(--text-primary)]">
                      {t("settings.from")}
                    </span>
                    <Input
                      className="ms-auto"
                      type="time"
                      value={quiet_start}
                      onChange={(e) =>
                        update_preference(
                          "quiet_hours_start",
                          e.target.value,
                          true,
                        )
                      }
                    />
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3">
                    <span className="text-[15px] text-[var(--text-primary)]">
                      {t("settings.to")}
                    </span>
                    <Input
                      className="ms-auto"
                      type="time"
                      value={quiet_end}
                      onChange={(e) =>
                        update_preference(
                          "quiet_hours_end",
                          e.target.value,
                          true,
                        )
                      }
                    />
                  </div>
                </>
              )}
            </SettingsGroup>
          </UpgradeGate>
        </div>
      )}
    </div>
  );
}
