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
import { useState, useEffect, useRef } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import {
  UserGroupIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/solid";

import {
  join_family,
  preview_invite,
  type InvitePreview,
} from "@/services/api/family";
import { use_auth } from "@/contexts/auth/use_auth_hook";
import { use_i18n } from "@/lib/i18n/context";
import { format_bytes } from "@/lib/utils";
import { ButtonSpinner, Spinner } from "@/components/ui/spinner";
import { Logo } from "@/components/auth/auth_styles";
import { ScrollablePage } from "@/components/common/scrollable_page";
import { settle_within } from "@/lib/settle_within";
import { marketing_url } from "@/lib/site_hosts";

const PREVIEW_TIMEOUT_MS = 15000;
const AUTH_WAIT_MS = 15000;

const TRANSPORT_FAILURE_CODES = new Set([
  "NETWORK_ERROR",
  "TIMEOUT_ERROR",
  "SERVER_ERROR",
]);

function is_transport_failure(code?: string): boolean {
  return code !== undefined && TRANSPORT_FAILURE_CODES.has(code);
}

export default function JoinFamilyPage() {
  const [search_params] = useSearchParams();
  const navigate = useNavigate();
  const { is_authenticated, is_loading, user } = use_auth();
  const { t } = use_i18n();
  const token = search_params.get("token") ?? "";

  const [preview, set_preview] = useState<InvitePreview | null>(null);
  const [preview_loading, set_preview_loading] = useState(true);
  const [joining, set_joining] = useState(false);
  const [error_msg, set_error_msg] = useState<string | null>(null);
  const [is_wrong_recipient, set_is_wrong_recipient] = useState(false);
  const [is_already_in_group, set_is_already_in_group] = useState(false);
  const [joined_bytes, set_joined_bytes] = useState<number | null>(null);
  const [preview_attempt, set_preview_attempt] = useState(0);
  const [preview_unreachable, set_preview_unreachable] = useState(false);
  const [auth_wait_expired, set_auth_wait_expired] = useState(false);
  const redirect_timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (redirect_timer.current) clearTimeout(redirect_timer.current);
    },
    [],
  );

  useEffect(() => {
    if (!is_loading) {
      set_auth_wait_expired(false);

      return;
    }

    const timer = setTimeout(() => set_auth_wait_expired(true), AUTH_WAIT_MS);

    return () => clearTimeout(timer);
  }, [is_loading]);

  const is_waiting = (is_loading && !auth_wait_expired) || preview_loading;

  useEffect(() => {
    if (!is_waiting) {
      window.dispatchEvent(new CustomEvent("astermail:app-ready"));
    }
  }, [is_waiting]);

  useEffect(() => {
    if (!token) {
      set_preview_loading(false);
      set_error_msg(t("settings.family_join_invalid_link"));

      return;
    }
    let cancelled = false;

    set_preview_loading(true);
    set_error_msg(null);
    set_preview_unreachable(false);

    settle_within(preview_invite(token), PREVIEW_TIMEOUT_MS)
      .then((r) => {
        if (cancelled) return;

        if (!r) {
          set_preview_unreachable(true);
          set_error_msg(t("common.something_went_wrong_try_again"));

          return;
        }

        if (r.data?.valid) {
          set_preview(r.data);

          return;
        }

        if (!r.data && is_transport_failure(r.code)) {
          set_preview_unreachable(true);
          set_error_msg(t("common.something_went_wrong_try_again"));

          return;
        }

        set_error_msg(t("settings.family_join_invalid"));
      })
      .finally(() => {
        if (!cancelled) set_preview_loading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token, t, preview_attempt]);

  const handle_join = async () => {
    if (!token || joining) return;
    set_joining(true);
    set_error_msg(null);
    set_is_wrong_recipient(false);
    set_is_already_in_group(false);
    try {
      const res = await join_family(token);

      if (!res.data) {
        const lowered_error = res.error?.toLowerCase() ?? "";

        if (lowered_error.includes("different email")) {
          set_is_wrong_recipient(true);
        } else if (lowered_error.includes("already in a family group")) {
          set_is_already_in_group(true);
        } else {
          set_error_msg(res.error || t("settings.family_join_failed"));
        }

        return;
      }
      set_joined_bytes(res.data.allocated_storage_bytes);
      window.dispatchEvent(new CustomEvent("aster:plan-changed"));
      redirect_timer.current = setTimeout(
        () => navigate("/", { replace: true }),
        2500,
      );
    } catch {
      set_error_msg(t("settings.family_join_failed"));
    } finally {
      set_joining(false);
    }
  };

  if (is_waiting) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (is_loading) {
    return (
      <ScrollablePage class_name="bg-surf-secondary" inner_class_name="p-4">
        <div className="max-w-sm w-full text-center space-y-6 flex flex-col items-center">
          <Logo />
          <ExclamationTriangleIcon className="w-12 h-12 text-red-500" />
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-txt-primary">
              {t("common.loading_stuck")}
            </h1>
            <p className="text-txt-muted text-sm">
              {t("common.something_went_wrong_try_again")}
            </p>
          </div>
          <button
            className="aster_btn aster_btn_depth aster_btn_lg w-full text-center block"
            type="button"
            onClick={() => window.location.reload()}
          >
            {t("common.retry")}
          </button>
        </div>
      </ScrollablePage>
    );
  }

  if (joined_bytes !== null) {
    return (
      <ScrollablePage class_name="bg-surf-secondary" inner_class_name="p-4">
        <div className="max-w-sm w-full text-center space-y-6 flex flex-col items-center">
          <CheckCircleIcon className="w-16 h-16 text-green-500" />
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-txt-primary">
              {t("settings.family_join_success_title")}
            </h1>
            <p className="text-txt-muted">
              {t("settings.family_join_success_body", {
                size: format_bytes(joined_bytes),
              })}
            </p>
            <p className="text-sm text-txt-muted">
              {t("settings.family_join_redirecting")}
            </p>
          </div>
          <div className="flex justify-center">
            <Spinner size="sm" />
          </div>
        </div>
      </ScrollablePage>
    );
  }

  if (error_msg && !preview) {
    return (
      <ScrollablePage class_name="bg-surf-secondary" inner_class_name="p-4">
        <div className="max-w-sm w-full text-center space-y-6 flex flex-col items-center">
          <Logo />
          <ExclamationTriangleIcon className="w-12 h-12 text-red-500" />
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-txt-primary">
              {preview_unreachable
                ? t("common.something_went_wrong")
                : t("settings.family_join_invalid_title")}
            </h1>
            <p className="text-txt-muted text-sm">{error_msg}</p>
          </div>
          {preview_unreachable && (
            <button
              className="aster_btn aster_btn_depth aster_btn_lg w-full text-center block"
              type="button"
              onClick={() => set_preview_attempt((n) => n + 1)}
            >
              {t("common.retry")}
            </button>
          )}
          <Link
            className={`aster_btn aster_btn_lg w-full text-center block ${
              preview_unreachable ? "aster_btn_secondary" : "aster_btn_depth"
            }`}
            to="/sign-in"
          >
            {t("settings.family_join_sign_in_cta")}
          </Link>
        </div>
      </ScrollablePage>
    );
  }

  return (
    <ScrollablePage class_name="bg-surf-secondary" inner_class_name="p-4">
      <div className="max-w-sm w-full space-y-6">
        <div className="text-center space-y-3 flex flex-col items-center">
          <Logo />
          <UserGroupIcon className="w-12 h-12 text-brand" />
          <div>
            <h1 className="text-2xl font-bold text-txt-primary">
              {t("settings.family_join_title")}
            </h1>
            {preview?.inviter_name && (
              <p className="text-txt-primary text-sm mt-2 font-medium">
                {t("settings.family_join_inviter", {
                  name: preview.inviter_name,
                })}
              </p>
            )}
            {preview?.plan_name && (
              <p className="text-txt-muted text-sm mt-1">
                {preview.plan_name}
                {preview.allocated_storage_bytes
                  ? ` · ${t("settings.family_join_storage_suffix", { size: format_bytes(preview.allocated_storage_bytes) })}`
                  : ` · ${t("settings.family_join_shared_storage")}`}
              </p>
            )}
            <p className="text-txt-muted text-sm mt-3 max-w-xs mx-auto leading-relaxed">
              {t("settings.family_join_body")}
            </p>
          </div>
        </div>

        <div className="account_menu_card rounded-xl p-5 space-y-3">
          <p className="text-[12px] font-semibold text-txt-muted">
            {t("settings.family_join_benefits_heading")}
          </p>
          {[
            t("settings.family_join_benefit_private_inbox"),
            t("settings.family_join_benefit_separate"),
            t("settings.family_join_benefit_e2e"),
            t("settings.family_join_benefit_no_tracking"),
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-green-500 flex-shrink-0" />
              <span className="text-sm text-txt-primary">{item}</span>
            </div>
          ))}
        </div>

        {preview?.require_2fa && (
          <div
            className="rounded-2xl p-4 space-y-2"
            style={{ background: "#f59e0b", border: "none" }}
          >
            <div className="flex items-center gap-2">
              <ShieldCheckIcon className="w-4 h-4 text-white flex-shrink-0" />
              <p className="text-sm font-semibold text-white">
                {t("settings.family_join_2fa_title")}
              </p>
            </div>
            <p className="text-xs text-white">
              {t("settings.family_join_2fa_body")}
            </p>
          </div>
        )}

        {is_already_in_group && (
          <div
            className="flex items-center gap-2 px-4 py-3 rounded-xl"
            style={{
              background: "#ef4444",
              backgroundImage: "none",
              border: "none",
            }}
          >
            <ExclamationTriangleIcon className="w-4 h-4 text-white flex-shrink-0" />
            <p className="text-sm font-medium text-white">
              {t("settings.family_join_already_in_group")}
            </p>
          </div>
        )}

        {is_wrong_recipient && (
          <div
            className="flex items-center gap-2 px-4 py-3 rounded-xl"
            style={{
              background: "#ef4444",
              backgroundImage: "none",
              border: "none",
            }}
          >
            <ExclamationTriangleIcon className="w-4 h-4 text-white flex-shrink-0" />
            <p className="text-sm font-medium text-white">
              {t("settings.family_invite_wrong_recipient")}
            </p>
          </div>
        )}

        {error_msg && (
          <div
            className="flex items-center gap-2 px-4 py-3 rounded-xl"
            style={{
              background: "#ef4444",
              backgroundImage: "none",
              border: "none",
            }}
          >
            <ExclamationTriangleIcon className="w-4 h-4 text-white flex-shrink-0" />
            <p className="text-sm font-medium text-white">{error_msg}</p>
          </div>
        )}

        {is_authenticated && user?.email && (
          <p className="text-center text-sm text-txt-muted">
            {t("settings.family_join_signed_in_as", { email: user.email })}
          </p>
        )}

        {is_authenticated && !is_wrong_recipient && !is_already_in_group ? (
          <button
            className="aster_btn aster_btn_depth aster_btn_lg w-full flex items-center justify-center gap-2 disabled:opacity-60"
            disabled={joining}
            onClick={handle_join}
          >
            {t("settings.family_join_accept")}
            {joining && <ButtonSpinner />}
          </button>
        ) : (
          <div className="space-y-3">
            {!is_authenticated && (
              <Link
                className="aster_btn aster_btn_depth aster_btn_lg w-full text-center block"
                to={`/register?next=${encodeURIComponent(`/join/family?token=${token}`)}`}
              >
                {t("settings.family_join_create_account")}
              </Link>
            )}
            <Link
              className={`aster_btn aster_btn_lg w-full text-center block ${
                is_authenticated ? "aster_btn_depth" : "aster_btn_secondary"
              }`}
              to={`/sign-in?next=${encodeURIComponent(`/join/family?token=${token}`)}`}
            >
              {t("settings.family_join_login")}
            </Link>
          </div>
        )}

        <p className="text-center text-xs text-txt-muted">
          {t("settings.family_join_terms_prefix")}{" "}
          <a
            className="underline"
            href={marketing_url("/terms")}
            rel="noopener noreferrer"
            target="_blank"
          >
            {t("settings.family_join_terms_link")}
          </a>{" "}
          {t("settings.family_join_terms_and")}{" "}
          <a
            className="underline"
            href={marketing_url("/privacy")}
            rel="noopener noreferrer"
            target="_blank"
          >
            {t("settings.family_join_privacy_link")}
          </a>
        </p>
      </div>
    </ScrollablePage>
  );
}
