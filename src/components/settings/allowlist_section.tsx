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
  CheckCircleIcon,
  GlobeAltIcon,
  ExclamationTriangleIcon,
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
  Radio,
} from "@aster/ui";

import { safe_sender_name } from "@/lib/sender_trust_store";
import { use_cached_view, use_remember_view } from "@/lib/view_cache";
import { use_i18n } from "@/lib/i18n/context";
import { use_shift_range_select } from "@/lib/use_shift_range_select";
import { Input } from "@/components/ui/input";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import {
  Modal,
  ModalHeader,
  ModalTitle,
  ModalDescription,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal";
import {
  list_allowed_senders,
  remove_allowed_sender_by_token,
  bulk_remove_allowed_senders_by_tokens,
  allow_sender,
  type DecryptedAllowedSender,
} from "@/services/api/allowed_senders";
import { show_toast } from "@/components/toast/simple_toast";
import { SettingsSkeleton } from "@/components/settings/settings_skeleton";
import { app_locale, get_display_time_zone } from "@/utils/date_format";
import { is_composing } from "@/utils/ime";
import { SearchField } from "@/components/ui/search_field";

export function AllowlistSection() {
  const { t } = use_i18n();
  const cached_list =
    use_cached_view<DecryptedAllowedSender[]>("allowed_senders");
  const [allowed_senders, set_allowed_senders] = useState<
    DecryptedAllowedSender[]
  >(() => cached_list ?? []);
  const [selected_ids, set_selected_ids] = useState<Set<string>>(new Set());
  const [is_loading, set_is_loading] = useState(!cached_list);
  const [load_error, set_load_error] = useState(false);

  use_remember_view(
    "allowed_senders",
    allowed_senders,
    !is_loading && !load_error,
  );

  const [is_removing, set_is_removing] = useState(false);
  const [search_query, set_search_query] = useState("");
  const [show_add_form, set_show_add_form] = useState(false);
  const [new_value, set_new_value] = useState("");
  const [is_domain, set_is_domain] = useState(false);
  const [is_adding, set_is_adding] = useState(false);
  const removing_ids = useRef<Set<string>>(new Set());

  const open_add_form = () => {
    set_new_value("");
    set_is_domain(false);
    set_show_add_form(true);
  };

  const close_add_form = useCallback(() => {
    set_show_add_form(false);
  }, []);

  const fetch_allowed_senders = useCallback(async () => {
    set_load_error(false);
    try {
      const result = await list_allowed_senders();

      if (result.data) {
        set_allowed_senders(result.data);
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
    fetch_allowed_senders();
  }, [fetch_allowed_senders]);

  const filtered_senders = allowed_senders.filter((sender) => {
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

  const handle_remove = async (sender: DecryptedAllowedSender) => {
    if (removing_ids.current.has(sender.id)) return;
    removing_ids.current.add(sender.id);

    const previous_index = allowed_senders.findIndex((s) => s.id === sender.id);

    set_allowed_senders((prev) => prev.filter((s) => s.id !== sender.id));

    const result = await remove_allowed_sender_by_token(sender.sender_token);

    removing_ids.current.delete(sender.id);

    if (!result.data?.success) {
      set_allowed_senders((prev) => {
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
    show_toast(
      t("common.removed_from_allowlist", { email: sender.email }),
      "success",
    );
  };

  const handle_bulk_remove = async () => {
    if (selected_ids.size === 0) return;

    set_is_removing(true);
    try {
      const tokens = allowed_senders
        .filter((s) => selected_ids.has(s.id))
        .map((s) => s.sender_token);
      const result = await bulk_remove_allowed_senders_by_tokens(tokens);

      if (result.data?.success) {
        const removed_count = result.data.removed_count;

        if (removed_count < tokens.length) {
          set_selected_ids(new Set());
          await fetch_allowed_senders();
          show_toast(t("common.something_went_wrong_try_again"), "error");

          return;
        }
        set_allowed_senders((prev) =>
          prev.filter((s) => !selected_ids.has(s.id)),
        );
        show_toast(
          t("common.removed_count_from_allowlist", {
            count: removed_count,
          }),
          "success",
        );
        set_selected_ids(new Set());
      } else {
        show_toast(t("common.something_went_wrong_try_again"), "error");
      }
    } finally {
      set_is_removing(false);
    }
  };

  const handle_add_allowed = async () => {
    if (is_adding) return;
    if (!new_value.trim()) return;

    let value = new_value.trim();

    if (is_domain) {
      value = value.replace(/^https?:\/\//i, "").replace(/\/+$/, "");
    }

    if (value.length > 254) {
      show_toast(t("common.value_too_long"), "error");

      return;
    }

    if (is_domain) {
      const domain_regex =
        /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)*\.[a-z][a-z0-9-]+$/i;

      if (!domain_regex.test(value) || value.length > 253) {
        show_toast(t("common.please_enter_valid_domain"), "error");

        return;
      }
    } else {
      const email_regex =
        /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9-]*[a-zA-Z0-9])?)*\.[a-zA-Z][a-zA-Z0-9-]+$/;

      if (!email_regex.test(value)) {
        show_toast(t("common.please_enter_valid_email"), "error");

        return;
      }

      const split_parts = value.split("@");
      const local_part = split_parts[0];

      if (!local_part || local_part.length > 64) {
        show_toast(t("common.email_local_part_too_long"), "error");

        return;
      }
    }

    set_is_adding(true);
    try {
      const result = await allow_sender(value, undefined, is_domain);

      if (result.data) {
        set_allowed_senders((prev) => {
          const filtered = prev.filter((s) => s.id !== result.data!.id);

          return [result.data!, ...filtered];
        });
        show_toast(
          t("common.added_to_allowlist", { email: result.data.email }),
          "success",
        );
        close_add_form();
      } else {
        show_toast(
          result.error || t("common.something_went_wrong_try_again"),
          "error",
        );
      }
    } finally {
      set_is_adding(false);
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
        description={t("settings.allowlist_description")}
        icon={<CheckCircleIcon />}
        title={t("settings.allowlist_title")}
        trailing={
          <Button
            className="gap-2"
            onClick={() => (show_add_form ? close_add_form() : open_add_form())}
          >
            <PlusIcon className="w-4 h-4" />
            {t("common.add")}
          </Button>
        }
      >
        <div className="flex items-center justify-between gap-3">
          <SearchField
            placeholder={t("common.search_allowlist")}
            value={search_query}
            wrapper_class_name="max-w-xs flex-1"
            on_value_change={set_search_query}
          />
          {selected_ids.size > 0 && (
            <Button
              className="gap-2"
              disabled={is_removing}
              is_loading={is_removing}
              size="md"
              variant="depth_destructive"
              onClick={handle_bulk_remove}
            >
              <TrashIcon className="w-4 h-4" />
              {t("settings.remove_count", { count: selected_ids.size })}
            </Button>
          )}
        </div>
      </IslandSection>

      <Modal
        is_open={show_add_form}
        on_close={close_add_form}
        show_close_button={false}
        size="md"
      >
        <ModalHeader className="pe-6">
          <ModalTitle className="text-[15px]">
            {t("settings.add_to_allowlist")}
          </ModalTitle>
          <ModalDescription>
            {t("settings.allowlist_popup_description")}
          </ModalDescription>
        </ModalHeader>
        <ModalBody className="px-6">
          <div className="flex items-center gap-4 mb-4">
            <Radio
              checked={!is_domain}
              label={t("settings.email_address")}
              name="allowlist_type"
              onChange={() => set_is_domain(false)}
            />
            <Radio
              checked={is_domain}
              label={t("settings.entire_domain")}
              name="allowlist_type"
              onChange={() => {
                set_is_domain(true);
                set_new_value((prev) => {
                  const at_index = prev.lastIndexOf("@");

                  return at_index >= 0 ? prev.slice(at_index + 1).trim() : prev;
                });
              }}
            />
          </div>
          <Input
            className="w-full"
            placeholder={
              is_domain
                ? t("settings.enter_domain_placeholder")
                : t("settings.enter_email_placeholder")
            }
            type={is_domain ? "text" : "email"}
            value={new_value}
            onChange={(e) => set_new_value(e.target.value)}
            onKeyDown={(e) => {
              if (e["key"] === "Enter" && !is_composing(e)) {
                handle_add_allowed();
              }
            }}
          />
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" onClick={close_add_form}>
            {t("common.cancel")}
          </Button>
          <Button
            disabled={is_adding || !new_value.trim()}
            is_loading={is_adding}
            variant="depth"
            onClick={handle_add_allowed}
          >
            {t("common.add")}
          </Button>
        </ModalFooter>
      </Modal>

      {load_error && allowed_senders.length === 0 ? (
        <IslandEmpty
          action={
            <Button
              className="mt-3 gap-2"
              size="md"
              variant="ghost"
              onClick={() => {
                set_is_loading(true);
                fetch_allowed_senders();
              }}
            >
              <ArrowPathIcon className="w-4 h-4" />
              {t("common.retry")}
            </Button>
          }
          icon={<ExclamationTriangleIcon />}
          title={t("settings.failed_to_load_allowlist")}
        />
      ) : allowed_senders.length === 0 ? (
        <IslandEmpty
          icon={<CheckCircleIcon />}
          title={t("settings.no_allowed_senders")}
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
              onCheckedChange={handle_select_all}
            />
            <span className="ms-3 text-xs font-medium text-txt-muted">
              {t("settings.allowed_senders_count", {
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
                  {t("settings.added_on_date", {
                    date: format_date(sender.allowed_at),
                  })}
                </span>
                <Button
                  size="sm"
                  variant="depth_destructive"
                  onClick={() => handle_remove(sender)}
                >
                  {t("common.remove")}
                </Button>
              </div>
            </div>
          ))}
        </Island>
      )}
    </IslandSections>
  );
}
