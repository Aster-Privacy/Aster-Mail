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
import type {
  I18nTranslate,
  TlsMethod,
} from "@/components/settings/hooks/external_accounts_utils";

import { useState, useCallback, useMemo, useRef } from "react";

import {
  clamp_timeout,
  normalize_app_password,
  sanitize_hostname,
} from "@/components/settings/hooks/external_accounts_utils";
import {
  get_provider_preset,
  is_preset_host,
  type ProviderHint,
} from "@/components/settings/external_accounts/provider_presets";
import {
  get_advanced_settings,
  get_connection_settings,
  get_sync_settings,
  type DecryptedExternalAccount,
  type ExternalAccountCredentials,
  type SyncFrequency,
} from "@/services/api/external_accounts";
import { use_external_accounts_test } from "@/components/settings/hooks/use_external_accounts_test";

const IMPLICIT_TLS_PORTS = new Set([993, 995]);
const STARTTLS_PORTS = new Set([143, 110]);

export function use_external_accounts_form(t: I18nTranslate) {
  const [show_add_form, set_show_add_form] = useState(false);
  const [editing_account, set_editing_account] =
    useState<DecryptedExternalAccount | null>(null);
  const [is_submitting, set_is_submitting] = useState(false);
  const is_oauth_account = editing_account?.protocol === "oauth_imap";
  const [form_visible, set_form_visible] = useState(false);

  const [form_email, set_form_email] = useState("");
  const [form_display_name, set_form_display_name] = useState("");
  const [form_protocol, set_form_protocol] = useState<"imap" | "pop3">("imap");
  const [form_host, set_form_host] = useState("");
  const [form_port, set_form_port] = useState(993);
  const [form_username, set_form_username] = useState("");
  const [form_password, set_form_password] = useState("");
  const [form_use_tls, set_form_use_tls] = useState(true);
  const [form_label_name, set_form_label_name] = useState("");
  const [form_label_color, set_form_label_color] = useState("#3B82F6");
  const [show_password, set_show_password] = useState(false);

  const [form_smtp_host, set_form_smtp_host] = useState("");
  const [form_smtp_port, set_form_smtp_port] = useState(587);
  const [form_smtp_username, set_form_smtp_username] = useState("");
  const [form_smtp_password, set_form_smtp_password] = useState("");
  const [show_smtp_password, set_show_smtp_password] = useState(false);
  const [form_smtp_use_tls, set_form_smtp_use_tls] = useState(true);
  const [smtp_same_as_incoming, set_smtp_same_as_incoming] = useState(true);

  const [form_sync_frequency, set_form_sync_frequency] =
    useState<SyncFrequency>("15m");
  const [form_import_existing, set_form_import_existing] = useState(false);
  const [form_provider_hint, set_form_provider_hint] =
    useState<ProviderHint | null>(null);
  const [form_sync_since_date, set_form_sync_since_date] = useState<
    string | null
  >(null);

  const [show_advanced, set_show_advanced] = useState(false);
  const [form_tls_method, set_form_tls_method] = useState<TlsMethod>("auto");
  const [form_connection_timeout, set_form_connection_timeout] = useState(30);

  const [has_stored_password, set_has_stored_password] = useState(false);
  const [has_stored_smtp_password, set_has_stored_smtp_password] =
    useState(false);
  const [prefill_failed, set_prefill_failed] = useState(false);
  const [is_loading_account_settings, set_is_loading_account_settings] =
    useState(false);
  const prefill_request_ref = useRef(0);

  const get_effective_smtp_host = useCallback(
    () =>
      form_smtp_host.trim() !== "" ? form_smtp_host.trim() : form_host.trim(),
    [form_host, form_smtp_host],
  );
  const get_effective_smtp_port = useCallback(
    () => form_smtp_port,
    [form_smtp_port],
  );
  const get_effective_smtp_username = useCallback(
    () =>
      smtp_same_as_incoming ? form_username.trim() : form_smtp_username.trim(),
    [smtp_same_as_incoming, form_username, form_smtp_username],
  );
  const get_effective_smtp_password = useCallback(
    () =>
      smtp_same_as_incoming
        ? normalize_app_password(form_host, form_password)
        : normalize_app_password(form_smtp_host, form_smtp_password),
    [
      smtp_same_as_incoming,
      form_host,
      form_password,
      form_smtp_host,
      form_smtp_password,
    ],
  );
  const get_effective_smtp_use_tls = useCallback(
    () =>
      smtp_same_as_incoming && form_smtp_host.trim() === ""
        ? form_use_tls
        : form_smtp_use_tls,
    [smtp_same_as_incoming, form_smtp_host, form_use_tls, form_smtp_use_tls],
  );

  const build_credentials = useCallback(
    (): ExternalAccountCredentials => ({
      host: sanitize_hostname(form_host),
      port: form_port,
      username: form_username.trim(),
      password: normalize_app_password(form_host, form_password),
      use_tls: form_use_tls,
      smtp_host:
        form_smtp_host.trim() !== ""
          ? sanitize_hostname(form_smtp_host)
          : sanitize_hostname(form_host),
      smtp_port: form_smtp_port,
      smtp_username: smtp_same_as_incoming
        ? form_username.trim()
        : form_smtp_username.trim(),
      smtp_password: smtp_same_as_incoming
        ? normalize_app_password(form_host, form_password)
        : normalize_app_password(form_smtp_host, form_smtp_password),
    }),
    [
      form_host,
      form_port,
      form_username,
      form_password,
      form_use_tls,
      smtp_same_as_incoming,
      form_smtp_host,
      form_smtp_port,
      form_smtp_username,
      form_smtp_password,
    ],
  );

  const fields = useMemo(
    () => ({
      form_email,
      form_host,
      form_port,
      form_username,
      form_password,
      form_protocol,
      form_use_tls,
      form_smtp_host,
      form_smtp_port,
      form_smtp_username,
      form_smtp_password,
      smtp_same_as_incoming,
      form_label_color,
      form_connection_timeout,
      has_stored_password,
      has_stored_smtp_password,
      is_oauth_account,
      oauth_account_token: is_oauth_account
        ? (editing_account?.account_token ?? null)
        : null,
    }),
    [
      editing_account,
      is_oauth_account,
      has_stored_password,
      has_stored_smtp_password,
      form_email,
      form_host,
      form_port,
      form_username,
      form_password,
      form_protocol,
      form_use_tls,
      form_smtp_host,
      form_smtp_port,
      form_smtp_username,
      form_smtp_password,
      smtp_same_as_incoming,
      form_label_color,
      form_connection_timeout,
    ],
  );

  const smtp_effective = useMemo(
    () => ({
      get_effective_smtp_host,
      get_effective_smtp_port,
      get_effective_smtp_username,
      get_effective_smtp_password,
      get_effective_smtp_use_tls,
    }),
    [
      get_effective_smtp_host,
      get_effective_smtp_port,
      get_effective_smtp_username,
      get_effective_smtp_password,
      get_effective_smtp_use_tls,
    ],
  );

  const test_hook = use_external_accounts_test(
    t,
    fields,
    smtp_effective,
    build_credentials,
  );

  const clear_sensitive_form_fields = useCallback(() => {
    set_form_password("");
    set_form_smtp_password("");
    set_show_password(false);
    set_show_smtp_password(false);
  }, []);

  const reset_form = useCallback(() => {
    prefill_request_ref.current += 1;
    set_has_stored_password(false);
    set_has_stored_smtp_password(false);
    set_prefill_failed(false);
    set_is_loading_account_settings(false);
    set_form_email("");
    set_form_display_name("");
    set_form_protocol("imap");
    set_form_host("");
    set_form_port(993);
    set_form_username("");
    set_form_use_tls(true);
    set_form_label_name("");
    set_form_label_color("#3B82F6");
    set_form_smtp_host("");
    set_form_smtp_port(587);
    set_form_smtp_username("");
    set_form_smtp_use_tls(true);
    set_smtp_same_as_incoming(true);
    set_form_sync_frequency("15m");
    set_form_import_existing(false);
    set_form_sync_since_date(null);
    set_show_advanced(false);
    set_form_tls_method("auto");
    set_form_connection_timeout(30);
    clear_sensitive_form_fields();
    test_hook.reset_test_state();
  }, [clear_sensitive_form_fields, test_hook.reset_test_state]);

  const open_add_form = useCallback(
    (options?: { import_existing?: boolean; provider?: ProviderHint }) => {
      reset_form();
      set_form_import_existing(options?.import_existing === true);
      set_form_provider_hint(options?.provider ?? null);
      set_editing_account(null);
      set_show_add_form(true);
      set_form_visible(true);
    },
    [reset_form],
  );

  const close_form = useCallback(() => {
    test_hook.set_is_testing(false);
    test_hook.set_is_testing_smtp(false);
    set_is_submitting(false);
    set_form_visible(false);
    set_show_add_form(false);
    set_editing_account(null);
    set_form_provider_hint(null);
    reset_form();
  }, [reset_form, test_hook.set_is_testing, test_hook.set_is_testing_smtp]);

  const handle_protocol_change = useCallback(
    (protocol: "imap" | "pop3") => {
      set_form_protocol(protocol);
      set_form_port(protocol === "imap" ? 993 : 995);
      test_hook.clear_test_results();
    },
    [test_hook.clear_test_results],
  );

  const apply_provider_preset = useCallback(
    (email: string) => {
      if (form_host !== "" && !is_preset_host(form_host)) return;

      const preset = get_provider_preset(email, form_provider_hint);

      if (!preset) {
        if (form_host === "") return;

        set_form_host("");
        set_form_port(form_protocol === "pop3" ? 995 : 993);
        set_form_use_tls(true);
        set_form_smtp_host("");
        set_form_smtp_port(587);
        set_form_smtp_use_tls(true);

        return;
      }

      set_form_host(preset.host);
      set_form_port(preset.port);
      set_form_use_tls(preset.use_tls);
      set_form_smtp_host(preset.smtp_host);
      set_form_smtp_port(preset.smtp_port);
      set_form_smtp_use_tls(preset.use_tls);
    },
    [form_host, form_protocol, form_provider_hint],
  );

  const handle_email_change = useCallback(
    (email: string) => {
      set_form_email(email);
      if (!editing_account) {
        set_form_username(email);
        apply_provider_preset(email);
      }
      if (!form_label_name || form_label_name === form_email) {
        set_form_label_name(email);
      }
      if (smtp_same_as_incoming && !editing_account) {
        set_form_smtp_username(email);
      }
      test_hook.clear_test_results();
    },
    [
      editing_account,
      form_label_name,
      form_email,
      smtp_same_as_incoming,
      apply_provider_preset,
      test_hook.clear_test_results,
    ],
  );

  const handle_host_change = useCallback(
    (value: string) => {
      set_form_host(value);
      test_hook.clear_test_results();
    },
    [test_hook.clear_test_results],
  );

  const handle_port_change = useCallback(
    (value: string) => {
      if (value === "") {
        set_form_port(0);
      } else {
        const parsed = parseInt(value, 10);

        if (!Number.isNaN(parsed)) {
          const clamped = Math.max(0, Math.min(65535, parsed));

          set_form_port(clamped);
          if (IMPLICIT_TLS_PORTS.has(clamped)) {
            set_form_use_tls(true);
          } else if (STARTTLS_PORTS.has(clamped)) {
            set_form_use_tls(false);
          }
        }
      }
      test_hook.clear_test_results();
    },
    [test_hook.clear_test_results],
  );

  const handle_username_change = useCallback(
    (value: string) => {
      set_form_username(value);
      test_hook.clear_test_results();
    },
    [test_hook.clear_test_results],
  );

  const handle_password_change = useCallback(
    (value: string) => {
      set_form_password(value);
      test_hook.clear_test_results();
    },
    [test_hook.clear_test_results],
  );

  const handle_smtp_host_change = useCallback(
    (value: string) => {
      set_form_smtp_host(value);
      test_hook.clear_smtp_test_result();
    },
    [test_hook.clear_smtp_test_result],
  );

  const handle_smtp_port_change = useCallback(
    (value: string) => {
      if (value === "") {
        set_form_smtp_port(0);
      } else {
        const parsed = parseInt(value, 10);

        if (!Number.isNaN(parsed)) {
          set_form_smtp_port(Math.max(0, Math.min(65535, parsed)));
        }
      }
      test_hook.clear_smtp_test_result();
    },
    [test_hook.clear_smtp_test_result],
  );

  const handle_smtp_username_change = useCallback(
    (value: string) => {
      set_form_smtp_username(value);
      test_hook.clear_smtp_test_result();
    },
    [test_hook.clear_smtp_test_result],
  );

  const handle_smtp_password_change = useCallback(
    (value: string) => {
      set_form_smtp_password(value);
      test_hook.clear_smtp_test_result();
    },
    [test_hook.clear_smtp_test_result],
  );

  const handle_label_color_change = useCallback((value: string) => {
    if (value.startsWith("#") && value.length <= 7) {
      set_form_label_color(value);
    }
  }, []);

  const handle_label_color_input = useCallback((value: string) => {
    const trimmed = value.trim();

    if (trimmed === "" || trimmed === "#") {
      set_form_label_color(trimmed || "#");

      return;
    }

    if (/^#[0-9a-fA-F]{0,6}$/.test(trimmed)) {
      set_form_label_color(trimmed);
    }
  }, []);

  const handle_smtp_same_toggle = useCallback(
    (checked: boolean | "indeterminate") => {
      const is_same = checked === true;

      set_smtp_same_as_incoming(is_same);
      test_hook.clear_smtp_test_result();
    },
    [test_hook.clear_smtp_test_result],
  );

  const handle_connection_timeout_change = useCallback((value: string) => {
    set_form_connection_timeout(clamp_timeout(parseInt(value, 10)));
  }, []);

  const prefill_account_settings = useCallback(
    async (account_token: string, request_id: number, is_oauth: boolean) => {
      const is_current = () =>
        prefill_request_ref.current === request_id &&
        test_hook.is_mounted_ref.current;

      set_is_loading_account_settings(true);
      set_prefill_failed(false);

      try {
        const [connection, sync, advanced] = await Promise.all([
          is_oauth
            ? Promise.resolve({ data: undefined, error: undefined })
            : get_connection_settings(account_token),
          get_sync_settings(account_token),
          get_advanced_settings(account_token),
        ]);

        if (!is_current()) return;

        if (connection.error || sync.error || advanced.error) {
          set_prefill_failed(true);
        }

        if (connection.data) {
          const settings = connection.data;

          set_form_host(settings.host);
          set_form_port(settings.port);
          set_form_username(settings.username);
          set_form_use_tls(settings.use_tls);
          set_has_stored_password(settings.has_password);
          set_has_stored_smtp_password(settings.has_smtp_password);

          const smtp_matches_incoming =
            settings.smtp_host === settings.host &&
            settings.smtp_username === settings.username &&
            settings.smtp_port === 587;

          set_smtp_same_as_incoming(smtp_matches_incoming);
          set_form_smtp_host(settings.smtp_host);
          set_form_smtp_port(settings.smtp_port);
          set_form_smtp_username(settings.smtp_username);
        }

        if (sync.data) {
          set_form_sync_frequency(sync.data.sync_frequency);
          set_form_sync_since_date(sync.data.sync_since_date ?? null);
          test_hook.set_selected_folders(
            sync.data.sync_folders.length > 0
              ? sync.data.sync_folders
              : ["INBOX"],
          );
        }

        if (advanced.data) {
          set_form_tls_method(advanced.data.tls_method);
          set_form_connection_timeout(
            clamp_timeout(advanced.data.connection_timeout_seconds),
          );
        }
      } catch (error) {
        if (is_current()) set_prefill_failed(true);
        if (import.meta.env.DEV) console.error(error);
      } finally {
        if (is_current()) {
          set_is_loading_account_settings(false);
        }
      }
    },
    [test_hook.is_mounted_ref, test_hook.set_selected_folders],
  );

  const handle_edit = useCallback(
    (account: DecryptedExternalAccount) => {
      prefill_request_ref.current += 1;
      const request_id = prefill_request_ref.current;

      const preset = get_provider_preset(account.email);

      set_editing_account(account);
      set_form_email(account.email);
      set_form_display_name(account.display_name);
      set_form_protocol(account.protocol === "pop3" ? "pop3" : "imap");
      set_form_host(account.protocol === "pop3" ? "" : (preset?.host ?? ""));
      set_form_port(account.protocol === "imap" ? (preset?.port ?? 993) : 995);
      set_form_username(account.email);
      set_form_password("");
      set_form_use_tls(true);
      set_form_label_name(account.label_name);
      set_form_label_color(account.label_color || "#3B82F6");
      set_show_password(false);
      set_form_smtp_host(preset?.smtp_host ?? "");
      set_form_smtp_port(preset?.smtp_port ?? 587);
      set_form_smtp_username(account.email);
      set_form_smtp_password("");
      set_show_smtp_password(false);
      set_form_smtp_use_tls(true);
      set_smtp_same_as_incoming(true);
      set_form_sync_frequency("15m");
      set_form_import_existing(false);
      set_form_sync_since_date(null);
      set_show_advanced(false);
      set_form_tls_method("auto");
      set_form_connection_timeout(30);
      set_has_stored_password(false);
      set_has_stored_smtp_password(false);
      set_show_add_form(true);
      set_form_visible(true);

      void prefill_account_settings(
        account.account_token,
        request_id,
        account.protocol === "oauth_imap",
      );
    },
    [prefill_account_settings],
  );

  const retry_prefill = useCallback(() => {
    const account = editing_account;

    if (!account) return;

    prefill_request_ref.current += 1;

    void prefill_account_settings(
      account.account_token,
      prefill_request_ref.current,
      account.protocol === "oauth_imap",
    );
  }, [editing_account, prefill_account_settings]);

  const is_form_busy =
    is_submitting ||
    prefill_failed ||
    is_loading_account_settings ||
    test_hook.is_testing ||
    test_hook.is_testing_smtp;

  const truncated_folders = useMemo(() => {
    const max_display = 200;

    return test_hook.available_folders.slice(0, max_display);
  }, [test_hook.available_folders]);

  const active_preset = useMemo(
    () =>
      editing_account
        ? null
        : get_provider_preset(form_email, form_provider_hint),
    [editing_account, form_email, form_provider_hint],
  );

  return {
    show_add_form,
    editing_account,
    is_oauth_account,
    is_submitting,
    set_is_submitting,
    is_testing: test_hook.is_testing,
    test_result: test_hook.test_result,
    form_visible,
    form_email,
    form_display_name,
    set_form_display_name,
    form_protocol,
    form_host,
    form_port,
    form_username,
    form_password,
    form_use_tls,
    set_form_use_tls,
    form_label_name,
    set_form_label_name,
    form_label_color,
    set_form_label_color,
    show_password,
    set_show_password,
    form_smtp_host,
    form_smtp_port,
    form_smtp_username,
    form_smtp_password,
    show_smtp_password,
    set_show_smtp_password,
    form_smtp_use_tls,
    set_form_smtp_use_tls,
    smtp_same_as_incoming,
    is_testing_smtp: test_hook.is_testing_smtp,
    smtp_test_result: test_hook.smtp_test_result,
    form_sync_frequency,
    set_form_sync_frequency,
    form_import_existing,
    set_form_import_existing,
    form_sync_since_date,
    available_folders: test_hook.available_folders,
    selected_folders: test_hook.selected_folders,
    is_fetching_folders: test_hook.is_fetching_folders,
    has_fetched_folders: test_hook.has_fetched_folders,
    show_advanced,
    set_show_advanced,
    form_tls_method,
    set_form_tls_method,
    form_connection_timeout,
    is_mounted_ref: test_hook.is_mounted_ref,
    has_stored_password,
    has_stored_smtp_password,
    is_loading_account_settings,
    prefill_failed,
    retry_prefill,
    is_form_busy,
    truncated_folders,
    open_add_form,
    close_form,
    validate_form: test_hook.validate_form,
    build_credentials,
    handle_protocol_change,
    handle_email_change,
    active_preset,
    handle_host_change,
    handle_port_change,
    handle_username_change,
    handle_password_change,
    handle_smtp_host_change,
    handle_smtp_port_change,
    handle_smtp_username_change,
    handle_smtp_password_change,
    handle_smtp_same_toggle,
    handle_connection_timeout_change,
    handle_test_connection: test_hook.handle_test_connection,
    handle_test_smtp: test_hook.handle_test_smtp,
    handle_fetch_folders: test_hook.handle_fetch_folders,
    handle_folder_toggle: test_hook.handle_folder_toggle,
    handle_label_color_change,
    handle_label_color_input,
    handle_edit,
  };
}
