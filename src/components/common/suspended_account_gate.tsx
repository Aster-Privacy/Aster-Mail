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

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  lazy,
  Suspense,
} from "react";
import { Navigate } from "react-router-dom";

import { use_i18n } from "@/lib/i18n/context";
import { use_auth } from "@/contexts/auth/use_auth_hook";
import { use_preferences } from "@/contexts/preferences_context";
import { api_client } from "@/services/api/client";
import { ignore_error } from "@/lib/ignore_error";
import { app_locale } from "@/utils/date_format";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { WorkspaceSwitcher } from "@/components/layout/workspace_switcher";
import { use_primary_identity } from "@/lib/primary_identity";
import { WarningIcon } from "@/components/auth/auth_styles";
import { FullPageLoader } from "@/components/common/full_page_loader";
import { use_folders } from "@/hooks/use_folders";
import {
  ACCOUNT_SUSPENDED_EVENT,
  reset_suspension_state,
  set_suspension_state,
  use_suspension_state,
} from "@/lib/suspension_state";
import { marketing_url } from "@/lib/site_hosts";

const ExportModal = lazy(() =>
  import("@/components/settings/export_modal").then((m) => ({
    default: m.ExportModal,
  })),
);

export { ACCOUNT_SUSPENDED_EVENT };
const TERMS_URL = marketing_url("/terms");
const APPEAL_URL = marketing_url("/appeal");
const SUSPENSION_ENDPOINT = "/core/v1/account/suspension";

interface SuspensionStatus {
  suspended: boolean;
  reason_category?: string | null;
  suspended_at: string | null;
  deletion_eligible_at: string | null;
  appeal_url: string | null;
}

interface SuspensionDetails {
  reason: TranslationKey | null;
  suspended_at: Date | null;
  deletion_eligible_at: Date | null;
  appeal_url: string;
}

const EMPTY_DETAILS: SuspensionDetails = {
  suspended_at: null,
  deletion_eligible_at: null,
  appeal_url: APPEAL_URL,
  reason: null,
};

const REASON_TEXTS = new Map<string, TranslationKey>([
  ["bulk_email", "common.suspended_reason_bulk_email"],
  ["impersonation", "common.suspended_reason_impersonation"],
  ["too_many_accounts", "common.suspended_reason_too_many_accounts"],
]);

function parse_date(value: string | null | undefined): Date | null {
  if (!value) return null;
  const parsed = new Date(value);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function format_date(date: Date | null): string {
  if (!date) return "";

  return new Intl.DateTimeFormat(app_locale(), { dateStyle: "medium" }).format(
    date,
  );
}

function split_on_token(text: string, token: string): [string, string] {
  const index = text.indexOf(token);

  if (index === -1) return [text, ""];

  return [text.slice(0, index), text.slice(index + token.length)];
}

function safe_appeal_base(value: string | null | undefined): string {
  if (!value) return APPEAL_URL;
  try {
    const parsed = new URL(value);

    return parsed.protocol === "https:" ? parsed.toString() : APPEAL_URL;
  } catch {
    return APPEAL_URL;
  }
}

const RowChevron = () => (
  <svg
    aria-hidden="true"
    className="h-4 w-4 flex-shrink-0"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    style={{ color: "var(--text-muted)" }}
    viewBox="0 0 24 24"
  >
    <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function build_appeal_url(address: string, base = APPEAL_URL): string {
  const url = safe_appeal_base(base);

  if (!address) return url;

  const separator = url.includes("?") ? "&" : "?";

  return `${url}${separator}address=${encodeURIComponent(address)}`;
}

async function fetch_suspension_status(): Promise<SuspensionStatus | null> {
  const response = await api_client.get<SuspensionStatus>(SUSPENSION_ENDPOINT, {
    skip_cache: true,
  });

  return response.data ?? null;
}

export function SuspensionStatusWatcher() {
  const { is_authenticated, user } = use_auth();
  const checked_user = useRef<string | null>(null);
  const user_id = user?.id ?? null;

  useEffect(() => {
    if (!is_authenticated || !user_id) {
      if (checked_user.current !== null) reset_suspension_state();
      checked_user.current = null;

      return;
    }

    if (checked_user.current === user_id) return;
    if (checked_user.current !== null) reset_suspension_state();
    checked_user.current = user_id;

    let cancelled = false;

    fetch_suspension_status()
      .then((status) => {
        if (cancelled || !status) return;
        set_suspension_state(status.suspended ? "suspended" : "active");
      })
      .catch((caught) =>
        ignore_error("components/common/suspended_account_gate:watch", caught),
      );

    return () => {
      cancelled = true;
    };
  }, [is_authenticated, user_id]);

  return null;
}

export function SuspendedPage() {
  const { is_authenticated, is_loading } = use_auth();
  const state = use_suspension_state();

  if (is_loading) return <FullPageLoader />;
  if (!is_authenticated) return <Navigate replace to="/sign-in" />;
  if (state === "active") return <Navigate replace to="/" />;
  if (state === "unknown") return <FullPageLoader />;

  return <SuspendedAccountScreen />;
}

export function SuspendedAccountScreen() {
  const { t } = use_i18n();
  const { logout, user } = use_auth();
  const { preferences } = use_preferences();
  const [details, set_details] = useState<SuspensionDetails>(EMPTY_DETAILS);
  const [is_export_open, set_is_export_open] = useState(false);
  const [is_switcher_open, set_is_switcher_open] = useState(false);
  const [is_busy, set_is_busy] = useState(false);

  use_folders();

  const account_email = user?.email ?? "";
  const primary_identity = use_primary_identity(account_email);
  const display_email = primary_identity.email || account_email;
  const display_name =
    user?.display_name || user?.username || display_email.split("@")[0];

  const load_details = useCallback(async () => {
    const status = await fetch_suspension_status();

    if (!status) return;
    if (!status.suspended) {
      set_suspension_state("active");

      return;
    }

    set_details({
      suspended_at: parse_date(status.suspended_at),
      deletion_eligible_at: parse_date(status.deletion_eligible_at),
      appeal_url: safe_appeal_base(status.appeal_url),
      reason: REASON_TEXTS.get(status.reason_category ?? "") ?? null,
    });
  }, []);

  useEffect(() => {
    load_details().catch((caught) =>
      ignore_error("components/common/suspended_account_gate:load", caught),
    );
  }, [load_details, user?.id]);

  const handle_sign_out = async () => {
    set_is_busy(true);

    try {
      await logout({ keeps_keys: true });
    } catch (caught) {
      ignore_error(
        "components/common/suspended_account_gate:handle_sign_out",
        caught,
      );
    }

    reset_suspension_state();
    set_is_busy(false);
  };

  const [alert_before, alert_after] = split_on_token(
    t("common.suspended_alert"),
    "{terms}",
  );

  const status_line =
    details.suspended_at && details.deletion_eligible_at
      ? t("common.suspended_since_with_deletion", {
          date: format_date(details.suspended_at),
          deletion_date: format_date(details.deletion_eligible_at),
        })
      : details.suspended_at
        ? t("common.suspended_since", {
            date: format_date(details.suspended_at),
          })
        : "";

  return (
    <main
      aria-labelledby="suspended_account_title"
      className="fixed inset-0 z-[55] overflow-y-auto bg-surf-primary text-txt-primary"
      data-testid="suspended_account_gate"
    >
      <div className="min-h-full flex items-start md:items-center justify-center py-8 md:py-4 px-4 pt-[max(2rem,env(safe-area-inset-top))]">
        <div className="flex w-full max-w-[440px] flex-col items-start px-4 text-start">
          <img
            alt="Aster"
            className="h-7"
            decoding="async"
            draggable={false}
            src="/text_logo.png"
          />

          <WorkspaceSwitcher
            align="start"
            is_open={is_switcher_open}
            on_open_change={set_is_switcher_open}
            trigger={
              <button
                aria-label={t("auth.your_accounts")}
                className="account_menu_card mt-6 flex w-full items-center gap-3.5 rounded-xl px-4 py-3.5 text-start transition-[filter] hover:brightness-[1.06]"
                data-testid="suspended_account_switcher"
                type="button"
              >
                <ProfileAvatar
                  className="block"
                  email={account_email}
                  image_url={user?.profile_picture}
                  name={display_name}
                  profile_color={preferences.profile_color}
                  size="lg"
                />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate text-[15px] font-semibold leading-tight">
                    {display_name}
                  </span>
                  <span
                    className="truncate text-[12px] leading-tight"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {display_email}
                  </span>
                </span>
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{ color: "var(--text-muted)" }}
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m6 9 6 6 6-6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            }
          />

          <h1
            className="mt-6 text-base font-semibold text-txt-primary"
            id="suspended_account_title"
          >
            {t("common.suspended_title")}
          </h1>
          {status_line && (
            <p className="mt-1.5 text-sm leading-relaxed text-txt-tertiary">
              {status_line}
            </p>
          )}
          <p
            className="mt-1.5 text-sm leading-relaxed text-txt-tertiary"
            data-testid="suspended_limited_access"
          >
            {t("common.suspended_limited_access")}
          </p>

          <div
            className="mt-4 flex w-full items-start gap-2.5 rounded-lg px-4 py-3 text-sm leading-relaxed"
            role="alert"
            style={{
              backgroundColor:
                "color-mix(in srgb, var(--color-warning, #f59e0b) 14%, transparent)",
            }}
          >
            <WarningIcon color="var(--color-warning, #f59e0b)" />
            <p>
              {alert_before}
              <a
                className="font-medium underline underline-offset-2"
                href={TERMS_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                {t("common.suspended_alert_terms")}
              </a>
              {alert_after}
              {details.reason && (
                <span className="mt-1 block" data-testid="suspended_reason">
                  {t(details.reason)}
                </span>
              )}
            </p>
          </div>

          <div className="mt-6 flex w-full flex-col gap-2">
            <a
              className="account_menu_row flex w-full items-center gap-3.5 rounded-xl px-3.5 py-3.5 no-underline"
              data-testid="suspended_start_appeal"
              href={build_appeal_url(account_email, details.appeal_url)}
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-[13px] font-medium leading-tight text-txt-primary">
                  {t("common.suspended_start_appeal")}
                </span>
                <span
                  className="text-[12px] leading-snug"
                  style={{ color: "var(--text-muted)" }}
                >
                  {t("common.suspended_appeal_hint")}
                </span>
              </div>
              <RowChevron />
            </a>
            <button
              className="account_menu_row flex w-full items-center gap-3.5 rounded-xl px-3.5 py-3.5 text-start disabled:opacity-50"
              data-testid="suspended_download"
              disabled={is_busy}
              type="button"
              onClick={() => set_is_export_open(true)}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-[13px] font-medium leading-tight text-txt-primary">
                  {t("common.suspended_download")}
                </span>
                <span
                  className="text-[12px] leading-snug"
                  style={{ color: "var(--text-muted)" }}
                >
                  {t("common.suspended_download_hint")}
                </span>
              </div>
              <RowChevron />
            </button>
          </div>

          <button
            className="account_menu_manage mt-6 h-9 w-full rounded-full text-[13px] font-medium transition-colors disabled:opacity-50"
            data-testid="suspended_sign_out"
            disabled={is_busy}
            type="button"
            onClick={handle_sign_out}
          >
            {t("common.pending_deletion_sign_out")}
          </button>
        </div>
      </div>

      {is_export_open && (
        <Suspense fallback={null}>
          <ExportModal
            is_open={is_export_open}
            on_close={() => set_is_export_open(false)}
          />
        </Suspense>
      )}
    </main>
  );
}
