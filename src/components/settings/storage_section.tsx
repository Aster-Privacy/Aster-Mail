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
import type * as React from "react";
import type { TranslationKey } from "@/lib/i18n";
import type { InboxFilterType } from "@/types/email";

import type { ReactNode } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChartPieIcon,
  CircleStackIcon,
  EnvelopeIcon,
  PaperClipIcon,
  PencilSquareIcon,
  ShieldExclamationIcon,
  TagIcon,
  TrashIcon,
  ExclamationTriangleIcon,
} from "@heroicons/react/24/solid";
import {
  Island,
  IslandRow,
  IslandSection,
  IslandSections,
  PillButton,
} from "@aster/ui";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert_dialog";
import { StorageAddonsSection } from "@/components/settings/billing/storage_addons_section";
import { scroll_to_storage_addons } from "@/components/layout/storage_meter";
import { StorageFormatPicker } from "@/components/settings/storage/storage_format_picker";
import { use_storage_format } from "@/components/settings/hooks/use_storage_format";
import { PlanPaymentMethodModal } from "@/components/settings/billing/plan_payment_method_modal";
import { CryptoAddonTermModal } from "@/components/settings/billing/crypto_addon_term_modal";
import { SettingsSkeleton } from "@/components/settings/settings_skeleton";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { show_toast } from "@/components/toast/simple_toast";
import { use_cached_view, use_remember_view } from "@/lib/view_cache";
import { use_i18n } from "@/lib/i18n/context";
import { use_storage_palette } from "@/lib/storage_palette";
import { payment_url_or_throw } from "@/lib/payment_url";
import { format_bytes, format_number } from "@/lib/utils";
import { AsterMarkIcon } from "@/components/common/aster_mark_icon";
import {
  addon_return_url,
  clear_addon_purchase_param,
} from "@/lib/addon_return_url";
import { is_onion_host } from "@/lib/onion_host";
import { request_cache } from "@/services/api/request_cache";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import { emit_mail_changed } from "@/hooks/mail_events";
import { get_cached_plan_code } from "@/hooks/use_plan_limits";
import { empty_spam, empty_trash } from "@/services/api/mail";
import {
  get_storage_overview,
  type StorageCategory,
  type StorageOverviewResponse,
} from "@/services/api/storage";
import {
  cancel_storage_addon,
  format_price,
  get_credits,
  get_storage_addons,
  purchase_storage_addon,
  type CreditBalanceResponse,
  type StorageAddonItem,
  type UserActiveAddon,
} from "@/services/api/billing";
import {
  convert_cents,
  detect_currency_from_locale,
} from "@/components/settings/billing/billing_constants";
import { use_sticky_value } from "@/hooks/use_sticky_value";
import { ButtonSpinner } from "@/components/ui/spinner";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { use_auth } from "@/contexts/auth_context";
import { FamilyStorageAllocation } from "@/components/settings/storage/family_storage_allocation";
import { request_inbox_filter } from "@/components/email/inbox/inbox_view_helpers";
import { use_preferences } from "@/contexts/preferences_context";
import { has_tauri_runtime } from "@/lib/tauri_runtime";

export const STORAGE_PROMO_ENABLED = true;

interface CategoryStyle {
  slot: number;
  icon: React.ElementType;
  label_key: TranslationKey;
}

const CATEGORY_STYLES: Record<string, CategoryStyle> = {
  emails: {
    slot: 0,
    icon: EnvelopeIcon,
    label_key: "mail.emails",
  },
  attachments: {
    slot: 1,
    icon: PaperClipIcon,
    label_key: "mail.attachments",
  },
  drafts: {
    slot: 3,
    icon: PencilSquareIcon,
    label_key: "mail.drafts",
  },
  spam: {
    slot: 4,
    icon: ShieldExclamationIcon,
    label_key: "mail.spam",
  },
  trash: {
    slot: 5,
    icon: TrashIcon,
    label_key: "mail.trash",
  },
};

const CATEGORY_DESTINATIONS: Record<
  string,
  { path: string; view: string; filter?: InboxFilterType }
> = {
  emails: { path: "/all", view: "all", filter: "all" },
  attachments: { path: "/all", view: "all", filter: "attachments" },
  drafts: { path: "/drafts", view: "drafts" },
  spam: { path: "/spam", view: "spam" },
  trash: { path: "/trash", view: "trash" },
};

const FALLBACK_STYLE: CategoryStyle = {
  slot: 2,
  icon: CircleStackIcon,
  label_key: "settings.storage",
};

const category_colors: Record<string, string> = {
  emails: "#1f5cf0",
  attachments: "#e76624",
  drafts: "#00a888",
  trash: "#e24d8b",
  spam: "#d28e05",
};

function color_of(name: string): string {
  return category_colors[name] ?? "#8b9bb4";
}

function style_of(name: string): CategoryStyle {
  return CATEGORY_STYLES[name] ?? FALLBACK_STYLE;
}

function CategoryGlyph({ name }: { name: string }) {
  const Glyph = style_of(name).icon;

  if (name === "emails") {
    return (
      <span className="flex h-[22px] w-[22px] flex-shrink-0 items-center justify-center">
        <AsterMarkIcon brand className="h-[22px] w-[22px]" />
      </span>
    );
  }

  return (
    <Glyph
      className="h-[22px] w-[22px] flex-shrink-0"
      strokeWidth={1.75}
      style={{ color: color_of(name) }}
    />
  );
}

const RING_RADIUS = 60;
const RING_STROKE = 8;
const RING_GAP = 3;
const RING_MIN_ARC = 4;

function StorageRing({
  segments,
  total,
  children,
}: {
  segments: { name: string; bytes: number }[];
  total: number;
  children: ReactNode;
}) {
  const circumference = 2 * Math.PI * RING_RADIUS;
  const visible = segments.filter((segment) => segment.bytes > 0);
  let offset = 0;

  return (
    <div className="relative h-[136px] w-[136px] flex-shrink-0">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 136 136">
        <circle
          cx="68"
          cy="68"
          fill="none"
          r={RING_RADIUS}
          stroke="var(--storage-track)"
          strokeWidth={RING_STROKE}
        />
        {total > 0 &&
          visible.map((segment) => {
            const arc = Math.max(
              RING_MIN_ARC,
              (Math.min(segment.bytes, total) / total) * circumference -
                (visible.length > 1 ? RING_GAP : 0),
            );
            const start = offset;

            offset += arc + RING_GAP;

            return (
              <circle
                key={segment.name}
                className="transition-[stroke-dasharray] duration-700 ease-out"
                cx="68"
                cy="68"
                fill="none"
                r={RING_RADIUS}
                stroke={color_of(segment.name)}
                strokeDasharray={`${arc} ${circumference - arc}`}
                strokeDashoffset={-start}
                strokeWidth={RING_STROKE}
              />
            );
          })}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}

const MIN_SEGMENT_SHARE = 1.2;

const DONUT_LABEL_WIDTH_CQW = 100;
const DONUT_GLYPH_WIDTH_EM = 0.62;

export function donut_label_size_cqw(
  text: string,
  max_cqw: number,
  min_cqw = 0,
): number {
  const length = Math.max(1, Array.from(text).length);
  const fitted = DONUT_LABEL_WIDTH_CQW / (DONUT_GLYPH_WIDTH_EM * length);

  return Math.max(min_cqw, Math.min(max_cqw, Math.floor(fitted * 10) / 10));
}

export function build_bar_segments(shares: number[]): number[] {
  const budget = Math.min(
    100,
    shares.reduce((total, share) => total + Math.max(0, share), 0),
  );

  if (budget <= 0) return shares.map(() => 0);

  const visible = shares.map((share) => Math.max(share, MIN_SEGMENT_SHARE));
  const visible_sum = visible.reduce((total, share) => total + share, 0);
  const scale = visible_sum > budget ? budget / visible_sum : 1;

  return visible.map((share) => share * scale);
}

interface StorageViewSnapshot {
  overview: StorageOverviewResponse | null;
  available_addons: StorageAddonItem[];
  active_addons: UserActiveAddon[];
  promo: {
    eligible: boolean;
    percent_off: number;
    duration_months: number;
  } | null;
  credit_balance: CreditBalanceResponse | null;
}

export function StorageSection() {
  const { t } = use_i18n();
  const navigate = useNavigate();
  const storage_palette = use_storage_palette();
  const { storage_format, handle_storage_format_change } = use_storage_format();
  const on_onion = is_onion_host();

  const cached_storage = use_cached_view<StorageViewSnapshot>("storage");
  const [overview, set_overview] = useState<StorageOverviewResponse | null>(
    () => cached_storage?.overview ?? null,
  );
  const [available_addons, set_available_addons] = useState<StorageAddonItem[]>(
    () => cached_storage?.available_addons ?? [],
  );
  const [active_addons, set_active_addons] = useState<UserActiveAddon[]>(
    () => cached_storage?.active_addons ?? [],
  );
  const [promo, set_promo] = useState<StorageViewSnapshot["promo"]>(
    () => cached_storage?.promo ?? null,
  );
  const [credit_balance, set_credit_balance] =
    useState<CreditBalanceResponse | null>(
      () => cached_storage?.credit_balance ?? null,
    );
  const [selected_storage, set_selected_storage] = useState<string | null>(
    null,
  );
  const [is_initial_load, set_is_initial_load] = useState(!cached_storage);
  const [overview_load_failed, set_overview_load_failed] = useState(false);
  const [is_action_loading, set_is_action_loading] = useState(false);
  const [addon_to_cancel, set_addon_to_cancel] =
    useState<UserActiveAddon | null>(null);
  const [show_cancel_addon_dialog, set_show_cancel_addon_dialog] =
    useState(false);
  const [addon_method_target, set_addon_method_target] =
    useState<StorageAddonItem | null>(null);
  const [show_addon_method_modal, set_show_addon_method_modal] =
    useState(false);
  const [crypto_addon, set_crypto_addon] = useState<StorageAddonItem | null>(
    null,
  );
  const [show_crypto_addon_modal, set_show_crypto_addon_modal] =
    useState(false);
  const [cleanup_target, set_cleanup_target] = useState<
    "trash" | "spam" | null
  >(null);

  const storage_snapshot = useMemo<StorageViewSnapshot>(
    () => ({
      overview,
      available_addons,
      active_addons,
      promo,
      credit_balance,
    }),
    [overview, available_addons, active_addons, promo, credit_balance],
  );

  use_remember_view(
    "storage",
    storage_snapshot,
    !is_initial_load && !overview_load_failed,
  );

  const cleanup_view = use_sticky_value(cleanup_target);
  const family_allocation = overview?.family_allocation_bytes ?? 0;
  const capacity_sources = useMemo(() => {
    const all_sources: {
      key: string;
      bytes: number;
      label_key: TranslationKey;
      slot: number;
    }[] = [
      {
        key: "plan",
        bytes: overview?.family_allocation_bytes
          ? 0
          : (overview?.plan_limit_bytes ?? 0),
        label_key: "settings.storage_included_with_plan",
        slot: 0,
      },
      {
        key: "addons",
        bytes: overview?.addon_bytes ?? 0,
        label_key: "settings.storage_from_addons",
        slot: 1,
      },
      {
        key: "family",
        bytes: overview?.family_allocation_bytes ?? 0,
        label_key: "settings.storage_family_allocation",
        slot: 2,
      },
    ];

    const entries = all_sources.filter((entry) => entry.bytes > 0);
    const sum = entries.reduce((total, entry) => total + entry.bytes, 0);
    const shares = entries.map((entry) =>
      sum > 0 ? (entry.bytes / sum) * 100 : 0,
    );
    const bar_shares = build_bar_segments(shares);

    return entries.map((entry, index) => ({
      ...entry,
      share: shares[index],
      bar_share: bar_shares[index],
    }));
  }, [overview]);

  const preferred_currency = useMemo(() => detect_currency_from_locale(), []);

  const load_data = useCallback(async () => {
    try {
      const [overview_response, addons_response, credits_response] =
        await Promise.all([
          get_storage_overview(),
          on_onion ? Promise.resolve(null) : get_storage_addons(),
          on_onion ? Promise.resolve(null) : get_credits(),
        ]);

      if (overview_response.data) {
        set_overview(overview_response.data);
        set_overview_load_failed(false);
      } else {
        set_overview_load_failed(true);
      }

      if (addons_response?.data) {
        set_available_addons(addons_response.data.available_addons ?? []);
        set_active_addons(addons_response.data.active_addons ?? []);
        const percent_off = addons_response.data.promo_percent_off ?? 0;
        const duration_months = addons_response.data.promo_duration_months ?? 0;

        set_promo({
          eligible:
            addons_response.data.promo_eligible === true &&
            percent_off > 0 &&
            duration_months > 0,
          percent_off,
          duration_months,
        });
      }

      if (credits_response?.data) set_credit_balance(credits_response.data);
    } catch {
      set_overview_load_failed(true);
    } finally {
      set_is_initial_load(false);
    }
  }, [on_onion]);

  useEffect(() => {
    load_data();
  }, [load_data]);

  useEffect(() => {
    const handle_page_show = (e: PageTransitionEvent) => {
      if (e.persisted) set_is_action_loading(false);
    };

    window.addEventListener("pageshow", handle_page_show);

    return () => window.removeEventListener("pageshow", handle_page_show);
  }, []);

  useEffect(() => {
    const status = new URLSearchParams(window.location.search).get(
      "addon_purchase",
    );

    if (!status) return;

    if (status === "success") {
      show_toast(t("settings.addon_purchased"), "success");
      request_cache.invalidate("/payments/v1");
      request_cache.invalidate("/sync/v1");
      invalidate_mail_stats();
      load_data();
    }

    clear_addon_purchase_param();
  }, [load_data, t]);

  const total_used = overview?.total_used_bytes ?? 0;
  const total_limit = overview?.total_limit_bytes ?? 0;
  const percentage =
    total_limit > 0
      ? (total_used / total_limit) * 100
      : (overview?.percentage_used ?? 0);
  const available_bytes = Math.max(0, total_limit - total_used);
  const breakdown_rows = useMemo(() => {
    const by_name = new Map(
      (overview?.categories ?? []).map((entry) => [entry.name, entry]),
    );

    return Object.keys(CATEGORY_STYLES)
      .map(
        (name) =>
          by_name.get(name) ??
          ({
            name,
            bytes_used: 0,
            item_count: 0,
            percentage: 0,
          } as StorageCategory),
      )
      .sort((a, b) => b.bytes_used - a.bytes_used);
  }, [overview]);

  const trash_category = overview?.categories?.find(
    (entry) => entry.name === "trash",
  );
  const spam_category = overview?.categories?.find(
    (entry) => entry.name === "spam",
  );

  const handle_addon_pay_card = async (addon: StorageAddonItem) => {
    if (is_action_loading) return;

    set_is_action_loading(true);
    try {
      const response = await purchase_storage_addon(
        addon.id,
        credit_balance?.balance_cents,
        addon_return_url("success"),
        addon_return_url("cancelled"),
        addon.billing_interval,
      );
      const url = response.data?.url
        ? payment_url_or_throw(response.data.url)
        : undefined;

      if (!url) {
        show_toast(t("settings.addon_purchase_failed"), "error");
        set_is_action_loading(false);

        return;
      }

      const is_tauri = has_tauri_runtime();

      if (is_tauri) {
        const core = await import("@tauri-apps/api/core");

        await core.invoke("open_external_url", { url });
        set_show_addon_method_modal(false);
        set_addon_method_target(null);
        set_is_action_loading(false);
      } else {
        window.location.assign(url);
      }
    } catch {
      show_toast(t("settings.addon_purchase_failed"), "error");
      set_is_action_loading(false);
    }
  };

  const handle_cancel_addon = async (event: React.MouseEvent) => {
    if (!addon_to_cancel) return;

    event.preventDefault();
    set_is_action_loading(true);
    try {
      const response = await cancel_storage_addon(
        addon_to_cancel.user_addon_id,
      );

      if (response.data?.success) {
        show_toast(t("settings.addon_cancelled"), "success");
        request_cache.invalidate("/payments/v1");
        request_cache.invalidate("/sync/v1");
        invalidate_mail_stats();
        await load_data();
      } else {
        show_toast(t("settings.addon_cancel_failed"), "error");
      }
    } catch {
      show_toast(t("settings.addon_cancel_failed"), "error");
    } finally {
      set_is_action_loading(false);
      set_show_cancel_addon_dialog(false);
      set_addon_to_cancel(null);
    }
  };

  const handle_cleanup = async (event: React.MouseEvent) => {
    if (!cleanup_target) return;

    event.preventDefault();
    set_is_action_loading(true);
    try {
      const response =
        cleanup_target === "trash" ? await empty_trash() : await empty_spam();

      if (response.data?.success) {
        show_toast(t("settings.storage_cleanup_done"), "success");
        set_is_action_loading(false);
        set_cleanup_target(null);
        request_cache.invalidate("/sync/v1");
        invalidate_mail_stats();
        emit_mail_changed();
        load_data();

        return;
      }

      show_toast(t("settings.storage_cleanup_failed"), "error");
    } catch {
      show_toast(t("settings.storage_cleanup_failed"), "error");
    }

    set_is_action_loading(false);
    set_cleanup_target(null);
  };

  const open_category = (name: string) => {
    const destination = CATEGORY_DESTINATIONS[name];

    if (!destination) return;
    navigate(destination.path);
    if (destination.filter) {
      request_inbox_filter(destination.view, destination.filter);
    }
  };

  const { user } = use_auth();
  const { preferences } = use_preferences();

  if (is_initial_load) {
    return <SettingsSkeleton />;
  }

  if (overview_load_failed && !overview) {
    return (
      <LoadFailedNotice
        on_retry={() => {
          set_is_initial_load(true);
          load_data();
        }}
      />
    );
  }

  const status_label =
    percentage >= 100
      ? t("settings.storage_status_full")
      : percentage >= 90
        ? t("settings.storage_status_critical")
        : percentage >= 75
          ? t("settings.storage_status_filling")
          : t("settings.storage_status_healthy");

  const account_email = user?.email ?? "";
  const account_name =
    user?.display_name || user?.username || account_email.split("@")[0];

  const used_parts = t("settings.storage_used_of_total").split("{{used}}");

  return (
    <IslandSections>
      {STORAGE_PROMO_ENABLED &&
        !on_onion &&
        promo?.eligible &&
        available_addons.length > 0 && (
          <Island className="free_plan_banner" padding="none" tone="accent">
            <div className="px-5 py-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <TagIcon
                    className="mt-0.5 h-5 w-5 flex-shrink-0"
                    style={{ color: "var(--accent-color)" }}
                  />
                  <div className="min-w-0">
                    <p className="text-[15px] font-semibold leading-5 text-txt-primary">
                      {t("settings.storage_promo_title")}
                    </p>
                    <p className="mt-1 text-[14px] leading-5 text-txt-secondary">
                      {(promo.duration_months === 1
                        ? t("settings.storage_promo_body_singular")
                        : t("settings.storage_promo_body")
                      )
                        .replace(
                          "{{percent}}",
                          format_number(promo.percent_off),
                        )
                        .replace(
                          "{{months}}",
                          format_number(promo.duration_months),
                        )}
                    </p>
                    <p className="mt-1 text-[12.5px] text-txt-muted">
                      {t("settings.storage_promo_note")}
                    </p>
                  </div>
                </div>
                <PillButton
                  className="flex-shrink-0 self-start sm:self-center"
                  size="sm"
                  type="button"
                  variant="filled"
                  onClick={scroll_to_storage_addons}
                >
                  {t("settings.storage_promo_cta")}
                </PillButton>
              </div>
            </div>
          </Island>
        )}

      <IslandSection
        icon={<CircleStackIcon />}
        padding="lg"
        title={t("common.storage_used")}
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <StorageRing
            segments={breakdown_rows.map((entry) => ({
              name: entry.name,
              bytes: entry.bytes_used,
            }))}
            total={total_limit}
          >
            <ProfileAvatar
              email={account_email}
              image_url={user?.profile_picture}
              name={account_name}
              profile_color={user?.profile_color || preferences.profile_color}
              size="xl"
            />
          </StorageRing>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate text-[16px] font-semibold leading-6 text-txt-primary">
                  {account_name}
                </p>
                <p className="truncate text-[13px] leading-5 text-txt-secondary">
                  {account_email}
                </p>
              </div>
              <PillButton
                className="flex-shrink-0"
                size="sm"
                type="button"
                variant="filled"
                onClick={scroll_to_storage_addons}
              >
                {t("settings.add_storage")}
              </PillButton>
            </div>
            <p className="mt-5 flex flex-wrap items-baseline gap-x-2 tabular-nums text-[15px] font-medium text-txt-secondary">
              {used_parts[0]}
              <span className="text-[32px] font-semibold leading-9 text-txt-primary">
                {format_bytes(total_used)}
              </span>
              {(used_parts[1] ?? "").replace(
                "{{total}}",
                format_bytes(total_limit),
              )}
            </p>
            <p className="mt-1.5 text-[13px] leading-5 text-txt-secondary">
              {percentage >= 75 && (
                <span
                  className="me-2 font-medium"
                  style={{
                    color:
                      percentage >= 90
                        ? "var(--color-danger)"
                        : "var(--color-warning, #d28e05)",
                  }}
                >
                  {status_label}
                </span>
              )}
              {t("settings.storage_available")}{" "}
              <span className="font-semibold tabular-nums text-txt-primary">
                {format_bytes(available_bytes)}
              </span>
            </p>
          </div>
        </div>

        {overview?.is_over_limit && (
          <div className="mt-5 flex items-start gap-2.5">
            <ExclamationTriangleIcon
              className="mt-0.5 h-4 w-4 flex-shrink-0"
              style={{ color: "var(--color-danger)" }}
            />
            <div>
              <p className="text-sm font-medium text-txt-primary">
                {t("settings.storage_locked_title")}
              </p>
              <p className="mt-0.5 text-sm text-txt-muted">
                {t("settings.storage_locked_description")}
              </p>
            </div>
          </div>
        )}
      </IslandSection>

      <IslandSection
        divided
        icon={<ChartPieIcon />}
        title={t("settings.storage_breakdown_title")}
      >
        {breakdown_rows.map((entry) => {
          const is_cleanable =
            (entry.name === "trash" || entry.name === "spam") &&
            entry.item_count > 0;
          const is_busy = is_action_loading && cleanup_target === entry.name;
          const share =
            total_limit > 0 ? (entry.bytes_used / total_limit) * 100 : 0;
          const share_label =
            entry.bytes_used === 0
              ? "0%"
              : share < 1
                ? "<1%"
                : `${format_number(Math.round(share))}%`;

          return (
            <IslandRow
              key={entry.name}
              className="aster_island_row_pressable cursor-pointer"
              description={t("settings.storage_items_count", {
                count: entry.item_count,
              })}
              icon={<CategoryGlyph name={entry.name} />}
              label={
                <button
                  className="text-start"
                  type="button"
                  onClick={() => open_category(entry.name)}
                >
                  {t(style_of(entry.name).label_key)}
                </button>
              }
              onClick={(event) => {
                if ((event.target as HTMLElement).closest("button")) return;
                open_category(entry.name);
              }}
              trailing={
                <div className="flex items-center gap-4">
                  {is_cleanable && (
                    <PillButton
                      aria-busy={is_busy}
                      disabled={is_action_loading}
                      size="sm"
                      type="button"
                      variant="tonal"
                      onClick={() =>
                        set_cleanup_target(
                          entry.name === "spam" ? "spam" : "trash",
                        )
                      }
                    >
                      {entry.name === "spam"
                        ? t("mail.empty_spam")
                        : t("mail.empty_trash")}
                    </PillButton>
                  )}
                  <div className="min-w-[72px] text-end tabular-nums">
                    <p className="text-[14px] font-semibold leading-5 text-txt-primary">
                      {format_bytes(entry.bytes_used)}
                    </p>
                    <p className="text-[12px] leading-4 text-txt-muted">
                      {share_label}
                    </p>
                  </div>
                </div>
              }
            />
          );
        })}
      </IslandSection>

      {(capacity_sources.length > 1 || family_allocation > 0) && (
        <IslandSection
          icon={<CircleStackIcon />}
          padding="lg"
          title={t("settings.storage_capacity_title")}
        >
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm text-txt-muted">
                  {t("settings.storage_total_capacity")}
                </p>
                <p className="mt-1 text-3xl font-semibold tabular-nums text-txt-primary">
                  {format_bytes(total_limit)}
                </p>
              </div>
            </div>

            {capacity_sources.length > 1 && (
              <div
                className="mt-5 flex h-3.5 w-full gap-[3px] overflow-hidden rounded-full"
                style={{ backgroundColor: "var(--storage-track)" }}
              >
                {capacity_sources.map((source) => (
                  <div
                    key={source.key}
                    style={{
                      width: `${source.bar_share}%`,
                      backgroundColor: storage_palette[source.slot],
                    }}
                  />
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
              {capacity_sources.map((source) => (
                <span
                  key={source.key}
                  className="flex items-center gap-2 text-sm"
                >
                  <span
                    className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: storage_palette[source.slot] }}
                  />
                  <span className="text-txt-secondary">
                    {t(source.label_key)}
                  </span>
                  <span className="tabular-nums text-txt-primary">
                    {format_bytes(source.bytes)}
                  </span>
                </span>
              ))}
            </div>
            {family_allocation > 0 &&
              (overview?.plan_limit_bytes ?? 0) > family_allocation && (
                <p className="mt-3 text-[13px] text-txt-secondary">
                  {t("settings.storage_family_plan_shared", {
                    size: format_bytes(overview?.plan_limit_bytes ?? 0),
                  })}
                </p>
              )}
          </div>
        </IslandSection>
      )}

      {family_allocation > 0 && user?.id && (
        <FamilyStorageAllocation on_changed={load_data} user_id={user.id} />
      )}

      <StorageFormatPicker
        on_change={handle_storage_format_change}
        storage_format={storage_format}
      />

      {!on_onion && (
        <StorageAddonsSection
          active_addons={active_addons}
          available_addons={available_addons}
          current_plan_code={get_cached_plan_code() ?? undefined}
          is_action_loading={is_action_loading}
          is_over_limit={overview?.is_over_limit ?? false}
          on_cancel_addon={(addon) => {
            set_addon_to_cancel(addon);
            set_show_cancel_addon_dialog(true);
          }}
          on_purchase_addon={(addon) => {
            set_addon_method_target(addon);
            set_show_addon_method_modal(true);
          }}
          preferred_currency={preferred_currency}
          selected_storage={selected_storage}
          set_selected_storage={set_selected_storage}
          storage_limit_bytes={total_limit > 0 ? total_limit : undefined}
          storage_percentage={percentage}
          storage_used_bytes={total_limit > 0 ? total_used : undefined}
        />
      )}

      {addon_method_target && (
        <PlanPaymentMethodModal
          busy={is_action_loading}
          credit_balance_cents={credit_balance?.balance_cents}
          discount_duration_months={
            promo?.eligible && addon_method_target.billing_interval !== "year"
              ? promo.duration_months
              : undefined
          }
          discount_percent_off={
            promo?.eligible && addon_method_target.billing_interval !== "year"
              ? promo.percent_off
              : undefined
          }
          on_choose_card={() => void handle_addon_pay_card(addon_method_target)}
          on_choose_crypto={() => {
            const addon = addon_method_target;

            set_show_addon_method_modal(false);
            set_addon_method_target(null);
            if (addon) {
              set_crypto_addon(addon);
              set_show_crypto_addon_modal(true);
            }
          }}
          on_close={() => {
            if (is_action_loading) return;
            set_show_addon_method_modal(false);
            set_addon_method_target(null);
          }}
          open={show_addon_method_modal}
          plan_name={addon_method_target.name}
        />
      )}

      {crypto_addon && (
        <CryptoAddonTermModal
          addon_id={crypto_addon.id}
          addon_name={crypto_addon.name}
          is_open={show_crypto_addon_modal}
          on_close={() => {
            const addon = crypto_addon;

            set_show_crypto_addon_modal(false);
            set_crypto_addon(null);
            set_addon_method_target(addon);
            set_show_addon_method_modal(true);
          }}
          on_finished={() => {
            set_show_crypto_addon_modal(false);
            set_crypto_addon(null);
          }}
          preferred_currency={preferred_currency}
          price_cents={crypto_addon.price_cents}
          yearly_price_cents={crypto_addon.yearly_price_cents}
        />
      )}

      <AlertDialog
        open={show_cancel_addon_dialog}
        onOpenChange={set_show_cancel_addon_dialog}
      >
        <AlertDialogContent
          on_overlay_click={() => set_show_cancel_addon_dialog(false)}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("settings.confirm_cancel_addon")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("settings.confirm_cancel_addon_description")}
              {addon_to_cancel && (
                <span className="block mt-2 font-medium text-txt-primary">
                  {addon_to_cancel.size_label} -{" "}
                  {format_price(
                    convert_cents(
                      addon_to_cancel.price_cents,
                      preferred_currency,
                    ),
                    preferred_currency,
                  )}
                  {addon_to_cancel.billing_period === "year"
                    ? t("settings.per_year_short")
                    : t("settings.per_month_short")}
                </span>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handle_cancel_addon}
            >
              {t("settings.confirm_cancel_addon")}
              {is_action_loading && <ButtonSpinner />}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={cleanup_target !== null}
        onOpenChange={(open) => {
          if (!open && !is_action_loading) set_cleanup_target(null);
        }}
      >
        <AlertDialogContent
          on_overlay_click={() => {
            if (!is_action_loading) set_cleanup_target(null);
          }}
        >
          <AlertDialogHeader>
            <AlertDialogTitle>
              {cleanup_view === "spam"
                ? t("mail.empty_spam")
                : t("mail.empty_trash")}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("settings.storage_cleanup_confirm")
                .replace(
                  "{{count}}",
                  format_number(
                    (cleanup_view === "spam"
                      ? spam_category?.item_count
                      : trash_category?.item_count) ?? 0,
                  ),
                )
                .replace(
                  "{{size}}",
                  format_bytes(
                    (cleanup_view === "spam"
                      ? spam_category?.bytes_used
                      : trash_category?.bytes_used) ?? 0,
                  ),
                )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={is_action_loading}>
              {t("common.cancel")}
            </AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={is_action_loading}
              onClick={handle_cleanup}
            >
              {t("common.confirm")}
              {is_action_loading && <ButtonSpinner />}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </IslandSections>
  );
}
