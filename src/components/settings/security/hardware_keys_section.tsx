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

import { useState, useEffect, useCallback } from "react";
import { KeyIcon, TrashIcon, PencilIcon } from "@heroicons/react/24/solid";
import { PlusIcon } from "@heroicons/react/16/solid";
import {
  Island,
  IslandEmpty,
  IslandIconButton,
  IslandRow,
  IslandSection,
} from "@aster/ui";

import { Button } from "@/components/ui/button";
import {
  fetch_passkey_rename_available,
  known_passkey_rename_available,
} from "@/components/settings/security/passkey_rename_availability";
import { StepUpModal } from "@/components/settings/step_up_modal";
import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { show_toast } from "@/components/toast/simple_toast";
import { held_of } from "@/services/guard/held_outcome";
import { Input } from "@/components/ui/input";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import {
  peek_view_cache,
  use_cached_view,
  use_remember_view,
} from "@/lib/view_cache";
import { use_i18n } from "@/lib/i18n/context";
import { is_desktop } from "@/native/invoke_bridge";
import {
  list_hardware_keys,
  initiate_hardware_key_registration,
  perform_webauthn_registration,
  remove_hardware_key,
  rename_hardware_key,
  RENAME_UNAVAILABLE_CODE,
  is_webauthn_supported,
  HardwareKeyInfo,
  type HardwareKeyRegistrationOptions,
} from "@/services/api/webauthn";
import {
  STEP_UP_REQUIRED_CODE,
  is_reauth_required,
  to_reauth_proof,
  type ReauthProof,
  type StepUpCredentials,
} from "@/services/api/step_up";
import {
  SECURITY_KEY_PROMPT_ERROR,
  describe_security_key_error,
} from "@/services/api/webauthn_errors";
import { app_locale, get_display_time_zone } from "@/utils/date_format";
import { is_composing } from "@/utils/ime";

const CONFIRMED_OPTIONS_MAX_AGE_MS = 100_000;

interface ConfirmedRegistrationOptions {
  options: HardwareKeyRegistrationOptions;
  confirmed_at: number;
}

export function HardwareKeysSection() {
  const { t } = use_i18n();
  const cached_keys = use_cached_view<HardwareKeyInfo[]>("hardware_keys");
  const [keys, set_keys] = useState<HardwareKeyInfo[]>(() => cached_keys ?? []);
  const [rename_available, set_rename_available] = useState(
    known_passkey_rename_available,
  );
  const [is_loading, set_is_loading] = useState(!cached_keys);
  const [is_registering, set_is_registering] = useState(false);
  const [load_failed, set_load_failed] = useState(false);

  use_remember_view("hardware_keys", keys, !is_loading && !load_failed);
  const [show_add_modal, set_show_add_modal] = useState(false);
  const [key_name, set_key_name] = useState("");
  const [removing_key_id, set_removing_key_id] = useState<string | null>(null);
  const [editing_key_id, set_editing_key_id] = useState<string | null>(null);
  const [rename_draft, set_rename_draft] = useState("");
  const [is_saving_rename, set_is_saving_rename] = useState(false);
  const [pending_delete, set_pending_delete] = useState<HardwareKeyInfo | null>(
    null,
  );
  const [step_up_key_id, set_step_up_key_id] = useState<string | null>(null);
  const [register_step_up, set_register_step_up] = useState(false);
  const [confirmed_options, set_confirmed_options] =
    useState<ConfirmedRegistrationOptions | null>(null);

  const recheck_rename = useCallback(async () => {
    set_rename_available(await fetch_passkey_rename_available());
  }, []);

  const fetch_keys = useCallback(async (silent = false) => {
    if (!silent) {
      set_is_loading(peek_view_cache("hardware_keys") === undefined);
    }
    const response = await list_hardware_keys();

    if (response.data) {
      set_keys(response.data.keys ?? []);
      set_load_failed(false);
    } else {
      set_load_failed(true);
    }
    set_is_loading(false);
  }, []);

  useEffect(() => {
    fetch_keys();
  }, [fetch_keys]);

  useEffect(() => {
    void recheck_rename();
  }, [keys, recheck_rename]);

  useEffect(() => {
    if (!rename_available) set_editing_key_id(null);
  }, [rename_available]);

  const run_register = async (
    prefetched_options?: HardwareKeyRegistrationOptions,
  ) => {
    if (!webauthn_supported) {
      show_toast(t("auth.webauthn_not_supported"), "error");

      return;
    }

    set_is_registering(true);

    const options_response: ApiResponse<HardwareKeyRegistrationOptions> =
      prefetched_options
        ? { data: prefetched_options }
        : await initiate_hardware_key_registration();

    if (
      !prefetched_options &&
      options_response.server_code === STEP_UP_REQUIRED_CODE
    ) {
      set_is_registering(false);
      set_register_step_up(true);

      return;
    }

    if (options_response.error || !options_response.data) {
      show_toast(
        options_response.error || t("common.something_went_wrong"),
        "error",
      );
      set_is_registering(false);

      return;
    }

    let result;

    try {
      result = await perform_webauthn_registration(
        options_response.data,
        key_name || null,
      );
    } catch (error) {
      show_toast(describe_security_key_error(error, "register", 0, 0), "error");
      set_is_registering(false);

      return;
    }

    if (result.error) {
      if (result.server_code !== SECURITY_KEY_PROMPT_ERROR) {
        set_confirmed_options(null);
      }
      show_toast(result.error, "error");
      set_is_registering(false);

      return;
    }

    show_toast(t("settings.security_key_registered"), "success");

    if (result.data?.name_not_saved) {
      show_toast(t("passkeys.name_not_saved"), "info");
    }

    if (result.data?.other_sessions_revoked) {
      show_toast(t("passkeys.other_devices_signed_out"), "info");
    }

    set_is_registering(false);
    set_show_add_modal(false);
    set_confirmed_options(null);
    set_key_name("");
    fetch_keys(true);
  };

  const handle_register = () => {
    if (!confirmed_options) {
      void run_register();

      return;
    }

    if (
      Date.now() - confirmed_options.confirmed_at >
      CONFIRMED_OPTIONS_MAX_AGE_MS
    ) {
      set_confirmed_options(null);
      show_toast(t("common.security_key_confirmation_expired"), "error");
      set_register_step_up(true);

      return;
    }

    void run_register(confirmed_options.options);
  };

  const handle_register_step_up_confirm = async (
    credentials: StepUpCredentials,
  ) => {
    const options_response = await initiate_hardware_key_registration(
      to_reauth_proof(credentials),
    );

    if (!options_response.data) {
      throw new Error(options_response.error || t("errors.generic"));
    }
    set_confirmed_options({
      options: options_response.data,
      confirmed_at: Date.now(),
    });
    set_register_step_up(false);
  };

  const handle_remove = async (key_id: string, credentials?: ReauthProof) => {
    set_removing_key_id(key_id);
    const response = await remove_hardware_key(key_id, credentials);

    set_removing_key_id(null);
    set_pending_delete(null);

    if (held_of(response)) {
      set_step_up_key_id(null);

      return;
    }
    if (!credentials && is_reauth_required(response.server_code)) {
      set_step_up_key_id(key_id);

      return;
    }

    if (response.error) {
      if (credentials) throw new Error(response.error);
      show_toast(response.error, "error");

      return;
    }

    show_toast(t("settings.security_key_removed"), "success");
    set_keys((prev) => prev.filter((k) => k.id !== key_id));
    set_step_up_key_id(null);
  };

  const start_rename = (key: HardwareKeyInfo) => {
    set_rename_draft(key.name_encrypted ?? "");
    set_editing_key_id(key.id);
  };

  const cancel_rename = () => {
    set_editing_key_id(null);
    set_rename_draft("");
  };

  const save_rename = async (key: HardwareKeyInfo) => {
    const key_id = key.id;
    const trimmed = rename_draft.trim() || null;

    if (trimmed === (key.name_encrypted?.trim() || null)) {
      cancel_rename();

      return;
    }

    set_is_saving_rename(true);
    const resp = await rename_hardware_key(key_id, trimmed);

    set_is_saving_rename(false);
    if (resp.error) {
      show_toast(resp.error, "error");
      if (resp.server_code === RENAME_UNAVAILABLE_CODE) {
        cancel_rename();
        void recheck_rename();
      }
    } else {
      set_keys((prev) =>
        prev.map((k) =>
          k.id === key_id ? { ...k, name_encrypted: trimmed } : k,
        ),
      );
      set_editing_key_id(null);
      show_toast(t("passkeys.rename_saved"), "success");
    }
  };

  const handle_close_modal = () => {
    if (!is_registering) {
      set_show_add_modal(false);
      set_confirmed_options(null);
      set_key_name("");
    }
  };

  const format_date = (date_str: string) => {
    return new Date(date_str).toLocaleDateString(app_locale(), {
      timeZone: get_display_time_zone(),
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const webauthn_supported = is_webauthn_supported();

  return (
    <>
      <IslandSection
        bare
        description={t("settings.security_keys_description")}
        icon={<KeyIcon />}
        title={t("settings.security_keys")}
        trailing={
          webauthn_supported && !is_desktop() ? (
            <Button
              disabled={is_registering}
              variant="secondary"
              onClick={() => set_show_add_modal(true)}
            >
              <PlusIcon className="w-4 h-4 me-1.5" />
              {t("settings.add_security_key")}
            </Button>
          ) : undefined
        }
      >
        {is_desktop() && (
          <p className="text-xs text-txt-muted">
            {t("settings.security_keys_desktop_note")}
          </p>
        )}

        {is_loading ? (
          <Island aria-hidden="true" className="h-16 animate-pulse" />
        ) : keys.length === 0 ? (
          load_failed ? (
            <IslandEmpty
              action={
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => fetch_keys()}
                >
                  {t("common.retry")}
                </Button>
              }
              title={t("common.something_went_wrong_try_again")}
            />
          ) : (
            <IslandEmpty
              icon={<KeyIcon />}
              title={t("settings.no_security_keys")}
            />
          )
        ) : (
          <Island divided>
            {keys.map((key) =>
              rename_available && editing_key_id === key.id ? (
                <IslandRow
                  key={key.id}
                  icon={<KeyIcon />}
                  label={
                    <span className="flex flex-wrap items-center gap-2">
                      <Input
                        autoFocus
                        className="!w-44 font-medium"
                        maxLength={100}
                        placeholder={t("settings.key_name_placeholder")}
                        size="sm"
                        type="text"
                        value={rename_draft}
                        onChange={(e) => set_rename_draft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !is_composing(e))
                            save_rename(key);
                          if (e.key === "Escape") cancel_rename();
                        }}
                      />
                      <Button
                        disabled={is_saving_rename}
                        is_loading={is_saving_rename}
                        size="md"
                        variant="depth"
                        onClick={() => save_rename(key)}
                      >
                        {t("common.save")}
                      </Button>
                      <Button size="md" variant="ghost" onClick={cancel_rename}>
                        {t("common.cancel")}
                      </Button>
                    </span>
                  }
                />
              ) : (
                <IslandRow
                  key={key.id}
                  description={
                    <>
                      {t("settings.registered")}:{" "}
                      {format_date(key.registered_at)}
                      {key.last_used
                        ? `. ${t("settings.last_used")}: ${format_date(key.last_used)}`
                        : `. ${t("settings.never_used")}`}
                    </>
                  }
                  icon={<KeyIcon />}
                  label={
                    key.name_encrypted ||
                    t(
                      key.is_passkey
                        ? "passkeys.unnamed_passkey"
                        : "passkeys.unnamed_security_key",
                    )
                  }
                  trailing={
                    <span className="flex items-center gap-1">
                      {rename_available && (
                        <IslandIconButton
                          label={t("passkeys.rename")}
                          size="sm"
                          title={t("passkeys.rename")}
                          onClick={() => start_rename(key)}
                        >
                          <PencilIcon className="w-4 h-4" />
                        </IslandIconButton>
                      )}
                      <IslandIconButton
                        className="trash_btn text-txt-secondary hover:text-txt-primary"
                        disabled={removing_key_id === key.id}
                        label={t("common.delete")}
                        size="sm"
                        onClick={() => set_pending_delete(key)}
                      >
                        <TrashIcon className="w-4 h-4" />
                      </IslandIconButton>
                    </span>
                  }
                />
              ),
            )}
          </Island>
        )}

        {!is_loading && !webauthn_supported && (
          <p className="text-sm text-txt-muted">
            {t("auth.webauthn_not_supported")}
          </p>
        )}
      </IslandSection>

      <Modal
        close_on_overlay={!is_registering}
        is_open={show_add_modal && !register_step_up}
        on_close={handle_close_modal}
        show_close_button={!is_registering}
        size="sm"
      >
        <ModalHeader>
          <ModalTitle>{t("settings.add_security_key")}</ModalTitle>
          <ModalDescription>
            {confirmed_options
              ? t("common.security_key_add_ready")
              : t("settings.name_your_key")}
          </ModalDescription>
        </ModalHeader>
        <ModalBody>
          <Input
            maxLength={100}
            placeholder={t("settings.key_name_placeholder")}
            type="text"
            value={key_name}
            onChange={(e) => set_key_name(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !is_registering) handle_register();
            }}
          />
        </ModalBody>
        <ModalFooter>
          <Button
            disabled={is_registering}
            variant="outline"
            onClick={handle_close_modal}
          >
            {t("common.cancel")}
          </Button>
          <Button
            disabled={is_registering}
            is_loading={is_registering}
            variant="depth"
            onClick={handle_register}
          >
            {t("common.continue")}
          </Button>
        </ModalFooter>
      </Modal>

      <ConfirmModal
        hide_dont_ask
        confirm_text={t("common.delete")}
        confirm_variant="destructive"
        description={t("passkeys.delete_security_key_description", {
          name:
            pending_delete?.name_encrypted ||
            t("passkeys.unnamed_security_key"),
        })}
        dont_ask={false}
        on_cancel={() => set_pending_delete(null)}
        on_confirm={() => {
          if (pending_delete) void handle_remove(pending_delete.id);
        }}
        on_dont_ask_change={() => {}}
        show={!!pending_delete}
        title={t("passkeys.delete_security_key_title")}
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
        title={t("passkeys.delete_security_key_title")}
      />

      <StepUpModal
        allow_security_key
        confirm_label={t("common.continue")}
        description={t("common.step_up_description")}
        is_open={register_step_up}
        on_close={() => set_register_step_up(false)}
        on_confirm={handle_register_step_up_confirm}
        security_key_hint={t("common.security_key_add_step_up_hint")}
        title={t("passkeys.add_security_key")}
      />
    </>
  );
}
