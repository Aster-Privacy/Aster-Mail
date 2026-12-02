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
import type { ApiResponse } from "@/services/api/client";

import { useCallback, useEffect, useState } from "react";
import {
  ComputerDesktopIcon,
  EnvelopeIcon,
  ShieldCheckIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import {
  Button,
  Island,
  IslandEmpty,
  IslandRow,
  IslandSection,
  IslandSections,
  UpgradeBtn,
} from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import { ButtonSpinner, Spinner } from "@/components/ui/spinner";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import {
  revoke_device,
  type Device,
  type ListDevicesResponse,
} from "@/services/api/devices";
import { SessionSection } from "@/components/settings/security/session_section";
import {
  list_sessions,
  revoke_all_sessions,
  revoke_session,
  type Session,
} from "@/services/api/sessions";
import { dismiss_toast, show_toast } from "@/components/toast/simple_toast";
import { guard_error_text_or_null } from "@/components/guard/guard_error_text";
import { use_settings_panel_data } from "@/components/settings/hooks/use_settings_prefetch";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { ignore_error } from "@/lib/ignore_error";
import { held_of } from "@/services/guard/held_outcome";
import {
  clear_plan_cache,
  get_current_plan_code,
} from "@/services/plan_limits";
import {
  app_locale,
  app_relative_dates,
  get_display_time_zone,
} from "@/utils/date_format";
import { has_tauri_runtime } from "@/lib/tauri_runtime";
import { get_provider_icon } from "@/components/settings/import_section/provider_icon";

const BRIDGE_CLIENTS: { name: string; logo_src: string | null }[] = [
  { name: "Thunderbird", logo_src: "/providers/thunderbird_logo.svg" },
  { name: "Apple Mail", logo_src: "/providers/apple_mail_logo.png" },
  { name: "Outlook", logo_src: "/providers/outlook_logo.svg" },
  { name: "Generic IMAP", logo_src: null },
];

const BRIDGE_LAUNCH_TIMEOUT_MS = 2500;
const BRIDGE_HINT_TOAST_MS = 10000;

function open_bridge_settings() {
  window.dispatchEvent(
    new CustomEvent("navigate-settings", { detail: "bridge" }),
  );
}

function watch_bridge_launch(
  on_opened: () => void,
  on_not_opened: () => void,
): void {
  let settled = false;
  const finish = () => {
    settled = true;
    window.clearTimeout(timer);
    window.removeEventListener("blur", stop);
    window.removeEventListener("pagehide", stop);
    document.removeEventListener("visibilitychange", on_visibility);
  };
  const stop = () => {
    if (settled) return;
    finish();
    on_opened();
  };
  const on_visibility = () => {
    if (document.visibilityState === "hidden") stop();
  };
  const timer = window.setTimeout(() => {
    if (settled) return;
    finish();
    on_not_opened();
  }, BRIDGE_LAUNCH_TIMEOUT_MS);

  window.addEventListener("blur", stop);
  window.addEventListener("pagehide", stop);
  document.addEventListener("visibilitychange", on_visibility);
}

function open_billing_settings() {
  window.dispatchEvent(
    new CustomEvent("navigate-settings", { detail: "billing" }),
  );
}

type Translate = ReturnType<typeof use_i18n>["t"];

function format_paired_date(value: string | null): string {
  if (!value) return "";
  try {
    return new Date(value).toLocaleDateString(app_locale(), {
      timeZone: get_display_time_zone(),
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return value;
  }
}

function format_last_seen(t: Translate, value: string | null): string {
  if (!value) return t("settings.trusted_devices_never");
  if (!app_relative_dates()) return format_paired_date(value);
  const diff_ms = Date.now() - new Date(value).getTime();

  if (Number.isNaN(diff_ms)) return value;
  const mins = Math.floor(diff_ms / 60000);

  if (mins < 5) return t("settings.bridge_active_now");
  if (mins < 60) return t("settings.minutes_ago", { count: mins });
  const hours = Math.floor(diff_ms / 3600000);

  if (hours < 24) return t("settings.hours_ago", { count: hours });
  const days = Math.floor(diff_ms / 86400000);

  if (days < 7) return t("settings.days_ago", { count: days });

  return format_paired_date(value);
}

export function TrustedDevicesPanel() {
  const { t } = use_i18n();
  const { limits, plan_code } = use_plan_limits();
  const is_free_plan = plan_code === "free";
  const {
    data: cached,
    error: load_error,
    is_loading,
    revalidate,
  } = use_settings_panel_data<ApiResponse<ListDevicesResponse>>(
    "trusted_devices",
  );
  const devices_unavailable = !!load_error || !!cached?.error;

  const devices: Device[] = (cached?.data?.devices ?? []).filter(
    (d) => d.device_type !== "bridge",
  );

  const [sessions, set_sessions] = useState<Session[]>([]);
  const [sessions_loading, set_sessions_loading] = useState(true);
  const [sessions_error, set_sessions_error] = useState<string | null>(null);
  const [sign_out_others_loading, set_sign_out_others_loading] =
    useState(false);

  const load_sessions = useCallback(async () => {
    const response = await list_sessions();

    if (response.data) {
      set_sessions(response.data.sessions);
      set_sessions_error(null);
    } else {
      set_sessions_error(
        response.error || t("settings.failed_load_sessions"),
      );
    }
    set_sessions_loading(false);
  }, [t]);

  useEffect(() => {
    void load_sessions();
  }, [load_sessions]);

  const handle_revoke_session = async (session_id: string) => {
    const response = await revoke_session(session_id);

    if (response.error) {
      set_sessions_error(response.error);
    }
    await load_sessions();
  };

  const handle_revoke_all_sessions = async () => {
    set_sign_out_others_loading(true);
    const response = await revoke_all_sessions();

    if (response.error) {
      set_sessions_error(response.error);
    }
    await load_sessions();
    set_sign_out_others_loading(false);
  };

  const [revoking_id, set_revoking_id] = useState<string | null>(null);
  const [pending_revoke, set_pending_revoke] = useState<Device | null>(null);
  const [pending_revoke_all, set_pending_revoke_all] = useState(false);
  const [is_revoking_all, set_is_revoking_all] = useState(false);
  const [bridge_upgrade_modal_open, set_bridge_upgrade_modal_open] =
    useState(false);

  const handle_set_up = async (client: string) => {
    const opening_toast_id = show_toast(
      t("settings.desktop_bridge_opening"),
      "info",
      BRIDGE_HINT_TOAST_MS,
    );
    const known_code = limits?.plan_code;

    if (!known_code || known_code === "free") {
      clear_plan_cache();
      const fresh_code = await get_current_plan_code();

      if (fresh_code === "free") {
        dismiss_toast(opening_toast_id);
        set_bridge_upgrade_modal_open(true);

        return;
      }
    }
    await open_provision(client, opening_toast_id);
  };

  const handle_revoke = async (device: Device) => {
    set_revoking_id(device.id);
    const response = await revoke_device(device.id);

    if (held_of(response)) {
      await revalidate();
    } else if (response.error) {
      show_toast(
        guard_error_text_or_null(t, response) ?? response.error,
        "error",
      );
    } else {
      await revalidate();
    }
    set_revoking_id(null);
    set_pending_revoke(null);
  };

  const handle_revoke_all = async () => {
    set_is_revoking_all(true);
    const responses = await Promise.all(
      devices.map((device) => revoke_device(device.id)),
    );

    const failed = responses.filter((r) => r.error && !held_of(r));
    const any_held = responses.some((r) => held_of(r));

    if (failed.length > 0) {
      show_toast(
        guard_error_text_or_null(t, failed[0]) ??
          failed[0].error ??
          t("common.something_went_wrong"),
        "error",
      );
    } else if (!any_held) {
      show_toast(t("settings.trusted_devices_revoked_all_toast"), "success");
    }
    await revalidate();
    set_is_revoking_all(false);
    set_pending_revoke_all(false);
  };

  const show_bridge_not_opened = (opening_toast_id: string) => {
    dismiss_toast(opening_toast_id);
    show_toast(
      t("settings.desktop_bridge_not_opened"),
      "error",
      BRIDGE_HINT_TOAST_MS,
      { label: t("settings.bridge"), on_click: open_bridge_settings },
    );
  };

  const open_provision = async (label: string, opening_toast_id: string) => {
    const url = `aster-mail://provision?label=${encodeURIComponent(label)}`;

    watch_bridge_launch(
      () => dismiss_toast(opening_toast_id),
      () => show_bridge_not_opened(opening_toast_id),
    );
    const is_tauri = has_tauri_runtime();

    if (is_tauri) {
      try {
        const { open } = await import("@tauri-apps/plugin-shell");

        await open(url);

        return;
      } catch (caught) {
        ignore_error(
          "components/settings/trusted_devices_panel:open_provision",
          caught,
        );
      }
    }
    window.location.href = url;
  };

  const confirm_device_name = pending_revoke?.name ?? "";

  return (
    <IslandSections>
      {is_free_plan ? (
        <IslandSection
          description={t("settings.desktop_bridge_upgrade_description")}
          icon={<EnvelopeIcon />}
          padding="md"
          title={t("settings.desktop_bridge_upgrade_title")}
        >
          <UpgradeBtn size="sm" onClick={open_billing_settings}>
            {t("settings.desktop_bridge_upgrade_cta")}
          </UpgradeBtn>
        </IslandSection>
      ) : (
        <IslandSection
          divided
          description={t("settings.desktop_bridge_description")}
          footer={t("settings.desktop_bridge_install_hint")}
          icon={<EnvelopeIcon />}
          title={t("settings.desktop_bridge_title")}
        >
          {BRIDGE_CLIENTS.map(({ name, logo_src }) => (
            <IslandRow
              key={name}
              icon={
                logo_src ? (
                  <img
                    alt=""
                    aria-hidden="true"
                    className="w-5 h-5 object-contain"
                    src={logo_src}
                  />
                ) : (
                  get_provider_icon("imap", "")
                )
              }
              label={t("settings.desktop_bridge_set_up", { client: name })}
              on_press={() => handle_set_up(name)}
            />
          ))}
        </IslandSection>
      )}

      <IslandSection
        bare
        description={t("settings.trusted_devices_description")}
        icon={<ShieldCheckIcon />}
        title={t("settings.trusted_devices")}
        trailing={
          devices.length > 1 ? (
            <Button
              className="whitespace-nowrap flex-shrink-0"
              disabled={is_revoking_all}
              variant="depth_destructive"
              onClick={() => set_pending_revoke_all(true)}
            >
              <TrashIcon className="w-3.5 h-3.5 me-1.5" />
              {t("settings.trusted_devices_revoke_all")}
              {is_revoking_all && <ButtonSpinner />}
            </Button>
          ) : undefined
        }
      >
        {is_loading && devices.length === 0 ? (
          <Island className="flex justify-center" padding="lg">
            <Spinner size="md" />
          </Island>
        ) : devices.length === 0 ? (
          devices_unavailable ? (
            <Island
              className="flex flex-wrap items-center justify-between gap-2"
              padding="sm"
            >
              <p className="text-[13px] text-txt-muted">
                {t("settings.failed_load_security_status")}
              </p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => void revalidate()}
              >
                {t("settings.try_again")}
              </Button>
            </Island>
          ) : (
            <IslandEmpty
              icon={<ComputerDesktopIcon />}
              title={t("settings.trusted_devices_empty")}
            />
          )
        ) : (
          <Island divided>
            {devices.map((device) => (
              <IslandRow
                key={device.id}
                description={
                  <>
                    {t("settings.trusted_devices_created")}{" "}
                    {format_paired_date(device.created_at)}
                    {" · "}
                    {t("settings.trusted_devices_last_seen")}{" "}
                    {format_last_seen(t, device.last_seen_at)}
                  </>
                }
                icon={<ComputerDesktopIcon />}
                label={<span className="block truncate">{device.name}</span>}
                trailing={
                  <Button
                    className="flex-shrink-0"
                    disabled={revoking_id === device.id}
                    variant="depth_destructive"
                    onClick={() => set_pending_revoke(device)}
                  >
                    {t("settings.trusted_devices_revoke")}
                    {revoking_id === device.id && <ButtonSpinner />}
                  </Button>
                }
              />
            ))}
          </Island>
        )}
      </IslandSection>

      <SessionSection
        logout_others_loading={sign_out_others_loading}
        logout_others_result={null}
        on_revoke_all_sessions={handle_revoke_all_sessions}
        on_revoke_session={handle_revoke_session}
        sessions={sessions}
        sessions_error={sessions_error}
        sessions_loading={sessions_loading}
      />

      <ConfirmationModal
        cancel_text={t("auth.pair_device_cancel")}
        confirm_text={t("settings.desktop_bridge_upgrade_cta")}
        is_open={bridge_upgrade_modal_open}
        message={t("settings.desktop_bridge_upgrade_description")}
        on_cancel={() => set_bridge_upgrade_modal_open(false)}
        on_confirm={() => {
          set_bridge_upgrade_modal_open(false);
          open_billing_settings();
        }}
        title={t("settings.desktop_bridge_upgrade_title")}
        variant="info"
      />

      <ConfirmationModal
        cancel_text={t("auth.pair_device_cancel")}
        confirm_text={t("settings.trusted_devices_revoke")}
        is_open={pending_revoke !== null}
        message={t("settings.trusted_devices_revoke_confirm", {
          name: confirm_device_name,
        })}
        on_cancel={() => set_pending_revoke(null)}
        on_confirm={() => {
          if (pending_revoke) void handle_revoke(pending_revoke);
        }}
        title={t("settings.trusted_devices")}
        variant="danger"
      />

      <ConfirmationModal
        cancel_text={t("auth.pair_device_cancel")}
        confirm_text={t("settings.trusted_devices_revoke_all")}
        is_open={pending_revoke_all}
        message={t("settings.trusted_devices_revoke_all_confirm")}
        on_cancel={() => set_pending_revoke_all(false)}
        on_confirm={() => void handle_revoke_all()}
        title={t("settings.trusted_devices")}
        variant="danger"
      />
    </IslandSections>
  );
}
