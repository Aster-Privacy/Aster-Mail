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
import { peek_totp_required } from "@/services/api/step_up_cache";
import type { ApiResponse } from "@/services/api/client";
import type { HardwareKeysListResponse } from "@/services/api/webauthn";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Badge,
  Button,
  IslandRow,
  IslandSection,
  IslandSections,
  SettingControlRow,
  SettingToggleRow,
} from "@aster/ui";
import {
  BugAntIcon,
  CodeBracketIcon,
  ExclamationTriangleIcon,
  EyeSlashIcon,
  LinkIcon,
  PhotoIcon,
  ShieldExclamationIcon,
} from "@heroicons/react/24/solid";

import { TotpDisableModal } from "./totp_disable_modal";
import { RegenerateBackupCodesModal } from "./regenerate_backup_codes_modal";

import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { use_settings_panel_data } from "@/components/settings/hooks/use_settings_prefetch";
import { InfoPopover } from "@/components/ui/info_popover";
import { KeyRotationModal } from "@/components/modals/key_rotation_modal";
import { DeleteAccountModal } from "@/components/modals/delete_account_modal";
import { ConnectionSection } from "@/components/settings/connection_section";
import { PasskeySection } from "@/components/settings/security/passkey_section";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import {
  LoginAlertsSessionsGroup,
  ExternalLinkWarningsGroup,
  ForwardSecrecyGroup,
} from "@/components/settings/security/two_factor_section";
import { BasicsSection } from "@/components/settings/security/basics_section";
import { VanguardSection } from "@/components/settings/security/vanguard_section";
import { SessionSection } from "@/components/settings/security/session_section";
import { SavedImagesRows } from "@/components/settings/security/saved_images_rows";
import { TrustedImageDomainRows } from "@/components/settings/security/trusted_image_domain_rows";
import { TrustedDevicesSection } from "@/components/settings/security/trusted_devices_section";
import { AccountRecoverySection } from "@/components/settings/security/account_recovery_section";
import { use_recovery_section_preload } from "@/components/settings/security/recovery_section_cache";
import { SettingsSkeleton } from "@/components/settings/settings_skeleton";
import { security_section_ready } from "@/components/settings/security/security_ready";
import { GuardSection } from "@/components/guard/guard_section";
import { request_guard_setup } from "@/services/guard/guard_setup_request";
import { AccountProtectionScore } from "@/components/settings/security/account_protection_score";
import { use_security } from "@/components/settings/hooks/use_security";
import { use_recovery_status } from "@/hooks/use_recovery_status";
import { use_guard_status } from "@/hooks/use_guard_status";
import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import {
  guard_criterion_met,
  guard_protection_state,
  security_criterion_ids,
  SECURITY_CRITERION_TARGETS,
} from "@/lib/security_criteria";
import { open_settings_target, SETTINGS_ANCHORS } from "@/lib/settings_links";
import { use_preferences } from "@/contexts/preferences_context";
import { use_lockdown_active } from "@/hooks/use_lockdown_active";
import {
  blocks_tracking_pixels,
  displayed_remote_content_setting,
  image_mode_update,
  type RemoteImageMode,
} from "@/lib/remote_content_policy";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SecuritySectionProps {
  on_account_deleted?: () => void;
  show_inline_totp_setup?: boolean;
  set_show_inline_totp_setup?: (
    value: boolean | ((prev: boolean) => boolean),
  ) => void;
}

export function SecuritySection({
  on_account_deleted,
  show_inline_totp_setup: show_inline_totp_setup_prop,
  set_show_inline_totp_setup: set_show_inline_totp_setup_prop,
}: SecuritySectionProps) {
  const security = use_security();
  const recovery = use_recovery_status(true);
  const recovery_section_settled = use_recovery_section_preload();
  const guard_status = use_guard_status(true);
  const guard_enabled = guard_criterion_met(
    guard_protection_state(guard_status.status),
  );
  const { t } = use_i18n();
  const navigate = useNavigate();
  const { preferences, update_preference, update_preferences } =
    use_preferences();
  const lockdown_active = use_lockdown_active();
  const remote_content = displayed_remote_content_setting(
    preferences,
    lockdown_active,
  );
  const remote_content_locked = remote_content.locked_by !== null;
  const remote_content_lock_note =
    remote_content.locked_by === "lockdown"
      ? t("settings.lockdown_content_blocked_note")
      : remote_content.locked_by === "low_network"
        ? t("settings.low_network_mode_active_banner")
        : null;
  const [show_delete_modal, set_show_delete_modal] = useState(false);
  const [show_regenerate_modal, set_show_regenerate_modal] = useState(false);
  const [pending_disable, set_pending_disable] = useState<
    "forward_secrecy" | "login_alerts" | null
  >(null);
  const [show_inline_totp_setup_local, set_show_inline_totp_setup_local] =
    useState(false);
  const show_inline_totp_setup =
    show_inline_totp_setup_prop ?? show_inline_totp_setup_local;
  const set_show_inline_totp_setup =
    set_show_inline_totp_setup_prop ?? set_show_inline_totp_setup_local;
  const {
    data: passkey_data,
    error: passkey_error,
    is_loading: passkey_is_loading,
    revalidate: revalidate_passkeys,
  } = use_settings_panel_data<ApiResponse<HardwareKeysListResponse>>(
    "passkey_list",
  );
  const passkey_registered = (passkey_data?.data?.keys?.length ?? 0) > 0;
  const passkey_loaded = !passkey_is_loading || !!passkey_data?.data?.keys;

  const confirm_disable_copy = {
    forward_secrecy: {
      title: t("settings.forward_secrecy_disable_title"),
      message: t("settings.forward_secrecy_disable_message"),
    },
    login_alerts: {
      title: t("settings.login_alerts_disable_title"),
      message: t("settings.login_alerts_disable_message"),
    },
  };

  const handle_confirmed_disable = () => {
    const target = pending_disable;

    set_pending_disable(null);
    if (target === "forward_secrecy")
      void security.handle_forward_secrecy_toggle();
    if (target === "login_alerts") void security.handle_login_alerts_toggle();
  };

  const on_forward_secrecy_toggle = () => {
    if (preferences.forward_secrecy_enabled) {
      set_pending_disable("forward_secrecy");

      return;
    }
    void security.handle_forward_secrecy_toggle();
  };

  const on_login_alerts_toggle = () => {
    if (security.login_alerts_enabled) {
      set_pending_disable("login_alerts");

      return;
    }
    void security.handle_login_alerts_toggle();
  };

  const on_two_factor_toggle = () => {
    if (!security.totp_status) {
      show_toast(t("settings.failed_load_security_status"), "error");
      void security.fetch_totp_status();

      return;
    }
    if (security.totp_status.enabled) {
      security.set_show_totp_disable_modal(true);
    } else {
      set_show_inline_totp_setup((prev) => !prev);
    }
  };

  const is_ready = security_section_ready({
    totp_settled: security.totp_status !== null || security.totp_status_failed,
    login_alerts_settled:
      security.login_alerts_loaded || security.login_alerts_failed,
    recovery_settled: recovery.is_loaded || recovery.has_failed,
    recovery_section_settled,
    passkeys_settled: passkey_loaded || !!passkey_error,
    guard_settled: !guard_status.loading,
  });

  if (
    !is_ready ||
    (!security.security_score_loaded && !security.totp_status_failed)
  ) {
    return <SettingsSkeleton />;
  }

  return (
    <IslandSections>
      {passkey_error && (
        <LoadFailedNotice on_retry={() => void revalidate_passkeys()} />
      )}
      {!passkey_error && (
        <AccountProtectionScore
          block_remote_images={remote_content.blocks_images}
          block_tracking_pixels={
            lockdown_active || blocks_tracking_pixels(preferences)
          }
          login_alerts_enabled={security.login_alerts_enabled}
          guard_enabled={guard_enabled}
          on_criterion_click={security_criterion_ids({ guard_enabled }).map(
            (id) => () => {
              open_settings_target(SECURITY_CRITERION_TARGETS[id]);
              if (id === "guard_enabled") request_guard_setup();
            },
          )}
          passkey_registered={passkey_registered}
          recovery_codes_saved={recovery.has_codes}
          recovery_email_verified={security.recovery_email_verified}
          security_loaded={
            security.security_score_loaded &&
            recovery.is_loaded &&
            passkey_loaded &&
            !security.totp_status_failed
          }
          strip_exif_on_compose={preferences.strip_exif_on_compose}
          totp_enabled={security.totp_status?.enabled ?? false}
        />
      )}

      <div id={SETTINGS_ANCHORS.two_factor}>
        <BasicsSection
          on_inline_totp_setup_success={() => {
            set_show_inline_totp_setup(false);
            security.handle_totp_setup_success();
          }}
          on_regenerate_backup_codes={() => set_show_regenerate_modal(true)}
          on_totp_status_retry={() => void security.fetch_totp_status()}
          on_two_factor_toggle={on_two_factor_toggle}
          passkey_registered={
            passkey_loaded && !passkey_error ? passkey_registered : undefined
          }
          password_props={{
            confirm_password: security.confirm_password,
            current_password: security.current_password,
            last_password_change: security.last_password_change,
            password_strength_tier: security.password_strength_tier,
            new_password: security.new_password,
            on_cancel: security.handle_password_cancel,
            on_change_password: security.handle_change_password,
            password_error: security.password_error,
            password_loading: security.password_loading,
            password_success: security.password_success,
            password_unreadable_notice: security.password_unreadable_notice,
            set_confirm_password: security.set_confirm_password,
            set_current_password: security.set_current_password,
            set_new_password: security.set_new_password,
            set_show_current_password: security.set_show_current_password,
            set_show_new_password: security.set_show_new_password,
            set_show_password_section: security.set_show_password_section,
            show_current_password: security.show_current_password,
            show_new_password: security.show_new_password,
            show_password_section: security.show_password_section,
            totp_enabled:
              security.totp_status?.enabled ?? peek_totp_required() === true,
            totp_code: security.password_totp_code,
            set_totp_code: security.set_password_totp_code,
          }}
          show_inline_totp_setup={show_inline_totp_setup}
          totp_backup_codes_remaining={
            security.totp_status?.backup_codes_remaining
          }
          totp_enabled={security.totp_status?.enabled ?? false}
          totp_status_failed={security.totp_status_failed}
        />
      </div>

      <div id={SETTINGS_ANCHORS.passkeys}>
        <PasskeySection />
      </div>

      <GuardSection />

      <div id={SETTINGS_ANCHORS.sessions}>
        <SessionSection
          logout_others_loading={security.logout_others_loading}
          logout_others_result={security.logout_others_result}
          on_revoke_all_sessions={security.handle_revoke_all_sessions}
          on_revoke_session={security.handle_revoke_session}
          sessions={security.sessions}
          sessions_error={security.sessions_error}
          sessions_loading={security.sessions_loading}
        />
      </div>

      <IslandSection icon={<LinkIcon />} title={t("auth.link_device_title")}>
        <IslandRow
          description={t("auth.link_device_enter_code")}
          label={t("auth.link_device_title")}
          on_press={() => navigate("/link-device")}
        />
      </IslandSection>

      <div id={SETTINGS_ANCHORS.trusted_devices}>
        <TrustedDevicesSection />
      </div>

      <div id={SETTINGS_ANCHORS.login_alerts}>
        <LoginAlertsSessionsGroup
          login_alerts_enabled={security.login_alerts_enabled}
          login_alerts_failed={security.login_alerts_failed}
          login_alerts_loaded={security.login_alerts_loaded}
          login_events={security.login_events}
          login_events_failed={security.login_events_failed}
          login_events_loading={security.login_events_loading}
          on_login_alerts_toggle={on_login_alerts_toggle}
          on_reload_login_alerts={() =>
            void security.fetch_login_alerts_status()
          }
          on_reload_login_events={security.fetch_login_events}
          on_timeout_change={security.handle_timeout_change}
          on_timeout_toggle={security.handle_timeout_toggle}
          session_timeout_enabled={security.preferences.session_timeout_enabled}
          session_timeout_minutes={security.preferences.session_timeout_minutes}
          timeout_description={security.get_timeout_description()}
        />
      </div>

      <AccountRecoverySection on_changed={recovery.reload} />

      <IslandSection
        icon={<EyeSlashIcon />}
        id={SETTINGS_ANCHORS.tracking}
        title={t("settings.tracking_protection_title")}
      >
        <SettingToggleRow
          checked={preferences.block_external_content}
          description={t("settings.tracking_protection_enabled_description")}
          label={t("settings.tracking_protection_enabled")}
          on_change={() => {
            const new_value = !preferences.block_external_content;

            if (new_value) {
              update_preferences(
                {
                  block_external_content: true,
                  block_tracking_pixels: true,
                },
                true,
              );
            } else {
              update_preferences(
                {
                  block_external_content: false,
                  block_tracking_pixels: false,
                },
                true,
              );
            }
          }}
        />

        {preferences.block_external_content && (
          <>
            <SettingToggleRow
              checked={preferences.block_tracking_pixels}
              description={t("settings.block_spy_pixels_description")}
              info={
                <InfoPopover
                  description={t("settings.info_spy_pixels_description")}
                  title={t("settings.info_spy_pixels_title")}
                />
              }
              label={t("settings.block_spy_pixels")}
              on_change={() =>
                update_preference(
                  "block_tracking_pixels",
                  !preferences.block_tracking_pixels,
                  true,
                )
              }
            />

            <SettingControlRow
              control={
                preferences.block_external_content ? (
                  <Badge color="green">{t("common.active")}</Badge>
                ) : (
                  <Badge color="gray">{t("common.inactive")}</Badge>
                )
              }
              control_width="auto"
              description={t("settings.block_tracking_links_description")}
              info={
                <InfoPopover
                  description={t(
                    "settings.info_block_tracking_links_description",
                  )}
                  title={t("settings.info_block_tracking_links_title")}
                />
              }
              label={t("settings.block_tracking_links")}
              layout="inline"
            />
          </>
        )}
      </IslandSection>

      <IslandSection
        icon={<PhotoIcon />}
        id={SETTINGS_ANCHORS.images}
        title={t("settings.images_section_title")}
      >
        <SettingToggleRow
          checked={remote_content.blocks_images}
          description={
            remote_content_lock_note ??
            t("settings.block_remote_images_description")
          }
          disabled={remote_content_locked}
          label={t("settings.block_remote_images_label")}
          on_change={() => {
            update_preferences(
              image_mode_update(
                remote_content.blocks_images ? "always" : "never",
              ),
              true,
            );
          }}
        />

        {remote_content.blocks_images && (
          <SettingControlRow
            control={
              <Select
                disabled={remote_content_locked}
                value={remote_content.image_mode}
                onValueChange={(v) => {
                  update_preferences(
                    image_mode_update(v as RemoteImageMode),
                    true,
                  );
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="never">
                    {t("settings.remote_images_never")}
                  </SelectItem>
                  <SelectItem value="ask">
                    {t("settings.remote_images_ask")}
                  </SelectItem>
                  <SelectItem value="always">
                    {t("settings.remote_images_always")}
                  </SelectItem>
                </SelectContent>
              </Select>
            }
            description={t("settings.remote_image_loading_description")}
            info={
              <InfoPopover
                description={t(
                  "settings.info_remote_image_loading_description",
                )}
                title={t("settings.info_remote_image_loading_title")}
              />
            }
            label={t("settings.remote_image_loading")}
          />
        )}

        <TrustedImageDomainRows />

        <SavedImagesRows
          images_load_automatically={
            !remote_content_locked && remote_content.image_mode === "always"
          }
        />

        <SettingToggleRow
          checked={preferences.strip_exif_on_compose}
          description={t("settings.strip_exif_on_compose_description")}
          info={
            <InfoPopover
              description={t("settings.info_strip_exif_description")}
              title={t("settings.info_strip_exif_title")}
            />
          }
          label={t("settings.strip_exif_on_compose_label")}
          on_change={() =>
            update_preference(
              "strip_exif_on_compose",
              !preferences.strip_exif_on_compose,
              true,
            )
          }
        />
      </IslandSection>

      <IslandSection
        icon={<CodeBracketIcon />}
        title={t("settings.html_content_section_title")}
      >
        <SettingToggleRow
          checked={preferences.prefer_plain_text}
          description={t("settings.prefer_plain_text_description")}
          label={t("settings.prefer_plain_text_label")}
          on_change={() =>
            update_preference(
              "prefer_plain_text",
              !preferences.prefer_plain_text,
              true,
            )
          }
        />
        <SettingToggleRow
          checked={preferences.html_rendering_mode === "plain_text"}
          description={t("settings.html_rendering_mode_description")}
          label={t("settings.html_rendering_mode_label")}
          on_change={() =>
            update_preference(
              "html_rendering_mode",
              preferences.html_rendering_mode === "plain_text"
                ? "html"
                : "plain_text",
              true,
            )
          }
        />

        <SettingToggleRow
          checked={remote_content.blocks_fonts}
          description={
            remote_content_lock_note ??
            t("settings.block_remote_fonts_description")
          }
          disabled={remote_content_locked}
          info={
            <InfoPopover
              description={t("settings.info_block_fonts_description")}
              title={t("settings.info_block_fonts_title")}
            />
          }
          label={t("settings.block_remote_fonts_label")}
          on_change={() =>
            update_preference(
              "block_remote_fonts",
              !preferences.block_remote_fonts,
              true,
            )
          }
        />

        <SettingToggleRow
          checked={remote_content.blocks_css}
          description={
            remote_content_lock_note ??
            t("settings.block_remote_css_description")
          }
          disabled={remote_content_locked}
          info={
            <InfoPopover
              description={t("settings.info_block_css_description")}
              title={t("settings.info_block_css_title")}
            />
          }
          label={t("settings.block_remote_css_label")}
          on_change={() =>
            update_preference(
              "block_remote_css",
              !preferences.block_remote_css,
              true,
            )
          }
        />
      </IslandSection>

      <IslandSection
        icon={<ShieldExclamationIcon />}
        id={SETTINGS_ANCHORS.vanguard}
        title={t("settings.vanguard_title")}
      >
        <VanguardSection />
      </IslandSection>

      <>
        <ExternalLinkWarningsGroup
          external_link_warning_dismissed={
            security.preferences.external_link_warning_dismissed
          }
          on_external_link_toggle={() =>
            security.update_preference(
              "external_link_warning_dismissed",
              !security.preferences.external_link_warning_dismissed,
              true,
            )
          }
          on_unsubscribe_confirm_toggle={() =>
            security.update_preference(
              "unsubscribe_confirm_dismissed",
              !security.preferences.unsubscribe_confirm_dismissed,
              true,
            )
          }
          unsubscribe_confirm_dismissed={
            security.preferences.unsubscribe_confirm_dismissed
          }
        />

        <ForwardSecrecyGroup
          forward_secrecy_enabled={security.preferences.forward_secrecy_enabled}
          forward_secrecy_working={security.forward_secrecy_working}
          key_age_hours={security.key_age_hours}
          key_fingerprint={security.key_fingerprint}
          key_history_limit={security.preferences.key_history_limit}
          key_rotation_hours={security.preferences.key_rotation_hours}
          on_forward_secrecy_toggle={on_forward_secrecy_toggle}
          on_key_history_change={(limit) =>
            security.update_preference("key_history_limit", limit, true)
          }
          on_key_rotation_change={(hours) =>
            security.update_preference("key_rotation_hours", hours, true)
          }
          on_rotate_keys_now={security.show_manual_rotation_modal}
        />

        <IslandSection
          icon={<BugAntIcon />}
          title={t("settings.error_reports_title")}
        >
          <SettingToggleRow
            checked={preferences.send_error_reports}
            description={t("settings.send_error_reports_description")}
            label={t("settings.send_error_reports_label")}
            on_change={() =>
              update_preference(
                "send_error_reports",
                !preferences.send_error_reports,
                true,
              )
            }
          />
        </IslandSection>

        <div>
          <ConnectionSection />
        </div>
      </>

      <IslandSection
        icon={<ExclamationTriangleIcon />}
        title={t("settings_search.danger_zone")}
        tone="danger"
      >
        <IslandRow
          destructive
          description={t("common.erase_all_data")}
          label={t("common.delete_account")}
          layout="stacked"
          trailing={
            <Button
              variant="destructive"
              onClick={() => set_show_delete_modal(true)}
            >
              {t("common.delete")}
            </Button>
          }
        />
      </IslandSection>

      <TotpDisableModal
        is_open={security.show_totp_disable_modal}
        on_close={() => security.set_show_totp_disable_modal(false)}
        on_success={security.handle_totp_disable_success}
      />

      <RegenerateBackupCodesModal
        is_open={show_regenerate_modal}
        on_close={() => set_show_regenerate_modal(false)}
        on_success={security.fetch_totp_status}
      />

      <KeyRotationModal
        is_manual
        is_open={security.show_rotation_modal}
        key_age_hours={security.key_age_hours}
        key_fingerprint={security.key_fingerprint}
        removed_key_count={security.rotation_removed_key_count}
        on_close={security.close_rotation_modal}
        on_rotate={security.perform_rotation}
      />

      <DeleteAccountModal
        is_open={show_delete_modal}
        on_close={() => set_show_delete_modal(false)}
        on_deleted={() => {
          set_show_delete_modal(false);
          on_account_deleted?.();
        }}
      />

      <ConfirmationModal
        cancel_text={t("common.cancel")}
        confirm_text={t("settings.turn_off_action")}
        is_open={pending_disable !== null}
        message={
          pending_disable ? confirm_disable_copy[pending_disable].message : ""
        }
        on_cancel={() => set_pending_disable(null)}
        on_confirm={handle_confirmed_disable}
        title={
          pending_disable ? confirm_disable_copy[pending_disable].title : ""
        }
        variant="danger"
      />
    </IslandSections>
  );
}
