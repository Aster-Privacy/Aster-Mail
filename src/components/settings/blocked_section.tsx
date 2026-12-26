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
import { useState, useEffect, useCallback, useRef } from "react";
import {
  NoSymbolIcon,
  ExclamationTriangleIcon,
  GlobeAltIcon,
  TrashIcon,
  MagnifyingGlassIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/solid";
import { PlusIcon } from "@heroicons/react/16/solid";
import { Button } from "@aster/ui";
import {
  Checkbox,
  Island,
  IslandEmpty,
  IslandSection,
  IslandSections,
} from "@aster/ui";

import { safe_sender_name } from "@/lib/sender_trust_store";
import { use_cached_view, use_remember_view } from "@/lib/view_cache";
import { use_i18n } from "@/lib/i18n/context";
import { use_shift_range_select } from "@/lib/use_shift_range_select";
import { SettingsSkeleton } from "@/components/settings/settings_skeleton";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { open_block_sender_dialog } from "@/components/modals/block_sender_dialog_host";
import {
  BlockModeSelect,
  use_change_entry_mode,
  use_default_block_mode,
} from "@/components/settings/block_mode_select";
import {
  list_blocked_senders,
  unblock_sender_by_token,
  bulk_unblock_senders_by_tokens,
  type DecryptedBlockedSender,
} from "@/services/api/blocked_senders";
import { show_toast } from "@/components/toast/simple_toast";
import { app_locale, get_display_time_zone } from "@/utils/date_format";
import { SearchField } from "@/components/ui/search_field";

export function BlockedSection() {
  const { t } = use_i18n();
  const cached_list =
    use_cached_view<DecryptedBlockedSender[]>("blocked_senders");
  const [blocked_senders, set_blocked_senders] = useState<
    DecryptedBlockedSender[]
  >(() => cached_list ?? []);
  const [selected_ids, set_selected_ids] = useState<Set<string>>(new Set());
  const [is_loading, set_is_loading] = useState(!cached_list);
  const [load_error, set_load_error] = useState(false);

  use_remember_view(
    "blocked_senders",
    blocked_senders,
    !is_loading && !load_error,
  );

  const [is_unblocking, set_is_unblocking] = useState(false);
  const [search_query, set_search_query] = useState("");
  const [is_adding, set_is_adding] = useState(false);
  const unblocking_ids = useRef<Set<string>>(new Set());
  const { default_mode, change_default_mode, is_saving } =
    use_default_block_mode();
  const change_entry_mode = use_change_entry_mode(set_blocked_senders);

  const open_add_dialog = useCallback(async () => {
    if (is_adding) return;
    set_is_adding(true);
    try {
      const entry = await open_block_sender_dialog({ editable: true });

      if (entry) {
        set_blocked_senders((prev) => [
          entry,
          ...prev.filter((s) => s.id !== entry.id),
        ]);
      }
    } finally {
      set_is_adding(false);
    }
  }, [is_adding]);

  const fetch_blocked_senders = useCallback(async () => {
    set_load_error(false);
    try {
      const result = await list_blocked_senders();

      if (result.data) {
        set_blocked_senders(result.data);
      } else {
        set_load_error(true);
      }
    } catch {
      set_load_error(true);
    } finally {
      set_is_loading(false);
    }
  }, []);

  useEffect(() => {
    fetch_blocked_senders();
  }, [fetch_blocked_senders]);

  const filtered_senders = blocked_senders.filter((sender) => {
    if (!search_query) return true;
    const query = search_query.toLowerCase();

    return (
      sender.email.toLowerCase().includes(query) ||
      sender.name?.toLowerCase().includes(query)
    );
  });

  const handle_select = use_shift_range_select(
    filtered_senders,
    (sender) => sender.id,
    selected_ids,
    set_selected_ids,
  );

  const visible_ids_key = filtered_senders.map((s) => s.id).join(",");

  useEffect(() => {
    const visible = new Set(visible_ids_key ? visible_ids_key.split(",") : []);

    set_selected_ids((prev) => {
      if (prev.size === 0) return prev;

      const next = new Set(Array.from(prev).filter((id) => visible.has(id)));

      return next.size === prev.size ? prev : next;
    });
  }, [visible_ids_key]);

  const all_filtered_selected =
    filtered_senders.length > 0 &&
    filtered_senders.every((s) => selected_ids.has(s.id));

  const handle_select_all = () => {
    if (all_filtered_selected) {
      set_selected_ids(new Set());
    } else {
      set_selected_ids(new Set(filtered_senders.map((s) => s.id)));
    }
  };

  const handle_unblock = async (sender: DecryptedBlockedSender) => {
    if (unblocking_ids.current.has(sender.id)) return;
    unblocking_ids.current.add(sender.id);

    const previous_index = blocked_senders.findIndex((s) => s.id === sender.id);

    set_blocked_senders((prev) => prev.filter((s) => s.id !== sender.id));

    const result = await unblock_sender_by_token(sender.sender_token);

    unblocking_ids.current.delete(sender.id);

    if (!result.data?.success) {
      set_blocked_senders((prev) => {
        if (prev.some((s) => s.id === sender.id)) return prev;
        const next = [...prev];

        next.splice(
          previous_index < 0 ? next.length : previous_index,
          0,
          sender,
        );

        return next;
      });
      show_toast(t("common.something_went_wrong_try_again"), "error");

      return;
    }
    show_toast(t("common.unblocked_email", { email: sender.email }), "success");
  };

  const handle_bulk_unblock = async () => {
    if (selected_ids.size === 0) return;

    set_is_unblocking(true);
    try {
      const tokens = blocked_senders
        .filter((s) => selected_ids.has(s.id))
        .map((s) => s.sender_token);
      const result = await bulk_unblock_senders_by_tokens(tokens);

      if (result.data?.success) {
        const unblocked_count = result.data.unblocked_count;

        if (unblocked_count < tokens.length) {
          set_selected_ids(new Set());
          await fetch_blocked_senders();
          show_toast(t("common.something_went_wrong_try_again"), "error");

          return;
        }
        set_blocked_senders((prev) =>
          prev.filter((s) => !selected_ids.has(s.id)),
        );
        show_toast(
          t("common.unblocked_count_senders", {
            count: unblocked_count,
          }),
          "success",
        );
        set_selected_ids(new Set());
      } else {
        show_toast(t("common.something_went_wrong_try_again"), "error");
      }
    } finally {
      set_is_unblocking(false);
    }
  };

  const format_date = (date_string: string) => {
    const date = new Date(date_string);

    return date.toLocaleDateString(app_locale(), {
      timeZone: get_display_time_zone(),
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (is_loading) {
    return <SettingsSkeleton variant="list" />;
  }

  return (
    <IslandSections>
      <IslandSection
        bare
        description={t("settings.blocked_senders_mode_description")}
        icon={<NoSymbolIcon />}
        title={t("settings.blocked_senders_title")}
        trailing={
          <Button
            className="gap-2"
            disabled={is_adding}
            onClick={() => void open_add_dialog()}
          >
            <PlusIcon className="w-4 h-4" />
            {t("common.add")}
          </Button>
        }
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[13px] font-medium text-txt-primary">
            {t("settings.block_default_mode")}
          </span>
          <BlockModeSelect
            aria_label={t("settings.block_default_mode")}
            class_name="w-48"
            disabled={is_saving}
            value={default_mode}
            variant="option"
            on_change={(mode) => void change_default_mode(mode)}
          />
        </div>
        <div className="flex items-center justify-between gap-3">
          <SearchField
            placeholder={t("common.search_blocked_senders")}
            value={search_query}
            wrapper_class_name="max-w-xs flex-1"
            on_value_change={set_search_query}
          />
          {selected_ids.size > 0 && (
            <Button
              className="gap-2"
              disabled={is_unblocking}
              is_loading={is_unblocking}
              size="md"
              variant="depth_destructive"
              onClick={handle_bulk_unblock}
            >
              <TrashIcon className="w-4 h-4" />
              {t("mail.unblock_sender")} ({selected_ids.size})
            </Button>
          )}
        </div>
      </IslandSection>

      {load_error && blocked_senders.length === 0 ? (
        <IslandEmpty
          action={
            <Button
              className="mt-3 gap-2"
              size="md"
              variant="ghost"
              onClick={() => {
                set_is_loading(true);
                fetch_blocked_senders();
              }}
            >
              <ArrowPathIcon className="w-4 h-4" />
              {t("common.retry")}
            </Button>
          }
          icon={<ExclamationTriangleIcon />}
          title={t("settings.failed_to_load_blocklist")}
        />
      ) : blocked_senders.length === 0 ? (
        <IslandEmpty
          icon={<NoSymbolIcon />}
          title={t("settings.no_blocked_senders")}
        />
      ) : filtered_senders.length === 0 ? (
        <IslandEmpty
          description={t("settings.try_different_search")}
          icon={<MagnifyingGlassIcon />}
          title={t("common.no_results")}
        />
      ) : (
        <Island className="overflow-hidden">
          <div className="flex items-center px-4 py-2.5 border-b border-[color-mix(in_srgb,var(--text-primary)_8%,transparent)]">
            <Checkbox
              checked={all_filtered_selected}
              className="p-2 -m-2"
              onCheckedChange={handle_select_all}
            />
            <span className="ms-3 text-xs font-medium text-txt-muted">
              {t("settings.blocked_senders_count", {
                count: filtered_senders.length,
              })}
            </span>
          </div>
          {filtered_senders.map((sender, index) => (
            <div
              key={sender.id}
              className="flex items-center gap-3 px-4 py-3"
              style={{
                borderTop:
                  index > 0
                    ? "1px solid color-mix(in srgb, var(--text-primary) 8%, transparent)"
                    : "none",
                contentVisibility: "auto",
                containIntrinsicSize: "auto 57px",
              }}
            >
              <Checkbox
                checked={selected_ids.has(sender.id)}
                className="p-2 -m-2 flex-shrink-0"
                onCheckedChange={() => handle_select(index)}
              />

              {sender.is_unreadable ? (
                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                  <ExclamationTriangleIcon className="w-5 h-5 text-txt-muted" />
                </div>
              ) : sender.is_domain ? (
                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
                  <GlobeAltIcon className="w-5 h-5 text-txt-muted" />
                </div>
              ) : (
                <ProfileAvatar
                  use_domain_logo
                  className="flex-shrink-0"
                  email={sender.email}
                  name={
                    safe_sender_name(sender.name, sender.email) || sender.email
                  }
                  size="md"
                />
              )}

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[13px] font-medium truncate text-txt-primary">
                    {sender.is_unreadable
                      ? t("settings.unreadable_entry_title")
                      : sender.is_domain
                        ? `*.${sender.email}`
                        : sender.email}
                  </span>
                  {!sender.is_unreadable && sender.is_domain && (
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full flex-shrink-0 bg-[color-mix(in_srgb,var(--text-primary)_7%,transparent)] text-txt-secondary">
                      {t("settings.entire_domain")}
                    </span>
                  )}
                </div>
                {sender.is_unreadable ? (
                  <p className="text-[12px] text-txt-muted">
                    {t("settings.unreadable_entry_hint")}
                  </p>
                ) : (
                  !sender.is_domain &&
                  safe_sender_name(sender.name, sender.email) && (
                    <p className="text-[12px] truncate text-txt-muted">
                      {safe_sender_name(sender.name, sender.email)}
                    </p>
                  )
                )}
              </div>

              <div className="flex items-center gap-4 flex-shrink-0">
                <span className="text-[11px] text-txt-muted">
                  {t("settings.blocked_date", {
                    date: format_date(sender.blocked_at),
                  })}
                </span>
                {!sender.is_unreadable && (
                  <BlockModeSelect
                    aria_label={t("settings.block_mode_label")}
                    class_name="w-44"
                    value={sender.mode}
                    variant="status"
                    on_change={(mode) => void change_entry_mode(sender, mode)}
                  />
                )}
                <Button
                  size="sm"
                  variant="depth_destructive"
                  onClick={() => handle_unblock(sender)}
                >
                  {t("mail.unblock_sender")}
                </Button>
              </div>
            </div>
          ))}
          <p className="px-4 py-2.5 text-[12px] text-txt-muted border-t border-[color-mix(in_srgb,var(--text-primary)_8%,transparent)]">
            {t("settings.unblock_new_mail_only")}
          </p>
        </Island>
      )}
    </IslandSections>
  );
}
