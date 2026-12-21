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
import type { DecryptedBlockedSender } from "@/services/api/blocked_senders";

import { useState, useCallback, useEffect, useRef } from "react";
import { PlusIcon } from "@heroicons/react/16/solid";
import { NoSymbolIcon } from "@heroicons/react/24/solid";

import { use_i18n } from "@/lib/i18n/context";
import { Spinner } from "@/components/ui/spinner";
import { show_toast } from "@/components/toast/simple_toast";
import { ignore_error } from "@/lib/ignore_error";
import {
  list_blocked_senders,
  unblock_sender_by_token,
} from "@/services/api/blocked_senders";
import { open_block_sender_dialog } from "@/components/modals/block_sender_dialog_host";
import {
  BlockModeSelect,
  use_change_entry_mode,
  use_default_block_mode,
} from "@/components/settings/block_mode_select";

export function BlockedSendersTab() {
  const { t } = use_i18n();
  const [blocked, set_blocked] = useState<DecryptedBlockedSender[]>([]);
  const [is_loading, set_is_loading] = useState(true);
  const [load_error, set_load_error] = useState(false);
  const [is_adding, set_is_adding] = useState(false);
  const pending_tokens = useRef<Set<string>>(new Set());
  const { default_mode, change_default_mode, is_saving } =
    use_default_block_mode();
  const change_entry_mode = use_change_entry_mode(set_blocked);

  const loaded_once_ref = useRef(false);

  const load_senders = useCallback(async () => {
    if (!loaded_once_ref.current) set_is_loading(true);
    try {
      const result = await list_blocked_senders();

      if (result.data) {
        set_blocked(result.data);
        set_load_error(false);
      } else {
        set_load_error(true);
      }
    } catch (caught) {
      ignore_error("pages/mobile/settings/blocked_senders_tab:load", caught);
      set_load_error(true);
    } finally {
      loaded_once_ref.current = true;
      set_is_loading(false);
    }
  }, []);

  useEffect(() => {
    load_senders();
  }, [load_senders]);

  const handle_unblock = useCallback(
    async (token: string) => {
      if (pending_tokens.current.has(token)) return;
      pending_tokens.current.add(token);

      const result = await unblock_sender_by_token(token);

      pending_tokens.current.delete(token);

      if (result.error) {
        show_toast(t("common.delete_failed"), "error");
        await load_senders();

        return;
      }
      set_blocked((prev) => prev.filter((b) => b.sender_token !== token));
    },
    [load_senders, t],
  );

  const handle_add = useCallback(async () => {
    if (is_adding) return;
    set_is_adding(true);
    try {
      const entry = await open_block_sender_dialog({ editable: true });

      if (entry) {
        set_blocked((prev) => [
          entry,
          ...prev.filter((item) => item.id !== entry.id),
        ]);
      }
    } finally {
      set_is_adding(false);
    }
  }, [is_adding]);

  return (
    <>
      <div className="px-4 pt-3">
        <p className="px-1 pb-3 text-[13px] leading-5 text-[var(--mobile-text-muted)]">
          {t("settings.blocked_senders_mode_description")}
        </p>
        <div className="mb-3 flex items-center justify-between gap-3 rounded-xl bg-[var(--mobile-bg-card)] px-4 py-3">
          <span className="text-[14px] text-[var(--mobile-text-primary)]">
            {t("settings.block_default_mode")}
          </span>
          <BlockModeSelect
            aria_label={t("settings.block_default_mode")}
            class_name="w-40"
            disabled={is_saving}
            value={default_mode}
            variant="option"
            on_change={(mode) => void change_default_mode(mode)}
          />
        </div>
        <button
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--mobile-bg-card)] py-3 text-[14px] font-medium text-[var(--mobile-accent)] disabled:opacity-50"
          disabled={is_adding}
          type="button"
          onClick={() => void handle_add()}
        >
          <PlusIcon className="h-4 w-4" />
          {t("mail.block_sender")}
        </button>
      </div>
      {is_loading ? (
        <div className="flex items-center justify-center py-12">
          <Spinner size="md" />
        </div>
      ) : load_error && blocked.length === 0 ? (
        <div className="px-4 py-10 text-center">
          <p className="text-[14px] text-[var(--mobile-text-muted)]">
            {t("common.something_went_wrong_try_again")}
          </p>
          <button
            className="mt-3 text-[14px] font-medium text-[var(--mobile-accent)]"
            type="button"
            onClick={() => load_senders()}
          >
            {t("common.retry")}
          </button>
        </div>
      ) : blocked.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 px-8 pt-12">
          <NoSymbolIcon className="h-16 w-16 text-[var(--mobile-text-muted)] opacity-40" />
          <p className="text-center text-[14px] text-[var(--mobile-text-muted)]">
            {t("settings.no_blocked_senders")}
          </p>
        </div>
      ) : (
        <div className="px-4 pt-3 space-y-2">
          {blocked.map((sender) => (
            <div
              key={sender.id}
              className="flex items-center gap-3 rounded-xl bg-[var(--mobile-bg-card)] px-4 py-3"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] text-[var(--mobile-text-primary)]">
                  {sender.is_domain
                    ? `*.${sender.email}`
                    : sender.name || sender.email}
                </p>
                {!sender.is_domain && sender.name && (
                  <p className="truncate text-[13px] text-[var(--mobile-text-muted)]">
                    {sender.email}
                  </p>
                )}
                {!sender.is_unreadable && (
                  <div className="mt-2">
                    <BlockModeSelect
                      aria_label={t("settings.block_mode_label")}
                      class_name="w-44"
                      value={sender.mode}
                      variant="status"
                      on_change={(mode) => void change_entry_mode(sender, mode)}
                    />
                  </div>
                )}
              </div>
              <button
                className="text-[13px] text-[var(--mobile-accent)]"
                type="button"
                onClick={() => handle_unblock(sender.sender_token)}
              >
                {t("mail.unblock_sender")}
              </button>
            </div>
          ))}
          <p className="px-1 pt-1 pb-4 text-[13px] text-[var(--mobile-text-muted)]">
            {t("settings.unblock_new_mail_only")}
          </p>
        </div>
      )}
    </>
  );
}
