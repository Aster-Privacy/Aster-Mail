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
import { useState, useEffect, useCallback } from "react";
import { PlusIcon } from "@heroicons/react/16/solid";
import {
  ArrowRightIcon,
  PencilIcon,
  ServerIcon,
  ExclamationTriangleIcon,
  KeyIcon,
} from "@heroicons/react/24/solid";
import {
  Button,
  Island,
  IslandIconButton,
  IslandRow,
  IslandSection,
} from "@aster/ui";

import {
  peek_view_cache,
  use_cached_view,
  use_remember_view,
} from "@/lib/view_cache";
import { use_i18n } from "@/lib/i18n/context";
import { use_plan_limits } from "@/hooks/use_plan_limits";
import {
  list_smtp_tokens,
  revoke_smtp_token,
  type SmtpToken,
} from "@/services/api/smtp_tokens";
import { use_verified_domain_addresses } from "@/components/settings/hooks/use_verified_domain_addresses";
import { SmtpTokenCreateModal } from "@/components/settings/smtp_token_create_modal";
import { SmtpTokenDetailsModal } from "@/components/settings/smtp_token_details_modal";
import { SmtpTokenRenameModal } from "@/components/settings/smtp_token_rename_modal";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { InfoPopover } from "@/components/ui/info_popover";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { SettingsSkeleton } from "@/components/settings/settings_skeleton";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { Skeleton } from "@/components/ui/skeleton";
import { ButtonSpinner } from "@/components/ui/spinner";
import { show_toast } from "@/components/toast/simple_toast";
import { app_locale, get_display_time_zone } from "@/utils/date_format";

function format_date_short(iso: string): string | null {
  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString(app_locale(), {
    timeZone: get_display_time_zone(),
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function SmtpTokensSection() {
  const { t } = use_i18n();
  const { limits, is_loading: plan_loading } = use_plan_limits();
  const {
    addresses,
    is_loading: addresses_loading,
    load_failed: addresses_load_failed,
    reload: reload_addresses,
  } = use_verified_domain_addresses();
  const cached_tokens = use_cached_view<SmtpToken[]>("smtp_tokens");
  const [tokens, set_tokens] = useState<SmtpToken[]>(() => cached_tokens ?? []);
  const [tokens_loading, set_tokens_loading] = useState(!cached_tokens);
  const [tokens_load_failed, set_tokens_load_failed] = useState(false);

  use_remember_view(
    "smtp_tokens",
    tokens,
    !tokens_loading && !tokens_load_failed,
  );
  const [revoking_id, set_revoking_id] = useState<string | null>(null);
  const [confirm_revoke_id, set_confirm_revoke_id] = useState<string | null>(
    null,
  );
  const [create_open, set_create_open] = useState(false);
  const [details_id, set_details_id] = useState<string | null>(null);
  const [rename_id, set_rename_id] = useState<string | null>(null);

  const load_tokens = useCallback(async () => {
    set_tokens_loading(peek_view_cache("smtp_tokens") === undefined);
    try {
      const res = await list_smtp_tokens();

      set_tokens_load_failed(!res.data);
      set_tokens(res.data?.tokens ?? []);
    } finally {
      set_tokens_loading(false);
    }
  }, []);

  useEffect(() => {
    load_tokens();
  }, [load_tokens]);

  const plan_skeleton_visible = use_delayed_flag(plan_loading && !limits);

  if (plan_loading && !limits) {
    return plan_skeleton_visible ? <SettingsSkeleton variant="list" /> : null;
  }
  const is_locked = !!limits && limits.plan_code === "free";

  const handle_revoke = async (id: string) => {
    set_confirm_revoke_id(null);
    set_revoking_id(id);
    try {
      const res = await revoke_smtp_token(id);

      if (res.error) {
        show_toast(
          res.error || t("settings.smtp_token_revoke_failed_toast"),
          "error",
        );

        return;
      }
      show_toast(t("settings.smtp_token_revoked_toast"), "success");
      load_tokens();
    } finally {
      set_revoking_id(null);
    }
  };

  const handle_renamed = (id: string, name: string) => {
    set_tokens((current) =>
      current.map((tok) => (tok.id === id ? { ...tok, name } : tok)),
    );
  };

  const confirm_token = tokens.find((tok) => tok.id === confirm_revoke_id);
  const details_token = tokens.find((tok) => tok.id === details_id) ?? null;
  const rename_token = tokens.find((tok) => tok.id === rename_id) ?? null;
  const has_addresses = addresses.length > 0;

  const section_props = {
    bare: true,
    description: t("settings.smtp_tokens_description"),
    icon: <KeyIcon />,
    title: (
      <span className="inline-flex items-center gap-1.5">
        {t("settings.smtp_tokens")}
        <InfoPopover
          description={t("settings.smtp_tokens_popover_description")}
          title={t("settings.smtp_tokens")}
        />
      </span>
    ),
  };

  if (is_locked) {
    return (
      <IslandSection {...section_props}>
        <div
          className="relative overflow-hidden rounded-2xl p-6"
          style={{ backgroundColor: "var(--accent-mix-b85, #326fd1)" }}
        >
          <div className="absolute end-5 top-1/2 -translate-y-1/2 flex items-end gap-2 pointer-events-none">
            <KeyIcon className="w-20 h-20 text-[var(--accent-fg,#ffffff)]/20" />
          </div>
          <div className="relative z-10">
            <h3
              className="text-lg font-bold text-[var(--accent-fg,#ffffff)] mb-1 tracking-tight"
              style={{ textShadow: "0 1px 3px rgba(0,0,0,0.15)" }}
            >
              {t("settings.smtp_tokens_upgrade_title")}
            </h3>
            <p
              className="text-sm text-[var(--accent-fg,#ffffff)]/75 mb-5 max-w-[320px]"
              style={{ textShadow: "0 1px 2px rgba(0,0,0,0.1)" }}
            >
              {t("settings.smtp_tokens_upgrade_description")}
            </p>
            <button
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-white text-blue-900"
              style={{
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.9) inset",
              }}
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("navigate-settings", { detail: "billing" }),
                )
              }
            >
              {t("settings.smtp_tokens_upgrade_cta")}
              <ArrowRightIcon className="w-4 h-4 rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      </IslandSection>
    );
  }

  if (!addresses_loading && !has_addresses && addresses_load_failed) {
    return (
      <IslandSection {...section_props}>
        <LoadFailedNotice on_retry={() => void reload_addresses()} />
      </IslandSection>
    );
  }

  if (!addresses_loading && !has_addresses) {
    return (
      <IslandSection {...section_props}>
        <Island className="py-10 text-center" padding="lg">
          <p className="text-sm font-medium text-txt-primary">
            {t("settings.smtp_tokens_no_domain_title")}
          </p>
          <p className="text-sm text-txt-muted mt-1.5 max-w-[360px] mx-auto">
            {t("settings.smtp_tokens_no_domain_description")}
          </p>
          <Button
            className="mt-4"
            variant="depth"
            onClick={() =>
              window.dispatchEvent(
                new CustomEvent("navigate-settings", { detail: "domains" }),
              )
            }
          >
            {t("settings.smtp_tokens_add_domain_cta")}
          </Button>
        </Island>
      </IslandSection>
    );
  }

  return (
    <IslandSection
      {...section_props}
      trailing={
        <Button
          disabled={addresses_loading || !has_addresses}
          variant="depth"
          onClick={() => set_create_open(true)}
        >
          <PlusIcon className="w-4 h-4 me-1.5" />
          {t("settings.smtp_token_generate")}
        </Button>
      }
    >
      <div className="rounded-xl bg-amber-500 p-3.5">
        <div className="flex items-start gap-2.5">
          <ExclamationTriangleIcon className="w-5 h-5 flex-shrink-0 text-black mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-black">
              {t("settings.smtp_token_not_e2e_title")}
            </p>
            <p className="text-xs text-black/80 leading-relaxed mt-1">
              {t("settings.smtp_token_not_e2e_body")}
            </p>
          </div>
        </div>
      </div>

      {tokens_loading ? (
        <Island className="space-y-3" padding="md">
          {[1, 2].map((i) => (
            <div key={i} className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <Skeleton className="h-8 w-8 rounded-lg" />
                <div>
                  <Skeleton className="h-4 w-40 mb-1.5" />
                  <Skeleton className="h-3 w-28" />
                </div>
              </div>
              <Skeleton className="h-8 w-20 rounded-lg" />
            </div>
          ))}
        </Island>
      ) : tokens_load_failed ? (
        <Island padding="lg">
          <LoadFailedNotice on_retry={() => void load_tokens()} />
        </Island>
      ) : tokens.length === 0 ? (
        <Island className="text-center" padding="lg">
          <KeyIcon className="w-8 h-8 text-txt-muted mx-auto mb-2" />
          <p className="text-sm text-txt-muted">
            {t("settings.smtp_tokens_empty")}
          </p>
        </Island>
      ) : (
        <Island>
          {tokens.map((token) => (
            <IslandRow
              key={token.id}
              description={
                <>
                  <span className="block truncate">{token.bound_address}</span>
                  <span className="block mt-0.5">
                    {t("settings.trusted_devices_created")}{" "}
                    {format_date_short(token.created_at) ?? ""}
                    {" · "}
                    {t("settings.smtp_token_last_used")}{" "}
                    {token.last_used_at
                      ? (format_date_short(token.last_used_at) ??
                        t("common.unknown"))
                      : t("settings.smtp_token_never_used")}
                  </span>
                </>
              }
              icon={<KeyIcon />}
              label={
                <span className="block truncate" title={token.name}>
                  {token.name}
                </span>
              }
              trailing={
                <div className="flex flex-shrink-0 items-center gap-1.5">
                  {token.smtp_settings && (
                    <IslandIconButton
                      label={t("settings.smtp_token_details_title")}
                      size="sm"
                      onClick={() => set_details_id(token.id)}
                    >
                      <ServerIcon className="w-4 h-4" />
                    </IslandIconButton>
                  )}
                  <IslandIconButton
                    label={t("common.rename")}
                    size="sm"
                    onClick={() => set_rename_id(token.id)}
                  >
                    <PencilIcon className="w-4 h-4" />
                  </IslandIconButton>
                  <Button
                    className="flex-shrink-0"
                    disabled={revoking_id === token.id}
                    variant="depth_destructive"
                    onClick={() => set_confirm_revoke_id(token.id)}
                  >
                    {t("settings.trusted_devices_revoke")}
                    {revoking_id === token.id && <ButtonSpinner />}
                  </Button>
                </div>
              }
            />
          ))}
        </Island>
      )}

      <ConfirmationModal
        cancel_text={t("common.cancel")}
        confirm_text={t("settings.trusted_devices_revoke")}
        is_open={confirm_revoke_id !== null}
        message={t("settings.smtp_token_revoke_message").replace(
          "{{ name }}",
          confirm_token?.name ?? "",
        )}
        on_cancel={() => set_confirm_revoke_id(null)}
        on_confirm={() => confirm_revoke_id && handle_revoke(confirm_revoke_id)}
        title={t("settings.smtp_token_revoke_title")}
        variant="danger"
      />

      <SmtpTokenDetailsModal
        token={details_token}
        on_close={() => set_details_id(null)}
      />

      <SmtpTokenRenameModal
        token={rename_token}
        on_close={() => set_rename_id(null)}
        on_missing={() => void load_tokens()}
        on_renamed={handle_renamed}
      />

      <SmtpTokenCreateModal
        addresses={addresses}
        is_open={create_open}
        on_close={() => set_create_open(false)}
        on_created={load_tokens}
      />
    </IslandSection>
  );
}
