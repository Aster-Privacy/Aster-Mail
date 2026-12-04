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
import type { TranslationKey } from "@/lib/i18n/types";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  ArrowDownTrayIcon,
  ChatBubbleLeftRightIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";
import {
  Button,
  Checkbox,
  IslandRow,
  IslandSection,
  IslandSections,
  Skeleton,
} from "@aster/ui";

import { ImportModal } from "../import_modal";
import {
  ConnectProviderModal,
  type ConnectProvider,
} from "../connect_provider_modal";

import { GmailSyncModal } from "./gmail_sync_modal";
import { ConnectedAccountCard } from "./connected_account";
import { ImportJobCard } from "./job_card";
import { OAUTH_PROVIDERS, PROVIDERS, PROVIDER_TO_OAUTH } from "./providers";

import { ConfirmModal } from "@/components/email/inbox/inbox_confirmation_dialog";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert_dialog";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import {
  list_import_jobs,
  delete_import_job,
  type ImportJob,
  type ImportSource,
} from "@/services/api/email_import";
import {
  list_external_accounts,
  trigger_sync,
  cancel_sync,
  delete_external_account,
  get_sync_progress,
  purge_external_account_mail,
  type DecryptedExternalAccount,
} from "@/services/api/external_accounts";
import { stop_sync_polling } from "@/services/sync_manager";
import { is_job_running } from "@/services/import/job_state";
import { use_folders } from "@/hooks/use_folders";
import { apply_oauth_folder_selection } from "@/services/external_account_setup";
import {
  OAuthFolderPickerModal,
  type OAuthFolderPickerResult,
} from "@/components/settings/oauth_folder_picker_modal";
import { ignore_error } from "@/lib/ignore_error";
import {
  emit_folders_changed,
  emit_mail_changed,
  emit_refresh_requested,
} from "@/hooks/mail_events";
import { note_bulk_mail_removed } from "@/services/search/index_removals";
import { regroup_conversations } from "@/services/import/repair_threads";
import { invalidate_mail_cache } from "@/hooks/email_list_cache";

export function ImportSection() {
  const { t } = use_i18n();
  const { state: folders_state } = use_folders();
  const [selected_provider, set_selected_provider] =
    useState<ImportSource | null>(null);
  const [recent_jobs, set_recent_jobs] = useState<ImportJob[]>([]);
  const [is_loading_jobs, set_is_loading_jobs] = useState(true);
  const [oauth_loading, set_oauth_loading] = useState<string | null>(null);
  const [gmail_sync_open, set_gmail_sync_open] = useState(false);
  const [connect_provider, set_connect_provider] =
    useState<ConnectProvider | null>(null);
  const [connected_accounts, set_connected_accounts] = useState<
    DecryptedExternalAccount[]
  >([]);
  const [is_loading_accounts, set_is_loading_accounts] = useState(true);
  const [jobs_load_failed, set_jobs_load_failed] = useState(false);
  const [accounts_load_failed, set_accounts_load_failed] = useState(false);
  const [syncing_accounts, set_syncing_accounts] = useState<Set<string>>(
    new Set(),
  );
  const [folder_setup_status, set_folder_setup_status] = useState<
    "idle" | "setting_up" | "done" | "error"
  >("idle");
  const [disconnect_token, set_disconnect_token] = useState<string | null>(
    null,
  );
  const [delete_messages_on_disconnect, set_delete_messages_on_disconnect] =
    useState(false);
  const [purging_tokens, set_purging_tokens] = useState<Set<string>>(new Set());
  const setup_account_tokens_ref = useRef<Set<string>>(new Set());
  const oauth_cancelled_ref = useRef(false);
  const oauth_poll_interval_ref = useRef<number | null>(null);
  const oauth_poll_timeout_ref = useRef<number | null>(null);
  const oauth_poll_generation_ref = useRef(0);
  const [oauth_setup_token, set_oauth_setup_token] = useState<string | null>(
    null,
  );
  const [picker_token, set_picker_token] = useState<string | null>(null);

  const deleted_job_ids_ref = useRef<Set<string>>(new Set());
  const [is_regrouping, set_is_regrouping] = useState(false);

  const handle_regroup = useCallback(async () => {
    set_is_regrouping(true);

    try {
      const result = await regroup_conversations();

      if (result.status === "locked") {
        show_toast(t("settings.regroup_conversations_failed"), "error");

        return;
      }

      if (result.linked > 0) {
        invalidate_mail_cache();
        emit_mail_changed();
      }

      show_toast(t("settings.regroup_conversations_done"), "success");
    } catch {
      show_toast(t("settings.regroup_conversations_failed"), "error");
    } finally {
      set_is_regrouping(false);
    }
  }, [t]);

  const load_jobs = useCallback(async (silent = false) => {
    if (!silent) set_is_loading_jobs(true);

    try {
      const response = await list_import_jobs();

      if (response.data) {
        set_recent_jobs(
          response.data.jobs
            .filter((job) => !deleted_job_ids_ref.current.has(job.id))
            .slice(0, 5),
        );
        set_jobs_load_failed(false);
      } else {
        set_jobs_load_failed(true);
      }
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);
      set_jobs_load_failed(true);
    }

    if (!silent) set_is_loading_jobs(false);
  }, []);

  const [pending_delete_job_id, set_pending_delete_job_id] = useState<
    string | null
  >(null);

  const handle_delete_recent_job = useCallback(
    async (id: string) => {
      deleted_job_ids_ref.current.add(id);
      set_recent_jobs((prev) => prev.filter((j) => j.id !== id));
      try {
        const response = await delete_import_job(id);

        if (response.error) {
          if (import.meta.env.DEV) console.error(response.error);
          deleted_job_ids_ref.current.delete(id);
          show_toast(t("common.delete_failed"), "error");
          await load_jobs(true);
        }
      } catch (caught) {
        ignore_error(
          "components/settings/import_section/import_section:ImportSection",
          caught,
        );
        deleted_job_ids_ref.current.delete(id);
        show_toast(t("common.delete_failed"), "error");
        await load_jobs(true);
      }
    },
    [load_jobs, t],
  );

  const load_connected_accounts = useCallback(async () => {
    try {
      const response = await list_external_accounts();

      if (response.data) {
        const oauth_accounts = response.data.filter(
          (a) => a.protocol === "oauth_imap",
        );

        set_connected_accounts(oauth_accounts);
        set_accounts_load_failed(false);
      } else {
        set_accounts_load_failed(true);
      }
    } catch (caught) {
      ignore_error(
        "components/settings/import_section/import_section:ImportSection",
        caught,
      );
      set_accounts_load_failed(true);
    } finally {
      set_is_loading_accounts(false);
    }
  }, []);

  const clear_syncing_account = useCallback((account_token: string) => {
    set_syncing_accounts((prev) => {
      const next = new Set(prev);

      next.delete(account_token);

      return next;
    });
  }, []);

  const run_sync = useCallback(
    async (account_token: string) => {
      const result = await trigger_sync(account_token);

      if (!result.data?.success) {
        show_toast(
          result.data?.message || result.error || t("settings.failed_sync"),
          "error",
        );
        clear_syncing_account(account_token);
      }
    },
    [clear_syncing_account],
  );

  const setup_oauth_folders = useCallback(async (account_token: string) => {
    if (setup_account_tokens_ref.current.has(account_token)) return;

    set_picker_token(account_token);
  }, []);

  const handle_picker_confirm = useCallback(
    async (selection: OAuthFolderPickerResult) => {
      const account_token = picker_token;

      if (!account_token) return;
      if (setup_account_tokens_ref.current.has(account_token)) return;

      set_picker_token(null);
      setup_account_tokens_ref.current.add(account_token);
      oauth_cancelled_ref.current = false;
      set_oauth_setup_token(account_token);
      set_folder_setup_status("setting_up");
      set_syncing_accounts((prev) => new Set(prev).add(account_token));

      try {
        const outcome = await apply_oauth_folder_selection({
          account_token,
          selected_folders: selection.selected_folders,
          import_existing: selection.import_existing,
          existing_folders: folders_state.folders,
          listed: selection.listed,
          t,
          is_cancelled: () => oauth_cancelled_ref.current,
        });

        if (outcome.status === "cancelled") return;

        if (outcome.status === "error") {
          show_toast(t("settings.oauth_folders_error"), "error");
          set_folder_setup_status("idle");
          set_oauth_setup_token(null);
          clear_syncing_account(account_token);
          setup_account_tokens_ref.current.delete(account_token);
          load_connected_accounts();

          return;
        } else if (outcome.status === "ok" && outcome.failures > 0) {
          show_toast(
            t("settings.oauth_folders_partial", { count: outcome.failures }),
            "warning",
          );
        }

        set_folder_setup_status("idle");
        set_oauth_setup_token(null);

        await run_sync(account_token);
      } catch {
        set_folder_setup_status("idle");
        set_oauth_setup_token(null);
        if (oauth_cancelled_ref.current) return;
        show_toast(t("settings.oauth_folders_error"), "error");
        clear_syncing_account(account_token);
        setup_account_tokens_ref.current.delete(account_token);
      }

      load_connected_accounts();
    },
    [
      t,
      picker_token,
      load_connected_accounts,
      folders_state,
      run_sync,
      clear_syncing_account,
    ],
  );

  const stop_sync = useCallback(
    async (account_token: string) => {
      set_syncing_accounts((prev) => {
        const next = new Set(prev);

        next.delete(account_token);

        return next;
      });
      try {
        const result = await cancel_sync(account_token);

        if (result.error) {
          show_toast(result.error, "error");
          set_syncing_accounts((prev) => new Set(prev).add(account_token));
        } else {
          show_toast(t("settings.sync_stopped"), "success");
        }
      } catch (caught) {
        ignore_error(
          "components/settings/import_section/import_section:ImportSection",
          caught,
        );
      }
      load_connected_accounts();
    },
    [load_connected_accounts, t],
  );

  const handle_sync = useCallback(
    async (account_token: string) => {
      const account = connected_accounts.find(
        (a) => a.account_token === account_token,
      );

      // The button shows "Stop" whenever the card is in an active sync state,
      // which includes the server-reported status. Match that here, otherwise
      // pressing the button during a server-side sync would start another one.
      if (
        account?.last_sync_status === "purging" ||
        purging_tokens.has(account_token)
      ) {
        return;
      }

      const sync_active =
        syncing_accounts.has(account_token) ||
        account?.last_sync_status === "syncing" ||
        account?.last_sync_status === "pending";

      if (sync_active) {
        await stop_sync(account_token);

        return;
      }

      // Only run first-time folder setup for an OAuth account that has never
      // synced. Re-running it (e.g. after a reload, when the setup ref is empty)
      // would create duplicate folders, since setup does not check for existing
      // ones. Established accounts go straight to a normal sync.
      if (
        account?.protocol === "oauth_imap" &&
        !setup_account_tokens_ref.current.has(account_token) &&
        !account.last_sync_at
      ) {
        await setup_oauth_folders(account_token);

        return;
      }

      set_syncing_accounts((prev) => new Set(prev).add(account_token));

      try {
        await run_sync(account_token);
      } catch {
        show_toast(t("settings.connected_accounts_error"), "error");
        clear_syncing_account(account_token);
      }

      load_connected_accounts();
    },
    [
      t,
      load_connected_accounts,
      connected_accounts,
      setup_oauth_folders,
      syncing_accounts,
      purging_tokens,
      stop_sync,
      run_sync,
      clear_syncing_account,
    ],
  );

  const handle_disconnect_click = useCallback((account_token: string) => {
    set_delete_messages_on_disconnect(false);
    set_disconnect_token(account_token);
  }, []);

  const handle_disconnect_confirm = useCallback(async () => {
    if (!disconnect_token) return;

    const token = disconnect_token;
    const should_delete_messages = delete_messages_on_disconnect;

    set_disconnect_token(null);
    set_delete_messages_on_disconnect(false);

    const account = connected_accounts.find((a) => a.account_token === token);

    if (account) {
      stop_sync_polling(account.id);
    }

    set_syncing_accounts((prev) => {
      const next = new Set(prev);

      next.delete(token);

      return next;
    });

    let purged_count = 0;
    let purge_failed = false;

    try {
      if (should_delete_messages) {
        const purge_result = await purge_external_account_mail(token);

        if (purge_result.error) {
          show_toast(purge_result.error, "error");
          purge_failed = true;
        } else {
          purged_count = purge_result.data?.deleted_count ?? 0;

          if (purged_count > 0) {
            set_purging_tokens((prev) => new Set(prev).add(token));

            // The purge runs server-side in batches; wait for it to finish
            // before deleting the account so the imported mail keeps its
            // job lineage until every message is gone. The card shows live
            // progress from the same polling endpoint meanwhile.
            let poll_errors = 0;

            for (let i = 0; i < 2400; i++) {
              await new Promise((resolve) => setTimeout(resolve, 1500));
              const prog = await get_sync_progress(token);

              if (prog.data) {
                poll_errors = 0;
                if (prog.data.status !== "purging") break;
              } else {
                poll_errors += 1;
                if (poll_errors >= 5) break;
              }
            }
          }

          note_bulk_mail_removed();
          emit_mail_changed();
          emit_folders_changed();
          emit_refresh_requested();
        }
      }

      if (purge_failed) {
        load_connected_accounts();

        return;
      }

      const result = await delete_external_account(token);

      if (result.error) {
        show_toast(result.error, "error");
      } else {
        set_connected_accounts((prev) =>
          prev.filter((a) => a.account_token !== token),
        );
        // Clear from setup tracker so reconnecting the same account runs folder setup again
        setup_account_tokens_ref.current.delete(token);
        if (should_delete_messages && purged_count > 0) {
          show_toast(
            t("settings.disconnect_deleted_success", {
              count: purged_count,
            }),
            "success",
          );
        } else {
          show_toast(t("settings.disconnect_success"), "success");
        }
      }
    } catch {
      show_toast(t("settings.connected_accounts_error"), "error");
    } finally {
      set_purging_tokens((prev) => {
        const next = new Set(prev);

        next.delete(token);

        return next;
      });
    }

    load_connected_accounts();
  }, [
    disconnect_token,
    delete_messages_on_disconnect,
    t,
    connected_accounts,
    load_connected_accounts,
  ]);

  const handle_cancel_oauth_setup = useCallback(() => {
    oauth_cancelled_ref.current = true;
    const token = oauth_setup_token;

    set_oauth_setup_token(null);
    set_folder_setup_status("idle");

    if (token) {
      set_syncing_accounts((prev) => {
        const next = new Set(prev);

        next.delete(token);

        return next;
      });

      // Clear from setup tracker so a reconnect attempt runs setup again
      setup_account_tokens_ref.current.delete(token);

      set_disconnect_token(token);
    }
  }, [oauth_setup_token]);

  const handle_modal_close = () => {
    set_selected_provider(null);
    load_jobs();
  };

  useEffect(() => {
    load_jobs();
    load_connected_accounts();
  }, [load_jobs, load_connected_accounts]);

  const has_active_job = recent_jobs.some((job) => is_job_running(job));

  useEffect(() => {
    if (!has_active_job) return;
    const id = window.setInterval(() => {
      load_jobs(true);
    }, 3000);

    return () => window.clearInterval(id);
  }, [has_active_job, load_jobs]);

  // The backend cron planner re-syncs verified accounts on its own schedule;
  // triggering syncs from here every 90 seconds duplicated that work and made
  // progress strips appear and disappear constantly. Just refresh the account
  // list so server-driven syncs become visible.
  useEffect(() => {
    const id = window.setInterval(() => {
      load_connected_accounts();
    }, 60 * 1000);

    return () => window.clearInterval(id);
  }, [load_connected_accounts]);

  const stop_oauth_polling = useCallback(() => {
    oauth_poll_generation_ref.current += 1;
    if (oauth_poll_interval_ref.current !== null) {
      window.clearInterval(oauth_poll_interval_ref.current);
      oauth_poll_interval_ref.current = null;
    }
    if (oauth_poll_timeout_ref.current !== null) {
      window.clearTimeout(oauth_poll_timeout_ref.current);
      oauth_poll_timeout_ref.current = null;
    }
  }, []);

  useEffect(() => () => stop_oauth_polling(), [stop_oauth_polling]);

  const trigger_post_oauth_setup = useCallback(() => {
    stop_oauth_polling();

    const snapshot_tokens = new Set(
      connected_accounts.map((a) => a.account_token),
    );
    const snapshot_error_tokens = new Set(
      connected_accounts
        .filter(
          (a) => a.protocol === "oauth_imap" && a.last_sync_status === "error",
        )
        .map((a) => a.account_token),
    );

    let stopped = false;
    const generation = oauth_poll_generation_ref.current;

    const poll_for_new_account = async () => {
      const response = await list_external_accounts();

      if (!response.data) return false;

      const oauth_accounts = response.data.filter(
        (a) => a.protocol === "oauth_imap",
      );

      set_connected_accounts(oauth_accounts);

      // New account connected
      const new_account = oauth_accounts.find(
        (a) => !snapshot_tokens.has(a.account_token),
      );

      if (new_account) {
        setup_oauth_folders(new_account.account_token);

        return true;
      }

      // Re-auth: kick any account that was previously in error state.
      // last_sync_status won't have changed yet (it updates only after a sync runs),
      // so we can't detect re-auth by status change. Instead, trigger sync for all
      // previously-errored oauth accounts and let the backend handle dedup.
      let kicked = false;

      for (const a of oauth_accounts) {
        if (snapshot_error_tokens.has(a.account_token)) {
          set_syncing_accounts((prev) => new Set(prev).add(a.account_token));
          trigger_sync(a.account_token).catch((caught) =>
            ignore_error(
              "components/settings/import_section/import_section:poll_for_new_account",
              caught,
            ),
          );
          kicked = true;
        }
      }
      if (kicked) return true;

      return false;
    };

    poll_for_new_account().then((found) => {
      if (found || oauth_poll_generation_ref.current !== generation) {
        stopped = true;

        return;
      }

      const id = window.setInterval(async () => {
        if (stopped) return;
        const found = await poll_for_new_account();

        if (found) {
          stopped = true;
          stop_oauth_polling();
        }
      }, 2000);

      oauth_poll_interval_ref.current = id;
      oauth_poll_timeout_ref.current = window.setTimeout(() => {
        stopped = true;
        stop_oauth_polling();
      }, 300000);
    });
  }, [connected_accounts, setup_oauth_folders, stop_oauth_polling]);

  // Fallback: handle redirect-path OAuth result (popup blocked / Tauri).
  // use_index_page_state clears the URL before we can read it, so it emits a custom event.
  useEffect(() => {
    const handler = () => trigger_post_oauth_setup();

    window.addEventListener("astermail:oauth-completed", handler);

    return () =>
      window.removeEventListener("astermail:oauth-completed", handler);
  }, [trigger_post_oauth_setup]);

  return (
    <IslandSections>
      <IslandSection
        bare
        description={t("settings.import_emails_description")}
        icon={<ArrowDownTrayIcon />}
        title={t("settings.import_emails_title")}
      >
        {accounts_load_failed && !is_loading_accounts && (
          <LoadFailedNotice
            on_retry={() => {
              set_is_loading_accounts(true);
              load_connected_accounts();
            }}
          />
        )}

        {is_loading_accounts && (
          <div aria-hidden="true">
            <Skeleton className="mb-2 h-3 w-40 rounded" />
            <Skeleton className="h-16 rounded-[var(--aster-island-radius,16px)]" />
          </div>
        )}

        {!is_loading_accounts && connected_accounts.length > 0 && (
          <IslandSection bare title={t("settings.connected_accounts_title")}>
            {connected_accounts.map((account) => (
              <ConnectedAccountCard
                key={account.id}
                account={account}
                is_purging={
                  purging_tokens.has(account.account_token) ||
                  account.last_sync_status === "purging"
                }
                is_setting_up_folders={
                  folder_setup_status === "setting_up" &&
                  oauth_setup_token === account.account_token
                }
                is_syncing={syncing_accounts.has(account.account_token)}
                on_cancel_setup={handle_cancel_oauth_setup}
                on_disconnect={handle_disconnect_click}
                on_reconnect={(provider) => {
                  if (provider === "google") {
                    set_gmail_sync_open(true);

                    return;
                  }

                  const mapped = provider as ConnectProvider;

                  set_oauth_loading(provider);
                  set_connect_provider(mapped);
                }}
                on_refresh={load_connected_accounts}
                on_sync={handle_sync}
                on_sync_finished={(token) => {
                  set_syncing_accounts((prev) => {
                    const next = new Set(prev);

                    next.delete(token);

                    return next;
                  });
                }}
              />
            ))}
          </IslandSection>
        )}
      </IslandSection>

      <IslandSection
        title={
          is_loading_accounts ? (
            <Skeleton aria-hidden="true" className="block h-3 w-32 rounded" />
          ) : connected_accounts.length > 0 ? (
            t("settings.import_add_another")
          ) : (
            t("settings.import_choose_source")
          )
        }
      >
        {PROVIDERS.map((provider) => {
          const is_oauth = OAUTH_PROVIDERS.has(provider.id);
          const is_loading = oauth_loading === provider.id;
          const any_loading =
            oauth_loading !== null || connect_provider !== null;

          return (
            <IslandRow
              key={provider.id}
              description={
                provider.id === "gmail"
                  ? t("settings.gmail_app_password_notice")
                  : provider.id === "mbox"
                    ? t("settings.import_file_attachments_note")
                    : undefined
              }
              icon={provider.icon}
              label={
                <span className="block truncate">{t(provider.label_key)}</span>
              }
              layout="stacked"
              trailing={
                <span className="flex flex-wrap items-center gap-2">
                  {is_oauth && (
                    <Button
                      disabled={any_loading}
                      is_loading={is_loading}
                      size="sm"
                      variant="depth"
                      onClick={() => {
                        const mapped = PROVIDER_TO_OAUTH[provider.id];

                        if (mapped) {
                          set_oauth_loading(provider.id);
                          set_connect_provider(mapped);
                        }
                      }}
                    >
                      {t("settings.import_oauth_button")}
                    </Button>
                  )}
                  {provider.id === "gmail" && (
                    <Button
                      disabled={any_loading}
                      size="sm"
                      variant="depth"
                      onClick={() => set_gmail_sync_open(true)}
                    >
                      {t("settings.gmail_sync_setup_button")}
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => set_selected_provider(provider.id)}
                  >
                    {t("settings.import_manual_button")}
                  </Button>
                </span>
              }
            />
          );
        })}
      </IslandSection>

      {!is_loading_jobs && jobs_load_failed && (
        <LoadFailedNotice on_retry={() => load_jobs()} />
      )}

      {!is_loading_jobs && recent_jobs.length > 0 && (
        <IslandSection bare title={t("settings.recent_imports")}>
          {recent_jobs.map((job) => (
            <ImportJobCard
              key={job.id}
              job={job}
              on_delete={set_pending_delete_job_id}
            />
          ))}
        </IslandSection>
      )}

      <IslandSection title={t("settings.regroup_conversations_title")}>
        <IslandRow
          description={t("settings.regroup_conversations_description")}
          icon={<ChatBubbleLeftRightIcon />}
          label={t("settings.regroup_conversations_label")}
          trailing={
            <Button
              disabled={is_regrouping}
              is_loading={is_regrouping}
              size="sm"
              variant="outline"
              onClick={() => void handle_regroup()}
            >
              {t("settings.regroup_conversations_button")}
            </Button>
          }
        />
      </IslandSection>

      <IslandSection
        icon={<InformationCircleIcon />}
        island_class_name="space-y-3"
        padding="md"
        title={t("settings.import_how_it_works")}
      >
        <div className="space-y-1">
          <p className="text-xs font-medium text-txt-secondary">
            {t("settings.import_oauth_title")}
          </p>
          <p className="text-xs text-txt-muted leading-relaxed">
            {t("settings.import_oauth_description")}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-txt-secondary">
            {t("settings.import_labels_title")}
          </p>
          <p className="text-xs text-txt-muted leading-relaxed">
            {t("settings.import_labels_description")}
          </p>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-txt-secondary">
            {t("settings.import_manual_title")}
          </p>
          <ol className="list-none space-y-1.5 text-xs text-txt-muted leading-relaxed">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} className="flex gap-2">
                <span className="font-medium text-txt-secondary flex-shrink-0 tabular-nums">
                  {n}.
                </span>
                {t(("settings.import_manual_step_" + n) as TranslationKey)}
              </li>
            ))}
          </ol>
        </div>
      </IslandSection>

      <GmailSyncModal
        is_open={gmail_sync_open}
        on_close={() => set_gmail_sync_open(false)}
      />

      <ImportModal
        is_open={selected_provider !== null}
        on_close={handle_modal_close}
        provider={selected_provider}
      />

      <OAuthFolderPickerModal
        for_import
        account_token={picker_token}
        on_cancel={() => set_picker_token(null)}
        on_confirm={handle_picker_confirm}
      />
      <ConnectProviderModal
        await_setup
        on_close={() => {
          set_connect_provider(null);
          set_oauth_loading(null);
        }}
        on_oauth_success={() => {
          set_connect_provider(null);
          set_oauth_loading(null);
          trigger_post_oauth_setup();
        }}
        provider={connect_provider}
      />

      <AlertDialog
        open={disconnect_token !== null}
        onOpenChange={(open) => {
          if (!open) {
            set_disconnect_token(null);
            set_delete_messages_on_disconnect(false);
          }
        }}
      >
        <AlertDialogContent
          className="gap-0 p-0 overflow-hidden max-w-[380px]"
          on_overlay_click={() => {
            set_disconnect_token(null);
            set_delete_messages_on_disconnect(false);
          }}
        >
          <div className="px-6 pt-6 pb-5">
            <AlertDialogHeader className="space-y-2">
              <AlertDialogTitle className="text-base font-semibold">
                {t("settings.disconnect_title")}
              </AlertDialogTitle>
              <AlertDialogDescription className="text-sm leading-normal">
                {t("settings.disconnect_confirm")}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="mt-4 flex items-center gap-2.5">
              <Checkbox
                checked={delete_messages_on_disconnect}
                id="import-disconnect-delete-messages"
                onCheckedChange={(v) =>
                  set_delete_messages_on_disconnect(v === true)
                }
              />
              <label
                className="text-[13px] leading-none text-txt-secondary cursor-pointer select-none"
                htmlFor="import-disconnect-delete-messages"
              >
                {(() => {
                  const target = connected_accounts.find(
                    (a) => a.account_token === disconnect_token,
                  );

                  return target && target.email_count > 0
                    ? t("settings.disconnect_delete_messages_label_count", {
                        count: target.email_count,
                      })
                    : t("settings.disconnect_delete_messages_label");
                })()}
              </label>
            </div>
          </div>
          <AlertDialogFooter className="flex-row gap-3 px-6 pb-6 pt-2 sm:justify-end">
            <AlertDialogCancel asChild>
              <Button className="mt-0 max-sm:flex-1" variant="outline">
                {t("common.cancel")}
              </Button>
            </AlertDialogCancel>
            <AlertDialogAction asChild>
              <Button
                className="max-sm:flex-1"
                variant="destructive"
                onClick={handle_disconnect_confirm}
              >
                {t("settings.disconnect_button")}
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <ConfirmModal
        hide_dont_ask
        confirm_text={t("common.delete")}
        confirm_variant="destructive"
        description={t("settings.import_delete_warning")}
        dont_ask={false}
        on_cancel={() => set_pending_delete_job_id(null)}
        on_confirm={() => {
          const id = pending_delete_job_id;

          set_pending_delete_job_id(null);
          if (id) void handle_delete_recent_job(id);
        }}
        on_dont_ask_change={() => {}}
        show={pending_delete_job_id !== null}
        title={t("settings.delete_imported_emails_confirm")}
      />
    </IslandSections>
  );
}
