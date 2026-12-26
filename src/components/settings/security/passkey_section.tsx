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

import { useState, useCallback, useEffect } from "react";
import { FingerPrintIcon, KeyIcon } from "@heroicons/react/24/solid";
import { PlusIcon } from "@heroicons/react/16/solid";
import {
  Badge,
  Button,
  Input,
  Island,
  IslandRow,
  IslandSection,
} from "@aster/ui";

import {
  RecommendationBox,
  ActionRecommendedBadge,
} from "@/components/settings/security/recommendation_box";
import { StepUpModal } from "@/components/settings/step_up_modal";
import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { InfoPopover } from "@/components/ui/info_popover";
import { use_i18n } from "@/lib/i18n/context";
import { is_desktop } from "@/native/invoke_bridge";
import { open_external } from "@/utils/open_link";
import { show_toast } from "@/components/toast/simple_toast";
import { held_of } from "@/services/guard/held_outcome";
import { use_auth } from "@/contexts/auth_context";
import { use_settings_cache } from "@/contexts/settings_cache_context";
import { get_session_passphrase } from "@/contexts/auth/session_passphrase";
import {
  initiate_hardware_key_registration,
  remove_hardware_key,
  rename_hardware_key,
  RENAME_UNAVAILABLE_CODE,
  type HardwareKeyInfo,
  type HardwareKeyRegistrationOptions,
  type HardwareKeysListResponse,
} from "@/services/api/webauthn";
import {
  STEP_UP_REQUIRED_CODE,
  is_reauth_required,
  to_reauth_proof,
  type ReauthProof,
  type StepUpCredentials,
} from "@/services/api/step_up";
import {
  register_platform_passkey,
  register_security_key,
  is_passkey_supported,
} from "@/services/api/passkeys";
import { app_locale, get_display_time_zone } from "@/utils/date_format";
import { is_composing } from "@/utils/ime";
import { ButtonSpinner } from "@/components/ui/spinner";
import {
  fetch_passkey_rename_available,
  known_passkey_rename_available,
} from "@/components/settings/security/passkey_rename_availability";
import { use_settings_panel_data } from "@/components/settings/hooks/use_settings_prefetch";
import { ignore_error } from "@/lib/ignore_error";

const SECURITY_SETTINGS_PATH = "/settings/security";

const EMPTY_KEYS: HardwareKeyInfo[] = [];

function format_date(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString(app_locale(), {
      timeZone: get_display_time_zone(),
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

function key_display_type(key: HardwareKeyInfo): "passkey" | "security_key" {
  return key.is_passkey ? "passkey" : "security_key";
}

interface KeyRowProps {
  key_info: HardwareKeyInfo;
  on_delete_click: (key: HardwareKeyInfo) => void;
  on_rename: (id: string, name: string | null) => void;
  on_rename_refused: () => Promise<void>;
  removing: boolean;
  rename_available: boolean;
}

function KeyRow({
  key_info,
  on_delete_click,
  on_rename,
  on_rename_refused,
  removing,
  rename_available,
}: KeyRowProps) {
  const { t } = use_i18n();
  const [edit_open, set_edit_open] = useState(false);
  const [draft, set_draft] = useState("");
  const [saving, set_saving] = useState(false);
  const display_type = key_display_type(key_info);
  const editing = edit_open && rename_available;

  useEffect(() => {
    if (!rename_available) set_edit_open(false);
  }, [rename_available]);

  const start_edit = () => {
    set_draft(key_info.name_encrypted ?? "");
    set_edit_open(true);
  };

  const cancel_edit = () => {
    set_edit_open(false);
    set_draft("");
  };

  const save_name = async () => {
    const trimmed = draft.trim() || null;

    if (trimmed === (key_info.name_encrypted?.trim() || null)) {
      cancel_edit();

      return;
    }

    set_saving(true);
    const resp = await rename_hardware_key(key_info.id, trimmed);

    set_saving(false);
    if (resp.error) {
      show_toast(resp.error, "error");
      if (resp.server_code === RENAME_UNAVAILABLE_CODE) {
        cancel_edit();
        void on_rename_refused();
      }
    } else {
      on_rename(key_info.id, trimmed);
      set_edit_open(false);
      show_toast(t("passkeys.rename_saved"), "success");
    }
  };

  return (
    <IslandRow
      description={
        editing ? undefined : (
          <>
            {t("passkeys.registered")} {format_date(key_info.registered_at)}
            {key_info.last_used
              ? ` · ${t("passkeys.last_used")} ${format_date(key_info.last_used)}`
              : ` · ${t("passkeys.never_used")}`}
          </>
        )
      }
      icon={
        display_type === "passkey" ? (
          <FingerPrintIcon className="text-primary" />
        ) : (
          <KeyIcon className="text-txt-muted" />
        )
      }
      label={
        editing ? (
          <span className="flex flex-wrap items-center gap-2">
            <Input
              autoFocus
              className="!w-40 max-w-full font-medium"
              maxLength={100}
              placeholder={t("settings.key_name_placeholder")}
              size="sm"
              type="text"
              value={draft}
              onChange={(e) => set_draft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !is_composing(e)) save_name();
                if (e.key === "Escape") cancel_edit();
              }}
            />
            <Button
              disabled={saving}
              size="sm"
              variant="depth"
              onClick={save_name}
            >
              {t("common.save")}
              {saving && <ButtonSpinner size="xs" />}
            </Button>
            <Button size="sm" variant="outline" onClick={cancel_edit}>
              {t("common.cancel")}
            </Button>
          </span>
        ) : (
          <span className="flex items-center gap-2 flex-wrap min-w-0">
            <span className="truncate">
              {key_info.name_encrypted ||
                (display_type === "passkey"
                  ? t("passkeys.unnamed_passkey")
                  : t("passkeys.unnamed_security_key"))}
            </span>
            <Badge className="flex-shrink-0" color="gray">
              {display_type === "passkey"
                ? t("passkeys.passkey_badge")
                : t("passkeys.security_key_badge")}
            </Badge>
          </span>
        )
      }
      layout="stacked"
      trailing={
        editing ? undefined : (
          <>
            {rename_available && (
              <Button size="sm" variant="outline" onClick={start_edit}>
                {t("passkeys.rename")}
              </Button>
            )}
            <Button
              disabled={removing}
              size="sm"
              variant="depth_destructive"
              onClick={() => on_delete_click(key_info)}
            >
              {t("common.delete")}
              {removing && <ButtonSpinner size="xs" />}
            </Button>
          </>
        )
      }
    />
  );
}

export function PasskeySection() {
  const { t } = use_i18n();
  const { current_account_id } = use_auth();
  const cache = use_settings_cache();
  const {
    data: passkey_response,
    error: passkey_error,
    is_loading: passkey_loading,
    revalidate: revalidate_keys,
  } = use_settings_panel_data<ApiResponse<HardwareKeysListResponse>>(
    "passkey_list",
  );
  const keys_owner_id = passkey_response?.data?.owner_id;
  const other_account_keys =
    !!keys_owner_id &&
    !!current_account_id &&
    keys_owner_id !== current_account_id;
  const loaded_keys = other_account_keys
    ? null
    : (passkey_response?.data?.keys ?? null);
  const keys = loaded_keys ?? EMPTY_KEYS;
  const [rename_available, set_rename_available] = useState(
    known_passkey_rename_available,
  );
  const recheck_rename = useCallback(async () => {
    set_rename_available(await fetch_passkey_rename_available());
  }, []);

  const load_error =
    loaded_keys === null && (!!passkey_error || !!passkey_response?.error);
  const loading =
    loaded_keys === null &&
    !load_error &&
    (passkey_loading || other_account_keys);
  const [removing_id, set_removing_id] = useState<string | null>(null);
  const [pending_delete, set_pending_delete] = useState<HardwareKeyInfo | null>(
    null,
  );
  const [step_up_key_id, set_step_up_key_id] = useState<string | null>(null);
  const [step_up_add, set_step_up_add] = useState<
    "passkey" | "security_key" | null
  >(null);
  const [registering, set_registering] = useState<
    "passkey" | "security_key" | null
  >(null);

  useEffect(() => {
    void recheck_rename();
  }, [loaded_keys, recheck_rename]);

  const desktop_app = is_desktop();
  const webauthn_supported = is_passkey_supported();

  const load_keys = useCallback(async () => {
    await revalidate_keys().catch((caught) =>
      ignore_error(
        "components/settings/security/passkey_section:load_keys",
        caught,
      ),
    );
  }, [revalidate_keys]);

  const update_cached_keys = useCallback(
    (update: (prev: HardwareKeyInfo[]) => HardwareKeyInfo[]) => {
      const cached =
        cache.get_entry<ApiResponse<HardwareKeysListResponse>>("passkey_list");

      cache.set_entry<ApiResponse<HardwareKeysListResponse>>("passkey_list", {
        data: {
          ...cached?.data,
          data: {
            ...cached?.data?.data,
            keys: update(cached?.data?.data?.keys ?? []),
          },
        },
        error: null,
        fetched_at: cached?.fetched_at || Date.now(),
        is_loading: cached?.is_loading ?? false,
      });
    },
    [cache],
  );

  const handle_remove = useCallback(
    async (key_id: string, credentials?: ReauthProof) => {
      set_pending_delete(null);
      set_removing_id(key_id);
      try {
        const resp = await remove_hardware_key(key_id, credentials);

        if (held_of(resp)) {
          set_step_up_key_id(null);

          return;
        }

        if (resp.data?.success) {
          update_cached_keys((prev) => prev.filter((k) => k.id !== key_id));
          set_step_up_key_id(null);
          show_toast(t("passkeys.removed"), "success");

          return;
        }

        if (!credentials && is_reauth_required(resp.server_code)) {
          set_step_up_key_id(key_id);

          return;
        }

        if (credentials) throw new Error(resp.error || t("errors.generic"));
        show_toast(resp.error || t("errors.generic"), "error");
      } finally {
        set_removing_id(null);
      }
    },
    [t, update_cached_keys],
  );

  const handle_rename = useCallback(
    (key_id: string, name: string | null) => {
      update_cached_keys((prev) =>
        prev.map((k) => (k.id === key_id ? { ...k, name_encrypted: name } : k)),
      );
    },
    [update_cached_keys],
  );

  const run_add_passkey = useCallback(
    async (options?: HardwareKeyRegistrationOptions) => {
      set_registering("passkey");
      try {
        const passphrase = current_account_id
          ? await get_session_passphrase(current_account_id).catch(() => null)
          : null;
        const resp = await register_platform_passkey(
          null,
          passphrase ?? undefined,
          options,
        );

        if (resp.server_code === STEP_UP_REQUIRED_CODE && !options) {
          set_step_up_add("passkey");
        } else if (resp.data?.success) {
          const is_native =
            (resp.data as any).is_platform_authenticator !== false;

          if (!is_native) {
            show_toast(t("passkeys.saved_to_password_manager"), "info");
          } else {
            show_toast(t("passkeys.register_success"), "success");
          }
          if (resp.data.name_not_saved) {
            show_toast(t("passkeys.name_not_saved"), "info");
          }
          if (resp.data.other_sessions_revoked) {
            show_toast(t("passkeys.other_devices_signed_out"), "info");
          }
          await load_keys();
        } else if (resp.error === "no_platform_authenticator") {
          show_toast(t("passkeys.no_platform_authenticator"), "error");
        } else if (resp.error === "passkey_cancelled") {
          show_toast(t("passkeys.passkey_setup_cancelled"), "info");
        } else {
          show_toast(
            resp.error || t("common.something_went_wrong_try_again"),
            "error",
          );
        }
      } finally {
        set_registering(null);
      }
    },
    [current_account_id, load_keys, t],
  );

  const run_add_security_key = useCallback(
    async (options?: HardwareKeyRegistrationOptions) => {
      set_registering("security_key");
      try {
        const resp = await register_security_key(null, options);

        if (resp.server_code === STEP_UP_REQUIRED_CODE && !options) {
          set_step_up_add("security_key");
        } else if (resp.data?.success) {
          show_toast(t("passkeys.register_success"), "success");
          if (resp.data.name_not_saved) {
            show_toast(t("passkeys.name_not_saved"), "info");
          }
          if (resp.data.other_sessions_revoked) {
            show_toast(t("passkeys.other_devices_signed_out"), "info");
          }
          await load_keys();
        } else if (resp.error === "no_platform_authenticator") {
          show_toast(t("passkeys.no_platform_authenticator"), "error");
        } else if (resp.error === "passkey_cancelled") {
          show_toast(t("passkeys.security_key_not_found"), "info");
        } else {
          show_toast(
            resp.error || t("common.something_went_wrong_try_again"),
            "error",
          );
        }
      } finally {
        set_registering(null);
      }
    },
    [load_keys, t],
  );

  const handle_add_passkey = useCallback(
    () => run_add_passkey(),
    [run_add_passkey],
  );

  const handle_add_security_key = useCallback(
    () => run_add_security_key(),
    [run_add_security_key],
  );

  const handle_add_step_up_confirm = useCallback(
    async (credentials: StepUpCredentials) => {
      const kind = step_up_add;

      if (!kind) return;
      const options_response = await initiate_hardware_key_registration(
        to_reauth_proof(credentials),
      );

      if (!options_response.data) {
        throw new Error(options_response.error || t("errors.generic"));
      }
      set_step_up_add(null);
      if (kind === "passkey") {
        void run_add_passkey(options_response.data);
      } else {
        void run_add_security_key(options_response.data);
      }
    },
    [run_add_passkey, run_add_security_key, step_up_add, t],
  );

  return (
    <>
      <IslandSection
        bare
        description={t("passkeys.section_description")}
        icon={<FingerPrintIcon />}
        title={
          <span className="inline-flex flex-wrap items-center gap-1.5">
            {t("passkeys.section_title")}
            <InfoPopover
              description={`${t("passkeys.passkey_hint")} ${t("passkeys.security_key_hint")}`}
              title={t("passkeys.section_title")}
            />
            {webauthn_supported && loaded_keys?.length === 0 && (
              <ActionRecommendedBadge
                tip={t("settings.no_passkeys_recommendation")}
              />
            )}
          </span>
        }
      >
        {!webauthn_supported && !desktop_app && (
          <RecommendationBox>{t("passkeys.not_supported")}</RecommendationBox>
        )}

        {loading ? (
          <Island aria-busy="true" data-testid="passkey_list_placeholder">
            <IslandRow
              aria-hidden="true"
              className="invisible"
              description={t("passkeys.never_used")}
              icon={<FingerPrintIcon />}
              label={t("passkeys.unnamed_passkey")}
              layout="stacked"
              trailing={
                <>
                  <Button size="sm" tabIndex={-1} variant="outline">
                    {t("passkeys.rename")}
                  </Button>
                  <Button size="sm" tabIndex={-1} variant="outline">
                    {t("common.delete")}
                  </Button>
                </>
              }
            />
          </Island>
        ) : load_error ? (
          <Island className="text-center" padding="lg">
            <p className="text-sm text-txt-muted mb-3">
              {t("settings.failed_load_security_status")}
            </p>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => void load_keys()}
            >
              {t("settings.try_again")}
            </Button>
          </Island>
        ) : keys.length === 0 ? (
          <Island className="text-center" padding="lg">
            <FingerPrintIcon className="w-8 h-8 text-txt-muted mx-auto mb-2" />
            <p className="text-sm text-txt-muted">
              {t("passkeys.no_passkeys")}
            </p>
          </Island>
        ) : (
          <Island>
            {keys.map((key) => (
              <KeyRow
                key={key.id}
                key_info={key}
                on_delete_click={set_pending_delete}
                on_rename={handle_rename}
                on_rename_refused={recheck_rename}
                removing={removing_id === key.id}
                rename_available={rename_available}
              />
            ))}
          </Island>
        )}

        {desktop_app && (
          <div className="flex flex-col items-start gap-2">
            <p className="px-1 text-sm text-txt-muted">
              {t("settings.passkeys_desktop_note")}
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => open_external(SECURITY_SETTINGS_PATH)}
            >
              {t("settings.passkeys_open_in_browser")}
            </Button>
          </div>
        )}

        {webauthn_supported && !desktop_app && (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              disabled={registering !== null}
              size="sm"
              variant="outline"
              onClick={handle_add_passkey}
            >
              <FingerPrintIcon className="w-4 h-4 me-2" />
              {registering === "passkey" && <ButtonSpinner size="xs" />}
              {registering === "passkey"
                ? t("passkeys.registering")
                : t("passkeys.add_passkey")}
            </Button>
            <Button
              disabled={registering !== null}
              size="sm"
              variant="outline"
              onClick={handle_add_security_key}
            >
              <PlusIcon className="w-4 h-4 me-2" />
              {registering === "security_key" && <ButtonSpinner size="xs" />}
              {registering === "security_key"
                ? t("passkeys.registering")
                : t("passkeys.add_security_key")}
            </Button>
          </div>
        )}
      </IslandSection>

      <ConfirmModal
        hide_dont_ask
        confirm_text={t("common.delete")}
        confirm_variant="destructive"
        description={t(
          pending_delete && !pending_delete.is_passkey
            ? "passkeys.delete_security_key_description"
            : "passkeys.delete_passkey_description",
          {
            name:
              pending_delete?.name_encrypted ||
              (pending_delete && !pending_delete.is_passkey
                ? t("passkeys.unnamed_security_key")
                : t("passkeys.unnamed_passkey")),
          },
        )}
        dont_ask={false}
        on_cancel={() => set_pending_delete(null)}
        on_confirm={() => {
          if (pending_delete) handle_remove(pending_delete.id);
        }}
        on_dont_ask_change={() => {}}
        show={!!pending_delete}
        title={t(
          pending_delete && !pending_delete.is_passkey
            ? "passkeys.delete_security_key_title"
            : "passkeys.delete_passkey_title",
        )}
      />

      <StepUpModal
        allow_security_key
        destructive
        confirm_label={t("common.remove")}
        description={t("passkeys.remove_last_key_step_up_description")}
        is_open={!!step_up_key_id}
        on_close={() => set_step_up_key_id(null)}
        on_confirm={async (credentials) => {
          if (!step_up_key_id) return;
          await handle_remove(step_up_key_id, to_reauth_proof(credentials));
        }}
        title={t("passkeys.remove_last_key_step_up_title")}
      />

      <StepUpModal
        allow_security_key
        confirm_label={t("common.continue")}
        description={t("common.step_up_description")}
        is_open={!!step_up_add}
        on_close={() => set_step_up_add(null)}
        on_confirm={handle_add_step_up_confirm}
        title={t(
          step_up_add === "security_key"
            ? "passkeys.add_security_key"
            : "passkeys.add_passkey",
        )}
      />
    </>
  );
}
