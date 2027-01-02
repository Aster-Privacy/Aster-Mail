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
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";
import type { OAuthFolderPickerResult } from "@/components/settings/oauth_folder_picker_modal";
import type { ProviderHint } from "@/components/settings/external_accounts/provider_presets";
import type { MailProvider } from "@/lib/onboarding/provider_recognition";

import { useEffect, useRef, useState } from "react";

import { use_connect_provider } from "@/components/settings/connect_provider_modal";
import { use_external_accounts } from "@/components/settings/hooks/use_external_accounts";
import { is_email_shape } from "@/lib/email_shape";
import { save_import_start } from "@/services/external_account_setup";
import { is_syncing } from "@/services/sync_manager";

const PASSWORD_HINTS: Partial<Record<MailProvider, ProviderHint>> = {
  gmail: "google",
  yahoo: "yahoo",
  icloud: "icloud",
};

const PASSWORD_REFUSED = /auth|credential|password|login/i;

const same_address = (left: string, right: string) =>
  left.trim().toLowerCase() === right.trim().toLowerCase();

export function use_setup_import(
  reg: UseRegistrationReturn,
  source: MailProvider,
  provider_name: string,
  is_new_only = false,
) {
  const accounts = use_external_accounts();
  const hint = PASSWORD_HINTS[source];
  const [error, set_error] = useState("");
  const [is_waiting, set_is_waiting] = useState(false);
  const is_testing_ref = useRef(false);
  const submitted_ref = useRef("");
  const confirmed_ref = useRef("");
  const {
    show_add_form,
    open_add_form,
    set_form_import_existing,
    test_result,
    handle_submit,
  } = accounts;

  const start = (id: string) =>
    reg.set_import_account((current) =>
      current?.id === id ? current : { id, provider_name, is_new_only },
    );

  const resume = async (account: (typeof accounts.accounts)[number]) => {
    if (
      account.protocol !== "oauth_imap" &&
      !(await save_import_start(account.account_token, !is_new_only))
    ) {
      set_error(reg.t("auth.setup_bring_failed"));

      return;
    }
    await accounts.handle_sync(account);
    if (is_syncing(account.id)) start(account.id);
    else if (account.protocol !== "oauth_imap") {
      set_error(reg.t("auth.setup_bring_failed"));
    }
  };

  const { is_loading, handle_connect } = use_connect_provider({
    provider: "microsoft",
    await_setup: true,
    stay_on_page: true,
    on_close: accounts.close_microsoft_connect,
    on_error: (message) =>
      set_error(
        message === reg.t("auth.setup_bring_popup")
          ? message
          : reg.t("auth.setup_bring_sign_in_failed"),
      ),
    on_limit: () => set_error(reg.t("auth.setup_bring_limit")),
    on_oauth_success: () => {
      set_is_waiting(true);
      accounts.handle_microsoft_connected();
    },
  });

  useEffect(() => {
    if (hint && !show_add_form) {
      open_add_form({ import_existing: !is_new_only, provider: hint });
    }
  }, [hint, show_add_form, open_add_form, is_new_only]);

  useEffect(() => {
    set_form_import_existing(!is_new_only);
  }, [is_new_only, set_form_import_existing]);

  useEffect(() => {
    if (!test_result || !is_testing_ref.current) return;
    is_testing_ref.current = false;
    if (test_result.success) {
      submitted_ref.current = accounts.form_email;
      void handle_submit();

      return;
    }
    set_error(
      PASSWORD_REFUSED.test(test_result.message)
        ? reg.t("auth.setup_bring_password_refused")
        : reg.t("auth.setup_bring_failed"),
    );
  }, [test_result]);

  useEffect(() => {
    if (!accounts.add_failure) return;
    submitted_ref.current = "";
    set_error(
      reg.t(
        accounts.add_failure === "limit"
          ? "auth.setup_bring_limit"
          : "auth.setup_bring_sign_in_failed",
      ),
    );
  }, [accounts.add_failure]);

  useEffect(() => {
    const running = accounts.accounts.find(
      (account) =>
        account.last_sync_status === "syncing" ||
        (submitted_ref.current !== "" &&
          same_address(account.email, submitted_ref.current)),
    );

    if (running) {
      start(running.id);

      return;
    }
    const restored = accounts.accounts.find(
      (account) => account.id === reg.import_account?.id,
    );

    if (restored?.last_sync_at && !is_syncing(restored.id)) {
      reg.set_import_account(
        (current) => current && { ...current, is_finished: true },
      );
    }
  }, [accounts.accounts]);

  useEffect(() => {
    if (accounts.picker_account) {
      set_is_waiting(false);

      return;
    }
    if (confirmed_ref.current) start(confirmed_ref.current);
  }, [accounts.picker_account]);

  useEffect(() => {
    if (!is_waiting) return;
    const timer = window.setTimeout(() => {
      set_is_waiting(false);
      set_error(reg.t("auth.setup_bring_sign_in_failed"));
    }, 60_000);

    return () => window.clearTimeout(timer);
  }, [is_waiting]);

  const connect_password = () => {
    const email = accounts.form_email.trim();

    if (!is_email_shape(email)) {
      set_error(reg.t("settings.valid_email_required"));

      return;
    }
    if (!accounts.form_password.trim()) {
      set_error(reg.t("settings.password_required"));

      return;
    }
    set_error("");
    const existing = accounts.accounts.find((account) =>
      same_address(account.email, email),
    );

    if (existing) {
      void resume(existing);

      return;
    }
    is_testing_ref.current = true;
    void accounts.handle_test_connection();
  };

  const connect_outlook = () => {
    set_error("");
    const unfinished = accounts.accounts.find(
      (account) => account.protocol === "oauth_imap" && !account.last_sync_at,
    );

    if (unfinished) {
      void resume(unfinished);

      return;
    }
    accounts.open_microsoft_connect();
    void handle_connect();
  };

  return {
    needs_password: !!hint,
    app_password_url: accounts.active_preset?.app_password_url,
    email: accounts.form_email,
    password: accounts.form_password,
    set_email: (value: string) => {
      set_error("");
      accounts.handle_email_change(value);
    },
    set_password: (value: string) => {
      set_error("");
      accounts.handle_password_change(value);
    },
    error,
    is_busy:
      accounts.is_testing || accounts.is_submitting || is_loading || is_waiting,
    connect: hint ? connect_password : connect_outlook,
    picker_token: accounts.picker_account?.account_token ?? null,
    is_applying: accounts.is_applying_selection,
    cancel_picker: () => {
      confirmed_ref.current = "";
      accounts.close_picker();
    },
    confirm_picker: (result: OAuthFolderPickerResult) => {
      confirmed_ref.current = accounts.picker_account?.id ?? "";
      void accounts.handle_picker_confirm(result);
    },
  };
}
