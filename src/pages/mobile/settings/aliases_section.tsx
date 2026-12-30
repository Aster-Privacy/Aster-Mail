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
import { OptionSelect } from "@/components/ui/option_select";
import { count_toward_alias_limit } from "@/lib/alias_limit_count";
import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronRightIcon, ChevronDownIcon } from "@heroicons/react/16/solid";
import { PlusIcon } from "@heroicons/react/20/solid";
import {
  ClipboardDocumentIcon,
  IdentificationIcon,
  TrashIcon,
  CheckCircleIcon,
  XCircleIcon,
  LinkIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/solid";
import { Switch } from "@aster/ui";

import { SettingsHeader } from "./shared";
import { describe_record_host } from "@/data/dns_providers";
import { emit_aliases_changed } from "@/hooks/mail_events";

import { DkimShortKeyAction } from "@/components/settings/aliases/dkim_short_key_action";
import { copy_text_or_throw } from "@/utils/copy_text";
import { use_i18n } from "@/lib/i18n/context";
import { use_kept_signature_note } from "@/hooks/use_kept_signature_note";
import { format_number } from "@/lib/utils";
import { SearchField } from "@/components/ui/search_field";
import { AliasRemovedMark } from "@/components/common/alias_removed_mark";
import { ButtonSpinner, Spinner } from "@/components/ui/spinner";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { show_upgrade_plans } from "@/stores/upgrade_store";
import { show_toast } from "@/components/toast/simple_toast";
import { use_aliases } from "@/components/settings/hooks/use_aliases";
import { BottomPagination } from "@/components/email/inbox/inbox_bottom_pagination";
import { CreateAliasModal } from "@/components/settings/aliases/alias_form";
import { prompt_alias_limit_upgrade } from "@/components/settings/aliases/feature_lock";
import { AliasUsageMeter } from "@/components/settings/aliases/alias_usage_meter";
import { RecentlyDeletedAliasesSection } from "@/components/settings/aliases/recently_deleted_aliases_section";
import { DomainSetupWizard } from "@/components/settings/aliases_section";
import { DomainPurchasePage } from "@/components/settings/aliases/domain_purchase_flow/page";
import {
  cancel_domain_order,
  get_dns_records,
  get_status_color,
  get_status_label,
  list_domain_orders,
  update_domain_address,
  type DnsRecord,
  type DnsRecordsResponse,
  type DomainOrder,
} from "@/services/api/domains";
import { domain_receives_mail } from "@/components/settings/aliases/domain_verification_outcome";
import { update_alias } from "@/services/api/aliases";
import { AliasNoteEditor } from "@/components/settings/aliases/alias_note_editor";
import { get_grace_days_remaining } from "@/components/settings/aliases/grace_period";
import { MobileAliasWatchRow } from "@/components/settings/aliases/alias_watch_switch";
import { DomainAddressSwitch } from "@/components/settings/aliases/domain_address_switch";
import { AliasWebsitesEditor } from "@/components/settings/aliases/alias_websites_editor";
import { ignore_error } from "@/lib/ignore_error";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { app_locale, get_display_time_zone } from "@/utils/date_format";
import {
  ALIAS_SORT_MODES,
  is_alias_sort_mode,
  read_alias_sort_mode,
  sort_alias_entries,
  store_alias_sort_mode,
  type AliasSortMode,
} from "@/components/settings/aliases/alias_sort";
import { format_relative_time } from "@/components/settings/aliases/alias_stats_format";
import { AliasAtIcon } from "@/components/icons/alias_icons";

const ALIASES_PER_PAGE = 50;

export function AliasesSection({
  on_back,
  on_close,
}: {
  on_back: () => void;
  on_close: () => void;
}) {
  const { t } = use_i18n();
  const with_signature_note = use_kept_signature_note();
  const hook = use_aliases();
  const [expanded_domain, set_expanded_domain] = useState<string | null>(null);
  const [purchase_open, set_purchase_open] = useState(false);
  const [purchase_order_id, set_purchase_order_id] = useState<string | null>(
    null,
  );
  const [purchased_orders, set_purchased_orders] = useState<DomainOrder[]>([]);
  const [purchased_loading, set_purchased_loading] = useState(false);
  const [purchased_load_failed, set_purchased_load_failed] = useState(false);
  const [purchase_initial_query, set_purchase_initial_query] = useState<
    string | null
  >(null);
  const [pending_cancel_order_id, set_pending_cancel_order_id] = useState<
    string | null
  >(null);
  const [cancelling_order_id, set_cancelling_order_id] = useState<
    string | null
  >(null);

  const handle_cancel_order = async (order_id: string) => {
    set_cancelling_order_id(order_id);
    try {
      const response = await cancel_domain_order(order_id);

      if (response.data?.success) {
        set_purchased_orders((prev) =>
          prev.filter((order) => order.id !== order_id),
        );
      } else {
        show_toast(
          response.error || t("common.something_went_wrong_try_again"),
          "error",
        );
      }
    } catch (caught) {
      ignore_error(
        "pages/mobile/settings/aliases_section:handle_cancel_order",
        caught,
      );
      show_toast(t("common.something_went_wrong_try_again"), "error");
    } finally {
      set_cancelling_order_id(null);
    }
  };

  const load_purchased_orders = useCallback(() => {
    set_purchased_loading(true);
    list_domain_orders()
      .then((r) => {
        if (r.data) {
          set_purchased_orders(
            r.data.orders.filter(
              (o) =>
                o.order_type === "registration" &&
                !["expired", "refunded", "failed"].includes(o.status),
            ),
          );
          set_purchased_load_failed(false);

          return;
        }
        set_purchased_load_failed(true);
      })
      .catch((caught) => {
        set_purchased_load_failed(true);
        ignore_error(
          "pages/mobile/settings/aliases_section:load_purchased_orders",
          caught,
        );
      })
      .finally(() => set_purchased_loading(false));
  }, []);

  useEffect(() => {
    if (purchase_open) return;
    load_purchased_orders();
  }, [purchase_open, load_purchased_orders]);

  useEffect(() => {
    const open_purchase = () => {
      set_purchase_order_id(null);
      set_purchase_open(true);
    };

    window.addEventListener("aster:open-domain-purchase", open_purchase);

    return () =>
      window.removeEventListener("aster:open-domain-purchase", open_purchase);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const url_order_id = params.get("domain_order");
    let stashed: string | null = null;

    try {
      stashed = sessionStorage.getItem("aster_pending_domain_order");
      if (stashed) {
        sessionStorage.removeItem("aster_pending_domain_order");
      }
    } catch (caught) {
      ignore_error(
        "pages/mobile/settings/aliases_section:handle_cancel_order",
        caught,
      );
    }

    if (params.get("cancelled") === "1") {
      const cancelled_id = url_order_id ?? stashed;

      try {
        const url = new URL(window.location.href);

        url.searchParams.delete("domain_order");
        url.searchParams.delete("cancelled");
        window.history.replaceState({}, "", url.toString());
      } catch (caught) {
        ignore_error(
          "pages/mobile/settings/aliases_section:open_purchase",
          caught,
        );
      }

      if (cancelled_id) {
        cancel_domain_order(cancelled_id).catch((caught) =>
          ignore_error(
            "pages/mobile/settings/aliases_section:open_purchase",
            caught,
          ),
        );
      }

      return;
    }

    const order_id = url_order_id ?? stashed;

    if (order_id) {
      if (!url_order_id) {
        try {
          const url = new URL(window.location.href);

          url.searchParams.set("domain_order", order_id);
          window.history.replaceState({}, "", url.toString());
        } catch (caught) {
          ignore_error(
            "pages/mobile/settings/aliases_section:open_purchase",
            caught,
          );
        }
      }
      set_purchase_order_id(order_id);
      set_purchase_open(true);
    }
  }, []);
  const [current_page, set_current_page] = useState(0);
  const [search_query, set_search_query] = useState("");
  const [sort_mode, set_sort_mode] = useState<AliasSortMode>(() =>
    read_alias_sort_mode(),
  );
  const scroll_ref = useRef<HTMLDivElement>(null);

  const normalized_query = search_query.trim().toLowerCase();

  const filtered_aliases = useMemo(() => {
    const matching = normalized_query
      ? hook.aliases.filter(
          (a) =>
            a.full_address.toLowerCase().includes(normalized_query) ||
            (a.display_name ?? "").toLowerCase().includes(normalized_query) ||
            (a.note ?? "").toLowerCase().includes(normalized_query) ||
            (a.websites ?? []).some((url) =>
              url.toLowerCase().includes(normalized_query),
            ),
        )
      : hook.aliases;

    return sort_alias_entries(
      matching.map((alias) => ({
        alias,
        sort_address: alias.full_address,
        created_at: alias.created_at,
        last_received_at: alias.last_received_at ?? null,
      })),
      sort_mode,
      app_locale(),
    ).map((entry) => entry.alias);
  }, [hook.aliases, normalized_query, sort_mode]);

  const filtered_domain_addresses = useMemo(() => {
    if (!normalized_query) return hook.domain_addresses;

    return hook.domain_addresses.filter((addr) =>
      `${addr.local_part}@${addr.domain_name}`
        .toLowerCase()
        .includes(normalized_query),
    );
  }, [hook.domain_addresses, normalized_query]);

  const total_pages = Math.max(
    1,
    Math.ceil(filtered_aliases.length / ALIASES_PER_PAGE),
  );

  useEffect(() => {
    set_current_page(0);
  }, [normalized_query, sort_mode]);

  useEffect(() => {
    if (current_page > total_pages - 1) {
      set_current_page(total_pages - 1);
    }
  }, [current_page, total_pages]);

  const page_aliases = useMemo(
    () =>
      filtered_aliases.slice(
        current_page * ALIASES_PER_PAGE,
        current_page * ALIASES_PER_PAGE + ALIASES_PER_PAGE,
      ),
    [filtered_aliases, current_page],
  );

  const handle_page_change = (page: number) => {
    set_current_page(page);
    scroll_ref.current?.scrollTo({ top: 0, behavior: "smooth" });
  };
  const [domain_dns_records, set_domain_dns_records] = useState<
    Record<string, DnsRecord[]>
  >({});

  const handle_copy = useCallback(
    (text: string) => {
      copy_text_or_throw(text)
        .then(() => {
          show_toast(t("settings.copied_to_clipboard"), "success");
        })
        .catch(() => show_toast(t("common.failed_to_copy"), "error"));
    },
    [t],
  );

  const handle_expand_domain = useCallback(
    async (domain_id: string) => {
      if (expanded_domain === domain_id) {
        set_expanded_domain(null);

        return;
      }
      set_expanded_domain(domain_id);
      if (!domain_dns_records[domain_id]) {
        const response = await get_dns_records(domain_id);

        if (response.data) {
          set_domain_dns_records((prev) => ({
            ...prev,
            [domain_id]: (response.data as DnsRecordsResponse).records,
          }));
        } else {
          show_toast(
            response.error || t("common.something_went_wrong_try_again"),
            "error",
          );
        }
      }
    },
    [expanded_domain, domain_dns_records, t],
  );

  const total_count =
    hook.alias_counts?.count ?? count_toward_alias_limit(hook.aliases);
  const max_count = hook.alias_counts?.max ?? hook.max_aliases;

  const close_purchase = () => {
    set_purchase_open(false);
    set_purchase_order_id(null);
    set_purchase_initial_query(null);
    try {
      const url = new URL(window.location.href);

      if (url.searchParams.has("domain_order")) {
        url.searchParams.delete("domain_order");
        window.history.replaceState({}, "", url.toString());
      }
    } catch (caught) {
      ignore_error(
        "pages/mobile/settings/aliases_section:handle_page_change",
        caught,
      );
    }
  };

  if (purchase_open) {
    return (
      <div className="flex h-full flex-col">
        <SettingsHeader
          on_back={close_purchase}
          on_close={on_close}
          title={t("settings.domain_purchase_title")}
        />
        <div className="flex-1 overflow-y-auto pb-8">
          <div className="px-4 pt-4">
            <DomainPurchasePage
              hide_header
              initial_order_id={purchase_order_id}
              initial_query={purchase_initial_query}
              on_close={close_purchase}
              on_create_address={() => {
                set_purchase_open(false);
                set_purchase_order_id(null);
                set_purchase_initial_query(null);
                hook.set_show_create_alias_modal(true);
              }}
              on_purchased={hook.load_domains}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <SettingsHeader
        on_back={on_back}
        on_close={on_close}
        title={t("settings.aliases_and_domains")}
      />
      <div ref={scroll_ref} className="flex-1 overflow-y-auto pb-8">
        <div className="px-4 pt-4">
          <div
            className="relative overflow-hidden rounded-2xl p-5"
            style={{
              background:
                "linear-gradient(135deg, var(--accent-mix-b70, #295bac) 0%, var(--accent-mix-b85, #326fd1) 40%, var(--accent-color-hover) 70%, var(--accent-color) 100%)",
              boxShadow:
                "0 1px 3px rgba(0, 0, 0, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
            }}
          >
            <div className="relative z-10">
              <h3
                className="text-[17px] font-bold text-[var(--accent-fg,#ffffff)] mb-1 tracking-tight"
                style={{ textShadow: "0 1px 3px rgba(0, 0, 0, 0.15)" }}
              >
                {t("settings.domain_purchase_banner_title")}
              </h3>
              <p
                className="text-[13px] text-[var(--accent-fg,#ffffff)]/75 mb-4"
                style={{ textShadow: "0 1px 2px rgba(0, 0, 0, 0.1)" }}
              >
                {t("settings.domain_purchase_banner_subtitle")}
              </p>
              <button
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[14px] font-semibold bg-white text-blue-900"
                style={{
                  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
                  WebkitTapHighlightColor: "transparent",
                }}
                type="button"
                onClick={() => {
                  set_purchase_order_id(null);
                  set_purchase_open(true);
                }}
              >
                {t("settings.domain_purchase_banner_cta")}
                <ChevronRightIcon className="w-4 h-4 rtl:-scale-x-100" />
              </button>
            </div>
          </div>
        </div>

        <div className="px-4 pt-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[14px] font-semibold text-[var(--text-primary)]">
              {t("settings.email_aliases")}
            </p>
            {hook.alias_counts && (
              <span className="text-[12px] text-[var(--text-muted)]">
                {format_number(total_count)}/
                {max_count === -1 ? "∞" : format_number(max_count)}
              </span>
            )}
          </div>
          <p className="text-[13px] text-[var(--text-muted)] mb-3">
            {t("settings.aliases_description")}
          </p>
          {hook.alias_counts && max_count !== -1 && (
            <AliasUsageMeter
              className="mb-3"
              limit={max_count}
              used={total_count}
            />
          )}
        </div>

        <div className="px-4">
          <motion.button
            className="aster_btn_depth flex w-full items-center justify-center gap-2 rounded-xl py-3 text-[15px] font-semibold text-[var(--accent-fg,#ffffff)] disabled:opacity-50"
            type="button"
            onClick={() => {
              const has_custom_domains = hook.domains.some(
                (d) => d.status === "active",
              );

              if (
                max_count !== -1 &&
                total_count >= max_count &&
                !has_custom_domains
              ) {
                prompt_alias_limit_upgrade({
                  used: total_count,
                  limit: max_count,
                });
              } else {
                hook.set_show_create_alias_modal(true);
              }
            }}
          >
            <PlusIcon className="h-5 w-5" />
            {t("settings.create_alias")}
          </motion.button>
        </div>

        {!hook.aliases_loading &&
          (hook.aliases.length > 0 || hook.domain_addresses.length > 0) && (
            <div className="px-4 pt-3">
              <SearchField
                className="text-[15px]"
                placeholder={t("settings.alias_search_placeholder")}
                value={search_query}
                on_value_change={set_search_query}
              />
              <div className="mt-2 flex items-center justify-end gap-2">
                <label
                  className="text-[12px] text-[var(--mobile-text-muted)]"
                  htmlFor="mobile_alias_sort"
                >
                  {t("settings.alias_sort_label")}
                </label>
                <OptionSelect
                  className="!h-9 !w-auto"
                  data-testid="mobile_alias_sort"
                  id="mobile_alias_sort"
                  options={ALIAS_SORT_MODES.map((mode) => ({
                    value: mode,
                    label: t(`settings.alias_sort_${mode}`),
                  }))}
                  value={sort_mode}
                  on_value_change={(next) => {
                    if (!is_alias_sort_mode(next)) return;
                    set_sort_mode(next);
                    store_alias_sort_mode(next);
                  }}
                />
              </div>
            </div>
          )}

        {hook.aliases_loading ? (
          <div className="flex items-center justify-center py-12">
            <Spinner size="md" />
          </div>
        ) : hook.aliases_load_failed &&
          hook.aliases.length === 0 &&
          hook.domain_addresses.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 px-8 pt-12">
            <p className="text-center text-[14px] text-[var(--mobile-text-muted)]">
              {t("common.something_went_wrong_try_again")}
            </p>
            <button
              className="rounded-[var(--aster-radius-control)] bg-[var(--mobile-bg-card-hover)] px-4 py-2 text-[13px] font-medium text-[var(--mobile-text-primary)]"
              type="button"
              onClick={() => void hook.load_aliases()}
            >
              {t("common.retry")}
            </button>
          </div>
        ) : hook.aliases.length === 0 && hook.domain_addresses.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 px-8 pt-12">
            <AliasAtIcon className="h-16 w-16 text-[var(--mobile-text-muted)] opacity-40" />
            <p className="text-center text-[14px] text-[var(--mobile-text-muted)]">
              {t("settings.no_aliases_yet")}
            </p>
          </div>
        ) : filtered_aliases.length === 0 &&
          filtered_domain_addresses.length === 0 ? (
          <p className="px-4 pt-8 text-center text-[14px] text-[var(--mobile-text-muted)]">
            {t("common.no_results")}
          </p>
        ) : (
          <div className="px-4 pt-3 space-y-2">
            {page_aliases.map((alias) => (
              <div
                key={alias.id}
                className="rounded-xl bg-[var(--mobile-bg-card)] p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="flex-1 truncate text-[15px] font-medium text-[var(--mobile-text-primary)]">
                    {alias.full_address}
                  </span>
                  <button
                    aria-label={t("common.copy")}
                    type="button"
                    onClick={() => handle_copy(alias.full_address)}
                  >
                    <ClipboardDocumentIcon className="h-4 w-4 text-[var(--mobile-text-muted)]" />
                  </button>
                </div>
                {alias.display_name && (
                  <p className="mt-1 flex min-w-0 items-center gap-1.5 text-[13px] leading-5 text-[var(--mobile-text-muted)]">
                    <IdentificationIcon className="w-3.5 h-3.5 shrink-0 opacity-70" />
                    <span className="truncate">{alias.display_name}</span>
                  </p>
                )}
                {alias.removed_for_safety ? (
                  <>
                    <AliasRemovedMark className="mt-1 text-[13px] text-[var(--mobile-text-secondary)]" />
                    <p className="mt-1 text-[12px] text-[var(--mobile-text-muted)]">
                      {t("errors.alias_removed_for_safety_body")}
                    </p>
                  </>
                ) : (
                  <>
                    <AliasNoteEditor
                      alias_address={alias.full_address}
                      note={alias.note}
                      on_save={(note_value) =>
                        update_alias(alias.id, { note: note_value || null })
                      }
                      on_saved={(note_value) =>
                        hook.handle_note_saved(alias.id, note_value)
                      }
                      variant="mobile"
                    />
                    <AliasWebsitesEditor
                      alias_address={alias.full_address}
                      on_save={(websites_value) =>
                        update_alias(alias.id, {
                          websites:
                            websites_value.length > 0 ? websites_value : null,
                        })
                      }
                      on_saved={(websites_value) =>
                        hook.handle_websites_saved(alias.id, websites_value)
                      }
                      variant="mobile"
                      websites={alias.websites}
                    />
                    <MobileAliasWatchRow alias_address={alias.full_address} />
                  </>
                )}
                {alias.is_retained_primary && (
                  <p className="mt-1 text-[12px] text-[var(--mobile-text-muted)]">
                    <span className="font-semibold">
                      {t("settings.alias_original_label")}
                    </span>{" "}
                    {t("settings.alias_original_hint")}
                  </p>
                )}
                <p
                  className="mt-1 text-[12px] text-[var(--mobile-text-muted)]"
                  data-testid="alias_last_received"
                >
                  {alias.last_received_at &&
                  format_relative_time(t, alias.last_received_at)
                    ? t("settings.alias_last_received", {
                        time: format_relative_time(t, alias.last_received_at),
                      })
                    : t("settings.alias_never_received")}
                </p>
                {!alias.removed_for_safety &&
                  alias.downgrade_grace_expires_at && (
                    <p className="mt-2 text-[12px] text-amber-600 dark:text-amber-400">
                      {t("settings.alias_grace_days", {
                        days: String(
                          get_grace_days_remaining(
                            alias.downgrade_grace_expires_at,
                          ),
                        ),
                      })}{" "}
                      {t("settings.alias_grace_upgrade_hint")}
                    </p>
                  )}
                {!alias.removed_for_safety && (
                  <div className="mt-2 flex items-center gap-3">
                    <Switch
                      aria-label={alias.full_address}
                      checked={alias.is_enabled}
                      disabled={
                        hook.toggling_id === alias.id ||
                        !!alias.downgrade_grace_expires_at ||
                        !!alias.is_retained_primary
                      }
                      onCheckedChange={(v) =>
                        hook.handle_alias_toggle(alias.id, v)
                      }
                    />
                    <span
                      className={`text-[12px] font-medium ${alias.is_enabled ? "text-[var(--color-success,#22c55e)]" : "text-[var(--mobile-text-muted)]"}`}
                    >
                      {alias.is_enabled
                        ? t("common.enabled")
                        : t("common.disabled")}
                    </span>
                    {!alias.is_retained_primary && (
                      <button
                        className="ms-auto text-[13px] text-[var(--mobile-danger)]"
                        disabled={hook.alias_deleting_id === alias.id}
                        type="button"
                        onClick={() => hook.handle_alias_delete(alias.id)}
                      >
                        {t("common.delete")}
                        {hook.alias_deleting_id === alias.id && (
                          <ButtonSpinner size="xs" />
                        )}
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
            <BottomPagination
              current_page={current_page}
              on_page_change={handle_page_change}
              total_pages={total_pages}
            />
            {filtered_domain_addresses.map((addr) => (
              <div
                key={addr.id}
                className="rounded-xl bg-[var(--mobile-bg-card)] p-4"
              >
                <div className="flex items-center gap-2">
                  <span className="flex-1 truncate text-[15px] font-medium text-[var(--mobile-text-primary)]">
                    {addr.local_part}@{addr.domain_name}
                  </span>
                  <button
                    aria-label={t("common.copy")}
                    type="button"
                    onClick={() =>
                      handle_copy(`${addr.local_part}@${addr.domain_name}`)
                    }
                  >
                    <ClipboardDocumentIcon className="h-4 w-4 text-[var(--mobile-text-muted)]" />
                  </button>
                </div>
                <AliasNoteEditor
                  alias_address={`${addr.local_part}@${addr.domain_name}`}
                  note={addr.note}
                  on_save={(note_value) =>
                    update_domain_address(addr.domain_id, addr.id, {
                      note: note_value,
                    })
                  }
                  on_saved={(note_value) =>
                    hook.handle_domain_address_note_saved(addr.id, note_value)
                  }
                  variant="mobile"
                />
                <AliasWebsitesEditor
                  alias_address={`${addr.local_part}@${addr.domain_name}`}
                  on_save={(websites_value) =>
                    update_domain_address(addr.domain_id, addr.id, {
                      websites:
                        websites_value.length > 0 ? websites_value : null,
                    })
                  }
                  on_saved={(websites_value) =>
                    hook.handle_domain_address_websites_saved(
                      addr.id,
                      websites_value,
                    )
                  }
                  variant="mobile"
                  websites={addr.websites}
                />
                <MobileAliasWatchRow
                  alias_address={`${addr.local_part}@${addr.domain_name}`}
                />
                <div className="mt-2 flex items-center gap-3">
                  <DomainAddressSwitch
                    address={addr}
                    domain_name={addr.domain_name}
                    on_toggled={(enabled) =>
                      hook.handle_domain_address_toggle(
                        addr.id,
                        addr.domain_id,
                        enabled,
                      )
                    }
                  />
                  <span className="rounded bg-[var(--mobile-bg-card-hover)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-muted)]">
                    {addr.domain_name}
                  </span>
                  <button
                    className="ms-auto text-[13px] text-[var(--mobile-danger)]"
                    disabled={hook.domain_addr_deleting_id === addr.id}
                    type="button"
                    onClick={() =>
                      hook.handle_domain_addr_delete(addr.id, addr.domain_id)
                    }
                  >
                    {t("common.delete")}
                    {hook.domain_addr_deleting_id === addr.id && (
                      <ButtonSpinner size="xs" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="px-4 pt-4">
          <RecentlyDeletedAliasesSection
            on_restored={() => {
              hook.load_aliases();
              hook.load_alias_counts();
              emit_aliases_changed();
            }}
          />
        </div>

        <div className="px-4 pt-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[14px] font-semibold text-[var(--text-primary)]">
              {t("settings.custom_domains_label")}
            </p>
            {hook.max_domains !== 0 && (
              <span className="text-[12px] text-[var(--text-muted)]">
                {format_number(hook.domains.length)}/
                {hook.max_domains === -1
                  ? "∞"
                  : format_number(hook.max_domains)}
              </span>
            )}
          </div>

          {!hook.domains_loading && hook.max_domains === 0 ? (
            <div className="rounded-2xl bg-[var(--mobile-bg-card)] p-5 text-center">
              <p className="text-[14px] font-medium text-[var(--text-primary)] mb-1">
                {t("settings.custom_domains_not_available")}
              </p>
              <p className="text-[13px] text-[var(--text-muted)] mb-3">
                {t("settings.upgrade_plan_more_domains")}
              </p>
              <motion.button
                className="aster_btn_depth rounded-xl px-5 py-2.5 text-[14px] font-semibold text-[var(--accent-fg,#ffffff)]"
                type="button"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("navigate-settings", { detail: "billing" }),
                  )
                }
              >
                {t("common.upgrade_plan")}
              </motion.button>
            </div>
          ) : (
            <>
              <p className="text-[13px] text-[var(--text-muted)] mb-3">
                {t("settings.domains_description")}
              </p>
              <motion.button
                className="aster_btn_depth flex w-full items-center justify-center gap-2 rounded-xl py-3 mb-3 text-[15px] font-semibold text-[var(--accent-fg,#ffffff)]"
                type="button"
                onClick={hook.handle_open_add_domain}
              >
                <PlusIcon className="h-5 w-5" />
                {t("common.add_domain")}
              </motion.button>

              {hook.domains_loading ? null : hook.domains_load_failed ? (
                <div className="py-4">
                  <LoadFailedNotice on_retry={() => void hook.load_domains()} />
                </div>
              ) : hook.domains.length === 0 ? (
                <div className="flex flex-col items-center py-8">
                  <LinkIcon className="h-12 w-12 text-[var(--mobile-text-muted)] opacity-40 mb-2" />
                  <p className="text-[13px] text-[var(--mobile-text-muted)]">
                    {t("settings.no_domains_yet")}
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {hook.domains.map((domain) => {
                    const verification_count = [
                      domain.txt_verified,
                      domain.mx_verified,
                      domain.spf_verified,
                      domain.dkim_verified,
                      domain.dmarc_configured,
                    ].filter(Boolean).length;
                    const is_expanded = expanded_domain === domain.id;

                    return (
                      <div
                        key={domain.id}
                        className="rounded-xl bg-[var(--mobile-bg-card)] overflow-hidden"
                      >
                        <div className="flex items-center gap-3 px-4 py-3.5">
                          <button
                            aria-label={t(
                              is_expanded ? "common.collapse" : "common.expand",
                            )}
                            type="button"
                            onClick={() => handle_expand_domain(domain.id)}
                          >
                            <ChevronDownIcon
                              className="h-4 w-4 text-[var(--text-muted)] transition-transform"
                              style={{
                                transform: is_expanded
                                  ? "rotate(0deg)"
                                  : "rotate(-90deg)",
                              }}
                            />
                          </button>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-[15px] font-medium text-[var(--text-primary)]">
                              {domain.domain_name}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span
                                className={`text-[11px] px-2 py-0.5 rounded-full ${get_status_color(domain.status)}`}
                              >
                                {get_status_label(domain.status, t)}
                              </span>
                              {domain.status !== "active" && (
                                <span className="text-[11px] text-[var(--text-muted)]">
                                  {verification_count}/5
                                </span>
                              )}
                            </div>
                            {domain.status !== "active" &&
                              domain_receives_mail(domain.status) && (
                                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                                  {t(
                                    "settings.domain_receives_mail_send_pending",
                                  )}
                                </p>
                              )}
                          </div>
                          <div className="flex items-center gap-2">
                            {domain.status !== "active" && (
                              <button
                                className="aster_btn_depth rounded-[var(--aster-radius-control)] px-3 py-1.5 text-[12px] font-medium text-[var(--accent-fg,#ffffff)]"
                                type="button"
                                onClick={() => hook.handle_open_setup(domain)}
                              >
                                {t("settings.continue_setup")}
                              </button>
                            )}
                            <button
                              aria-label={t("common.delete_domain")}
                              className="trash_btn text-[var(--color-danger,#ef4444)] disabled:opacity-50"
                              disabled={hook.domain_deleting_id === domain.id}
                              type="button"
                              onClick={() =>
                                hook.handle_domain_delete(domain.id)
                              }
                            >
                              {hook.domain_deleting_id === domain.id ? (
                                <Spinner size="xs" />
                              ) : (
                                <TrashIcon className="h-4 w-4" />
                              )}
                            </button>
                          </div>
                        </div>

                        {is_expanded && (
                          <div className="px-4 pb-4 pt-2 border-t border-[var(--border-primary)]">
                            <div className="flex flex-wrap items-center gap-3 mb-3">
                              {(
                                [
                                  ["TXT", domain.txt_verified],
                                  ["MX", domain.mx_verified],
                                  ["SPF", domain.spf_verified],
                                  ["DKIM", domain.dkim_verified],
                                  ["DMARC", domain.dmarc_configured],
                                ] as [string, boolean][]
                              ).map(([label, verified]) => (
                                <div
                                  key={label}
                                  className="flex items-center gap-1"
                                >
                                  {verified ? (
                                    <CheckCircleIcon className="w-4 h-4 text-green-500" />
                                  ) : (
                                    <XCircleIcon className="w-4 h-4 text-yellow-500" />
                                  )}
                                  <span className="text-[11px] text-[var(--text-secondary)]">
                                    {label}
                                  </span>
                                </div>
                              ))}
                            </div>

                            {domain_dns_records[domain.id] &&
                              domain_dns_records[domain.id].map(
                                (record, idx) => (
                                  <div
                                    key={idx}
                                    className="rounded-lg bg-[var(--mobile-bg-card-hover)] p-3 mb-2"
                                  >
                                    <div className="flex items-center gap-2 mb-1.5">
                                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-tertiary)] text-[var(--text-muted)]">
                                        {record.record_type}
                                      </span>
                                      <span className="text-[10px] capitalize text-[var(--text-muted)]">
                                        ({record.purpose})
                                      </span>
                                      {record.is_verified ? (
                                        <CheckCircleIcon className="w-3.5 h-3.5 text-green-500 ms-auto" />
                                      ) : record.required === false ? (
                                        <span className="text-[10px] ms-auto text-[var(--text-muted)]">
                                          {t("settings.optional_step")}
                                        </span>
                                      ) : (
                                        <XCircleIcon className="w-3.5 h-3.5 text-yellow-500 ms-auto" />
                                      )}
                                    </div>
                                    <div className="mb-1">
                                      <p className="text-[10px] text-[var(--text-muted)]">
                                        {t("common.host")}
                                      </p>
                                      <div className="flex items-center gap-1">
                                        <p className="text-[12px] font-mono break-all text-[var(--text-primary)] flex-1">
                                          {
                                            describe_record_host(
                                              record,
                                              undefined,
                                              null,
                                            ).host
                                          }
                                        </p>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            handle_copy(
                                              describe_record_host(
                                                record,
                                                undefined,
                                                null,
                                              ).host,
                                            )
                                          }
                                        >
                                          <ClipboardDocumentIcon className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                                        </button>
                                      </div>
                                    </div>
                                    <div>
                                      <p className="text-[10px] text-[var(--text-muted)]">
                                        {t("common.value")}
                                      </p>
                                      <div className="flex items-center gap-1">
                                        <p className="text-[12px] font-mono break-all text-[var(--text-primary)] flex-1">
                                          {record.value}
                                        </p>
                                        <button
                                          aria-label={t("common.copy")}
                                          type="button"
                                          onClick={() =>
                                            handle_copy(record.value)
                                          }
                                        >
                                          <ClipboardDocumentIcon className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                                        </button>
                                      </div>
                                    </div>
                                    {record.purpose === "dkim" &&
                                      record.caveat_key === "dkim_long_value" &&
                                      !record.is_verified &&
                                      domain.is_shared !== true && (
                                        <div className="mt-2">
                                          <p className="text-[11px] text-[var(--text-muted)]">
                                            {t(
                                              "common.dns_caveat_dkim_long_value",
                                            )}
                                          </p>
                                          <DkimShortKeyAction
                                            domain_id={domain.id}
                                            on_record_replaced={(replacement) =>
                                              set_domain_dns_records(
                                                (prev) => ({
                                                  ...prev,
                                                  [domain.id]: (
                                                    prev[domain.id] ?? []
                                                  ).map((r) =>
                                                    r.purpose ===
                                                    replacement.purpose
                                                      ? replacement
                                                      : r,
                                                  ),
                                                }),
                                              )
                                            }
                                          />
                                        </div>
                                      )}
                                  </div>
                                ),
                              )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>

        <div className="px-4 pt-6">
          <div className="flex items-center justify-between mb-2">
            <p className="flex items-center gap-2 text-[14px] font-semibold text-[var(--text-primary)]">
              <ShoppingBagIcon className="h-4 w-4 flex-shrink-0" />
              {t("settings.domain_purchase_purchased_label")}
            </p>
            {purchased_orders.length > 0 && (
              <span className="text-[12px] text-[var(--text-muted)]">
                {format_number(purchased_orders.length)}
              </span>
            )}
          </div>
          <p className="text-[13px] text-[var(--text-muted)] mt-1 mb-3">
            {t("settings.domain_purchase_purchased_desc")}
          </p>
          <motion.button
            className="aster_btn_depth flex w-full items-center justify-center gap-2 rounded-xl py-3 mb-3 text-[15px] font-semibold text-[var(--accent-fg,#ffffff)]"
            type="button"
            onClick={() => {
              set_purchase_order_id(null);
              set_purchase_open(true);
            }}
          >
            <ShoppingBagIcon className="h-5 w-5" />
            {t("settings.domain_purchase_banner_cta")}
          </motion.button>

          {purchased_loading && purchased_orders.length === 0 ? (
            <div className="flex items-center justify-center py-8">
              <Spinner size="md" />
            </div>
          ) : purchased_load_failed && purchased_orders.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-[var(--aster-radius-control)] bg-[var(--aster-field-bg)] py-8 px-4">
              <p className="text-center text-[13px] text-[var(--mobile-text-muted)]">
                {t("common.something_went_wrong_try_again")}
              </p>
              <button
                className="rounded-[var(--aster-radius-control)] bg-[var(--mobile-bg-card-hover)] px-4 py-2 text-[13px] font-medium text-[var(--mobile-text-primary)]"
                type="button"
                onClick={() => load_purchased_orders()}
              >
                {t("common.retry")}
              </button>
            </div>
          ) : purchased_orders.length === 0 ? (
            <div className="flex flex-col items-center rounded-[var(--aster-radius-control)] bg-[var(--aster-field-bg)] py-8 px-4">
              <ShoppingBagIcon className="h-12 w-12 text-[var(--mobile-text-muted)] opacity-40 mb-2" />
              <p className="text-center text-[13px] text-[var(--mobile-text-muted)]">
                {t("settings.domain_purchase_purchased_empty")}
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              {purchased_orders.map((order) => (
                <div
                  key={order.id}
                  className="relative flex w-full items-center justify-between gap-3 rounded-xl bg-[var(--mobile-bg-card)] p-4 text-start"
                >
                  {order.status !== "complete" &&
                    order.status !== "pending_payment" && (
                      <button
                        aria-label={order.domain}
                        className="absolute inset-0 rounded-xl"
                        type="button"
                        onClick={() => {
                          set_purchase_order_id(
                            order.status === "lapsed" ? null : order.id,
                          );
                          set_purchase_open(true);
                        }}
                      />
                    )}
                  <span className="pointer-events-none truncate text-[15px] font-medium text-[var(--mobile-text-primary)]">
                    {order.domain}
                  </span>
                  <span className="relative flex flex-shrink-0 items-center gap-2.5">
                    {order.status === "pending_payment" && (
                      <>
                        <button
                          className="rounded-full bg-[var(--accent-color)] px-3 py-1 text-[12px] font-semibold text-[var(--accent-fg,#ffffff)]"
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            set_purchase_order_id(null);
                            set_purchase_initial_query(order.domain);
                            set_purchase_open(true);
                          }}
                        >
                          {t("settings.domain_purchase_complete_cta")}
                        </button>
                        <button
                          className="flex items-center gap-1.5 rounded-full border border-[var(--border-primary)] px-3 py-1 text-[12px] font-medium text-[var(--mobile-text-secondary)]"
                          disabled={cancelling_order_id === order.id}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (cancelling_order_id !== order.id) {
                              set_pending_cancel_order_id(order.id);
                            }
                          }}
                        >
                          {cancelling_order_id === order.id && (
                            <ButtonSpinner size="xs" />
                          )}
                          {t("common.cancel")}
                        </button>
                      </>
                    )}
                    <span
                      className={`text-[12px] ${
                        order.status === "lapsed"
                          ? "text-[var(--color-danger)]"
                          : "text-[var(--mobile-text-muted)]"
                      }`}
                    >
                      {order.status === "complete"
                        ? order.expires_at
                          ? t("settings.domain_purchase_purchased_expires", {
                              date: new Date(
                                order.expires_at,
                              ).toLocaleDateString(app_locale(), {
                                timeZone: get_display_time_zone(),
                              }),
                            })
                          : ""
                        : order.status === "lapsed"
                          ? t("settings.domain_purchase_purchased_lapsed")
                          : order.status === "pending_payment"
                            ? t("settings.domain_purchase_purchased_awaiting")
                            : t(
                                "settings.domain_purchase_purchased_in_progress",
                              )}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <CreateAliasModal
        available_domains={hook.available_domains_for_aliases}
        current_count={total_count}
        custom_domains={hook.domains}
        domain_addresses={hook.domain_addresses}
        is_open={hook.show_create_alias_modal}
        max_aliases={max_count}
        on_close={() => hook.set_show_create_alias_modal(false)}
        on_created={() => {
          hook.load_aliases();
          hook.load_alias_counts();
          hook.load_domain_addresses(hook.domains);
        }}
      />

      <DomainSetupWizard
        current_count={hook.domains.length}
        dns_records={hook.wizard_dns_records}
        domain_id={hook.wizard_domain_id}
        domain_name={hook.wizard_domain_name}
        is_open={hook.wizard_open}
        max_domains={hook.max_domains}
        mode={hook.wizard_mode}
        on_close={hook.handle_wizard_close}
        on_domain_added={hook.handle_domain_added}
        on_domains_changed={hook.load_domains}
      />

      <ConfirmationModal
        cancel_text={t("common.close")}
        confirm_text={t("common.upgrade")}
        is_open={hook.alias_too_new_info.is_open}
        message={t("settings.alias_too_new_message", {
          date: hook.alias_too_new_info.eligible_date ?? "",
        })}
        on_cancel={() =>
          hook.set_alias_too_new_info({ is_open: false, eligible_date: null })
        }
        on_confirm={() => {
          hook.set_alias_too_new_info({ is_open: false, eligible_date: null });
          show_upgrade_plans();
        }}
        title={t("settings.alias_too_new_title")}
        variant="info"
      />

      <ConfirmationModal
        confirm_text={t("common.delete")}
        is_open={hook.alias_delete_confirm.is_open}
        message={with_signature_note(t("settings.delete_alias_confirmation"), [
          hook.alias_delete_confirm.id,
        ])}
        on_cancel={() =>
          hook.set_alias_delete_confirm({ is_open: false, id: null })
        }
        on_confirm={hook.confirm_alias_delete}
        title={t("common.delete_alias")}
        variant="danger"
      />

      <ConfirmationModal
        confirm_text={t("common.delete")}
        is_open={hook.domain_delete_confirm.is_open}
        message={t("settings.delete_domain_confirmation")}
        on_cancel={() =>
          hook.set_domain_delete_confirm({ is_open: false, id: null })
        }
        on_confirm={hook.confirm_domain_delete}
        title={t("common.delete_domain")}
        variant="danger"
      />

      <ConfirmationModal
        confirm_text={t("common.delete")}
        is_open={hook.domain_addr_delete_confirm.is_open}
        message={with_signature_note(
          t("settings.delete_address_confirmation"),
          [hook.domain_addr_delete_confirm.id],
        )}
        on_cancel={() =>
          hook.set_domain_addr_delete_confirm({
            is_open: false,
            id: null,
            domain_id: null,
          })
        }
        on_confirm={hook.confirm_domain_addr_delete}
        title={t("common.delete_address")}
        variant="danger"
      />

      <ConfirmationModal
        cancel_text={t("settings.domain_purchase_cancel_payment_keep")}
        confirm_text={t("settings.domain_purchase_cancel_payment_confirm")}
        is_open={pending_cancel_order_id !== null}
        message={t("settings.domain_purchase_cancel_payment_message")}
        on_cancel={() => set_pending_cancel_order_id(null)}
        on_confirm={() => {
          const order_id = pending_cancel_order_id;

          set_pending_cancel_order_id(null);
          if (order_id) void handle_cancel_order(order_id);
        }}
        title={t("settings.domain_purchase_cancel_payment_title")}
        variant="danger"
      />
    </div>
  );
}
