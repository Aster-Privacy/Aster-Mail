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

import { useCallback, useEffect, useState } from "react";
import { ArrowUturnLeftIcon, TrashIcon } from "@heroicons/react/24/solid";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import { Button, Island, IslandRow } from "@aster/ui";

import { ButtonSpinner, Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import { PlanUpgradeButton } from "@/components/common/plan_locked";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { ignore_error } from "@/lib/ignore_error";
import {
  list_deleted_aliases,
  restore_alias,
  purge_deleted_alias,
  empty_deleted_aliases,
  decrypt_alias_field,
} from "@/services/api/aliases";
import { app_locale, get_display_time_zone } from "@/utils/date_format";

interface DecryptedDeletedAlias {
  id: string;
  local_part: string;
  domain: string;
  alias_address_hash: string;
  full_address: string;
  display_name?: string;
  deleted_at: string;
}

interface RecentlyDeletedAliasesSectionProps {
  on_restored: () => void;
  refresh_signal?: number;
}

const DELETED_ALIAS_DECRYPT_BATCH_SIZE = 25;

function decode_random_local_part(encoded: string): string {
  return new TextDecoder().decode(
    Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0)),
  );
}

export function RecentlyDeletedAliasesSection({
  on_restored,
  refresh_signal,
}: RecentlyDeletedAliasesSectionProps) {
  const { t } = use_i18n();
  const { is_feature_locked } = use_plan_limits();
  const [aliases, set_aliases] = useState<DecryptedDeletedAlias[]>([]);
  const [loading, set_loading] = useState(true);
  const [load_error, set_load_error] = useState(false);
  const [expanded, set_expanded] = useState(false);
  const [restoring_id, set_restoring_id] = useState<string | null>(null);
  const [purging_id, set_purging_id] = useState<string | null>(null);
  const [emptying, set_emptying] = useState(false);
  const [confirm_purge, set_confirm_purge] =
    useState<DecryptedDeletedAlias | null>(null);
  const [confirm_empty, set_confirm_empty] = useState(false);

  const load_deleted = useCallback(async () => {
    set_loading(true);
    set_load_error(false);
    try {
      const response = await list_deleted_aliases();

      if (response.error) {
        set_load_error(true);
        set_loading(false);

        return;
      }

      const rows = response.data?.aliases ?? [];

      const decrypt_row = async (row: (typeof rows)[number]) => {
        let local_part = "";

        if (row.is_random && row.local_part_nonce === "") {
          local_part = decode_random_local_part(row.encrypted_local_part);
        } else {
          try {
            local_part = await decrypt_alias_field(
              row.encrypted_local_part,
              row.local_part_nonce,
              row.id,
            );
          } catch {
            local_part = "";
          }
        }

        let display_name: string | undefined;

        if (row.encrypted_display_name && row.display_name_nonce) {
          try {
            display_name = await decrypt_alias_field(
              row.encrypted_display_name,
              row.display_name_nonce,
              row.id,
              "display_name",
            );
          } catch (caught) {
            ignore_error(
              "components/settings/aliases/recently_deleted_aliases_section:decrypt_row",
              caught,
            );
          }
        }

        return {
          id: row.id,
          local_part,
          domain: row.domain,
          alias_address_hash: row.alias_address_hash,
          full_address: `${local_part}@${row.domain}`,
          display_name,
          deleted_at: row.deleted_at,
        };
      };

      const decrypted: DecryptedDeletedAlias[] = [];

      for (let i = 0; i < rows.length; i += DELETED_ALIAS_DECRYPT_BATCH_SIZE) {
        const batch = rows.slice(i, i + DELETED_ALIAS_DECRYPT_BATCH_SIZE);

        decrypted.push(...(await Promise.all(batch.map(decrypt_row))));

        if (i + DELETED_ALIAS_DECRYPT_BATCH_SIZE < rows.length) {
          await new Promise((resolve) => setTimeout(resolve, 0));
        }
      }

      set_aliases(decrypted);
    } catch {
      set_aliases([]);
      set_load_error(true);
    } finally {
      set_loading(false);
    }
  }, []);

  useEffect(() => {
    load_deleted();
  }, [load_deleted, refresh_signal]);

  const handle_restore = useCallback(
    async (deleted: DecryptedDeletedAlias) => {
      const deleted_id = deleted.id;

      set_restoring_id(deleted_id);
      try {
        const response = await restore_alias(deleted);

        if (response.error) {
          show_toast(
            t("settings.failed_restore_alias" as TranslationKey),
            "error",
          );
          await load_deleted();
        } else {
          show_toast(t("settings.alias_restored" as TranslationKey), "success");
          set_aliases((prev) => prev.filter((a) => a.id !== deleted_id));
          on_restored();
        }
      } catch (error) {
        if (import.meta.env.DEV) console.error(error);
        show_toast(
          t("settings.failed_restore_alias" as TranslationKey),
          "error",
        );
        await load_deleted();
      } finally {
        set_restoring_id(null);
      }
    },
    [t, on_restored, load_deleted],
  );

  const do_purge = useCallback(
    async (deleted_id: string) => {
      set_purging_id(deleted_id);
      try {
        const response = await purge_deleted_alias(deleted_id);

        if (response.error) {
          show_toast(
            t("settings.failed_purge_alias" as TranslationKey),
            "error",
          );
          await load_deleted();
        } else {
          show_toast(t("settings.alias_purged" as TranslationKey), "success");
          set_aliases((prev) => prev.filter((a) => a.id !== deleted_id));
        }
      } catch (error) {
        if (import.meta.env.DEV) console.error(error);
        show_toast(t("settings.failed_purge_alias" as TranslationKey), "error");
        await load_deleted();
      } finally {
        set_purging_id(null);
      }
    },
    [t, load_deleted],
  );

  const do_empty = useCallback(async () => {
    set_emptying(true);
    try {
      const response = await empty_deleted_aliases();

      if (response.error) {
        show_toast(t("settings.failed_empty_trash" as TranslationKey), "error");
        await load_deleted();
      } else {
        show_toast(t("settings.trash_emptied" as TranslationKey), "success");
        set_aliases([]);
      }
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);
      show_toast(t("settings.failed_empty_trash" as TranslationKey), "error");
      await load_deleted();
    } finally {
      set_emptying(false);
    }
  }, [t, load_deleted]);

  const format_date = (iso: string) =>
    new Date(iso).toLocaleDateString(app_locale(), {
      timeZone: get_display_time_zone(),
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const restore_locked = is_feature_locked("has_advanced_aliases");

  if (loading) return null;

  if (load_error) {
    return (
      <Island
        className="flex flex-wrap items-center justify-between gap-2 mt-2"
        padding="sm"
      >
        <p className="text-xs text-txt-muted">
          {t("settings.recently_deleted_load_failed")}
        </p>
        <Button size="sm" variant="outline" onClick={() => load_deleted()}>
          {t("common.retry")}
        </Button>
      </Island>
    );
  }

  if (aliases.length === 0) return null;

  return (
    <div className="mt-4">
      <button
        aria-expanded={expanded}
        className="flex w-full items-center justify-between gap-2 px-1 py-2 text-start"
        type="button"
        onClick={() => set_expanded((v) => !v)}
      >
        <h3 className="flex items-center gap-2 text-[12px] font-medium text-txt-muted">
          <TrashIcon aria-hidden="true" className="w-4 h-4 flex-shrink-0" />
          {t("settings.recently_deleted_aliases_title" as TranslationKey)}
          <span className="text-txt-muted opacity-70">({aliases.length})</span>
        </h3>
        <ChevronDownIcon
          aria-hidden="true"
          className={`w-4 h-4 text-txt-muted transition-transform ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {expanded && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <p className="text-xs text-txt-muted">
              {t(
                "settings.recently_deleted_aliases_description" as TranslationKey,
              )}
            </p>
            {!restore_locked && (
              <Button
                disabled={emptying}
                size="sm"
                variant="ghost"
                onClick={() => set_confirm_empty(true)}
              >
                <TrashIcon aria-hidden="true" className="w-3.5 h-3.5" />
                {t("settings.recently_deleted_empty_trash" as TranslationKey)}
                {emptying && <ButtonSpinner size="xs" />}
              </Button>
            )}
          </div>
          <Island divided>
            {aliases.map((alias) => (
              <IslandRow
                key={alias.id}
                description={t("settings.alias_deleted_at" as TranslationKey, {
                  date: format_date(alias.deleted_at),
                })}
                icon={<TrashIcon />}
                label={
                  <span className="block truncate">{alias.full_address}</span>
                }
                trailing={
                  restore_locked ? (
                    <PlanUpgradeButton
                      feature="has_advanced_aliases"
                      message={t("settings.feature_requires_upgrade")}
                    />
                  ) : (
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <Button
                        disabled={restoring_id === alias.id}
                        size="sm"
                        variant="depth"
                        onClick={() => handle_restore(alias)}
                      >
                        <ArrowUturnLeftIcon
                          aria-hidden="true"
                          className="w-3.5 h-3.5 rtl:-scale-x-100"
                        />
                        {t("settings.restore_alias_action" as TranslationKey)}
                        {restoring_id === alias.id && (
                          <ButtonSpinner size="xs" />
                        )}
                      </Button>
                      <Button
                        aria-label={t(
                          "settings.delete_alias_permanently_action" as TranslationKey,
                        )}
                        disabled={purging_id === alias.id}
                        size="sm"
                        variant="ghost"
                        onClick={() => set_confirm_purge(alias)}
                      >
                        {purging_id === alias.id ? (
                          <Spinner size="xs" />
                        ) : (
                          <TrashIcon
                            aria-hidden="true"
                            className="w-3.5 h-3.5 text-red-500"
                          />
                        )}
                      </Button>
                    </div>
                  )
                }
              />
            ))}
          </Island>
        </div>
      )}

      <ConfirmationModal
        confirm_text={t(
          "settings.delete_alias_permanently_action" as TranslationKey,
        )}
        is_open={confirm_purge !== null}
        message={t("settings.purge_alias_confirm_message" as TranslationKey, {
          address: confirm_purge?.full_address ?? "",
        })}
        on_cancel={() => set_confirm_purge(null)}
        on_confirm={() => {
          const target = confirm_purge;

          set_confirm_purge(null);
          if (target) do_purge(target.id);
        }}
        title={t("settings.purge_alias_confirm_title" as TranslationKey)}
        variant="danger"
      />

      <ConfirmationModal
        confirm_text={t(
          "settings.recently_deleted_empty_trash" as TranslationKey,
        )}
        is_open={confirm_empty}
        message={t("settings.empty_trash_confirm_message" as TranslationKey, {
          count: aliases.length,
        })}
        on_cancel={() => set_confirm_empty(false)}
        on_confirm={() => {
          set_confirm_empty(false);
          do_empty();
        }}
        title={t("settings.empty_trash_confirm_title" as TranslationKey)}
        variant="danger"
      />
    </div>
  );
}
